{
const $ = s => document.querySelector(s), el = {h: $("#haupt"), b: $("#blatt"), s: $("#spiel"), m: $("#meld")};
const KEY = "kompass-calisthenics-v1";
const START = {alter: "20", st: 1, stange: false, barren: false, ton: true, thema: "dunkel", art: "basis", streetok: false, kg: {}, ab: {}, log: [], lauf: null};
let D = {...START}, tab = "training", filter = "", speicherOk = true;
const zahl = (v, a, b, s) => Number.isFinite(+v) && v !== null ? Math.min(b, Math.max(a, Math.round(+v))) : s;
// Geladene oder eingefügte Daten prüfen: nur Bekanntes übernehmen
function pruefe(x){
  const d = {...START, kg: {}, ab: {}, log: []};
  if(!x || typeof x !== "object") return d;
  if(ALTER.some(a => a.id === x.alter)) d.alter = x.alter;
  d.st = zahl(x.st, 0, 2, 1); d.stange = !!x.stange; d.barren = !!x.barren; d.ton = x.ton !== false;
  if(["dunkel", "hell", "auto"].includes(x.thema)) d.thema = x.thema;
  if(Object.hasOwn(ARTEN, x.art)) d.art = x.art;
  d.streetok = x.streetok === true;
  for(const k of ["klimmkg", "dipkg"]) if(x.kg && Number.isFinite(x.kg[k])) d.kg[k] = Math.min(150, Math.max(0, x.kg[k]));
  for(const l in LEITER) for(const k of [l, "e." + l]) if(x.ab && Number.isFinite(x.ab[k])) d.ab[k] = zahl(x.ab[k], -6, 6, 0);
  if(Array.isArray(x.log)) d.log = x.log.filter(e => e && Number.isFinite(e.ts) && e.ts > 0 && e.ts < 8e15 && Object.hasOwn(TRAINING, e.w)).map(e => ({ts: e.ts, w: e.w, min: zahl(e.min, 0, 999, 0),
    s: (Array.isArray(e.s) ? e.s : []).filter(s => Array.isArray(s) && Object.hasOwn(U, s[0])).map(s => [s[0], Math.max(0, Math.round((+s[1] || 0) * 10) / 10), ...(+s[2] > 0 ? [+s[2]] : [])])}));
  const l = x.lauf;
  if(l && Object.hasOwn(TRAINING, l.w) && Array.isArray(l.p) && l.p[l.i] && l.p.every(p => p && Object.hasOwn(U, p.u)) && Array.isArray(l.s)) d.lauf = l;
  return d;
}
try{ D = pruefe(JSON.parse(localStorage.getItem(KEY))); }catch(e){}
function sichern(){ try{ localStorage.setItem(KEY, JSON.stringify(D)); speicherOk = true; }catch(e){ speicherOk = false; } }

/* ---------- Plan berechnen ---------- */
const A = () => ALTER.find(a => a.id === D.alter);
// Schlüssel "e.druck": leichtere Stufe für Ausdauer und Drills, wird getrennt gemerkt
const leiter = k => LEITER[k.replace("e.", "")];
function basis(k){
  const e = k.startsWith("e."), l = k.replace("e.", ""), n = LEITER[l][1].length, r = A().st[D.st] / 6 * (n - 1);
  if(l in DECKEL) return Math.min(DECKEL[l], Math.floor(r));
  return e && n > 3 ? Math.min(l === "stange" ? 2 : 3, Math.max(0, Math.round(r) - 1)) : Math.round(r);
}
const stufe = k => Math.min(leiter(k)[1].length - 1, Math.max(0, basis(k) + (D.ab[k] || 0)));
function setzeStufe(k, d){ D.ab[k] = Math.min(leiter(k)[1].length - 1, Math.max(0, stufe(k) + d)) - basis(k); sichern(); }
function leitern(w){
  return TRAINING[w].l.map(x => {
    const [k, ab] = x.split(":"); if(ab && A().ab < +ab) return null;
    return k === "z" ? (D.stange ? "stange" : "zug") : k === "d" ? (D.barren ? "barren" : null) : k === "h" ? (D.stange ? "hang" : "seite") : k === "f" ? (D.stange ? "lever" : null) : k;
  }).filter(Boolean);
}
// Sprünge ab 50 weglassen
const uebung = k => { let s = stufe(k); if(k.endsWith("puls") && A().ab >= 50) s = Math.min(s, 1); return leiter(k)[1][s]; };
const runden = w => { const t = TRAINING[w], alt = A().ab >= 50; return t.drill ? [1, 2, 3][D.st] - (alt && D.st === 2 ? 1 : 0) : t.amrap ? [2, 3, 4][D.st] - (alt && D.st ? 1 : 0) : 1; };
const arbeit = () => [30, 40, 45][D.st], kurz = () => [30, 20, 15][D.st] + (A().ab >= 50 ? 10 : 0), TAKT = 4, drillWdh = () => [6, 8, 10][D.st];
const kgWdh = leicht => A().ab >= 50 || leicht ? [6, 8] : [[6, 8], [5, 6], [3, 5]][D.st];
const kgText = v => v.toLocaleString("de-DE") + " kg";
function posten(w){
  const t = TRAINING[w], a = A();
  if(t.mob) return [...BEWEGLICH, ...(a.ab >= 50 ? [uebung("balance")] : [])].map(u => ({u, n: 1}));
  if(t.test) return t.l.filter(u => u !== "klimmhang" || D.stange).map(u => ({u, n: 1}));
  if(t.drill) return t.l.map(x => {
    if(x === "K") return D.stange ? {u: a.st[D.st] >= 2 ? "klimmhang" : "hangfuss"} : null;
    if(x.startsWith("L:")){ const k = "e." + x.slice(2); return {k, u: uebung(k)}; }
    const [u, alt] = x.split("|"); return {u: alt && a.ab >= 50 ? alt : u};
  }).filter(Boolean).map(x => ({...x, n: runden(w)}));
  if(t.amrap) return leitern(w).map(k => ({k: "e." + k, u: uebung("e." + k), n: runden(w)}));
  if(t.art === "street") return t.l.map(x => { const leicht = x.endsWith("*"), u = x.replace("*", ""); return LEITER[u] ? {k: u, u: uebung(u), n: Math.min(3, a.sa[D.st])} : {u, n: leicht ? 3 : a.sa[D.st] + 1, leicht, w: kgWdh(leicht), kg: Math.floor((D.kg[u] || 0) * (leicht ? .7 : 1) / 1.25) * 1.25}; });
  return leitern(w).map(k => ({k, u: uebung(k), n: t.zirkel ? [2, 2, 3][D.st] : a.sa[D.st] + (t.halt && ["lever", "planche", "stand"].includes(k) ? 1 : 0)}));
}
const zeitText = s => s < 100 ? s.toLocaleString("de-DE", {maximumFractionDigits: 1}) + " s" : Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") + " min";
const ziel = u => { const e = U[u]; return e[3] === "z" ? "unter " + zeitText(e[1]) : `${e[1]}–${e[2]}${e[3] === "s" ? " s" : ""}`; };
function schritte(w){
  const t = TRAINING[w], a = A(), po = posten(w), p = [];
  const satz = (u, i, n) => { const e = U[u], x = po.find(y => y.u === u) || {}, s = {a: "satz", u, i, n, k: x.k};
    if(t.amrap) p.push({...s, sek: arbeit(), frei: 1, auto: 1});
    else if(t.drill && e[3] === "w") p.push({...s, sek: drillWdh() * TAKT, takt: TAKT, auto: 1});
    else if(x.w) p.push({...s, kg: x.kg, leicht: x.leicht, w: x.w});
    else{ if(t.drill) Object.assign(s, {sek: u === "klimmhang" ? [5, 8, 12][D.st] : e[1], auto: 1}); e[3] === "s" && e[4] ? p.push({...s, se: "Seite 1"}, {...s, se: "Seite 2"}) : p.push(s); } };
  if(t.mob){ po.forEach(x => satz(x.u, 1, 1)); return p; }
  const kreis = t.zirkel || t.drill || t.amrap;
  const warm = ["marsch", "arme", "huefte", a.ab >= 50 ? "stuhl" : "hocke", "gelenk", "vierfuss"], sek = Math.round((t.zirkel ? Math.min(3, a.warm) : t.drill ? Math.min(6, a.warm) : a.warm) * 60 / warm.length / 5) * 5;
  warm.forEach(u => p.push({a: "warm", u, sek}));
  if(t.test){ po.forEach((x, i) => { if(i) p.push({a: "pause", u: x.u, sek: 300}); p.push({a: "stopp", u: x.u}); }); return p; }
  const pa = t.zirkel ? Math.round(a.pa[D.st] / 3 / 5) * 5 : t.drill || t.amrap ? kurz() : a.pa[D.st] + (t.halt ? 30 : t.art === "street" ? 60 : 0);
  const folge = [];
  if(kreis) for(let r = 1; r <= po[0].n; r++) po.forEach(x => folge.push([x.u, r, x.n]));
  else po.forEach(x => { for(let r = 1; r <= x.n; r++) folge.push([x.u, r, x.n]); });
  folge.forEach((f, i) => { satz(...f); const f2 = folge[i + 1]; if(f2) p.push({a: "pause", u: f2[0], sek: (t.drill || t.amrap) && f2[1] > f[1] ? Math.max(60, pa * 2) : pa}); });
  return p;
}
const dauer = w => Math.max(1, Math.round(schritte(w).reduce((s, p) => { const e = U[p.u]; return s + (p.a === "stopp" ? {sprint: 75, klimmhang: 30, lauf: 360}[p.u] : p.sek || (e[3] === "s" ? e[1] + 8 : e[1] * 3.5 * (e[4] ? 2 : 1) + 8)); }, 0) / 60));

/* ---------- Woche ---------- */
const tagKey = t => { const d = new Date(t); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); };
const montag = (t, plus = 0) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7 + plus * 7); };
const WT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const TAGE = {2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5]};
function woche(){
  const a = A(), n = a.ta[D.st], r = Array(7).fill(null);
  const plan = {2: [[0, "a"], [3, "b"]], 3: [[0, "a"], [2, "b"], [4, D.st ? "a" : "q"]], 4: [[0, "o"], [1, "u"], [3, "o"], [4, "u"]], 5: [[0, "o"], [1, "u"], [2, "s"], [4, "o"], [5, "u"]]}[n];
  const f = FOLGE[D.art];
  (f ? TAGE[Math.min(n, f.length)].map((t, i) => [t, f[i]]) : plan).forEach(([t, w]) => r[t] = w);
  if(a.ab >= 35) r[6] = "m";
  if(a.ab >= 50 && !r[n === 2 ? 1 : 5]) r[n === 2 ? 1 : 5] = "m";
  return r;
}
function empfohlen(){
  const w = woche(), h = (new Date().getDay() + 6) % 7, heute = tagKey(Date.now()), fertig = D.log.some(e => tagKey(e.ts) === heute);
  for(let i = fertig ? 1 : 0; i < 8; i++){ const t = (h + i) % 7; if(w[t]) return {w: w[t], wann: i === 0 ? "Heute dran" : i === 1 ? "Morgen dran" : "Nächstes Training: " + WT[t]}; }
}

