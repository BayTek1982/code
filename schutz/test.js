// Start: node test.js
const {pruefe} = require("./regeln.js");
const F = [
 // Betrug: muss "hoch" sein
 ["hoch","Hallo Mama, mein Handy ist kaputt. Das ist meine neue Nummer. Schreib mir bitte auf WhatsApp"],
 ["hoch","DHL: Ihr Paket konnte nicht zugestellt werden. Bitte zahlen Sie die Zollgebühr von 2,99 €: https://dhl-paket-zoll.top/x"],
 ["hoch","Sehr geehrter Kunde, Ihr Sparkassen Konto wurde eingeschränkt. Bestätigen Sie umgehend Ihre Zugangsdaten: https://sparkasse.sicherheit-login.com/s"],
 ["hoch","Ihr PayPal-Konto ist gesperrt. Jetzt prüfen: http://paypa1.com/login"],
 ["hoch","Guten Tag, hier Polizei. Ihre Tochter hatte einen Unfall und braucht eine Kaution von 30.000 Euro."],
 ["hoch","Ihr Geld ist in Gefahr. Überweisen Sie es auf ein sicheres Konto."],
 ["hoch","Bitte kaufe 3 Google Play Karten und schick mir ein Foto der Codes. Es ist dringend"],
 ["hoch","Ich habe dich über deine Webcam aufgenommen. Zahle 900 Euro in Bitcoin, sonst geht das Video an alle."],
 ["hoch","Hier ist Microsoft Support. Ihr PC wurde gesperrt. Installieren Sie AnyDesk."],
 ["hoch","Netflix: Zahlung fehlgeschlagen. Ihr Konto wird gesperrt https://bit.ly/3abc sofort aktualisieren"],
 ["hoch","Mom my phone broke, this is my new number, can you send money?"],
 ["hoch","Neue Sprachnachricht: http://45.12.3.9/voice.apk"],
 ["hoch","Schau: https://www.paypal.com@evil-login.ru/x"],
 ["hoch","Verdiene 300 € pro Tag im Homeoffice! Schreib mir auf Telegram. Garantierte Gewinne"],
 ["hoch","Ihre Kreditkartendaten müssen Sie innerhalb von 24 Stunden bestätigen: https://amaz0n-konto.info"],
 // Verdächtig, aber nicht eindeutig: mindestens "mittel"
 ["mittel+","Sie haben ein iPhone gewonnen!"],
 ["mittel+","Finanzamt: Ihre Steuererstattung liegt bereit https://erstattung-portal.com"],
 ["mittel+","Bitte teile mir den Code mit, den du gerade per SMS bekommen hast."],
 // Harmlos: darf keinen Alarm auslösen
 ["offen","Hallo Mama, ich komme heute um 18 Uhr zum Essen. Soll ich Brot mitbringen?"],
 ["offen","Ihre TAN lautet 482913. Geben Sie diese TAN niemals an Dritte weiter."],
 ["offen","Wir fragen Sie nie nach Ihrer PIN. Ihre Sparkasse"],
 ["offen","Ihr DHL Paket kommt heute zwischen 12 und 14 Uhr. Verfolgen: https://www.dhl.de/de/privatkunden.html"],
 ["offen","Your Amazon order has shipped: https://www.amazon.de/gp/orders"],
 ["offen","Termin beim Zahnarzt am 12.01. um 9.30 Uhr. Absagen bitte unter 030 555 0101."],
 ["offen","Kannst du mir die Rechnung vom Restaurant schicken? Ich überweise dir das Geld morgen."],
 ["offen","Hi Tom, das Meeting ist verschoben.Bitte sag allen Bescheid. Mehr auf www.tagesschau.de"],
 ["offen","Привет, как дела? Увидимся завтра"],
 ["offen","Schönes Foto von Oma! Ich hab dich lieb"],
 ["offen","Fragen an service@paypal.com oder info@baeckerei-schmidt.de"],
 ["offen","Kontoauszug bereit. Infos: https://www.sparkasse-koelnbonn.de"],
 ["leer","   "]
];
let schlecht = 0;
for (const [soll, t] of F) {
  const e = pruefe(t), ok = soll === "mittel+" ? e.punkte >= 25 : e.stufe === soll;
  for (const f of e.funde) for (const [a, b] of f.stellen) if (!(a >= 0 && b > a && b <= e.text.length)) { schlecht++; console.log("Stelle falsch", f.id, t); }
  if (!ok) { schlecht++; console.log(`✗ soll ${soll}, ist ${e.stufe} (${e.punkte}): ${t}\n   ` + e.funde.map(f => f.id + ":" + f.w).join(" ")); }
}
const s = Date.now(); for (const x of ["a", "a ", "video ", "kaufen ", "sie haben ", "a.", "paket ", "a-", "gib "]) pruefe(x.repeat(20000));
const ms = Date.now() - s; if (ms > 6000) { schlecht++; console.log("zu langsam: " + ms + " ms"); }
console.log(`${F.length} Beispiele, ${schlecht} Fehler, Langtext-Test ${ms} ms`);
process.exit(schlecht ? 1 : 0);
