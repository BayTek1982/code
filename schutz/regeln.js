// Kompass Schutz – Prüf-Logik. Läuft komplett im Gerät, schickt nichts ins Internet.
// pruefe(text) → {text, punkte, stufe: "hoch"|"mittel"|"offen"|"leer", funde: [{id,w,titel,warum,stellen:[[von,bis]]}], links}
(function (root) {
"use strict";

// Bekannte Firmen: n = Name in Adressen, d = echte Adressen, t = Name im Text, regional = viele echte Adressen je Ort
const MARKEN = [
  {n: "sparkasse", d: ["sparkasse.de"], t: /sparkassen?/i, regional: true},
  {n: "volksbank", d: ["vr.de", "volksbank.de"], t: /volksbank|raiffeisenbank/i, regional: true},
  {n: "commerzbank", d: ["commerzbank.de", "commerzbank.com"], t: /commerzbank/i},
  {n: "deutschebank", d: ["deutsche-bank.de", "db.com"], t: /deutsche bank/i},
  {n: "postbank", d: ["postbank.de"], t: /postbank/i},
  {n: "comdirect", d: ["comdirect.de"], t: /comdirect/i},
  {n: "targobank", d: ["targobank.de"], t: /targobank/i},
  {n: "paypal", d: ["paypal.com", "paypal.de", "paypal.me"], t: /pay ?pal/i},
  {n: "klarna", d: ["klarna.com", "klarna.de"], t: /klarna/i},
  {n: "dhl", d: ["dhl.de", "dhl.com"], t: /(?<![a-z])dhl(?![a-z])/i, kurz: true},
  {n: "deutschepost", d: ["deutschepost.de"], t: /deutsche post(?!bank)/i},
  {n: "hermes", d: ["myhermes.de", "hermesworld.com"], t: /(?<![a-z])hermes(?![a-z])/i, kurz: true},
  {n: "dpd", d: ["dpd.de", "dpd.com"], t: /(?<![a-z])dpd(?![a-z])/i, kurz: true},
  {n: "amazon", d: ["amazon.de", "amazon.com", "amazon.co.uk", "amazon.fr", "amazon.it", "amazon.es", "amazon.at", "amazon.com.tr", "amzn.eu", "amzn.to"], t: /amazon/i},
  {n: "ebay", d: ["ebay.de", "ebay.com", "kleinanzeigen.de"], t: /(?<![a-z])ebay/i, kurz: true},
  {n: "kleinanzeigen", d: ["kleinanzeigen.de"], t: /kleinanzeigen/i},
  {n: "zalando", d: ["zalando.de", "zalando.com"], t: /zalando/i},
  {n: "netflix", d: ["netflix.com"], t: /netflix/i},
  {n: "spotify", d: ["spotify.com"], t: /spotify/i},
  {n: "microsoft", d: ["microsoft.com", "live.com", "office.com"], t: /microsoft/i},
  {n: "apple", d: ["apple.com", "icloud.com"], t: /(?<![a-z])apple(?![a-z])|icloud/i, kurz: true},
  {n: "icloud", d: ["icloud.com", "apple.com"], t: /icloud/i},
  {n: "google", d: ["google.com", "google.de", "goo.gl", "youtube.com"], t: /google/i},
  {n: "whatsapp", d: ["whatsapp.com", "wa.me"], t: /$^/},
  {n: "telekom", d: ["telekom.de", "telekom.com", "t-online.de"], t: /telekom/i},
  {n: "vodafone", d: ["vodafone.de", "vodafone.com"], t: /vodafone/i},
  {n: "elster", d: ["elster.de"], t: /finanzamt|(?<![a-z])elster(?![a-z])/i, kurz: true},
  {n: "bundesfinanzministerium", d: ["bundesfinanzministerium.de"], t: /bundesfinanzministerium/i},
  {n: "adac", d: ["adac.de"], t: /(?<![a-z])adac(?![a-z])/i, kurz: true},
  {n: "coinbase", d: ["coinbase.com"], t: /coinbase/i},
  {n: "binance", d: ["binance.com"], t: /binance/i}
];
const ECHT = new Set(MARKEN.flatMap(m => m.d));
const KURZLINK = new Set("bit.ly tinyurl.com t.ly is.gd cutt.ly rebrand.ly ow.ly shorturl.at rb.gy s.id t.co qrco.de tiny.cc bl.ink v.gd".split(" "));
const FREEMAIL = new Set("gmail.com gmx.de gmx.net web.de outlook.com outlook.de hotmail.com yahoo.com proton.me protonmail.com mail.ru aol.com".split(" "));
const BILLIG = new Set("top xyz icu click buzz cfd sbs lol vip live online site shop store support help link cc ru cn tk ml ga cf gq pw rest cyou info".split(" "));
const ENDUNGEN = "de|com|net|org|eu|at|ch|info|biz|io|me|ly|to|co|app|uk|tr|gl|gd|top|xyz|icu|click|buzz|cfd|sbs|lol|vip|live|online|site|shop|store|support|help|link|cc|ru|cn|tk|ml|ga|cf|gq|pw|rest|cyou|id|at|pro|dev";
const ZWEITEILIG = /\.(co|com|org|net|gov|ac)\.[a-z]{2}$/;

// Kyrillische/griechische Zeichen, die wie lateinische aussehen (1:1, damit Textstellen passen)
const DOPPEL = {"а":"a","е":"e","о":"o","р":"p","с":"c","х":"x","у":"y","і":"i","ѕ":"s","ј":"j","ԁ":"d","ο":"o","α":"a","ν":"v","А":"A","В":"B","Е":"E","К":"K","М":"M","Н":"H","О":"O","Р":"P","С":"C","Т":"T","Х":"X","І":"I"};
const lateinisch = s => s.replace(/[\u0370-\u052f]/g, c => DOPPEL[c] || c);

const NEIN = /niemals|(?<![a-z])nie(?![a-z])|keinesfalls|never|nicht (weiter|an dritte|mit|preis)|do not share|don'?t share/i;
const U = "(?:ü|ue)", A = "(?:ä|ae)", O = "(?:ö|oe)";
const re = s => new RegExp(s, "gi");

// w = Gewicht. und = muss zusätzlich irgendwo im Text stehen. nein = zählt nicht in Sätzen wie „Geben Sie die PIN niemals weiter“
const REGELN = [
  {id: "familie", w: 60, titel: "Angebliches Familienmitglied mit neuer Nummer",
   warum: "Typischer Enkeltrick per Nachricht. Ruf die Person unter der alten, dir bekannten Nummer an.",
   r: re(`(neue|andere|new)[ns]?\\s+(handy|telefon|mobil|phone )?-?\\s?(nummer|number)|(handy|telefon|smartphone|phone)\\s+(\\S+\\s+){0,4}(kaputt|verloren|gestohlen|runtergefallen|ins wasser|broke|broken|lost)`),
   und: /(?<![a-z])(mama|mami|papa|papi|mutti|vati|oma|opa|mum|mom|dad|anne|baba)(?![a-zäöü])/i},
  {id: "schock", w: 65, titel: "Schockgeschichte mit Geldforderung",
   warum: "Polizei und Gerichte verlangen nie Geld per Telefon oder Nachricht und holen keins ab.",
   r: re(`kaution|bail money`), und: /unfall|polizei|staatsanwalt|gericht|haft|gef(ä|ae)ngnis|accident|police/i},
  {id: "konto", w: 65, titel: "Geld auf ein „sicheres Konto“ bringen",
   warum: "Keine Bank und keine Polizei bittet dich, dein Geld auf ein anderes Konto zu retten.",
   r: re(`(sichere[sn]?|gesicherte[sn]?|safe)\\s+(\\S+\\s+)?(konto|account|treuhandkonto)`), und: /(ü|ue)berweis|transfer|verschieb|umbuch|bring/i},
  {id: "geheim", w: 45, nein: true, titel: "Fragt nach PIN, TAN oder Passwort",
   warum: "Solche Daten gibst du nie über eine Nachricht, einen Link oder am Telefon heraus.",
   r: re(`(gib|geben|sende|senden|schick|schicken|nenne|nennen|teile|teilen|mitteilen|best${A}tig\\w*|aktualisier\\w*|verifizier\\w*|eingeben|enter|confirm|send|verify)[^.!?\\n]{0,60}(?<![a-z])(pin|tan|passwort|kennwort|password|zugangsdaten|kreditkarten\\w*|kartendaten|sicherheitscode|best${A}tigungscode|sms-?code|login-?daten|seed phrase|bankdaten|kontodaten|anmeldedaten|code)(?![a-z])|(?<![a-z])(pin|tan|passwort|kennwort|zugangsdaten|kreditkartendaten|kartendaten|sicherheitscode|best${A}tigungscode|sms-?code|bankdaten|kontodaten|anmeldedaten)(?![a-z])[^.!?\\n]{0,40}(eingeben|senden|schicken|mitteilen|nennen|best${A}tigen|aktualisieren|verifizieren)`)},
  {id: "fern", w: 45, titel: "Will Zugriff auf dein Gerät",
   warum: "Mit diesen Programmen kann jemand deinen Computer steuern und an dein Konto.",
   r: re(`any ?desk|team ?viewer|rust ?desk|quick ?support|fernwartung|fernzugriff|remote access`)},
  {id: "karten", w: 60, titel: "Bezahlen mit Gutscheinkarten",
   warum: "Keine Behörde und keine Firma lässt sich mit Gutscheincodes bezahlen. Das Geld ist sofort weg.",
   r: re(`(google ?play|apple|steam|itunes|amazon|paysafe|razer)[\\s-]*(gutschein|guthaben|geschenk|gift ?card|card|karte)\\w*`), und: /(kauf|besorg|buy|freirubbel)[^]*(code|foto|schick|send)|(code|foto|schick|send)[^]*(kauf|besorg|buy|freirubbel)/i},
  {id: "erpressung", w: 60, titel: "Erpressung mit angeblichen Aufnahmen",
   warum: "Diese Mails gehen massenhaft raus. Meist gibt es kein Video. Nicht zahlen, nicht antworten.",
   r: re(`(webcam|kamera|camera)[^]{0,200}(video|aufgenommen|aufnahme|gefilmt|recorded)|(video|aufgenommen|aufnahme|recorded)[^]{0,200}(webcam|kamera|camera)`), und: /bitcoin|btc|wallet|krypto/i},
  {id: "invest", w: 45, titel: "Verspricht sicheren oder schnellen Gewinn",
   warum: "Garantierte Renditen gibt es nicht. Prüfe den Anbieter in der Datenbank der BaFin.",
   r: re(`(garantierte?[rsn]?|sichere[rn]?|guaranteed)\\s+(\\S+\\s+)?(rendite|gewinne?|profit|returns?)|(verdoppel|verdreifach|vervielfach)\\w*[^.!?\\n]{0,40}(geld|einsatz|kapital|investition)|(geld|einsatz|kapital|investition)[^.!?\\n]{0,40}(verdoppel|verdreifach|vervielfach)\\w*|\\d+\\s?%\\s+(\\S+\\s+)?(rendite|gewinn|profit)\\s+(pro|am|per|t${A}glich|im)\\s*(tag|woche|monat|day|week)?`)},
  {id: "gewinn", w: 40, titel: "Überraschender Gewinn oder Erbschaft",
   warum: "Wer nirgends mitgemacht hat, hat auch nichts gewonnen.",
   r: re(`(sie haben|du hast|you have|you)\\s+(\\S+\\s+){0,6}(gewonnen|won)(?![a-z])|gewinnbenachrichtigung|lotterie|als gewinner|erbschaft|inheritance|ausgew${A}hlt\\s+(\\S+\\s+){0,5}(iphone|gewinn|geschenk)`)},
  {id: "job", w: 35, titel: "Leichtes Geld von zu Hause",
   warum: "Oft steckt Geldwäsche oder eine Vorkasse-Falle dahinter.",
   r: re(`(\\d{2,4}\\s?(€|euro|eur)|verdien\\w*)[^.!?\\n]{0,50}(pro tag|am tag|t${A}glich|per day)`), und: /job|arbeit|zu hause|homeoffice|teilzeit|nebenjob|work/i},
  {id: "paket", w: 30, titel: "Paket hängt fest, du sollst etwas tun",
   warum: "Prüfe die Sendungsnummer selbst in der App oder auf der Seite des Paketdienstes.",
   r: re(`(paket|sendung|lieferung|package|parcel)[^]{0,120}(nicht zugestellt|zoll|geb${U}hr|adresse\\s+(\\S+\\s+){0,3}(best${A}tig|aktualisier|unvollst|pr${U}f|korrigier)\\w*|angehalten|zur${U}ckgehalten|customs|fee|versandkosten)`)},
  {id: "sperre", w: 25, titel: "Droht mit Sperrung oder Folgen",
   warum: "Angst soll dich davon abhalten, in Ruhe nachzudenken.",
   r: re(`(gesperrt|sperrung|eingeschr${A}nkt|deaktiviert|suspended|blocked|locked)(?![a-z])|inkasso|pf${A}ndung|haftbefehl|strafanzeige|gerichtsvollzieher|rechtliche schritte`)},
  {id: "eile", w: 15, titel: "Macht Zeitdruck",
   warum: "Echte Firmen geben dir Zeit. Eile ist das wichtigste Werkzeug von Betrügern.",
   r: re(`(?<![a-z])sofort(?![a-z])|umgehend|dringend|(innerhalb|binnen)\\s+(von\\s+)?\\S+\\s+(stunden|std|minuten|tagen)|noch heute|letzte (mahnung|warnung|chance|erinnerung)|urgent|immediately|within \\d+ (hours|minutes)|so schnell wie m${O}glich`)},
  {id: "zahlen", w: 20, titel: "Du sollst Geld senden",
   warum: "Eine Überweisung lässt sich oft nicht zurückholen, besonders Echtzeit und Krypto.",
   r: re(`(echtzeit|sofort)-?\\s?${U}berweis\\w*|${U}berweis(e|en|t|ung)?(?![a-z])|western union|moneygram|bitcoin|usdt|geld (schicken|senden|leihen)|rechnung\\s+(\\S+\\s+){0,4}(bezahlen|begleichen)|(freunde und familie|friends and family)|send money`)},
  {id: "still", w: 30, titel: "Du sollst mit niemandem reden",
   warum: "Betrüger wollen verhindern, dass dich jemand warnt. Sprich gerade jetzt mit jemandem.",
   r: re(`(sag|sage|sagen|erz${A}hl|erz${A}hle|erz${A}hlen)\\s+(sie\\s+)?(\\S+\\s+){0,3}(niemand\\w*|keinem)|streng vertraulich|bleibt unter uns|don'?t tell anyone`)},
  {id: "wechsel", w: 15, titel: "Will auf einen anderen Kanal wechseln",
   warum: "Außerhalb der ursprünglichen Plattform fehlt dir deren Schutz.",
   r: re(`(schreib|melde|kontaktier|antworte|contact|message|text)\\w*[^.!?\\n]{0,40}(whats ?app|telegram|signal)(?![a-z])`)},
  {id: "anrede", w: 8, titel: "Unpersönliche Anrede",
   warum: "Deine Bank kennt deinen Namen. Allein ist das aber kein Beweis.",
   r: re(`(sehr geehrte[rs]?|lieber?|dear)\\s+(kunde|kundin|kundinnen|nutzer|user|customer|kontoinhaber)\\w*`)}
];

function abstand1(a, b) { // höchstens ein Zeichen Unterschied (oder zwei vertauscht)
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
const entzerrt = s => s.replace(/0/g, "o").replace(/[1!|]/g, "l").replace(/3/g, "e").replace(/5/g, "s").replace(/rn/g, "m").replace(/vv/g, "w");
function hauptadresse(h) { const t = h.split("."); return t.slice(ZWEITEILIG.test("." + h) ? -3 : -2).join("."); }

function markeIn(host) { // → {m, art: "name"|"tippfehler"}
  const teile = host.split(/[.-]/), ohne = host.replace(/-/g, "");
  for (const m of MARKEN) if (m.kurz ? teile.includes(m.n) : ohne.includes(m.n)) return {m, art: "name"};
  for (const m of MARKEN) {
    if (m.n.length < 6) { if (teile.some(t => t !== entzerrt(t) && entzerrt(t) === m.n)) return {m, art: "tippfehler"}; continue; }
    if (entzerrt(ohne).includes(m.n) || teile.some(t => t !== "telecom" && abstand1(t, m.n))) return {m, art: "tippfehler"};
  }
  return null;
}

function findeLinks(text) {
  const out = [], belegt = [];
  const frei = (a, b) => !belegt.some(([x, y]) => a < y && b > x);
  const nimm = (m, art, roh) => {
    const s = roh.replace(/[.,;:!?)\]}>"'“”»]+$/, ""), von = m.index, bis = von + s.length;
    if (!frei(von, bis)) return;
    belegt.push([von, bis]); out.push({art, roh: s, von, bis});
  };
  for (const m of text.matchAll(/(?:https?|hxxps?):\/\/[^\s<>"]+/gi)) nimm(m, "link", m[0]);
  for (const m of text.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) nimm(m, "mail", m[0]);
  for (const m of text.matchAll(new RegExp(`(?<![\\p{L}\\d@.-])(?:[\\p{L}\\d](?:[\\p{L}\\d-]*[\\p{L}\\d])?\\.)+(?:${ENDUNGEN})(?![\\p{L}\\d-])(?:[/?#][^\\s<>"]*)?`, "giu"))) nimm(m, "link", m[0]);
  return out.sort((a, b) => a.von - b.von);
}

function pruefeLink(l, funde) {
  const f = (id, w, titel, warum) => funde.push({id, w, titel, warum, stellen: [[l.von, l.bis]]});
  if (l.art === "mail") {
    const [name, h] = l.roh.toLowerCase().split("@"); l.host = h; l.haupt = hauptadresse(h);
    const mk = markeIn(FREEMAIL.has(l.haupt) ? name : h);
    if (ECHT.has(l.haupt)) return;
    if (mk) f("mail", mk.m.regional && !FREEMAIL.has(l.haupt) ? 20 : 50, "Absender passt nicht zur Firma", `Die Adresse enthält „${mk.m.n}“, gehört aber zu ${l.haupt}.`);
    return;
  }
  let u; const roh = /^h..ps?:/i.test(l.roh) ? l.roh.replace(/^hxxp/i, "http") : "https://" + l.roh;
  try { u = new URL(roh); } catch { f("kaputt", 20, "Ungewöhnlicher Link", "Diese Adresse ist nicht richtig aufgebaut."); return; }
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  l.host = host;
  if (u.username || u.password) f("at", 50, "Link täuscht eine andere Adresse vor", `Alles vor dem @ ist nur Tarnung. In Wahrheit führt er zu ${host}.`);
  if (/\.(apk|exe|scr|msi|bat|jar)$/i.test(u.pathname)) f("datei", 50, "Link lädt ein Programm herunter", "Installiere Apps nur aus dem offiziellen Store.");
  if (/^[\d.]+$/.test(host) || host.startsWith("[")) { l.haupt = host; f("ip", 45, "Link führt zu einer nackten Zahlen-Adresse", "Echte Firmen benutzen ihren Namen als Adresse."); return; }
  l.haupt = hauptadresse(host);
  l.echt = ECHT.has(l.haupt);
  if (l.echt) return;
  if (host.includes("xn--")) f("puny", 40, "Sonderzeichen in der Adresse", "Manche Zeichen sehen aus wie normale Buchstaben und täuschen so eine bekannte Seite vor. (Es gibt auch echte Adressen mit Umlauten.)");
  const mk = markeIn(host);
  if (mk && mk.art === "tippfehler") { l.marke = mk.m; f("tipp", 55, "Gefälschte Schreibweise einer Firma", `Die Adresse ${l.haupt} sieht aus wie „${mk.m.n}“, ist aber anders geschrieben.`); }
  else if (mk && mk.m.regional && l.haupt.replace(/-/g, "").includes(mk.m.n) && /\.de$/.test(host)) { l.marke = mk.m; f("regional", 20, "Bank-Adresse nicht eindeutig", "Regionale Banken haben viele eigene Adressen. Öffne deine Bank nur über die App oder tippe die Adresse selbst ein."); }
  else if (mk) { l.marke = mk.m; f("marke", 55, "Link benutzt einen fremden Firmennamen", `Er enthält „${mk.m.n}“, gehört aber zu ${l.haupt}. Echt wäre: ${mk.m.d[0]}.`); }
  if (KURZLINK.has(l.haupt)) f("kurz", 25, "Kurzlink versteckt das Ziel", "Du siehst nicht, wohin er führt.");
  if (BILLIG.has(host.split(".").pop())) f("endung", 15, `Auffällige Endung .${host.split(".").pop()}`, "Sie wird häufig für Betrugsseiten benutzt, aber auch von echten Anbietern.");
  if (u.protocol === "http:") f("http", 8, "Link ohne Verschlüsselung", "Gib auf Seiten ohne https nie Daten ein.");
}

function pruefe(eingabe) {
  const text = String(eingabe || "").normalize("NFC").replace(/[\u00ad\u200b\u200c\u2060\ufeff]/g, "").slice(0, 20000);
  if (!text.trim()) return {text, punkte: 0, stufe: "leer", funde: [], links: []};
  const t = lateinisch(text), funde = [];
  const links = findeLinks(text);
  links.forEach(l => pruefeLink(l, funde));

  const misch = [...text.matchAll(/[\p{L}]+/gu)].filter(m => /[a-z]/i.test(m[0]) && lateinisch(m[0]) !== m[0]);
  if (misch.length) funde.push({id: "misch", w: 40, titel: "Getarnte Buchstaben im Text", warum: "Fremde Zeichen, die wie normale aussehen, sollen Spam-Filter austricksen.", stellen: misch.map(m => [m.index, m.index + m[0].length])});

  for (const r of REGELN) {
    if (r.und && !r.und.test(t)) continue;
    const st = [];
    for (const m of t.matchAll(r.r)) {
      const a = m.index, b = a + m[0].length;
      if (links.some(l => a >= l.von && b <= l.bis)) continue; // Wörter in Adressen zählen nicht doppelt
      if (r.nein) {
        const von = Math.max(...[".", "!", "?", "\n"].map(c => t.lastIndexOf(c, a - 1))) + 1, rest = t.slice(b).search(/[.!?\n]/);
        if (NEIN.test(t.slice(von, rest < 0 ? t.length : b + rest))) continue;
      }
      st.push([a, b]);
    }
    if (st.length) funde.push({id: r.id, w: r.w, titel: r.titel, warum: r.warum, stellen: st});
  }

  // Text nennt eine Firma, aber kein Link führt zu ihr
  const web = links.filter(l => l.art === "link");
  if (web.length && !web.some(l => l.echt || l.marke)) {
    for (const m of MARKEN) {
      const x = t.match(m.t); if (!x || !x[0]) continue;
      funde.push({id: "passtnicht", w: m.regional ? 15 : 25, titel: "Link passt nicht zur genannten Firma", warum: `Im Text steht „${x[0]}“, der Link führt aber zu ${web[0].haupt || web[0].roh}.`, stellen: [[x.index, x.index + x[0].length], [web[0].von, web[0].bis]]});
      break;
    }
  }
  if (web.length && funde.some(f => ["sperre", "eile", "paket", "geheim"].includes(f.id)) && !web.every(l => l.echt))
    funde.push({id: "drucklink", w: 15, titel: "Druck und ein Link zusammen", warum: "Öffne die Seite nie über den Link, sondern über die App oder deine eigenen Lesezeichen.", stellen: [[web[0].von, web[0].bis]]});

  // Gleiche Funde zusammenfassen, stärkste zuerst
  const map = new Map();
  for (const f of funde) { const k = f.id + f.warum, v = map.get(k); if (v) v.stellen.push(...f.stellen); else map.set(k, f); }
  const liste = [...map.values()].sort((a, b) => b.w - a.w);
  const je = {}; for (const f of liste) je[f.id] = Math.max(je[f.id] || 0, f.w); // dieselbe Regel zählt nur einmal
  const punkte = Math.min(100, Object.values(je).reduce((a, b) => a + b, 0));
  return {text, punkte, stufe: punkte >= 55 ? "hoch" : punkte >= 25 ? "mittel" : "offen", funde: liste, links};
}

root.KompassSchutz = {pruefe};
if (typeof module !== "undefined") module.exports = root.KompassSchutz;
})(typeof globalThis !== "undefined" ? globalThis : this);