/* ---------- Figur ---------- */
function gelenk(a, b, l, v){ // mittleres Gelenk aus zwei gleich langen Knochen
  let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || .01; dx /= d; dy /= d;
  const q = Math.min(d, 2 * l) / 2, h = Math.sqrt(Math.max(0, l * l - q * q));
  return [[a[0] + dx * q - dy * h * v, a[1] + dy * q + dx * h * v], d > 2 * l ? [a[0] + dx * 2 * l, a[1] + dy * 2 * l] : b];
}
const mix = (a, b, t) => a + (b - a) * t, mixP = (a, b, t) => a && b ? [mix(a[0], b[0], t), mix(a[1], b[1], t)] : a;
const r1 = p => p.map(v => v.toFixed(1)).join(" ");
function koerper(u, t){
  const a = U[u][8], b = U[u][9], x = mix(a.x, b.x, t), y = mix(a.y, b.y, t), w = mix(a.w, b.w, t), hu = [x, y], sch = cs(x, y, 36, w), ko = a.n == null ? cs(x, y, 50, w) : cs(...sch, 14, a.n);
  const glied = (von, ziel, l, v) => { const [m, e] = gelenk(von, ziel, l, v); return `M${r1(von)}L${r1(m)}L${r1(e)}`; };
  const vA = a.A || 1, vL = a.L || -1, h = mixP(a.h, b.h, t), f = mixP(a.f, b.f, t), h2 = mixP(a.h2, b.h2, t), f2 = mixP(a.f2, b.f2, t), sp = mixP(a.t, b.t, t);
  return (h2 ? `<path class="k f" d="${glied(sch, h2, 17, vA)}"/>` : "") + (f2 ? `<path class="k f" d="${glied(hu, f2, 25, vL)}"/>` : "")
    + `<path class="k" d="${glied(hu, f, 25, vL)}${sp ? "L" + r1(sp) : ""}"/><path class="k t" d="M${r1(hu)}L${r1(sch)}"/><circle class="kopf2" cx="${ko[0].toFixed(1)}" cy="${ko[1].toFixed(1)}" r="8"/>`
    + (a.kg ? `<path class="s" d="M${r1(hu)}v17"/><circle cx="${x.toFixed(1)}" cy="${(y + 22).toFixed(1)}" r="9" fill="var(--mut)" stroke="var(--card)" stroke-width="2"/>` : "") + (a.tuch ? `<path class="s" d="M${r1(h)}L${r1(f)}"/>` : "") + `<path class="k" d="${glied(sch, h, 17, vA)}"/>`;
}
function geraet([a, x, y, b]){
  return {wand: () => `<path class="g" d="M${x + (x > 100 ? 3 : -3)} 4V127"/>`, pfosten: () => `<path class="s" d="M${x} 20V126"/>`,
    kiste: () => `<rect class="g" x="${x}" y="${y + 3}" width="${b}" height="${124 - y}" rx="2"/>`,
    stuhl: () => `<path class="s" d="M${x} ${y - 36}V126M${x} ${y + 3}H${x + 28}V126"/>`,
    stange: () => `<path class="s" d="M${x - 62} 126V${y}H${x + 62}V126" opacity=".45"/><circle cx="${x}" cy="${y}" r="5" fill="var(--mut)"/>`,
    barren: () => `<path class="s" d="M${x - 42} 126V${y + 3}H${x + 42}V126" opacity=".6"/>`,
    klemme: () => `<path class="s" d="M${x - 14} 126V${y}H${x + 6}"/>`}[a]();
}
const figur = (u, t = .6, lebt) => `<svg class="fig" viewBox="0 0 200 134" role="img" aria-label="Bild: ${U[u][0]}"${lebt ? ` data-lebt="${u}"` : ""}><path class="g" d="M8 129H192"/>${U[u][10].map(geraet).join("")}<g>${koerper(u, t)}</g></svg>`;
const ruhig = matchMedia("(prefers-reduced-motion:reduce)");
function bewege(z){
  if(!ruhig.matches) for(const s of document.querySelectorAll("[data-lebt]")) if(s.offsetParent || s.getClientRects().length){ const u = s.dataset.lebt, d = U[u][3] === "s" ? 2600 : 3200; s.lastElementChild.innerHTML = koerper(u, .5 - .5 * Math.cos(z / d * 2 * Math.PI)); }
  requestAnimationFrame(bewege);
}

