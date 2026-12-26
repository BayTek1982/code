// Kompass IQ – erzeugt Bild- und Zahlenaufgaben. Jede Aufgabe:
// {art, stufe, f: Frage, bild: SVG oder "", o: [Antworten], bildAntwort: true/false, r: Nummer der richtigen, e: Erklärung}
const Z = n => Math.floor(Math.random() * n);
const wahl = a => a[Z(a.length)];
const misch = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Z(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dreh = (a, n) => a.map((_, i) => a[(i + n) % a.length]);
const fertig = (t, richtig, falsch) => { const o = misch([richtig, ...falsch]); return {...t, o, r: o.indexOf(richtig)}; };
const svg = (w, h, inhalt, name) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${name || "Figur"}">${inhalt}</svg>`;

/* ---------- Matrizen: 3×3 Felder, eines fehlt ---------- */
const FORMEN = ["kreis", "quadrat", "dreieck", "raute"], FUELL = ["leer", "halb", "voll"];
function form(art, x, y, r, fuell) {
  const a = `class="fig ${fuell}"`;
  if (art === "kreis") return `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
  if (art === "quadrat") return `<rect x="${x - r * .88}" y="${y - r * .88}" width="${r * 1.76}" height="${r * 1.76}" ${a}/>`;
  const p = art === "dreieck" ? [[0, -1], [.98, .8], [-.98, .8]] : [[0, -1.15], [.85, 0], [0, 1.15], [-.85, 0]];
  return `<polygon points="${p.map(q => (x + q[0] * r).toFixed(1) + "," + (y + q[1] * r).toFixed(1)).join(" ")}" ${a}/>`;
}
function zeichneFormen(z) { // z = [Form, Füllung, Anzahl 0–2]
  const n = z[2] + 1, r = [26, 17, 14][n - 1];
  const pos = [[[50, 50]], [[28, 50], [72, 50]], [[50, 27], [27, 71], [73, 71]]][n - 1];
  return pos.map(p => form(FORMEN[z[0]], p[0], p[1], r, FUELL[z[1]])).join("");
}
const zeichnePfeil = z => { // z = [Winkel 0–7, Punkt-Ecke 0–3]
  const e = [[14, 14], [86, 14], [86, 86], [14, 86]][z[1]];
  return `<g transform="rotate(${z[0] * 45} 50 50)"><path d="M50 78V24M34 40L50 22L66 40" class="linie"/></g>` + (e ? `<circle cx="${e[0]}" cy="${e[1]}" r="8" class="fig akz"/>` : "");
};
const STRICHE = ["M20 20H80", "M80 20V80", "M20 80H80", "M20 20V80", "M20 20L80 80", "M80 20L20 80"];
const zeichneStriche = m => STRICHE.map((d, i) => m >> i & 1 ? `<path d="${d}" class="linie"/>` : "").join("");

function matrixBild(felder, zeichne) {
  return svg(324, 324, felder.map((z, i) => `<g transform="translate(${(i % 3) * 110} ${Math.floor(i / 3) * 110})"><rect x="1" y="1" width="102" height="102" rx="10" class="feld${i === 8 ? " luecke" : ""}"/>` +
    (i === 8 ? `<text x="52" y="68" class="frage">?</text>` : `<g transform="translate(2 2)">${zeichne(z)}</g>`) + `</g>`).join(""), "Neun Felder, das letzte fehlt");
}
function matrixAufgabe(stufe, felder, zeichne, falsch, e) {
  const b = z => svg(104, 104, `<g transform="translate(2 2)">${zeichne(z)}</g>`, "Antwortfigur");
  return fertig({art: "matrizen", stufe, f: "Welche Figur gehört in das leere Feld?", bild: matrixBild(felder, zeichne), bildAntwort: true, e}, b(felder[8]), falsch.map(b));
}
function matrizen(stufe) {
  const typ = stufe === 1 ? "formen" : stufe === 2 ? wahl(["formen", "pfeil"]) : wahl(["formen", "striche", "pfeil2"]);
  if (typ === "formen") {
    // je Merkmal eine Regel: gleich / je Spalte / je Zeile / wandert schräg
    const namen = ["Form", "Füllung", "Anzahl"], aktiv = misch([0, 1, 2]).slice(0, stufe), regel = [], werte = [], text = [];
    const arten = misch(["spalte", "zeile", "schraeg"]);
    for (let m = 0; m < 3; m++) {
      const k = aktiv.indexOf(m);
      regel[m] = k < 0 ? "gleich" : stufe === 1 ? wahl(["schraeg", "spalte"]) : arten[k];
      werte[m] = misch(m === 0 ? [0, 1, 2, 3] : [0, 1, 2]).slice(0, 3);
      if (m === 2 && regel[m] !== "schraeg") werte[m] = [0, 1, 2];
      if (k >= 0) text.push(regel[m] === "spalte" ? `${namen[m]}: ist in jeder Spalte gleich.` : regel[m] === "zeile" ? `${namen[m]}: ist in jeder Zeile gleich.` : `${namen[m]}: jede Variante kommt in jeder Zeile und Spalte genau einmal vor.`);
    }
    const wert = (m, r, c) => werte[m][regel[m] === "gleich" ? 0 : regel[m] === "spalte" ? c : regel[m] === "zeile" ? r : (r + c) % 3];
    const felder = [...Array(9)].map((_, i) => [0, 1, 2].map(m => wert(m, Math.floor(i / 3), i % 3)));
    const alle = []; // falsche Antworten: zuerst solche, die der richtigen ähnlich sind
    for (const a of werte[0]) for (const b of [0, 1, 2]) for (const c of [0, 1, 2]) {
      const z = [a, b, c], d = z.filter((v, i) => v !== felder[8][i]).length;
      if (d) alle.push([d + Math.random(), z]);
    }
    return matrixAufgabe(stufe, felder, zeichneFormen, alle.sort((a, b) => a[0] - b[0]).slice(0, 5).map(a => a[1]), text.join(" "));
  }
  if (typ === "striche") {
    let g; // dritte Figur = Striche, die nur in einer der beiden ersten vorkommen
    do { const [a, b, c, d] = [0, 0, 0, 0].map(() => 1 + Z(63)); g = [a, b, a ^ b, c, d, c ^ d, a ^ c, b ^ d, a ^ b ^ c ^ d]; }
    while (g.some(v => !v) || new Set(g).size < 9 || !(g[6] & g[7]) || !(g[0] & g[1]) || !(g[3] & g[4]));
    const falsch = new Set([g[6] | g[7], g[6] & g[7]]);
    while (falsch.size < 5) { const v = g[8] ^ (1 << Z(6)); if (v) falsch.add(v); }
    return matrixAufgabe(3, g, zeichneStriche, [...falsch], "Lege in jeder Zeile die ersten zwei Figuren übereinander. Striche, die in beiden vorkommen, verschwinden. Die übrigen bilden die dritte Figur.");
  }
  const punkt = typ === "pfeil2", sp = wahl([1, 2, 3]), ze = wahl([1, 2, 3].filter(v => v !== sp)), a = Z(8), p = Z(4), ps = wahl([1, 3]);
  const felder = [...Array(9)].map((_, i) => { const r = Math.floor(i / 3), c = i % 3; return [(a + r * ze + c * sp) % 8, punkt ? (p + (r + c) * ps) % 4 : 9]; });
  const R = felder[8], falsch = [];
  if (punkt) { const v = [1, 2, 3].map(q => [R[0], (R[1] + q) % 4]); falsch.push(...misch(v).slice(0, 2), ...misch([1, 2, 6, 7, 4]).slice(0, 3).map((q, i) => [(R[0] + q) % 8, i ? R[1] : (R[1] + 1) % 4])); }
  else falsch.push(...misch([1, 2, 3, 4, 5, 6, 7]).slice(0, 5).map(q => [(R[0] + q) % 8, 9]));
  return matrixAufgabe(stufe, felder, zeichnePfeil, falsch, `Der Pfeil dreht sich in jeder Zeile von Feld zu Feld um ${sp * 45} Grad im Uhrzeigersinn.` + (punkt ? ` Der Punkt wandert dabei jedes Mal eine Ecke ${ps === 1 ? "im" : "gegen den"} Uhrzeigersinn weiter.` : ""));
}

/* ---------- Zahlenreihen ---------- */
function zahlen(stufe) {
  const n = 6; let s = [], e = "";
  const typ = wahl(stufe === 1 ? ["plus", "minus", "mal"] : stufe === 2 ? ["wachsend", "wechsel", "quadrat", "fib"] : ["zwei", "malplus", "wechselmal", "doppelt"]);
  const a = 2 + Z(8), b = 2 + Z(6);
  if (typ === "plus") { const d = 3 + Z(9); for (let i = 0; i <= n; i++) s.push(a + i * d); e = `Jedes Mal + ${d}.`; }
  if (typ === "minus") { const d = 3 + Z(6), st = 60 + Z(30); for (let i = 0; i <= n; i++) s.push(st - i * d); e = `Jedes Mal − ${d}.`; }
  if (typ === "mal") { const st = 2 + Z(4); for (let i = 0; i <= n; i++) s.push(st * 2 ** i); e = "Jedes Mal × 2."; }
  if (typ === "wachsend") { const d = 1 + Z(3); s = [a]; for (let i = 0; i < n; i++) s.push(s[i] + b + i * d); e = `Der Abstand wächst jedes Mal um ${d}: + ${b}, + ${b + d}, + ${b + 2 * d} …`; }
  if (typ === "wechsel") { const p = 6 + Z(6), m = 2 + Z(3); s = [a + 5]; for (let i = 0; i < n; i++) s.push(s[i] + (i % 2 ? -m : p)); e = `Abwechselnd + ${p} und − ${m}.`; }
  if (typ === "quadrat") { const c = Z(5), st = 1 + Z(3); for (let i = 0; i <= n; i++) s.push((i + st) ** 2 + c); e = `Quadratzahlen${c ? ` plus ${c}` : ""}: ${st}², ${st + 1}², ${st + 2}² …`; }
  if (typ === "fib") { s = [1 + Z(4), 2 + Z(5)]; for (let i = 2; i <= n; i++) s.push(s[i - 1] + s[i - 2]); e = "Jede Zahl ist die Summe der zwei Zahlen davor."; }
  if (typ === "zwei") { const p = 3 + Z(5), q = 2 + Z(4), y = 30 + Z(20); for (let i = 0; i <= n; i++) s.push(i % 2 ? y - q * (i - 1) / 2 : a + p * i / 2); e = `Zwei Reihen im Wechsel: Die 1., 3., 5. … Zahl steigt um ${p}, die 2., 4., 6. … sinkt um ${q}.`; }
  if (typ === "malplus") { const c = wahl([-1, 1, 2, 3]); s = [3 + Z(4)]; for (let i = 0; i < n; i++) s.push(s[i] * 2 + c); e = `Jedes Mal × 2, dann ${c < 0 ? "− 1" : "+ " + c}.`; }
  if (typ === "wechselmal") { const c = 2 + Z(5); s = [1 + Z(4)]; for (let i = 0; i < n; i++) s.push(i % 2 ? s[i] * 2 : s[i] + c); e = `Abwechselnd + ${c} und × 2.`; }
  if (typ === "doppelt") { const d = 1 + Z(3); s = [a]; for (let i = 0; i < n; i++) s.push(s[i] + d * 2 ** i); e = `Der Abstand verdoppelt sich jedes Mal: + ${d}, + ${d * 2}, + ${d * 4} …`; }
  const r = s[n], dl = s[n] - s[n - 1], falsch = new Set();
  for (const v of misch([r + 1, r - 1, r + 2, r - 2, r + 10, r - 10, s[n - 1] + (s[n - 1] - s[n - 2]), r + Math.sign(dl) * 3])) if (v !== r && v > 0 && falsch.size < 4) falsch.add(v);
  return fertig({art: "zahlen", stufe, f: "Welche Zahl kommt als Nächstes?", bild: "", reihe: s.slice(0, n), bildAntwort: false, e}, String(r), [...falsch].map(String));
}

/* ---------- Räumlich: drehen/spiegeln und Papier falten ---------- */
const TEILE = [
  [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1]],
  [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [1, 3], [2, 3]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 2]], [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [2, 2]]];
function teilBild(t, grad, spiegel) {
  const xs = t.map(p => p[0]), ys = t.map(p => p[1]), mx = (Math.max(...xs) + 1) / 2, my = (Math.max(...ys) + 1) / 2, g = 17;
  return svg(104, 104, `<g transform="translate(52 52) rotate(${grad}) scale(${spiegel ? -1 : 1} 1)">` + t.map(p => `<rect x="${(p[0] - mx) * g}" y="${(p[1] - my) * g}" width="${g}" height="${g}" class="fig voll kante"/>`).join("") + "</g>");
}
function raum(stufe) {
  if (stufe !== 2 && Math.random() < .6 || stufe === 2 && Math.random() < .5) {
    const t = wahl(stufe === 1 ? TEILE.slice(1, 3) : stufe === 2 ? TEILE.slice(0, 3) : TEILE.slice(3)), w = stufe === 1 ? [90, 180, 270] : [45, 90, 135, 180, 225, 270, 315];
    const start = 0, falschW = misch([0, ...w]).slice(0, 3);
    return fertig({art: "raum", stufe, f: "Welche Figur ist genau dieselbe, nur gedreht? Die anderen sind gespiegelt.", bild: teilBild(t, start, false), klein: true, bildAntwort: true,
      e: "Drehe die Figur im Kopf wie auf dem Tisch. Müsstest du sie umklappen, damit sie passt, ist sie gespiegelt und falsch."}, teilBild(t, wahl(w), false), falschW.map(x => teilBild(t, x, true)));
  }
  // Papier 4×4: rechte Hälfte nach links, ab Stufe 2 auch untere Hälfte nach oben, dann Löcher
  const zwei = stufe > 1, hoehe = zwei ? 2 : 4, anzahl = stufe === 3 ? 2 : 1;
  const zellen = misch([...Array(2 * hoehe)].map((_, i) => [i % 2, Math.floor(i / 2)])).slice(0, anzahl);
  const auf = f => [...new Set(zellen.flatMap(f).map(p => p[0] + p[1] * 4))].sort((a, b) => a - b).join();
  const richtig = auf(([x, y]) => zwei ? [[x, y], [3 - x, y], [x, 3 - y], [3 - x, 3 - y]] : [[x, y], [3 - x, y]]);
  const kand = zwei ? [
    auf(([x, y]) => [[x, y], [x + 2, y], [x, y + 2], [x + 2, y + 2]]), auf(([x, y]) => [[x, y], [3 - x, y], [x, y + 2], [3 - x, y + 2]]),
    auf(([x, y]) => [[x, y], [x + 2, y], [x, 3 - y], [x + 2, 3 - y]]), auf(([x, y]) => [[x, y], [3 - x, 3 - y]]), auf(([x, y]) => [[x, y], [3 - x, y]])]
    : [auf(([x, y]) => [[x, y], [x + 2, y]]), auf(([x, y]) => [[x, y], [3 - x, 3 - y]]), auf(([x, y]) => [[x, y], [x, 3 - y]]), auf(([x, y]) => [[1 - x, y], [2 + x, y]])];
  const falsch = misch([...new Set(kand)].filter(k => k !== richtig)).slice(0, 3);
  const blatt = l => svg(104, 104, `<rect x="6" y="6" width="92" height="92" class="papier"/><path d="M52 6V98${zwei ? "M6 52H98" : ""}" class="falz"/>` + l.split(",").map(i => `<circle cx="${17.5 + (i % 4) * 23}" cy="${17.5 + Math.floor(i / 4) * 23}" r="6.5" class="loch"/>`).join(""), "Aufgefaltetes Papier");
  const schritt = (x, inh) => `<g transform="translate(${x} 0)">${inh}</g>`, pf = x => `<path d="M${x} 52h16m-6-6l6 6l-6 6" class="pfeilchen"/>`, hell = `<rect x="6" y="6" width="92" height="92" class="falz"/>`;
  const teile = [`${hell}<rect x="6" y="6" width="46" height="92" class="papier"/><path d="M86 52H64m7-7l-7 7l7 7" class="pfeilchen"/>`];
  if (zwei) teile.push(`${hell}<rect x="6" y="6" width="46" height="46" class="papier"/><path d="M29 86V64m-7 7l7-7l7 7" class="pfeilchen"/>`);
  teile.push(`${hell}<rect x="6" y="6" width="46" height="${zwei ? 46 : 92}" class="papier"/>` + zellen.map(p => `<circle cx="${17.5 + p[0] * 23}" cy="${17.5 + p[1] * 23}" r="6.5" class="loch"/>`).join(""));
  const breit = teile.length * 134 - 30;
  return fertig({art: "raum", stufe, f: `Ein Blatt Papier wird ${zwei ? "zweimal" : "einmal"} gefaltet und dann gelocht. Wie sieht es aufgefaltet aus?`, bildAntwort: true,
    bild: svg(breit, 104, teile.map((t, i) => schritt(i * 134, t) + (i ? pf(i * 134 - 23) : "")).join(""), "Papier falten und lochen"),
    e: "Jedes Loch geht durch alle Lagen. Beim Auffalten erscheint es an jeder Faltlinie gespiegelt."}, blatt(richtig), falsch.map(blatt));
}

/* ---------- Test und Übung zusammenstellen ---------- */
const ausBank = (art, q) => fertig({art, stufe: q.stufe, f: q.f, bild: "", bildAntwort: false, e: q.e}, q.r, q.x);
function bankZug(art, stufen) {
  const bank = {sprache: SPRACHE, logik: LOGIK}[art], weg = new Set();
  return stufen.map(s => { const q = wahl(bank.filter(x => x.stufe === s && !weg.has(x))); weg.add(q); return ausBank(art, q); });
}
const PLAN = {matrizen: [1, 1, 2, 2, 2, 3, 3, 3], zahlen: [1, 1, 2, 2, 3, 3, 3], raum: [1, 2, 2, 3, 3], sprache: [1, 2, 2, 3, 3], logik: [1, 2, 2, 3, 3]};
const BAUER = {matrizen, zahlen, raum};
const reiheVon = (art, stufen) => BAUER[art] ? stufen.map(s => BAUER[art](s)) : bankZug(art, stufen);
const neuerTest = () => Object.keys(PLAN).flatMap(a => reiheVon(a, PLAN[a])).map((q, i) => [q.stufe + i / 1000, q]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
const neueUebung = art => reiheVon(art, [1, 1, 1, 2, 2, 2, 2, 3, 3, 3]);
if (typeof module !== "undefined") module.exports = {matrizen, zahlen, raum, neuerTest, neueUebung};
