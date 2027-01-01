{
const $ = s => document.querySelector(s), el = {h: $("#haupt"), b: $("#blatt"), s: $("#spiel"), m: $("#meld")};
const KEY = "kompass-calisthenics-v1";
const START = {alter: "20", st: 1, stange: false, barren: false, ton: true, thema: "dunkel", ab: {}, log: [], lauf: null};
let D = {...START}, tab = "training", filter = "", speicherOk = true;
const zahl = (v, a, b, s) => Number.isFinite(+v) && v !== null ? Math.min(b, Math.max(a, Math.round(+v))) : s;
// Geladene oder eingefügte Daten prüfen: nur Bekanntes übernehmen
function pruefe(x){
  const d = {...START, ab: {}, log: []};
  if(!x || typeof x !== "object") return d;
  if(ALTER.some(a => a.id === x.alter)) d.alter = x.alter;
  d.st = zahl(x.st, 0, 2, 1); d.stange = !!x.stange; d.barren = !!x.barren; d.ton = x.ton !== false;
  if(["dunkel", "hell", "auto"].includes(x.thema)) d.thema = x.thema;
  for(const k in LEITER) if(x.ab && Number.isFinite(x.ab[k])) d.ab[k] = zahl(x.ab[k], -6, 6, 0);
  if(Array.isArray(x.log)) d.log = x.log.filter(e => e && Number.isFinite(e.ts) && e.ts > 0 && e.ts < 8e15 && Object.hasOwn(TRAINING, e.w)).map(e => ({ts: e.ts, w: e.w, min: zahl(e.min, 0, 999, 0),
    s: (Array.isArray(e.s) ? e.s : []).filter(s => Array.isArray(s) && Object.hasOwn(U, s[0])).map(s => [s[0], zahl(s[1], 0, 9999, 0)])}));
  const l = x.lauf;
  if(l && Object.hasOwn(TRAINING, l.w) && Array.isArray(l.p) && l.p[l.i] && l.p.every(p => p && Object.hasOwn(U, p.u)) && Array.isArray(l.s)) d.lauf = l;
  return d;
}
try{ D = pruefe(JSON.parse(localStorage.getItem(KEY))); }catch(e){}
function sichern(){ try{ localStorage.setItem(KEY, JSON.stringify(D)); speicherOk = true; }catch(e){ speicherOk = false; } }

/* ---------- Plan berechnen ---------- */
const A = () => ALTER.find(a => a.id === D.alter);
const stufe = k => { const n = LEITER[k][1].length, basis = Math.round(A().st[D.st] / 6 * (n - 1)); return Math.min(n - 1, Math.max(0, basis + (D.ab[k] || 0))); };
function setzeStufe(k, d){
  const n = LEITER[k][1].length, neu = Math.min(n - 1, Math.max(0, stufe(k) + d));
  D.ab[k] = neu - Math.round(A().st[D.st] / 6 * (n - 1)); sichern();
}
function leitern(w){
  return TRAINING[w].l.map(x => {
    const [k, ab] = x.split(":"); if(ab && A().ab < +ab) return null;
    return k === "z" ? (D.stange ? "stange" : "zug") : k === "d" ? (D.barren ? "barren" : null) : k === "h" ? (D.stange ? "hang" : "seite") : k;
  }).filter(Boolean);
}
// Sprünge ab 50 weglassen
const uebung = k => { let s = stufe(k); if(k === "puls" && A().ab >= 50) s = Math.min(s, 1); return LEITER[k][1][s]; };
function posten(w){
  const t = TRAINING[w], a = A();
  if(t.mob) return [...BEWEGLICH, ...(a.ab >= 50 ? [uebung("balance")] : [])].map(u => ({u, n: 1}));
  return leitern(w).map(k => ({k, u: uebung(k), n: t.zirkel ? [2, 2, 3][D.st] : a.sa[D.st]}));
}
const ziel = u => { const e = U[u]; return `${e[1]}–${e[2]}${e[3] === "s" ? " s" : ""}`; };
function schritte(w){
  const t = TRAINING[w], a = A(), po = posten(w), p = [];
  const satz = (u, i, n) => { const e = U[u]; if(e[3] === "s" && e[4]) p.push({a: "satz", u, i, n, se: "Seite 1"}, {a: "satz", u, i, n, se: "Seite 2"}); else p.push({a: "satz", u, i, n}); };
  if(t.mob){ po.forEach(x => satz(x.u, 1, 1)); return p; }
  const warm = ["marsch", "arme", "huefte", a.ab >= 50 ? "stuhl" : "hocke", "gelenk", "vierfuss"], sek = Math.round((t.zirkel ? Math.min(3, a.warm) : a.warm) * 60 / warm.length / 5) * 5;
  warm.forEach(u => p.push({a: "warm", u, sek}));
  const pa = t.zirkel ? Math.round(a.pa[D.st] / 3 / 5) * 5 : a.pa[D.st];
  const folge = [];
  if(t.zirkel) for(let r = 1; r <= po[0].n; r++) po.forEach(x => folge.push([x.u, r, x.n]));
  else po.forEach(x => { for(let r = 1; r <= x.n; r++) folge.push([x.u, r, x.n]); });
  folge.forEach((f, i) => { satz(...f); if(folge[i + 1]) p.push({a: "pause", u: folge[i + 1][0], sek: pa}); });
  return p;
}
const dauer = w => Math.max(1, Math.round(schritte(w).reduce((s, p) => { const e = U[p.u]; return s + (p.sek || (e[3] === "s" ? e[1] + 8 : e[1] * 3.5 * (e[4] ? 2 : 1) + 8)); }, 0) / 60));

/* ---------- Woche ---------- */
const tagKey = t => { const d = new Date(t); return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); };
const montag = (t, plus = 0) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7 + plus * 7); };
const WT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
function woche(){
  const a = A(), n = a.ta[D.st], r = Array(7).fill(null);
  const plan = {2: [[0, "a"], [3, "b"]], 3: [[0, "a"], [2, "b"], [4, D.st ? "a" : "q"]], 4: [[0, "o"], [1, "u"], [3, "o"], [4, "u"]], 5: [[0, "o"], [1, "u"], [2, "s"], [4, "o"], [5, "u"]]}[n];
  plan.forEach(([t, w]) => r[t] = w);
  if(a.ab >= 35) r[6] = "m";
  if(a.ab >= 50) r[n === 2 ? 1 : 5] = "m";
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
    + (a.tuch ? `<path class="s" d="M${r1(h)}L${r1(f)}"/>` : "") + `<path class="k" d="${glied(sch, h, 17, vA)}"/>`;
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
  return `<div class="zwei"><div><p class="feld">Wie alt bist du?</p><div class="reihe" id="rAlter">${ALTER.map(x => knopf("alter", x.id, x.n, x.id === D.alter)).join("")}</div></div>
  <div><p class="feld">Wie stark willst du trainieren?</p><div class="reihe">${STAERKE.map((s, i) => knopf("st", i, s[0], i === D.st)).join("")}</div></div></div>
  <p class="feld">Was hast du zur Verfügung? Ohne Auswahl trainierst du ohne Geräte.</p><div class="reihe">${knopf("geraet", "stange", "Klimmzugstange", D.stange)}${knopf("geraet", "barren", "Barren", D.barren)}</div>
  <section class="held"><div class="bild">${figur(posten(l ? l.w : e.w)[0].u, 0, 1)}</div><div class="tx"><div><small>${l ? "Angefangenes Training" : e.wann}</small><h2>${TRAINING[l ? l.w : e.w].n}</h2><p>${l ? `Schritt ${l.i + 1} von ${l.p.length}` : `${TRAINING[e.w].t}, etwa ${dauer(e.w)} Minuten`}</p></div>
  ${l ? `<button class="los" data-a="weiter">Weitermachen</button><button class="neben" data-a="verwerfen">Verwerfen</button>` : `<button class="los" data-a="vorschau" data-v="${e.w}">Training ansehen</button>`}</div></section>
  <div class="werte"><div><b>${a.ta[D.st]}×</b><small>pro Woche</small></div><div><b>${a.sa[D.st]}</b><small>Sätze je Übung</small></div><div><b>${a.pa[D.st]} s</b><small>Pause</small></div><div><b>${a.warm} min</b><small>Aufwärmen</small></div><div><b>${[`3–4`, `2`, `1`][D.st]}</b><small>Wdh. übrig lassen</small></div></div>
  <p class="hin">${a.t}</p>
  <h2>Deine Woche</h2><div class="woche">${w.map((x, i) => x || erledigt[i] ? `<button class="an${i === h ? " heute" : ""}" data-a="vorschau" data-v="${x || D.log.filter(y => tagKey(y.ts) === tagKey(new Date(+mo).setDate(mo.getDate() + i))).pop().w}" aria-label="${WT[i]}: ${x ? TRAINING[x].n : "Training"}${erledigt[i] ? ", erledigt" : ""}"><span>${WT[i]}</span><b>${erledigt[i] ? "✓" : TRAINING[x].k}</b></button>` : `<div${i === h ? ' class="heute"' : ""}><span>${WT[i]}</span><span>frei</span></div>`).join("")}</div>
  <h2>Alle Trainings</h2><div class="liste gitter">${Object.entries(TRAINING).map(([k, t]) => `<button class="zeile" data-a="vorschau" data-v="${k}">${figur(posten(k)[0].u)}<span><b>${t.n}${t.mob ? "" : ` (${t.k})`}</b><small>${t.t}</small></span><i>${dauer(k)} min</i></button>`).join("")}</div>
  <p class="hin">Das Alter ist nur ein Startpunkt, deine Fitness zählt mehr. Bei Vorerkrankungen, oder wenn du lange keinen Sport gemacht hast, frag vorher deine Ärztin oder deinen Arzt. Bei Schmerzen in der Brust, Schwindel oder Atemnot sofort aufhören; halten die Beschwerden an: 112.</p>`;
}
function seiteUebungen(){
  const f = filter.trim().toLowerCase(), gr = [...Object.values(LEITER), ["Aufwärmen und Beweglichkeit", BEWEGLICH]];
  const html = gr.map(([n, l]) => { const t = l.filter(u => !f || (n + U[u][0] + U[u][5]).toLowerCase().includes(f)); return t.length ? `<h2>${n}</h2><div class="liste gitter">${t.map(u => zeileU(u, ziel(u))).join("")}</div>` : ""; }).join("");
  return html || `<p class="leer">Keine Übung gefunden. Versuch es mit „Brust“, „Beine“ oder „Gleichgewicht“.</p>`;
}
function seiteFortschritt(){
  if(!D.log.length) return `<h2>Dein Fortschritt</h2><div class="leer"><p>Nach deinem ersten Training siehst du hier deine Wochen, Bestwerte und alle Einheiten.</p><div class="knoepfe"><button class="los" data-a="tab" data-v="training">Training aussuchen</button></div></div>${sicherung()}`;
  const wo = [...Array(8)].map((_, i) => { const a = montag(Date.now(), i - 7), b = montag(Date.now(), i - 6); return {a, n: D.log.filter(e => e.ts >= +a && e.ts < +b).length}; }), max = Math.max(1, ...wo.map(x => x.n));
  let serie = 0; for(let i = 0; i < 520; i++){ const a = +montag(Date.now(), -i), b = +montag(Date.now(), 1 - i); if(D.log.some(e => e.ts >= a && e.ts < b)) serie++; else if(i) break; }
  const best = {}; D.log.forEach(e => e.s.forEach(([u, r]) => { if(r > (best[u] || 0)) best[u] = r; }));
  return `<h2>Dein Fortschritt</h2><div class="werte"><div><b>${D.log.length}</b><small>Trainings</small></div><div><b>${serie}</b><small>${serie === 1 ? "Woche" : "Wochen"} in Folge</small></div><div><b>${D.log.reduce((s, e) => s + e.min, 0)}</b><small>Minuten gesamt</small></div></div>
  <h2>Trainings pro Woche</h2><div class="saeulen">${wo.map(x => `<div><b>${x.n}</b><i style="height:${x.n / max * 70}%"></i><span>${x.a.getDate()}.${x.a.getMonth() + 1}.</span></div>`).join("")}</div>
  ${Object.keys(best).length ? `<h2>Bestwerte in einem Satz</h2><div class="liste gitter">${Object.keys(U).filter(u => best[u]).map(u => zeileU(u, best[u] + (U[u][3] === "s" ? " s" : "×"))).join("")}</div>` : ""}
  <h2>Alle Einheiten</h2><div class="liste">${D.log.map((e, i) => [e, i]).sort((a, b) => b[0].ts - a[0].ts).map(([e, i]) => `<div class="zeile"><span><b>${TRAINING[e.w].n}</b><small>${new Date(e.ts).toLocaleDateString("de-DE", {weekday: "short", day: "numeric", month: "long", year: "numeric"})}, ${e.min} min, ${e.s.length} Sätze</small></span><button class="neben" data-a="loesch" data-v="${i}">Löschen</button></div>`).join("")}</div>${sicherung()}`;
}
const sicherung = () => `<h2>Sicherung</h2><p class="hin" style="margin:0 0 10px">Alles liegt nur in diesem Browser. Kopiere den Text in eine Notiz, um ihn auf einem anderen Gerät einzufügen. Einfügen ersetzt den jetzigen Stand.</p>
  <textarea id="sicher" rows="3" aria-label="Sicherungstext" placeholder="Sicherungstext hier einfügen"></textarea><div class="knoepfe" style="margin-top:0"><button class="neben" data-a="kopieren">Sicherung kopieren</button><button class="neben" data-a="einspielen">Einfügen und ersetzen</button></div>`;