/* ---------- Seiten ---------- */
const knopf = (akt, wert, text, an) => `<button data-a="${akt}" data-v="${wert}" aria-pressed="${!!an}">${text}</button>`;
const zeileU = (u, rechts, akt = "zeig") => `<button class="zeile" data-a="${akt}" data-v="${u}">${figur(u)}<span><b>${U[u][0]}</b><small>${U[u][5]}</small></span><i>${rechts}</i></button>`;
function seiteTraining(){
  const a = A(), e = empfohlen(), w = woche(), h = (new Date().getDay() + 6) % 7, mo = montag(Date.now()), l = D.lauf;
  const erledigt = WT.map((_, i) => { const d = new Date(mo); d.setDate(d.getDate() + i); return D.log.some(x => tagKey(x.ts) === tagKey(d)); });
  const t = TRAINING[l ? l.w : e.w], gesperrt = D.art === "street" && !(D.streetok && D.stange && D.barren);
  const held = `<section class="held"><div class="bild">${figur(l ? l.p[l.i].u : posten(e.w)[0].u, 0, 1)}</div><div class="tx"><div><small>${l ? "Angefangenes Training" : e.wann}</small><h2>${t.n}</h2><p>${l ? `Schritt ${l.i + 1} von ${l.p.length}` : `${t.t}, etwa ${dauer(e.w)} Minuten`}</p></div>
  ${l ? `<button class="los" data-a="weiter">Weitermachen</button><button class="neben" data-a="verwerfen">Verwerfen</button>` : `<button class="los" data-a="vorschau" data-v="${e.w}">Training ansehen</button>`}</div></section>`;
  const tage = w.filter(x => x && x !== "m").length, rest = [`3–4`, `2`, `1`][D.st];
  const werte = {basis: [[a.sa[D.st], "Sätze je Übung"], [a.pa[D.st] + " s", "Pause"], [a.warm + " min", "Aufwärmen"], [rest, "Wdh. übrig lassen"]],
    military: [[runden("da"), runden("da") === 1 ? "Runde" : "Runden"], [drillWdh(), "Wdh. im Takt"], [kurz() + " s", "Pause"], [Math.min(6, a.warm) + " min", "Aufwärmen"]],
    ausdauer: [[runden("ea"), "Runden"], [arbeit() + " s", "Arbeit"], [kurz() + " s", "Pause"], [a.warm + " min", "Aufwärmen"]],
    statics: [[a.sa[D.st] + 1, "Sätze je Haltefigur"], [a.pa[D.st] + 30 + " s", "Pause"], [a.warm + " min", "Aufwärmen"]],
    street: [[a.sa[D.st] + 1, "schwere Sätze"], [kgWdh().join("–"), "Wiederholungen"], [a.pa[D.st] + 60 + " s", "Pause"], [a.warm + " min", "Aufwärmen"]]}[D.art];
  return `<p class="feld">Welche Trainingsart?</p><div class="reihe" id="rArt">${Object.entries(ARTEN).map(([k, x]) => knopf("art", k, x.n, k === D.art)).join("")}</div><p class="hin" style="margin:0 0 14px">${ARTEN[D.art].t}</p>
  <div class="zwei"><div><p class="feld">Wie alt bist du?</p><div class="reihe" id="rAlter">${ALTER.map(x => knopf("alter", x.id, x.n, x.id === D.alter)).join("")}</div></div>
  <div><p class="feld">Wie stark willst du trainieren?</p><div class="reihe">${STAERKE.map((s, i) => knopf("st", i, s[0], i === D.st)).join("")}</div></div></div>
  <p class="feld">Was hast du zur Verfügung? Ohne Auswahl trainierst du ohne Geräte.</p><div class="reihe">${knopf("geraet", "stange", "Klimmzugstange", D.stange)}${knopf("geraet", "barren", "Barren", D.barren)}</div>
  ${gesperrt ? `${l ? held : ""}<section class="leer" style="margin-top:12px"><h2 style="margin-top:0">Erst freischalten</h2><p>Zusatzgewicht belastet Schultern, Ellbogen und Rücken stark. Darum brauchst du:</p><ul style="padding-left:20px;margin:10px 0"><li>${D.stange && D.barren ? "✓ " : ""}Klimmzugstange und Barren (oben auswählen), dazu einen Dip-Gürtel</li><li>mindestens 18 Jahre</li><li>8 saubere Klimmzüge und 10 saubere Dips ohne Gewicht</li></ul>
    ${D.streetok ? `<p>✓ Alter und Grundkraft bestätigt</p>` : `<button class="los" data-a="streetok" style="width:100%">Ich bin 18 oder älter und schaffe das</button>`}</section>` : `${held}
  <div class="werte"><div><b>${tage}×</b><small>pro Woche</small></div>${werte.map(([b, s]) => `<div><b>${b}</b><small>${s}</small></div>`).join("")}</div>
  <p class="hin">${a.t}</p>
  <h2>Deine Woche</h2><div class="woche">${w.map((x, i) => x || erledigt[i] ? `<button class="an${i === h ? " heute" : ""}" data-a="vorschau" data-v="${x || D.log.filter(y => tagKey(y.ts) === tagKey(new Date(+mo).setDate(mo.getDate() + i))).pop().w}" aria-label="${WT[i]}: ${x ? TRAINING[x].n : "Training"}${erledigt[i] ? ", erledigt" : ""}"><span>${WT[i]}</span><b>${erledigt[i] ? "✓" : TRAINING[x].k}</b></button>` : `<div${i === h ? ' class="heute"' : ""}><span>${WT[i]}</span><span>frei</span></div>`).join("")}</div>
  <h2>Trainings: ${ARTEN[D.art].n}</h2><div class="liste gitter">${Object.entries(TRAINING).filter(([k, t]) => (t.art || "basis") === D.art || k === "m").map(([k, t]) => `<button class="zeile" data-a="vorschau" data-v="${k}">${figur(posten(k)[0].u)}<span><b>${t.n}${t.mob ? "" : ` (${t.k})`}</b><small>${t.t}</small></span><i>${dauer(k)} min</i></button>`).join("")}</div>`}
  <p class="hin">Das Alter ist nur ein Startpunkt, deine Fitness zählt mehr. Bei Vorerkrankungen, oder wenn du lange keinen Sport gemacht hast, frag vorher deine Ärztin oder deinen Arzt. Bei Schmerzen in der Brust, Schwindel oder Atemnot sofort aufhören; halten die Beschwerden an: 112.</p>`;
}
function seiteUebungen(){
  const f = filter.trim().toLowerCase(), gr = [...Object.values(LEITER), ...GRUPPEN, ["Aufwärmen und Beweglichkeit", BEWEGLICH]];
  const html = gr.map(([n, l]) => { const t = l.filter(u => !f || (n + U[u][0] + U[u][5]).toLowerCase().includes(f)); return t.length ? `<h2>${n}</h2><div class="liste gitter">${t.map(u => zeileU(u, ziel(u))).join("")}</div>` : ""; }).join("");
  return html || `<p class="leer">Keine Übung gefunden. Versuch es mit „Brust“, „Beine“ oder „Gleichgewicht“.</p>`;
}
function seiteFortschritt(){
  if(!D.log.length) return `<h2>Dein Fortschritt</h2><div class="leer"><p>Nach deinem ersten Training siehst du hier deine Wochen, Bestwerte und alle Einheiten.</p><div class="knoepfe"><button class="los" data-a="tab" data-v="training">Training aussuchen</button></div></div>${sicherung()}`;
  const wo = [...Array(8)].map((_, i) => { const a = montag(Date.now(), i - 7), b = montag(Date.now(), i - 6); return {a, n: D.log.filter(e => e.ts >= +a && e.ts < +b).length}; }), max = Math.max(1, ...wo.map(x => x.n));
  let serie = 0; for(let i = 0; i < 520; i++){ const a = +montag(Date.now(), -i), b = +montag(Date.now(), 1 - i); if(D.log.some(e => e.ts >= a && e.ts < b)) serie++; else if(i) break; }
  const best = {}; D.log.forEach(e => e.s.forEach(([u, r, kg = 0]) => { const b = best[u]; if(r > 0 && (!b || (U[u][3] === "z" ? r < b[0] : kg > b[1] || kg === b[1] && r > b[0]))) best[u] = [r, kg]; }));
  const bestText = u => { const [r, kg] = best[u], e = U[u][3]; return e === "w" ? (kg ? `${r} × ${kgText(kg)}` : r + "×") : zeitText(r); };
  return `<h2>Dein Fortschritt</h2><div class="werte"><div><b>${D.log.length}</b><small>Trainings</small></div><div><b>${serie}</b><small>${serie === 1 ? "Woche" : "Wochen"} in Folge</small></div><div><b>${D.log.reduce((s, e) => s + e.min, 0)}</b><small>Minuten gesamt</small></div></div>
  <h2>Trainings pro Woche</h2><div class="saeulen">${wo.map(x => `<div><b>${x.n}</b><i style="height:${x.n / max * 70}%"></i><span>${x.a.getDate()}.${x.a.getMonth() + 1}.</span></div>`).join("")}</div>
  ${Object.keys(best).length ? `<h2>Bestwerte</h2><div class="liste gitter">${Object.keys(U).filter(u => best[u]).map(u => zeileU(u, bestText(u))).join("")}</div>` : ""}
  <h2>Alle Einheiten</h2><div class="liste">${D.log.map((e, i) => [e, i]).sort((a, b) => b[0].ts - a[0].ts).map(([e, i]) => `<div class="zeile"><span><b>${TRAINING[e.w].n}</b><small>${new Date(e.ts).toLocaleDateString("de-DE", {weekday: "short", day: "numeric", month: "long", year: "numeric"})}, ${e.min} min, ${e.s.length} Sätze</small></span><button class="neben" data-a="loesch" data-v="${i}">Löschen</button></div>`).join("")}</div>${sicherung()}`;
}
const sicherung = () => `<h2>Sicherung</h2><p class="hin" style="margin:0 0 10px">Alles liegt nur in diesem Browser. Kopiere den Text in eine Notiz, um ihn auf einem anderen Gerät einzufügen. Einfügen ersetzt den jetzigen Stand.</p>
  <textarea id="sicher" rows="3" aria-label="Sicherungstext" placeholder="Sicherungstext hier einfügen"></textarea><div class="knoepfe" style="margin-top:0"><button class="neben" data-a="kopieren">Sicherung kopieren</button><button class="neben" data-a="einspielen">Einfügen und ersetzen</button></div>`;
