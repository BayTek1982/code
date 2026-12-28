// Erzeugt aus themen.json fertige Titelbilder (PNG) im Ordner fertig/.
// Aufruf:  node erzeugen.js            -> alle Themen
//          node erzeugen.js diabetes   -> nur dieses Thema
//
// Liegt in motive/ ein Bild mit dem Namen des Themas (z. B. motive/diabetes.jpg),
// wird es als Hintergrund verwendet. Fehlt es und steht beim Thema eine
// Beschreibung unter "motiv", wird das Motiv bei Google (Nano Banana) erzeugt
// und in motive/ abgelegt. Jede Erzeugung kostet ein paar Cent Guthaben.
// Ohne Bild und ohne Beschreibung erscheint ein Platzhalter-Verlauf.
//
// Motiv neu erzeugen: die Datei in motive/ löschen und erneut aufrufen.
// Der Schlüssel kommt aus der Umgebung (GEMINI_API_KEY) bzw. in der
// Claude-Umgebung automatisch über die hinterlegte Zugangsberechtigung.

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");

const MODELL = "gemini-2.5-flash-image";
const ADRESSE = "https://generativelanguage.googleapis.com/v1beta/openai/images/generations";

// Gilt für jedes Motiv: einheitlicher Look und freier Platz für die Überschrift.
function stilVorgabe(etikettOben) {
  const frei = etikettOben ? "top 30 percent" : "top 40 percent";
  return (
    `Vertical 3:4 poster background image, photorealistic, dramatic studio lighting, rich saturated colors, medical explainer style. ` +
    `COMPOSITION IS CRITICAL: the ${frei} of the image is calm, dark, empty background with nothing important in it, ` +
    `the main subject sits entirely in the lower part of the frame. ` +
    `Absolutely no text, letters, numbers, logos or watermark. Subject: `
  );
}

function motivErzeugen(thema) {
  const ziel = path.join(ordner, "motive", `${thema.datei}.png`);
  const anfrage = JSON.stringify({
    model: MODELL,
    prompt: stilVorgabe(thema.etikettOben) + thema.motiv,
    n: 1,
    size: "1024x1536",
    response_format: "b64_json",
  });
  const antwort = execFileSync(
    "curl",
    ["-sS", "-m", "180", "-H", "Content-Type: application/json",
     "-H", `Authorization: Bearer ${process.env.GEMINI_API_KEY || "proxy-injected"}`,
     "-d", "@-", ADRESSE],
    { input: anfrage, maxBuffer: 64 * 1024 * 1024 }
  );
  const daten = JSON.parse(antwort.toString());
  const bild = daten.data && daten.data[0] && daten.data[0].b64_json;
  if (!bild) {
    const meldung = (daten.error && daten.error.message) || (Array.isArray(daten) && daten[0]?.error?.message) || "unbekannter Fehler";
    throw new Error(meldung.split("\n")[0]);
  }
  fs.writeFileSync(ziel, Buffer.from(bild, "base64"));
}

const ordner = __dirname;
const themen = JSON.parse(fs.readFileSync(path.join(ordner, "themen.json"), "utf8"));
const nur = process.argv.slice(2);

function motivFinden(name) {
  for (const endung of ["jpg", "jpeg", "png", "webp"]) {
    const datei = path.join(ordner, "motive", `${name}.${endung}`);
    if (fs.existsSync(datei)) return pathToFileURL(datei).href;
  }
  return "";
}

(async () => {
  fs.mkdirSync(path.join(ordner, "fertig"), { recursive: true });
  const browser = await chromium.launch();
  const vorlage = pathToFileURL(path.join(ordner, "vorlage.html")).href;

  for (const thema of themen) {
    if (nur.length && !nur.includes(thema.datei)) continue;
    const breite = thema.breite ?? 1080;
    const hoehe = thema.hoehe ?? 1440;
    let motiv = motivFinden(thema.datei);
    if (!motiv && thema.motiv) {
      try {
        motivErzeugen(thema);
        motiv = motivFinden(thema.datei);
        console.log(`${thema.datei}: Motiv neu erzeugt`);
      } catch (fehler) {
        console.log(`${thema.datei}: Motiv konnte nicht erzeugt werden – ${fehler.message}`);
      }
    }

    const p = new URLSearchParams({
      zeile1: thema.zeile1 ?? "",
      zeile2: thema.zeile2 ?? "",
      etikett: thema.etikett ?? "",
      etikettOben: thema.etikettOben ? "1" : "0",
      farbe: thema.farbe ?? "gelb",
      motiv,
      breite: String(breite),
      hoehe: String(hoehe),
    });

    const seite = await browser.newPage({ viewport: { width: breite, height: hoehe } });
    await seite.goto(`${vorlage}?${p}`);
    await seite.waitForSelector("body[data-fertig='1']");
    const ziel = path.join(ordner, "fertig", `${thema.datei}.png`);
    await seite.locator("#bild").screenshot({ path: ziel });
    await seite.close();
    console.log(`${thema.datei}.png  ${motiv ? "(mit Motiv)" : "(Platzhalter-Hintergrund)"}`);
  }
  await browser.close();
})();