function zeige(){
  const sc = $("#rAlter")?.scrollLeft;
  document.querySelectorAll(".tabs button").forEach(b => b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  if(tab === "uebungen"){ el.h.innerHTML = `<input type="search" id="suche" placeholder="Übung oder Muskel suchen" aria-label="Übung suchen"><div id="treffer">${seiteUebungen()}</div>`; $("#suche").value = filter; }
  else el.h.innerHTML = tab === "training" ? seiteTraining() : seiteFortschritt();
  const r = $("#rAlter"); if(r){ if(sc != null) r.scrollLeft = sc; else { const b = r.querySelector("[aria-pressed=true]"); r.scrollLeft = b.offsetLeft - r.offsetLeft - 90; } }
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
    el.b.innerHTML = `<div class="in">${zu}<div class="gross">${figur(u, 0, 1)}</div><h2>${e[0]}</h2><p><small>${e[5]}</small></p><p>${e[1]}–${e[2]} ${e[3] === "s" ? "Sekunden" : "Wiederholungen"}${e[4] ? " je Seite" : ""}</p>
    <h3>So geht’s</h3><ul>${e[6].map(x => `<li>${x}</li>`).join("")}</ul><h3>Häufiger Fehler</h3><p>${e[7]}</p>
    ${l ? `<h3>Stufe ${i + 1} von ${l.length}: ${LEITER[k][0]}</h3><div class="stufen">${l.map((_, j) => `<i class="${j <= i ? "an" : ""}"></i>`).join("")}</div><div class="knoepfe">${i ? `<button class="neben" data-a="anders" data-v="${l[i - 1]}">Leichter: ${U[l[i - 1]][0]}</button>` : ""}${i < l.length - 1 ? `<button class="neben" data-a="anders" data-v="${l[i + 1]}">Schwerer: ${U[l[i + 1]][0]}</button>` : ""}</div>` : ""}</div>`;
  }else{
    const w = blatt.v, t = TRAINING[w], po = posten(w), a = A();
    el.b.innerHTML = `<div class="in">${zu}<h2>${t.n}</h2><p>${a.n} Jahre, ${STAERKE[D.st][0].toLowerCase()}, etwa ${dauer(w)} Minuten</p>
    <p class="hin" style="margin-bottom:8px">${t.mob ? "Ruhig atmen, nur bis zu einem leichten Ziehen dehnen." : `${t.zirkel ? "Alle Übungen nacheinander, dann die nächste Runde." : "Erst aufwärmen, dann Übung für Übung."} ${STAERKE[D.st][1]}. Passt eine Übung nicht, stell sie leichter oder schwerer.`}${!D.stange && leitern(w).includes("zug") ? " Mit einer Klimmzugstange trainierst du den Rücken deutlich besser." : ""}</p>
    <div class="liste">${po.map(x => { const n = x.k && LEITER[x.k][1].length, s = x.k && LEITER[x.k][1].indexOf(x.u), ende = x.k === "puls" && a.ab >= 50 ? 1 : n - 1; return `<div class="uebz">${zeileU(x.u, `${t.mob ? "" : x.n + " × "}${ziel(x.u)}`)}${x.k ? `<div class="knoepfe"><button class="neben" data-a="stufe" data-v="${x.k}:-1"${s ? "" : " disabled style='opacity:.4'"}>Leichter</button><button class="neben" data-a="stufe" data-v="${x.k}:1"${s < ende ? "" : " disabled style='opacity:.4'"}>Schwerer</button></div>` : ""}</div>`; }).join("")}</div>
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
  const p = jetzt(); Z = null;
  if(p.a === "pause" || p.a === "warm" && D.lauf.i) uhr(p.sek);
  else p.wert = U[p.u][1];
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
  }else{
    const zeit = p.a === "warm" || sek;
    m = `<div class="gross">${figur(p.u, 0, 1)}</div><div class="mitte"><h2>${e[0]}</h2><p>${p.a === "warm" ? "Aufwärmen, locker bewegen" : `${p.n > 1 ? `Satz ${p.i} von ${p.n}, ` : ""}${p.se ? p.se + ", " : ""}Ziel ${e[1]}–${e[2]} ${sek ? "Sekunden" : e[4] ? "je Seite" : "Wiederholungen"}`}</p>
      ${zeit ? `<div class="uhr" id="uhr"></div><p id="uhrtext"><small></small></p>` : `<div class="zaehl"><button data-a="wdh" data-v="-1" aria-label="Eine weniger">−</button><div class="uhr" id="wdh">${p.wert}</div><button data-a="wdh" data-v="1" aria-label="Eine mehr">+</button></div><p><small>Stell ein, wie viele du geschafft hast.</small></p>`}</div>
      <ul style="margin:10px auto 0;max-width:56ch">${e[6].map(x => `<li>${x}</li>`).join("")}</ul>`;
    k = zurueck + (!zeit ? `<button class="los" data-a="satz">Satz fertig</button>` : Z ? pause + (p.a === "warm" ? `<button class="los" data-a="schritt" data-v="1">Weiter</button>` : Z.vor ? "" : `<button class="los" data-a="satz">Fertig</button>`) : `<button class="los" data-a="uhrlos">Start</button>`);
  }
  el.s.innerHTML = `<div class="in">${kopf}${m}<div class="fuss"><div class="knoepfe">${k}</div></div></div>`; tick();
}
function tick(){
  const u = $("#uhr"); if(el.s.hidden || !D.lauf || !u) return; const p = jetzt();
  if(!Z){ u.textContent = p.sek || U[p.u][2]; return; }
  if(!Z.pause) Z.rest = (Z.bis - Date.now()) / 1000;
  const r = Math.max(0, Math.ceil(Z.rest));
  u.textContent = r > 99 ? Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0") : r;
  const tx = $("#uhrtext small"); if(tx) tx.textContent = Z.vor ? "Position einnehmen" : p.a === "warm" ? "" : "Halten und weiteratmen";
  if(r !== Z.alt){ if(r <= 3 && r > 0) piep(660, .1); Z.alt = r; }
  if(Z.rest <= 0 && !Z.pause){ piep(1050, .4); if(Z.vor){ uhr(U[p.u][2]); malSpiel(); } else if(p.a === "satz") satzFertig(U[p.u][2]); else weiter(1); }
}
setInterval(tick, 200);
function satzFertig(v){ const l = D.lauf; l.s = l.s.filter(x => x[2] !== l.i); if(v > 0) l.s.push([jetzt().u, v, l.i]); weiter(1); }
function weiter(d){
  const l = D.lauf; zeitDazu(); let n = l.i + d;
  if(d < 0) while(n > 0 && l.p[n].a === "pause") n--;
  if(n >= l.p.length) return fertig(false);
  l.i = Math.max(0, n); if(d < 0) l.s = l.s.filter(x => x[2] < l.i);
  neuerSchritt(); el.s.scrollTop = 0;
}
let letzte = null;
function fertig(frueh){
  const l = D.lauf; zeitDazu(); D.log.push({ts: Date.now(), w: l.w, min: Math.max(1, Math.round(l.sek / 60)), s: l.s.map(x => [x[0], x[1]])});
  const ks = [...new Set(l.p.filter(p => p.a === "satz").map(p => leiterVon(p.u)).filter(Boolean))]; letzte = {k: Object.fromEntries(ks.map(k => [k, [0, stufe(k)]]))};
  const n = l.s.length, min = D.log.at(-1).min; D.lauf = null; Z = null; seit = 0; sichern(); if(!frueh){ piep(880, .3); setTimeout(() => piep(1175, .5), 250); }
  el.s.innerHTML = `<div class="in"><div class="gross">${figur("sprung", .9)}</div><h2>${frueh ? "Gespeichert" : "Geschafft!"}</h2><p>${n} Sätze in ${min} ${min === 1 ? "Minute" : "Minuten"}.${speicherOk ? "" : " Dieser Browser erlaubt kein Speichern, der Eintrag geht beim Schließen verloren."}</p>
   ${ks.length && !TRAINING[l.w].mob ? `<h3>Wie war es? Danach richtet sich dein nächstes Training.</h3><div id="wie"></div>` : ""}<div class="fuss"><div class="knoepfe"><button class="los" data-a="ende">Fertig</button></div></div></div>`; malWie();
}
function malWie(){ const w = $("#wie"); if(w) w.innerHTML = Object.entries(letzte.k).map(([k, [v]]) => `<p class="feld" style="margin-top:10px">${LEITER[k][0]}</p><div class="reihe">${[["Zu schwer", -1], ["Passt", 0], ["Zu leicht", 1]].map(([n, d]) => knopf("wie", k + ":" + d, n, v === d)).join("")}</div>`).join(""); }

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
  raus: () => { if(Z && !Z.pause){ Z.pause = true; } el.s.innerHTML = `<div class="in"><h2>Training beenden?</h2><p>${D.lauf.s.length ? `Du hast ${D.lauf.s.length} ${D.lauf.s.length === 1 ? "Satz" : "Sätze"} geschafft.` : "Du hast noch keinen Satz gemacht."}</p><div class="knoepfe" style="flex-direction:column"><button class="los" style="flex:none" data-a="doch">Weiter trainieren</button><button class="neben" style="flex:none" data-a="spaeter">Später weitermachen</button>${D.lauf.s.length ? `<button class="neben" style="flex:none" data-a="jetztfertig">Speichern und beenden</button>` : ""}</div></div>`; },
  doch: () => { if(Z?.pause){ Z.pause = false; Z.bis = Date.now() + Z.rest * 1000; } malSpiel(); }, spaeter: spielZu, jetztfertig: () => fertig(true),
  halt: () => { Z.pause = !Z.pause; if(!Z.pause) Z.bis = Date.now() + Z.rest * 1000; malSpiel(); },
  plus: () => { Z.bis += 15000; Z.rest += 15; tick(); },
  schritt: v => weiter(+v), uhrlos: () => { piep(660, .1); const p = jetzt(); p.a === "warm" ? uhr(p.sek) : uhr(5, true); malSpiel(); },
  wdh: v => { const p = jetzt(); p.wert = Math.min(200, Math.max(0, p.wert + +v)); $("#wdh").textContent = p.wert; },
  satz: () => { const p = jetzt(); satzFertig(U[p.u][3] === "s" ? Math.max(0, Math.round(Z.gesamt - Z.rest)) : p.wert); },
  wie: v => { const [k, d] = v.split(":"), x = letzte.k[k]; x[0] = +d; setzeStufe(k, x[1] + +d - stufe(k)); malWie(); },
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