function zeige(){
  const sc = $("#rAlter")?.scrollLeft, sa = $("#rArt")?.scrollLeft;
  document.querySelectorAll(".tabs button").forEach(b => b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if(tab === "uebungen"){ el.h.innerHTML = `<input type="search" id="suche" placeholder="Übung oder Muskel suchen" aria-label="Übung suchen"><div id="treffer">${seiteUebungen()}</div>`; $("#suche").value = filter; }
  else el.h.innerHTML = tab === "training" ? seiteTraining() : seiteFortschritt();
  for(const [r, alt] of [[$("#rAlter"), sc], [$("#rArt"), sa]]) if(r){ if(alt != null) r.scrollLeft = alt; else { const b = r.querySelector("[aria-pressed=true]"); r.scrollLeft = b.offsetLeft - r.offsetLeft - 90; } }
  $("#ton").textContent = D.ton ? "Ton an" : "Ton aus"; $("#thema").textContent = {dunkel: "☾ Dunkel", hell: "☀ Hell", auto: "◐ Auto"}[D.thema];
}
const hellSys = matchMedia("(prefers-color-scheme:light)");
function thema(){ const h = D.thema === "hell" || D.thema === "auto" && hellSys.matches; document.documentElement.classList.toggle("hell", h); $("meta[name=theme-color]").content = h ? "#f4f6f9" : "#0a0d12"; }
hellSys.addEventListener("change", thema);

/* ---------- Blatt: Übung und Trainingsvorschau ---------- */
let blatt = null;
function oeffne(art, v, von){ blatt = {art, v, von}; malBlatt(); el.b.hidden = false; el.b.scrollTop = 0; document.body.style.overflow = "hidden"; el.b.querySelector("button").focus({preventScroll: true}); }
function schliesse(){ if(blatt?.von){ const v = blatt.von; oeffne(v.art, v.v, v.von); return; } blatt = null; el.b.hidden = true; document.body.style.overflow = ""; }
const leiterVon = u => Object.keys(LEITER).find(k => LEITER[k][1].includes(u));
function malBlatt(){
  const zu = `<div class="leiste"><button class="neben" data-a="zu">Zurück</button><span></span></div>`;
  if(blatt.art === "u"){
    const u = blatt.v, e = U[u], k = leiterVon(u), l = k && LEITER[k][1], i = l && l.indexOf(u);
    el.b.innerHTML = `<div class="in">${zu}<div class="gross">${figur(u, 0, 1)}</div><h2>${e[0]}</h2><p><small>${e[5]}</small></p><p>${e[3] === "z" ? "Ziel: " + ziel(u) : `${e[1]}–${e[2]} ${e[3] === "s" ? "Sekunden" : "Wiederholungen"}`}${e[4] ? " je Seite" : ""}</p>
    <h3>So geht’s</h3><ul>${e[6].map(x => `<li>${x}</li>`).join("")}</ul><h3>Häufiger Fehler</h3><p>${e[7]}</p>
    ${l ? `<h3>Stufe ${i + 1} von ${l.length}: ${LEITER[k][0]}</h3><div class="stufen">${l.map((_, j) => `<i class="${j <= i ? "an" : ""}"></i>`).join("")}</div><div class="knoepfe">${i ? `<button class="neben" data-a="anders" data-v="${l[i - 1]}">Leichter: ${U[l[i - 1]][0]}</button>` : ""}${i < l.length - 1 ? `<button class="neben" data-a="anders" data-v="${l[i + 1]}">Schwerer: ${U[l[i + 1]][0]}</button>` : ""}</div>` : ""}</div>`;
  }else{
    const w = blatt.v, t = TRAINING[w], po = posten(w), a = A();
    el.b.innerHTML = `<div class="in">${zu}<h2>${t.n}</h2><p>${a.n} Jahre, ${STAERKE[D.st][0].toLowerCase()}, etwa ${dauer(w)} Minuten</p>
    <p class="hin" style="margin-bottom:8px">${t.mob ? "Ruhig atmen, nur bis zu einem leichten Ziehen dehnen." : t.test ? `Angelehnt an den Basis-Fitness-Test der Bundeswehr, kein offizieller Test. Du brauchst 10 m freie Strecke und eine 1000-m-Strecke. Der Test ist sehr anstrengend: Mach ihn nur gesund und ausgeruht, und frag vorher ärztlich nach, wenn du über 45 bist, lange keinen Sport gemacht hast oder Vorerkrankungen hast.${D.stange ? "" : " Für den Klimmhang fehlt dir die Klimmzugstange, er wird ausgelassen."}` : t.drill ? `Alle Übungen nacheinander im Takt: alle ${TAKT} Sekunden eine Wiederholung, mit Ton. Kommst du nicht mehr mit, lass eine aus.` : t.amrap ? `${arbeit()} Sekunden saubere Wiederholungen, ${kurz()} Sekunden Pause, dann die nächste Übung.` : t.halt ? `Halte sauber und hör auf, bevor die Haltung kippt. Höchstens jeden zweiten Tag dieselbe Figur.${w === "sa" && !D.stange ? " Der Front Lever braucht eine Klimmzugstange. Ohne sie trainierst du hier die Grundlagen." : ""}` : t.art === "street" ? "Mach vor dem ersten schweren Satz zwei leichte Sätze ohne Gewicht. Das Gewicht stellst du beim Training ein, die App merkt es sich." : `${t.zirkel ? "Alle Übungen nacheinander, dann die nächste Runde." : "Erst aufwärmen, dann Übung für Übung."} ${STAERKE[D.st][1]}. Passt eine Übung nicht, stell sie leichter oder schwerer.`}${!D.stange && leitern(w).includes("zug") ? " Mit einer Klimmzugstange trainierst du den Rücken deutlich besser." : ""}</p>
    <div class="liste">${po.map(x => { const e = U[x.u], l = x.k && leiter(x.k)[1], s = l && l.indexOf(x.u), ende = l && (x.k.endsWith("puls") && a.ab >= 50 ? 1 : l.length - 1);
      const was = x.w ? `${x.w.join("–")}` : t.drill ? (e[3] === "w" ? drillWdh() : (x.u === "klimmhang" ? [5, 8, 12][D.st] : e[1]) + " s") : t.amrap ? arbeit() + " s" : x.u === "klimmhang" ? "über 5 s" : ziel(x.u);
      return `<div class="uebz">${zeileU(x.u, `${t.mob || t.test ? "" : x.n + " × "}${was}${x.kg ? `<br>${kgText(x.kg)}` : ""}`)}${x.k ? `<div class="knoepfe"><button class="neben" data-a="stufe" data-v="${x.k}:-1"${s ? "" : " disabled style='opacity:.4'"}>Leichter</button><button class="neben" data-a="stufe" data-v="${x.k}:1"${s < ende ? "" : " disabled style='opacity:.4'"}>Schwerer</button></div>` : ""}</div>`; }).join("")}</div>
    <div class="unten"><button class="los" data-a="start" data-v="${w}">Training starten</button></div></div>`;
  }
}

/* ---------- Laufendes Training ---------- */
let Z = null, wach = null, ac = null; // Z: Uhr {bis, rest, gesamt, vor, pause}
function piep(f = 880, d = .15){ if(!D.ton) return; try{ ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.25, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); }catch(e){} try{ navigator.vibrate?.(80); }catch(e){} }
async function wachbleiben(){ try{ wach = await navigator.wakeLock.request("screen"); if(!D.lauf || el.s.hidden) wach.release(); }catch(e){} }
document.addEventListener("visibilitychange", () => { if(!document.hidden && !el.s.hidden && D.lauf) wachbleiben(); });
function starte(w){ D.lauf = {w, i: 0, p: schritte(w), s: [], sek: 0}; sichern(); blatt = null; el.b.hidden = true; spielAuf(); }
let seit = 0; // nur tatsächlich geöffnete Zeit zählt
function zeitDazu(){ if(D.lauf && seit) D.lauf.sek = (D.lauf.sek || 0) + Math.min(600, (Date.now() - seit) / 1000); seit = Date.now(); }
function spielAuf(){ el.s.hidden = false; document.body.style.overflow = "hidden"; seit = Date.now(); wachbleiben(); neuerSchritt(); }
function spielZu(){ zeitDazu(); seit = 0; Z = null; el.s.hidden = true; document.body.style.overflow = ""; try{ wach?.release(); }catch(e){} sichern(); zeige(); }
const jetzt = () => D.lauf.p[D.lauf.i];
function neuerSchritt(){
  const l = D.lauf, p = jetzt(); Z = null;
  if(p.a === "pause" || p.a === "warm" && l.i) uhr(p.sek);
  else if(p.auto && l.i) l.p[l.i - 1].a === "pause" ? uhr(p.sek) : uhr(5, true);
  else if(p.a === "satz"){
    p.wert = (p.w || U[p.u].slice(1))[0];
    if(p.w){ const vor = l.s.filter(x => x[0] === p.u).pop(); if(vor) p.kg = vor[3] || 0; }
  }
  sichern(); malSpiel();
}
function uhr(s, vor){ Z = {bis: Date.now() + s * 1000, rest: s, gesamt: s, vor, alt: s}; }
function malSpiel(){
  const l = D.lauf, p = jetzt(), e = U[p.u], sek = e[3] === "s";
  const kopf = `<div class="leiste"><button class="neben" data-a="raus">Beenden</button><span>${TRAINING[l.w].n}</span></div><div class="balken"><i style="width:${l.i / l.p.length * 100}%"></i></div>`;
  const zurueck = l.i ? `<button class="neben" data-a="schritt" data-v="-1">Zurück</button>` : "";
  const pause = `<button class="neben" data-a="halt">${Z?.pause ? "Weiter" : "Anhalten"}</button>`;
  let m, k;
  if(p.a === "pause"){
    const n = l.p[l.i + 1];
    m = `<div class="mitte"><h2>Pause</h2><div class="uhr" id="uhr"></div><p>Danach: <b>${e[0]}</b>, Satz ${n.i} von ${n.n}</p></div><div class="gross">${figur(p.u, 0, 1)}</div>`;
    k = `${pause}<button class="neben" data-a="plus">+15 s</button><button class="los" data-a="schritt" data-v="1">Pause beenden</button>`;
  }else if(p.a === "stopp"){
    const gut = p.erg != null && (e[3] === "z" ? p.erg < e[1] : p.erg > 5), lauft = Z?.stopp;
    m = `<div class="gross">${figur(p.u, 0, 1)}</div><div class="mitte"><h2>${e[0]}</h2><p>Mindestwert: ${e[3] === "z" ? ziel(p.u) : "über 5 s"}</p><div class="uhr klein" id="uhr"></div><p id="uhrtext"><small></small></p>${p.erg != null ? `<p><b style="color:var(--${gut ? "grn" : "gold"})">${gut ? "✓ Mindestwert geschafft" : "Mindestwert noch nicht erreicht"}</b></p>` : ""}</div><ul style="margin:10px auto 0;max-width:56ch">${e[6].map(x => `<li>${x}</li>`).join("")}</ul>`;
    k = lauft ? `<button class="los" data-a="stoppen">Stopp</button>` : Z ? "" : p.erg != null ? `<button class="neben" data-a="uhrlos">Nochmal</button><button class="los" data-a="erg">Weiter</button>` : `<button class="neben" data-a="schritt" data-v="1">Auslassen</button><button class="los" data-a="uhrlos">Start</button>`;
  }else{
    const zeit = p.a === "warm" || sek || p.sek;
    m = `<div class="gross">${figur(p.u, 0, 1)}</div><div class="mitte"><h2>${e[0]}</h2><p>${p.a === "warm" ? "Aufwärmen, locker bewegen" : `${p.n > 1 ? `Satz ${p.i} von ${p.n}, ` : ""}${p.se ? p.se + ", " : ""}${p.takt ? `${p.sek / p.takt} Wiederholungen im Takt${e[4] ? ", im Wechsel" : ""}` : p.frei ? (sek ? `Halten${e[4] ? ", nach der Hälfte Seite wechseln" : ""}` : `So viele saubere Wiederholungen wie möglich${e[4] ? ", im Wechsel" : ""}`) : p.sek ? `${p.sek} Sekunden` : `Ziel ${(p.w || [e[1], e[2]]).join("–")} ${sek ? "Sekunden" : e[4] ? "je Seite" : "Wiederholungen"}`}`}</p>
      ${zeit ? `<div class="uhr" id="uhr"></div><p id="uhrtext"><small></small></p>` : `<div class="zaehl"><button data-a="wdh" data-v="-1" aria-label="Eine weniger">−</button><div class="uhr" id="wdh">${p.wert}</div><button data-a="wdh" data-v="1" aria-label="Eine mehr">+</button></div><p><small>Stell ein, wie viele du geschafft hast.</small></p>${p.w ? `<div class="zaehl" style="margin-top:10px"><button data-a="kg" data-v="-1.25" aria-label="Weniger Gewicht">−</button><b id="kg" style="font:800 1.5rem var(--mono);min-width:8ch">${kgText(p.kg)}</b><button data-a="kg" data-v="1.25" aria-label="Mehr Gewicht">+</button></div><p><small>Zusatzgewicht${p.leicht ? ", heute etwa 70 %" : ""}</small></p>` : ""}`}</div>
      <ul style="margin:10px auto 0;max-width:56ch">${e[6].map(x => `<li>${x}</li>`).join("")}</ul>`;
    k = zurueck + (!zeit ? `<button class="los" data-a="satz">Satz fertig</button>` : Z ? pause + (p.a === "warm" ? `<button class="los" data-a="schritt" data-v="1">Weiter</button>` : Z.vor ? "" : `<button class="los" data-a="satz">Fertig</button>`) : `<button class="los" data-a="uhrlos">Start</button>`);
  }
  el.s.innerHTML = `<div class="in">${kopf}${m}<div class="fuss"><div class="knoepfe">${k}</div></div></div>`; tick();
}
function tick(){
  const u = $("#uhr"); if(el.s.hidden || !D.lauf || !u) return; const p = jetzt();
  if(!Z){ u.textContent = p.a === "stopp" ? zeitText(p.erg || 0) : p.takt ? p.sek / p.takt : p.sek || U[p.u][2]; return; }
  if(Z.stopp){ u.textContent = zeitText(Math.floor((Date.now() - Z.stopp) / 100) / 10); return; }
  if(!Z.pause) Z.rest = (Z.bis - Date.now()) / 1000;
  const r = Math.max(0, Math.ceil(Z.rest));
  const imTakt = p.takt && !Z.vor, wd = imTakt && Math.min(p.sek / p.takt, Math.floor((Z.gesamt - Z.rest) / p.takt) + 1);
  if(imTakt && wd !== Z.wd){ if(Z.wd) piep(770, .12); Z.wd = wd; }
  u.textContent = imTakt ? wd : r > 99 ? Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0") : r;
  const tx = $("#uhrtext small"); if(tx) tx.textContent = Z.vor ? "Position einnehmen" : p.a === "warm" ? "" : imTakt ? `von ${p.sek / p.takt}, noch ${r} s` : p.frei && U[p.u][3] !== "s" || U[p.u][3] === "w" ? "Sauber und gleichmäßig" : "Halten und weiteratmen";
  if(r !== Z.alt){ if(r <= 3 && r > 0 && !imTakt) piep(660, .1); Z.alt = r; }
  if(Z.rest <= 0 && !Z.pause){ piep(1050, .4); if(Z.vor){ if(p.a === "stopp") Z = {stopp: Date.now()}; else uhr(p.sek || U[p.u][2]); malSpiel(); } else if(p.a === "satz") satzFertig(geschafft(p, Z.gesamt)); else weiter(1); }
}
setInterval(tick, 200);
// Wert eines Satzes nach t Sekunden; freie Sätze zählen ohne Wert
function geschafft(p, t){ return p.takt ? Math.floor(Math.floor(t / p.takt + .01) / (U[p.u][4] ? 2 : 1)) : p.frei && U[p.u][3] !== "s" || p.frei && U[p.u][4] ? 0 : Math.max(0, Math.round(t)); }
function satzFertig(v){ const l = D.lauf, p = jetzt(); l.s = l.s.filter(x => x[2] !== l.i); if(v > 0 || p.frei) l.s.push([p.u, v, l.i, p.kg || 0]); if(p.w && !p.leicht && v > 0) D.kg[p.u] = p.kg; weiter(1); }
function weiter(d){
  const l = D.lauf; zeitDazu(); let n = l.i + d;
  if(d < 0) while(n > 0 && l.p[n].a === "pause") n--;
  if(n >= l.p.length) return fertig(false);
  l.i = Math.max(0, n); if(d < 0) l.s = l.s.filter(x => x[2] < l.i);
  neuerSchritt(); el.s.scrollTop = 0;
}
let letzte = null;
function fertig(frueh){
  const l = D.lauf; zeitDazu(); D.log.push({ts: Date.now(), w: l.w, min: Math.max(1, Math.round(l.sek / 60)), s: l.s.map(x => x[3] ? [x[0], x[1], x[3]] : [x[0], x[1]])});
  const sa = l.p.filter(p => p.a === "satz"), ks = [...new Set(sa.map(p => p.w ? (p.leicht ? "" : p.u) : p.k || (TRAINING[l.w].art ? "" : leiterVon(p.u))).filter(Boolean))];
  letzte = {k: Object.fromEntries(ks.map(k => [k, [0, LEITER[k.replace("e.", "")] ? stufe(k) : D.kg[k] || 0]]))};
  const n = l.s.length, min = D.log.at(-1).min; D.lauf = null; Z = null; seit = 0; sichern(); if(!frueh){ piep(880, .3); setTimeout(() => piep(1175, .5), 250); }
  el.s.innerHTML = `<div class="in"><div class="gross">${figur("sprung", .9)}</div><h2>${frueh ? "Gespeichert" : "Geschafft!"}</h2><p>${TRAINING[l.w].test ? "" : `${n} ${n === 1 ? "Satz" : "Sätze"} in `}${min} ${min === 1 ? "Minute" : "Minuten"}.${speicherOk ? "" : " Dieser Browser erlaubt kein Speichern, der Eintrag geht beim Schließen verloren."}</p>
   ${TRAINING[l.w].test ? `<div class="werte">${l.s.map(x => `<div><b>${zeitText(x[1])}</b><small>${U[x[0]][0]}${(U[x[0]][3] === "z" ? x[1] < U[x[0]][1] : x[1] > 5) ? " ✓" : ""}</small></div>`).join("")}</div>` : ""}
   ${ks.length && !TRAINING[l.w].mob ? `<h3>Wie war es? Danach richtet sich dein nächstes Training.</h3><div id="wie"></div>` : ""}<div class="fuss"><div class="knoepfe"><button class="los" data-a="ende">Fertig</button></div></div></div>`; malWie();
}
function malWie(){ const w = $("#wie"); if(w) w.innerHTML = Object.entries(letzte.k).map(([k, [v]]) => `<p class="feld" style="margin-top:10px">${LEITER[k.replace("e.", "")] ? leiter(k)[0] : `${U[k][0]}: nächstes Mal ${kgText(D.kg[k] || 0)}`}</p><div class="reihe">${[["Zu schwer", -1], ["Passt", 0], ["Zu leicht", 1]].map(([n, d]) => knopf("wie", k + ":" + d, n, v === d)).join("")}</div>`).join(""); }

