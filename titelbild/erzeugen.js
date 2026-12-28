// Erzeugt aus themen.json fertige Titelbilder (PNG) im Ordner fertig/.
// Aufruf:  node erzeugen.js            -> alle Themen
//          node erzeugen.js diabetes   -> nur dieses Thema
//
// Liegt in motive/ ein Bild mit dem Namen des Themas (z. B. motive/diabetes.jpg),
// wird es als Hintergrund verwendet. Sonst erscheint ein Platzhalter-Verlauf.

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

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
    const motiv = motivFinden(thema.datei);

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
