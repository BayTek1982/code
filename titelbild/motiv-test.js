// Vergleichstest: drei Motive mit denselben Beschreibungen wie bei Canva,
// erzeugt mit Googles Bildmodell (Nano Banana), ohne die stilVorgabe aus erzeugen.js.
// Aufruf:  node motiv-test.js                     -> alle drei Motive
//          node motiv-test.js test-bandscheibe    -> nur dieses Motiv
//
// Jede Erzeugung kostet Guthaben. Vorhandene Bilder werden nie überschrieben
// und es gibt keine automatische Wiederholung.
// Größe: 1024x1536 wird bereits in erzeugen.js benutzt und ergibt 832x1248 (2:3).

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const MODELL = "gemini-2.5-flash-image";
const ADRESSE = "https://generativelanguage.googleapis.com/v1beta/openai/images/generations";
const GROESSE = "1024x1536";

const MOTIVE = {
  "test-bandscheibe":
    "Photorealistic vertical 9:16 thumbnail photo. A fictional man in his forties seen from behind, wearing a plain fitted grey t-shirt and plain dark long trousers, slightly bent, one hand with five natural fingers pressed on his lower back, head turned to the side so his pained face is visible in profile. X-ray style glowing view through the clothes: the spine is visible, one disc in the lower back glows bright red, and from there one glowing orange nerve line runs down through the buttock area into the back of one leg to below the knee. Figure from head to knees, the head starts one third below the upper edge; the top third is empty plain background for a headline. Background: strong lime green to dark green gradient, dramatic rim light, very sharp. No blood, no text, no letters, no logo.",
  "test-diabetes":
    "Photorealistic vertical 9:16 macro thumbnail picture. View into the inside of a large round blood vessel like a red tunnel, with many smooth disc-shaped red blood cells flowing toward the viewer, and between them a huge pile of glittering white sugar cubes that nearly block the vessel. The sugar cubes in the lower middle are large, sharp and the star of the picture. The upper third is calm and darker with little detail for a headline. Strong saturated crimson red with bright white sugar and a slight golden light from the back, extremely sharp detail. Clean and medical, no text, no letters, no logo.",
  "test-schilddruese":
    "Photorealistic vertical 9:16 thumbnail photo. A fictional woman in her thirties with long auburn hair, plain grey round-neck t-shirt, facing the camera, exhausted with heavy half-closed eyes and dark circles, dry skin, not crying. On the front of her lower neck, just below the larynx, the human thyroid gland glows bright turquoise and pink through the skin, X-ray style: two smooth rounded lobes left and right of the windpipe joined by a narrow bridge in the middle, a real anatomical gland, not an insect, no butterfly. The top of her hair starts one third below the upper edge, the neck is at about 70 percent of the picture height; the top third is empty plain background for a headline. Background: strong pink to dark violet gradient, dramatic rim light, very sharp eyes, natural skin. No text, no letters, no logo.",
  "test-bandscheibe-pro":
    "Photorealistic vertical 9:16 thumbnail photo. A fictional man in his forties seen from behind, standing slightly bent, wearing a plain fitted grey t-shirt and plain dark long trousers. His LEFT hand with five natural fingers is pressed on the left side of his waist and does not cover the spine; his right arm hangs down relaxed. His head is turned to the right so his pained face is visible in profile. X-ray style overlay seen through the t-shirt: the complete spine from neck to tailbone glows pale blue-white and is fully visible. Exactly one disc in the lower back glows bright red. From this red disc ONE single bright glowing orange nerve line starts and runs without interruption through the right buttock and down the back of the right leg to below the knee, clearly visible on top of the dark trousers, with a few fine side branches. No leg bones, no hip bone, no pelvis bone visible: in the leg only the orange nerve glows. Figure visible from head to mid-calf, both knees in the picture, the head starts one third below the upper edge; the top third is empty plain background for a headline. Background: strong saturated lime green glow behind the man fading to dark green at the edges, dramatic rim light, vivid colors, very sharp. No blood, no text, no letters, no logo.",
};

// Motive, die mit einem anderen Modell als MODELL erzeugt werden.
// Nano Banana Pro: Diese Adresse kennt nur den Namen mit "-preview";
// "gemini-3-pro-image" ergibt hier Status 404.
const ANDERES_MODELL = {
  "test-bandscheibe-pro": "gemini-3-pro-image-preview",
};

function motivErzeugen(name) {
  const ziel = path.join(__dirname, "motive", name);
  if (fs.existsSync(`${ziel}.png`) || fs.existsSync(`${ziel}.jpg`)) return "gibt es schon, übersprungen";
  const anfrage = JSON.stringify({
    model: ANDERES_MODELL[name] || MODELL,
    prompt: MOTIVE[name],
    n: 1,
    size: GROESSE,
    response_format: "b64_json",
  });
  const antwort = execFileSync(
    "curl",
    ["-sS", "-m", "400", "-H", "Content-Type: application/json",
     "-H", `Authorization: Bearer ${process.env.GEMINI_API_KEY || "proxy-injected"}`,
     "-d", "@-", "-w", "\n%{http_code}", ADRESSE],
    { input: anfrage, maxBuffer: 64 * 1024 * 1024 }
  ).toString();
  const trenner = antwort.lastIndexOf("\n");
  const status = antwort.slice(trenner + 1);
  const text = antwort.slice(0, trenner);
  let daten = {};
  try { daten = JSON.parse(text); } catch { /* keine JSON-Antwort, Meldung unten */ }
  const bild = daten.data?.[0]?.b64_json;
  if (!bild) {
    const meldung = daten.error?.message || daten[0]?.error?.message || text.slice(0, 300) || "leere Antwort";
    const fehler = new Error(`Status ${status}: ${meldung.split("\n")[0]}`);
    fehler.zugang = status === "401" || status === "403";
    throw fehler;
  }
  // Nano Banana Pro liefert JPEG, das ältere Modell PNG.
  const bytes = Buffer.from(bild, "base64");
  const endung = bytes[0] === 0xff && bytes[1] === 0xd8 ? "jpg" : "png";
  fs.writeFileSync(`${ziel}.${endung}`, bytes);
  return "erzeugt";
}

const nur = process.argv.slice(2);
for (const name of Object.keys(MOTIVE)) {
  if (nur.length && !nur.includes(name)) continue;
  try {
    console.log(`${name}: ${motivErzeugen(name)}`);
  } catch (fehler) {
    // Nur die Meldung ausgeben, nie den Aufruf selbst (er enthält den Schlüssel).
    const text = fehler.zugang !== undefined ? fehler.message : `curl fehlgeschlagen (Code ${fehler.status ?? fehler.code})`;
    console.log(`${name}: kein Bild – ${text}`);
    process.exitCode = 1;
    if (fehler.zugang) break;
  }
}