/* ---------- Meldung ---------- */
let mt = 0, rueck = null;
function melde(t, kn, f){ clearTimeout(mt); rueck = f; el.m.innerHTML = `<span>${t}</span>${kn ? `<button data-a="rueck">${kn}</button>` : ""}`; el.m.hidden = false; mt = setTimeout(() => el.m.hidden = true, kn ? 7000 : 3500); }

const TUN = {
  tab: v => { tab = v; zeige(); scrollTo(0, 0); },
  alter: v => { D.alter = v; sichern(); zeige(); }, st: v => { D.st = +v; sichern(); zeige(); }, geraet: v => { D[v] = !D[v]; sichern(); zeige(); },
  vorschau: v => oeffne("t", v), zeig: v => oeffne("u", v, blatt), anders: v => { blatt.v = v; malBlatt(); el.b.scrollTop = 0; }, zu: () => { schliesse(); if(!blatt) zeige(); },
  stufe: v => { const [k, d] = v.split(":"), y = el.b.scrollTop; setzeStufe(k, +d); malBlatt(); el.b.scrollTop = y; },
  start: v => { if(D.lauf) melde("Dein angefangenes Training wurde ersetzt.", "Zurückholen", (alt => () => { D.lauf = alt; spielAuf(); })(D.lauf)); piep(1, .01); starte(v); },
  weiter: () => { piep(1, .01); spielAuf(); },
  verwerfen: () => { const alt = D.lauf; D.lauf = null; sichern(); zeige(); melde("Training verworfen.", "Rückgängig", () => { D.lauf = alt; sichern(); zeige(); }); },
  raus: () => { if(Z && !Z.pause && !Z.stopp){ Z.pause = true; } el.s.innerHTML = `<div class="in"><h2>Training beenden?</h2><p>${D.lauf.s.length ? `Du hast ${D.lauf.s.length} ${D.lauf.s.length === 1 ? "Satz" : "Sätze"} geschafft.` : "Du hast noch keinen Satz gemacht."}</p><div class="knoepfe" style="flex-direction:column"><button class="los" style="flex:none" data-a="doch">Weiter trainieren</button><button class="neben" style="flex:none" data-a="spaeter">Später weitermachen</button>${D.lauf.s.length ? `<button class="neben" style="flex:none" data-a="jetztfertig">Speichern und beenden</button>` : ""}</div></div>`; },
  doch: () => { if(Z?.pause){ Z.pause = false; Z.bis = Date.now() + Z.rest * 1000; } malSpiel(); }, spaeter: spielZu, jetztfertig: () => fertig(true),
  halt: () => { Z.pause = !Z.pause; if(!Z.pause) Z.bis = Date.now() + Z.rest * 1000; malSpiel(); },
  plus: () => { Z.bis += 15000; Z.rest += 15; tick(); },
  schritt: v => weiter(+v), uhrlos: () => { piep(660, .1); const p = jetzt(); p.a === "warm" ? uhr(p.sek) : uhr(5, true); malSpiel(); },
  wdh: v => { const p = jetzt(); p.wert = Math.min(200, Math.max(0, p.wert + +v)); $("#wdh").textContent = p.wert; },
  satz: () => { const p = jetzt(); satzFertig(U[p.u][3] === "s" ? geschafft(p, Z.gesamt - Z.rest) : p.sek ? geschafft(p, Z.gesamt - Z.rest) : p.wert); },
  kg: v => { const p = jetzt(); p.kg = Math.min(150, Math.max(0, p.kg + +v)); $("#kg").textContent = kgText(p.kg); },
  stoppen: () => { const p = jetzt(); p.erg = Math.round((Date.now() - Z.stopp) / 100) / 10; Z = null; piep(1050, .3); sichern(); malSpiel(); },
  erg: () => satzFertig(jetzt().erg),
  art: v => { D.art = v; sichern(); zeige(); }, streetok: () => { D.streetok = true; sichern(); zeige(); },
  wie: v => { const [k, d] = v.split(":"), x = letzte.k[k]; x[0] = +d; if(U[k]){ D.kg[k] = Math.min(150, Math.max(0, x[1] + 2.5 * +d)); sichern(); } else setzeStufe(k, x[1] + +d - stufe(k)); malWie(); },
  ende: () => { tab = "fortschritt"; spielZu(); scrollTo(0, 0); },
  loesch: v => { const [e] = D.log.splice(+v, 1); sichern(); zeige(); melde("Einheit gelöscht.", "Rückgängig", () => { D.log.push(e); D.log.sort((a, b) => a.ts - b.ts); sichern(); zeige(); }); },
  kopieren: async () => { const t = JSON.stringify({...D, lauf: null}); try{ await navigator.clipboard.writeText(t); melde("Sicherung kopiert."); }catch(e){ const f = $("#sicher"); f.value = t; f.select(); melde("Bitte den markierten Text selbst kopieren."); } },
  einspielen: () => { let x; try{ x = JSON.parse($("#sicher").value); }catch(e){} if(!x || !Array.isArray(x.log)) return melde("Das ist kein gültiger Sicherungstext."); const alt = D; D = pruefe(x); sichern(); thema(); zeige(); melde(`${D.log.length} Einheiten eingefügt.`, "Rückgängig", () => { D = alt; sichern(); thema(); zeige(); }); },
  rueck: () => { el.m.hidden = true; rueck?.(); }
};
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return;
  if(b.dataset.tab) return TUN.tab(b.dataset.tab);
  if(b.id === "ton"){ D.ton = !D.ton; sichern(); zeige(); return piep(); }
  if(b.id === "thema"){ D.thema = {dunkel: "hell", hell: "auto", auto: "dunkel"}[D.thema]; sichern(); thema(); return zeige(); }
  const {a, v} = b.dataset, innen = b.closest("#haupt,#blatt"); if(!a) return; TUN[a](v);
  if(innen && v !== undefined && !b.isConnected) innen.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({preventScroll: true});
});
document.addEventListener("input", e => { if(e.target.id === "suche"){ filter = e.target.value; $("#treffer").innerHTML = seiteUebungen(); } });
document.addEventListener("keydown", e => { if(e.key === "Escape" && blatt){ TUN.zu(); } });
addEventListener("pagehide", () => { if(D.lauf && !el.s.hidden){ zeitDazu(); sichern(); } });
thema(); zeige(); requestAnimationFrame(bewege);
if("serviceWorker" in navigator && /(^|\.)kompassapps\.de$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => {});
}
