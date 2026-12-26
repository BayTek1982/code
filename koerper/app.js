// Kompass Körper: Oberfläche. Seiten über #name, Inhalt aus daten/*.json, 3D aus koerper3d.js
import { buehne } from './koerper3d.js';
import { BEREICHE, ZONEN, FOTO, HOEHEN, RUNDGAENGE, LEKTIONEN, LEKTIONARZT } from './inhalte.js';
import { FRAGEN } from './fragen.js';
import { male } from './film.js';
import { FILME } from './filme.js';
import { FILME2 } from './filme2.js';
import { FILME3 } from './filme3.js';
import { FILME4 } from './filme4.js';
import { FILME5 } from './filme5.js';
import { FILME6 } from './filme6.js';
import { FILME7 } from './filme7.js';
import { FILME8 } from './filme8.js';
import { zeichneBaby } from './baby.js';
import { zeichneUebung } from './uebungen.js';

const $ = s => document.querySelector(s), root = document.documentElement, tafel = $('#tafel'), app = $('#app');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const lies = (k, d) => { try { return JSON.parse(localStorage.getItem('kk-' + k)) ?? d; } catch { return d; } };
const merke = (k, w) => { try { localStorage.setItem('kk-' + k, JSON.stringify(w)); } catch { /* ohne Speicher geht es auch */ } };
const P = { runter: 'M5 9l7 7 7-7', hoch: 'M5 15l7-7 7 7', koerper: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M5 9.5l7 1 7-1M12 10.5V15M12 15l-3 6M12 15l3 6', suche: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', lernen: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z', lexikon: 'M5 6h14M5 12h14M5 18h9', mehr: 'M5 12h.01M12 12h.01M19 12h.01', weiter: 'M9 5l7 7-7 7', zurueck: 'M15 5l-7 7 7 7', dreh: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', ganz: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', gross: 'M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4', spiel: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14', mond: 'M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10' };
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

// ---- Aussehen ----
const dunkelMQ = matchMedia('(prefers-color-scheme: light)');
let thema = lies('thema', 'auto');
const kfAn = () => { try { const t = JSON.parse(localStorage.getItem('kompassFarben') || '{}').t; return !!t && t !== 'app' && !!root.dataset.theme; } catch { return false; } };   // Farbschema über 🎨 gewählt
const themaWaehlen = k => { thema = k; merke('thema', k); $(`#kfMenue button[data-k=${k}]`)?.click(); faerbeSeite(); document.querySelectorAll('[data-thema]').forEach(x => x.setAttribute('aria-pressed', x.dataset.thema === k)); };
function faerbeSeite() { const hell = kfAn() ? root.dataset.theme === 'light' : thema === 'hell' || (thema === 'auto' && (root.dataset.theme ? root.dataset.theme === 'light' : dunkelMQ.matches)); root.classList.toggle('hell', hell); $('meta[name=theme-color]').content = hell ? '#e9eef0' : '#0b1118'; }
dunkelMQ.addEventListener('change', faerbeSeite); new MutationObserver(faerbeSeite).observe(root, { attributeFilter: ['data-theme'] }); faerbeSeite();
const themaKnoepfe = () => `<div class="chips" role="group" aria-label="Aussehen">${[['dunkel', '☾ Dunkel'], ['hell', '☀ Hell'], ['auto', '◐ Auto']].map(([k, n]) => `<button data-thema="${k}" aria-pressed="${thema === k}">${n}</button>`).join('')}</div>`;

// ---- Daten ----
let B = [], L = [], T = {}, LQ = [], H = [], G = [], U = [], LEQ = {}, TH = [], WO = [], K = [], idB = {}, idL = {}, idK = {}, LH = {}; // K = 3D-Teile mit eigenem Namen; mit zu = gehört zum Lexikon-Eintrag; LH = was hilft je Lexikon-Eintrag
const norm = t => String(t || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const json = async u => { const a = await fetch(u); if (!a.ok) throw new Error(u + ' ' + a.status); return a.json(); };
const datenDa = Promise.all(['beschwerden', 'lexikon', 'teile', 'lexikon-quellen', 'erste-hilfe', 'gesund-leben', 'gesund-vorsorge', 'uebungen', 'teile-texte', 'teile-namen', 'lexikon-hilft', 'schwanger', 'kinder', 'werte', 'medizin', 'schwanger-wochen', 'lektionen-quellen'].map(n => json(`daten/${n}.json`))).then(([b, l, t, q, eh, g1, g2, u, tt, tn, lh, ts, tk, tw, tm, wo, lq]) => { LEQ = lq;
  B = b; L = l; T = t; LQ = q; H = eh; G = [...g1, ...g2]; U = u; TH = [...ts, ...tk, ...tw, ...tm]; WO = wo.filter(x => x.woche); WO.quellen = wo.find(x => x.quellen)?.quellen || []; for (const x of [...H, ...G, ...U, ...TH]) { x._n = norm(x.name); x._f = norm([STELLEN[x.stelle], x.id, ...(x.abk || []), ...[].concat(x.beispiele || [])].join(' ')); x._g = ''; } for (const x of B) { idB[x.id] = x; x._n = norm(x.name); x._f = norm([x.fachname, x.ort, ZONEN[x.zone]?.[0]].join(' ')); x._g = norm(x.gefuehl); }
  LH = lh; for (const k in tn) tn[k].art = 'Teil'; idK = { ...tt, ...tn }; K = Object.entries(idK).map(([id, x]) => Object.assign(x, { id, _z: 't-' + id, _n: norm(x.name), _f: norm(x.latein), _g: '' }));
  for (const x of L) { idL[x.id] = x; x._n = norm(x.name); x._f = norm(x.latein + ' ' + (x.region || '')); x._g = ''; }
});
const ANDERS = { ruecken: 'kreuzschmerzen rueckenschmerz', schnupfen: 'erkaeltung', migraene: 'migraene', ischias: 'ischias', hexenschuss: 'kreuzschmerzen', aderverkalkung: 'arteriosklerose', verkalkung: 'arteriosklerose kalk', verkalkte: 'kalk', verkalkter: 'kalk', verkalktes: 'kalk', verstopfte: 'verstopfte arteriosklerose', zucker: 'diabetes', durchblutung: 'schaufenster arterien', blutvergiftung: 'sepsis', alzheimer: 'demenz', schnarchen: 'schlafapnoe', abnehmen: 'uebergewicht', reanimation: 'wiederbelebung', herzdruckmassage: 'wiederbelebung', inkontinenz: 'blasenschwaeche', impotenz: 'erektionsstoerung', potenz: 'erektionsstoerung', bewusstlosigkeit: 'bewusstlos ohnmacht', ersticken: 'verschlucken', verschluckt: 'verschlucken', sport: 'bewegung uebungen', diaet: 'ernaehrung', menopause: 'wechseljahre', zaehne: 'zahn', fuesse: 'fuss', haende: 'hand', naegel: 'nagel', baender: 'band' };
// Was meistens gemeint ist, steht zuerst
const ZUERST = [[/^kopf(weh|schm|$)/, ['spannungskopfschmerz', 'migraene']], [/^ruecken/, ['kreuzschmerzen']], [/^bauch/, ['magen-darm-infekt', 'blaehungen', 'reizdarm', 'gastritis', 'blinddarmentzuendung']], [/^schulter/, ['impingement-schulter', 'kalkschulter', 'frozen-shoulder']], [/kalk/, ['kalkschulter', 'arteriosklerose']], [/^(ader|arter|verstopft)/, ['arteriosklerose', 'aderverkalkung']], [/^nacken/, ['nackenschmerzen']], [/^knie/, ['kniearthrose', 'meniskusriss']]];
function finde(liste, text) {
  const w = norm(text).trim().split(/\s+/).filter(Boolean); if (!w.length) return [];
  const vorn = ZUERST.filter(z => w.some(a => z[0].test(a))).flatMap(z => z[1]); return liste.map(x => { let p = w.length === 1 && vorn.includes(x.id) ? 20 - vorn.indexOf(x.id) : 0; for (const roh of w) { const a = roh.replace(/(.)weh$/, '$1schmerz'), teil = /(.{3,})schmerz(en)?$/.exec(a)?.[1]; const st = a.length > 5 ? a.replace(/(en|e|n|s)$/, '') : a, wo = [st, ...(ANDERS[a] || '').split(' ').filter(Boolean), ...(teil ? [teil] : [])];
    const q = Math.max(...wo.map((s, i) => (x._n.startsWith(s) ? 10 : new RegExp('[^a-z]' + s.replace(/[^a-z0-9]/g, '')).test(x._n) ? 9 : x._n.includes(s) ? 7 : x._f.includes(s) ? 4 : x._g.includes(s) ? 1 : 0) - (i ? (s === teil ? 3.5 : .5) : 0))); if (q <= 0) return [0, x]; p += q; }
    return [p + ({ häufig: 4, gelegentlich: 2 }[x.haeufigkeit] || 0), x]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}

// ---- 3D ----
let S = null, koerper = 'frau', wahl = koerper /* die App beginnt immer mit der Frau */, wahlNr = 0, bereit = null, blickHinten = false;
const NAMEN = { skin: ['Haut', '#d9a180'], muscles: ['Muskeln', '#c04a42'], skeleton: ['Knochen', '#efe6d0'], organs: ['Organe', '#d98579'], vessels: ['Adern', '#e0353b'], nerves: ['Nerven', '#f0cb52'] };
const lade = p => { if (still && aktSchicht === 'skin') return; const u = $('#laden u'); if (!u) return; u.style.width = p * 100 + '%'; $('#laden').classList.toggle('weg', p >= 1); };
const sag = t => { $('#hinweis').textContent = t; $('#hinweis').hidden = !t; };
const kaputt = e => { console.error(e); $('#laden').classList.remove('weg'); $('#laden').innerHTML = '<span>Der 3D-Körper konnte nicht geladen werden. Die Texte funktionieren trotzdem.</span>'; };
function schichtKnoepfe(akt) {
  $('#schichten').innerHTML = Object.entries(NAMEN).map(([k, [n, f]]) => `<button data-schicht="${k}" style="--f:${f}" aria-pressed="${k === akt}">${n}</button>`).join('');
  $('#geschlecht').innerHTML = [['mann', 'Mann'], ['frau', 'Frau']].map(([k, n]) => `<button data-koerper="${k}" aria-pressed="${k === koerper}">${n}</button>`).join('');
}
const hinweisZu = () => 'Tippe ein Teil an';
// Knochen still vorladen, damit das Antippen schnell reagiert
let vor = null, still = false;
function vorladen() { if (vor || navigator.connection?.saveData) return; vor = new Promise(r => setTimeout(r, 1200)).then(async () => { await bereit; if (!S || S.akt) return; still = true; try { await S.koerper(koerper); if (S.akt === koerper) await S.schicht('skeleton'); } catch { /* wird beim Antippen erneut versucht */ } still = false; }); }
let letzt3d = {}, nurHier = ''; // nurHier: auf dieser Seite wurde Mann oder Frau bewusst gewählt
const NUR = { 'an-prostata': 'mann', 'an-gebaermutter': 'frau', 'an-eierstoecke': 'frau', 'an-thymus': 'frau' }; // im 3D-Modell nur bei einem der beiden
/** 3D passend zur Seite: {teil,rot} · {nrsVon:Lexikon-id} · {schicht} */
async function zeig3d(was = {}) {
  if (koerper !== wahl) { koerper = wahl; schichtKnoepfe(aktSchicht); } // nach einem Teil, das es nur beim anderen gibt, zurück zur Auswahl
  if (nurHier !== location.hash) nurHier = ''; letzt3d = was; const nr = ++wahlNr, haut = !was.teil && !was.lexikon && !was.key && (was.schicht || 'skin') === 'skin';
  if (haut) { aktSchicht = 'skin'; schichtKnoepfe('skin'); sag(''); await zeigPerson(nr); return; }
  aktSchicht = was.schicht || ''; fotoWeg(); await bereit; S?.ohnePerson(); await vor; if (!S || nr !== wahlNr) return;
  try {
    if (S.akt !== koerper) { schichtKnoepfe(S.schichtName); await S.koerper(koerper); if (nr !== wahlNr) return; }
    if (was.teil) {
      const t = T[was.teil], anders = koerper === 'mann' ? 'frau' : 'mann';
      if (!t[koerper === 'mann' ? 'fein' : 'grob']) {
        const nur = 'Das gibt es nur bei' + (anders === 'mann' ? 'm Mann' : ' der Frau');
        if (nurHier) { S.loese(); aktSchicht = 'skin'; schichtKnoepfe('skin'); zeigFoto(); foto.dataset.sagt = 1; sag(nur); return; }
        koerper = anders; schichtKnoepfe(''); await S.koerper(koerper); if (nr !== wahlNr) return; was = { ...was, text: (was.text ? was.text + ' · ' : '') + nur.replace('Das gibt es', 'gibt es') };
      }
      schichtKnoepfe(''); sag(was.text || '');
      await S.zeige(t, { rot: !!was.rot, winkel: t.winkel * Math.PI / 180, rand: 1.9, mind: t.fokus ? .34 : .24, fokus: t.fokus, nah: t.nah }); return;
    }
    if (was.lexikon || was.key) {
      const nrs = was.key ? teileMit(was.key) : teileZu(was.lexikon); schichtKnoepfe('');
      if (nrs.length) { sag(was.text); const b = S.grenzen(nrs); await S.zeige(nrs, { winkel: b && S.vonHinten(b) ? Math.PI * .92 : .3, rand: 1.8, mind: .22 }); return true; }
      sag(''); S.loese(); aktSchicht = 'skin'; schichtKnoepfe('skin'); zeigFoto(); return false;
    }
    const s = was.schicht || 'skin'; schichtKnoepfe(s); sag(hinweisZu(s)); await S.schicht(s); if (nr === wahlNr && !was.bleib) S.ganz(blickHinten ? Math.PI : .28);
  } catch (e) { if (nr === wahlNr) kaputt(e); }
}
const teileMit = key => { const a = []; S?.teile.forEach((x, i) => { if (x[0] === key) a.push(i); }); return a; };
const teileZu = id => { const a = []; S?.teile.forEach((x, i) => { if (x[5] === id) a.push(i); }); return a; };
// Fotos von Mann und Frau: antippen, umdrehen, mit zwei Fingern vergrößern
const foto = $('#foto'), bild = $('#foto img'); let zoom = [1, 0, 0], aktSchicht = 'skin';
const FN = { mann: 'Mann', frau: 'Frau' };
function zoomen(z, x, y) { z = Math.min(5, Math.max(1, z)); const w = bild.offsetWidth * (z - 1) / 2 + 40 * (z > 1), h = bild.offsetHeight * (z - 1) / 2 + 40 * (z > 1); zoom = [z, Math.max(-w, Math.min(w, x)), Math.max(-h, Math.min(h, y))]; bild.style.transform = `translate(${zoom[1]}px,${zoom[2]}px) scale(${z})`; }
/** Haut = Fotos von vorn und hinten (Wunsch: kein 3D von außen) */
async function zeigPerson(nr) {
  zeigFoto(); if (!lies('gedreht', 0)) sag('Tippe auf eine Stelle'); new Image().src = `bilder/${koerper}-${blickHinten ? 'vorn' : 'hinten'}.webp`;
  await bereit; if (S && nr === wahlNr) { S.ohnePerson(); S.loese(); } vorladen();
}
function zeigFoto() {
  const seite = blickHinten ? 'hinten' : 'vorn', u = `bilder/${koerper}-${seite}.webp`; foto.hidden = false; seiten(); $('#leinwand').style.visibility = 'hidden';
  if (bild.getAttribute('src') !== u) { bild.src = u; bild.alt = `${FN[koerper]} von ${seite}. Tippe auf eine Stelle.`; zoomen(1, 0, 0); }
}
bild.addEventListener('load', () => { if (!foto.hidden) lade(1); });
const seiten = () => { $('#seiten').innerHTML = [['vorn', 'Vorne'], ['hinten', 'Hinten']].map(([k, n]) => `<button data-seite="${k}" aria-pressed="${(k === 'hinten') === blickHinten}">${n}</button>`).join(''); };
const fotoWeg = () => { delete foto.dataset.sagt; foto.hidden = true; $('#leinwand').style.visibility = ''; };
function zoneAufFoto(cx, cy) { const r = bild.getBoundingClientRect(); return zoneBei((cx - r.left) / r.width, (cy - r.top) / r.height, blickHinten); }
function zoneBei(fx, fy, hinten) {
  const x = 50 + fx * 500 - 300; let y = 25 + fy * 1125, best = null, d = 60;
  if (koerper === 'frau' && Math.abs(x) < 105) { const i = Math.max(1, HOEHEN.findIndex(h => h[0] >= y)), [a, b] = [HOEHEN[i - 1], HOEHEN[i]]; y = a[1] + (y - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); }
  for (const [k, ps] of Object.entries(FOTO[hinten ? 'hinten' : 'vorn'])) for (const p of ps) { const e = Math.hypot((p[2] ? x : Math.abs(x)) - p[0], y - p[1]); if (e < d) { d = e; best = k; } } return best;
}
{ const f = new Map(); let ab = null, start = null;
  const mitte = () => { const a = [...f.values()], n = a.length; return [a.reduce((s, p) => s + p[0], 0) / n, a.reduce((s, p) => s + p[1], 0) / n, n > 1 ? Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) : 0]; };
  const neu = () => { start = f.size ? { m: mitte(), z: [...zoom] } : null; };
  foto.addEventListener('pointerdown', e => { foto.setPointerCapture(e.pointerId); f.set(e.pointerId, [e.clientX, e.clientY]); ab = f.size === 1 ? [e.clientX, e.clientY, performance.now()] : null; neu(); });
  foto.addEventListener('pointermove', e => { if (!f.has(e.pointerId)) return; f.set(e.pointerId, [e.clientX, e.clientY]); const m = mitte(), s = start, z = s.m[2] && m[2] ? s.z[0] * m[2] / s.m[2] : s.z[0], q = foto.getBoundingClientRect(), k = Math.min(5, Math.max(1, z)) / s.z[0], ox = bild.offsetLeft, oy = bild.offsetTop + bild.offsetHeight / 2, px = s.m[0] - q.left - ox - s.z[1], py = s.m[1] - q.top - oy - s.z[2]; zoomen(z, m[0] - q.left - ox - px * k, m[1] - q.top - oy - py * k); });
  const auf = e => { const t = ab; f.delete(e.pointerId); neu(); if (e.type === 'pointerup' && t && !f.size && zoom[0] < 1.05 && Math.abs(e.clientX - t[0]) > 45 && Math.abs(e.clientX - t[0]) > 1.5 * Math.abs(e.clientY - t[1])) { blickHinten = !blickHinten; zeigFoto(); return; } /* wischen dreht um */ if (e.type !== 'pointerup' || !t || f.size || Math.hypot(e.clientX - t[0], e.clientY - t[1]) > 9 || performance.now() - t[2] > 600) return; ab = null; zurZone(zoneAufFoto(e.clientX, e.clientY), e.clientX, e.clientY); };
  foto.addEventListener('pointerup', auf); foto.addEventListener('pointercancel', auf);
  foto.addEventListener('wheel', e => { e.preventDefault(); const q = foto.getBoundingClientRect(), n = Math.min(5, Math.max(1, zoom[0] * Math.exp(-e.deltaY * .002))), k = n / zoom[0], ox = bild.offsetLeft, oy = bild.offsetTop + bild.offsetHeight / 2, x = e.clientX - q.left - ox, y = e.clientY - q.top - oy; zoomen(n, x - (x - zoom[1]) * k, y - (y - zoom[2]) * k); }, { passive: false });
}
function zurZone(z, x, y) { if (!z) return; const q = $('#buehne').getBoundingClientRect(), i = $('#tipp'); i.style.left = x - q.left + 'px'; i.style.top = y - q.top + 'px'; i.classList.remove('an'); void i.offsetWidth; i.classList.add('an'); merke('gedreht', 1); setTimeout(() => geh('z-' + z), 260); }
function getippt(t) {
  if (!t) return; if (t.person) return zurZone(zoneBei(t.u, t.v, !t.vorn), t.x, t.y);
  const [key, , seite, name, latein, lex] = t.teil; if (idK[key]) return geh('t-' + key); if (lex && idL[lex]) return geh('x-' + lex);
  const nrs = []; S.teile.forEach((x, i) => { if (x[0] === key) nrs.push(i); }); S.zeige(nrs, { rand: 1.8, mind: .22 }); sag(name);
  schreib(`${zurueck('koerper', 'Körper')}<h1>${esc(name)}</h1>${latein ? `<p class="fach" lang="la">${esc(latein)}</p>` : ''}${beschwerdenZuTeilen([key])}`);
}
function beschwerdenZuTeilen(keys) {
  const tr = []; for (const [n, t] of Object.entries(T)) { const w = [t.fein, !t.fein && t.grob].filter(Boolean).join('|'); if (!w) continue; const re = new RegExp('^(?:' + w + ')$'); if (keys.some(x => re.test(x))) tr.push([n, S.teile.filter(x => re.test(x[0])).length]); }
  tr.sort((a, b) => a[1] - b[1]); const aus = tr.filter(x => x[1] < 90).flatMap(([n]) => B.filter(b => b.teil === n)).slice(0, 8); return aus.length ? `<h2>Beschwerden an dieser Stelle</h2>${bListe(aus)}` : '';
}

// ---- Bausteine ----
const zurueck = (ziel, t) => `<button class="zurueck" data-geh="${ziel}">${ico('zurueck')}${esc(t)}</button>`;
const bListe = l => `<ul class="liste">${l.map(x => `<li><button data-geh="b-${x.id}"><b>${esc(x.name)}</b><span>${x.notfall ? '<i class="not" style="font-style:normal">Notfall · </i>' : ''}${esc(x.ort)}</span>${ico('weiter')}</button></li>`).join('')}</ul>`;
const lListe = l => `<ul class="liste">${l.map(x => `<li><button data-geh="${x._z || 'x-' + x.id}"><b>${esc(x.name)}</b><span>${esc(x.art)} · <i lang="la">${esc(x.latein)}</i></span>${ico('weiter')}</button></li>`).join('')}</ul>`;
// Telefonnummern zum Antippen
const et = t => esc(t).replace(/(?<![\d,.])(0\d{2,5}(?: \d{1,8}){1,5}|116 1(?:17|23)|112|110)(?!\d|[,.]\d)/g, n => `<a class="tel" href="tel:${n.replace(/ /g, '')}">${n}</a>`);
const karten = (l, art) => `<div class="eck">${l.map(x => `<button data-geh="${art}-${x.id}"><b>${esc(x.name)}</b><span>${esc(x.kurz || STELLEN[x.stelle])}</span></button>`).join('')}</div>`;
const punkte = (l, c) => `<ul class="p" style="--c:var(--${c})">${l.map(x => `<li>${et(x)}</li>`).join('')}</ul>`;
const suchfeld = (t, w = '') => `<div class="such">${ico('suche')}<input type="search" id="such" placeholder="${t}" aria-label="${t}" value="${esc(w)}" autocomplete="off" enterkeyhint="search"></div>`;
const quellenListe = q => `<ol>${q.map(x => `<li><a href="${esc(/^https:/.test(x.url) ? x.url : '#')}" target="_blank" rel="noopener noreferrer">${esc(x.titel)}</a></li>`).join('')}</ol>`;
const RAT = '<p class="klein leise">Die App erklärt und stellt keine Diagnose. Sie ersetzt keinen Arztbesuch. Im Notfall 112.</p>';
let film = null, takt = null, filmPause = null;
function schreib(html, titel) { tafel.innerHTML = html; tafel.scrollTop = 0; document.title = (titel ? titel + ' · ' : '') + 'Kompass Körper'; }
const geh = z => { if (location.hash === '#' + z) seite(); else location.hash = z; };

// ---- Seiten ----
let letzteListe = ['suche', 'Suchen'], mehrZahl = 40;
const STARTLEK = ['adern', 'herzinfarkt', 'bandscheibe', 'magen', 'lunge', 'kopfschmerz'];
const bereichKacheln = (art = '') => `<div class="kacheln ${art}">${Object.entries(BEREICHE).map(([k, n]) => `<button data-geh="bereich-${k}"><img src="bilder/bereich/${k}.webp" alt="" width="540" height="450" loading="lazy" decoding="async"><b>${n}</b>${art ? '' : `<span>${B.filter(x => x.bereich === k).length} Themen</span>`}</button>`).join('')}</div>`;
const START = () => {
  schreib(`<h1>Wo tut es weh?</h1><p>Tippe am Körper auf eine Stelle oder such nach einer Beschwerde.</p>${suchfeld('Knie, Schnupfen, Kopfweh …')}<div id="treffer"></div>
  <div id="ruhe"><div class="eck"><button class="k-hilfe" data-geh="hilfe"><b>Erste Hilfe</b><span>Schritt für Schritt im Notfall</span></button><button class="k-gesund" data-geh="gesund"><b>Gesund bleiben</b><span>Essen, Bewegung, Übungen, Vorsorge</span></button></div>${gruppenKarten()}
  <h2>Animierte Lektionen</h2><div class="eck">${LEKTIONEN.filter(l => STARTLEK.includes(l.id)).map((l, i) => `<button${i ? '' : ' class="gross"'} data-geh="lektion-${l.id}"><b>${l.name}</b><span>${i ? '' : 'Animierte Lektion: '}${i ? l.kurz : 'und ob man sie wieder frei bekommt'}</span></button>`).join('')}</div><button class="knopf b" data-geh="lernen">Alle ${LEKTIONEN.length} Lektionen</button>
  <h2>Nach Bereich</h2>${bereichKacheln()}${RAT}</div>`);
  zeig3d();
};
function SUCHE(bereich) {
  const l = bereich ? B.filter(x => x.bereich === bereich) : B, q = bereich ? '' : lies('such', '');
  letzteListe = bereich ? ['bereich-' + bereich, BEREICHE[bereich]] : ['suche', 'Suchen'];
  schreib(`${bereich ? zurueck('suche', 'Alle Bereiche') : ''}<h1>${bereich ? BEREICHE[bereich] : 'Beschwerden und Krankheiten'}</h1>${bereich ? '' : `${suchfeld('Beschwerde oder Körperteil', q)}`}<div id="treffer"></div><div id="ruhe">${bereich ? '' : `${bereichKacheln('klein')}`}<h2>${l.length} Einträge, häufige zuerst</h2><div id="lang"></div></div>`, bereich ? BEREICHE[bereich] : 'Suchen');
  mehrZahl = 40; const f = () => { $('#lang').innerHTML = bListe(l.slice(0, mehrZahl)) + (l.length > mehrZahl ? '<button class="knopf b" id="mehrzeigen">Mehr anzeigen</button>' : ''); $('#mehrzeigen')?.addEventListener('click', () => { mehrZahl += 80; f(); }); }; f();
  if (q) suchen(q); zeig3d(bereich ? { teil: { kopf: 'hirn', hals: 'hws', arm: 'manschette', hand: 'hand', herz: 'herz', lunge: 'lunge', bauch: 'darm', nieren: 'nieren', ruecken: 'wirbel', bein: 'hueftgelenk', knie: 'knie', fuss: 'fuss' }[bereich] } : {});
}
function ZONE(z) {
  const d = ZONEN[z]; if (!d) return START(); const l = B.filter(x => x.zone === z); letzteListe = ['z-' + z, d[0]];
  schreib(`${zurueck('koerper', 'Ganzer Körper')}<h1>${d[0]}</h1><p>${l.length} Beschwerden, häufige zuerst.</p>${bListe(l)}`, d[0]); zeig3d(d[1] ? { teil: d[1], text: d[0] } : {});
}
function BESCHWERDE(id) {
  const x = idB[id]; if (!x) return SUCHE(); const teile = x.teil ? T[x.teil] : null;
  schreib(`${zurueck(...letzteListe)}<h1>${esc(x.name)}</h1>${x.fachname && x.fachname !== x.name ? `<p class="fach">${esc(x.fachname)}</p>` : ''}
  ${x.notfall ? '<div class="notruf"><a href="tel:112">112</a><span>Das kann ein Notfall sein. Bei Verdacht sofort anrufen.</span></div>' : ''}
  ${DAZU[id] ? `<div class="reihe">${DAZU[id].map(z => { const [a] = z.split('-'), q = (a === 'hilfe' ? H : a === 'gesund' ? G : U).find(y => y.id === z.slice(a.length + 1)); return q ? `<button class="knopf b${a === 'hilfe' ? ' rot' : ''}" data-geh="${z}">${a === 'hilfe' ? 'Erste Hilfe' : a === 'uebung' ? 'Übung: ' + esc(q.name) : esc(q.name)}</button>` : ''; }).join('')}</div>` : ''}
  ${TH.some(t => t.beschwerden?.includes(id)) ? `<div class="reihe">${TH.filter(t => t.beschwerden?.includes(id)).slice(0, 4).map(t => `<button class="knopf b" data-geh="${t.gruppe}-${t.id}">${esc(t.name)}</button>`).join('')}</div>` : ''}
  <p class="marken"><span>${esc(x.ort)}</span><span>${esc(x.haeufigkeit)}</span></p>
  <div class="bild3d"><p>${esc(x.gefuehl)}</p></div>
  <h2>Was im Körper passiert</h2><p>${esc(x.was_passiert)}</p>
  <h2>Woher es kommt</h2><ul class="p">${x.ursachen.map(u => `<li${u.sicherheit === 'vermutet' ? ' class="v"' : ''}>${esc(u.text)}${u.sicherheit === 'vermutet' ? ' <em>vermutet</em>' : ''}</li>`).join('')}</ul>
  ${x.selbst_tun?.length ? `<h2>Was du selbst tun kannst</h2>${punkte(x.selbst_tun, 'gruen')}` : ''}
  ${x.vorbeugen?.length ? `<h2>So beugst du vor</h2>${punkte(x.vorbeugen, 'akz')}` : ''}
  ${x.behandlung ? `<h2>Was der Arzt tun kann</h2><p>${et(x.behandlung)}</p>` : ''}
  ${x.mythos ? `<div class="mythos"><h2>Oft gehört</h2><p>${esc(x.mythos)}</p></div>` : ''}
  ${x.arzt?.length ? `<div class="arzt"><h2>Wann du zum Arzt solltest</h2>${punkte(x.arzt, 'rot')}</div>` : ''}
  <details><summary>Quellen (${x.quellen.length})</summary>${quellenListe(x.quellen)}<p class="klein leise">Mit KI aus diesen Quellen zusammengestellt und noch nicht ärztlich geprüft.</p></details>${RAT}`, x.name);
  zeig3d(teile ? { teil: x.teil, rot: true, text: x.name } : {});
}
const DAZU = { schlaganfall: ['hilfe-schlaganfall-hilfe'], tia: ['hilfe-schlaganfall-hilfe'], herzinfarkt: ['hilfe-herzinfarkt-hilfe'], epilepsie: ['hilfe-krampfanfall'], ohnmacht: ['hilfe-bewusstlos'], nasenbluten: ['hilfe-nasenbluten-hilfe'], hitzschlag: ['hilfe-hitze'], verbrennung: ['hilfe-verbrennung'], 'allergischer-schock': ['hilfe-allergie-schock'],
  blasenschwaeche: ['uebung-beckenboden-sitzen', 'uebung-beckenboden-liegen'], piriformis: ['uebung-gesaess-dehnen'], 'oberer-ruecken-verspannung': ['uebung-schulterblaetter', 'uebung-schultern-kreisen'], panikattacke: ['uebung-bauchatmung'], kreuzschmerzen: ['uebung-bruecke', 'uebung-katze-kuh', 'uebung-vierfuessler'], nackenschmerzen: ['uebung-kopf-drehen', 'uebung-nacken-seite', 'uebung-kinn-zurueck'], kniearthrose: ['uebung-bein-heben-liegend', 'uebung-bein-strecken', 'gesund-ernaehrung-gelenke'], 'impingement-schulter': ['uebung-pendeln-arm'], 'achillodynie-mitte': ['uebung-wadenheben'], plantarfasziitis: ['uebung-fusssohle-dehnen'], hueftarthrose: ['uebung-bein-seitlich-heben', 'gesund-ernaehrung-gelenke'], karpaltunnelsyndrom: ['uebung-sehnen-gleiten'],
  bluthochdruck: ['gesund-ernaehrung-adern', 'gesund-bewegung'], arteriosklerose: ['gesund-ernaehrung-adern', 'gesund-rauchen'], 'hohes-cholesterin': ['gesund-ernaehrung-adern'], nierensteine: ['gesund-ernaehrung-nieren'], gicht: ['gesund-ernaehrung-gelenke'], osteoporose: ['gesund-ernaehrung-knochen'], schlafstoerungen: ['gesund-schlaf', 'uebung-bauchatmung'], schlafapnoe: ['gesund-schlaf'], 'diabetes-typ-2': ['gesund-ernaehrung', 'gesund-bewegung'], uebergewicht: ['gesund-ernaehrung', 'gesund-bewegung'], burnout: ['gesund-stress', 'uebung-bauchatmung'], 'angina-pectoris': ['hilfe-herzinfarkt-hilfe'], copd: ['gesund-rauchen'], lungenkrebs: ['gesund-rauchen'], alkoholabhaengigkeit: ['gesund-alkohol'], 'schwarzer-hautkrebs': ['gesund-sonnenschutz'], 'weisser-hautkrebs': ['gesund-sonnenschutz'], brustkrebs: ['gesund-vorsorge'], prostatakrebs: ['gesund-vorsorge'], darmkrebs: ['gesund-vorsorge'] };
const STELLEN = { nacken: 'Nacken', schulter: 'Schulter', 'ruecken-unten': 'Unterer Rücken', huefte: 'Hüfte', knie: 'Knie', wade: 'Wade und Achillessehne', fuss: 'Fuß', handgelenk: 'Hand und Handgelenk', gleichgewicht: 'Gleichgewicht', beckenboden: 'Beckenboden', ganz: 'Kraft für den ganzen Körper', atmen: 'Atmen und Entspannen' };
const KIHINWEIS = '<p class="klein leise">Mit KI aus diesen Quellen zusammengestellt und noch nicht ärztlich geprüft.</p>';
/** Bild auf der Bühne ohne 3D: male(c, w, h, uhr). Gibt eine Steuerung zurück */
function leinwandSeite(male) {
  const c = $('#film'), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches; let uhr = 1.8, vor = 0, laeuft = !ruhig, zeitVon = null; wahlNr++;
  app.dataset.film = ''; fotoWeg(); $('#leinwand').hidden = $('#schichten').hidden = $('#blick').hidden = $('#geschlecht').hidden = true; c.hidden = false; sag('');
  const zeichne = () => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (w < 40 || h < 40) return; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); male(c, w, h, uhr); };
  const tick = t => { const dt = vor ? Math.min(.05, (t - vor) / 1000) : 0; vor = t; if (zeitVon) uhr = zeitVon(); else if (laeuft) uhr += dt; zeichne(); film = requestAnimationFrame(tick); }; film = requestAnimationFrame(tick);
  return { nach: f => { zeitVon = f; }, um: () => (laeuft = !laeuft), get laeuft() { return laeuft; } };
}
const schild = (c, w, h, uhr) => { const g = c.getContext('2d'), r = Math.min(w, h) * .24 * (1 + .025 * Math.sin(uhr * 4)); g.clearRect(0, 0, w, h); g.fillStyle = '#c62c1c33'; g.beginPath(); g.arc(w / 2, h / 2, r * 1.25, 0, 7); g.fill(); g.fillStyle = '#c62c1c'; g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${r * .72}px Manrope,system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('112', w / 2, h / 2 + r * .04); };
function HILFE(id) {
  const x = H.find(y => y.id === id); app.dataset.knapp = x?.id === 'wiederbelebung' ? 'bild' : '';
  if (!x) { schreib(`${zurueck('koerper', 'Körper')}<h1>Erste Hilfe</h1><div class="notruf"><a href="tel:112">112</a><span>Lebensgefahr? Zuerst anrufen und das Handy auf laut stellen.</span></div>${karten([...H].sort((a, b) => (b.id === 'notruf') - (a.id === 'notruf')), 'hilfe')}<p class="klein leise">Diese Seiten ersetzen keinen Erste-Hilfe-Kurs. Kurse gibt es zum Beispiel beim DRK, bei den Johannitern, Maltesern und beim ASB.</p>`, 'Erste Hilfe'); leinwandSeite(schild); return; }
  schreib(`${zurueck('hilfe', 'Erste Hilfe')}<h1>${esc(x.name)}</h1><div class="notruf"><a href="tel:112">112</a><span>${x.notruf ? 'Sofort anrufen. Handy auf laut stellen.' : 'Bei Lebensgefahr sofort anrufen.'}</span></div>
  ${id === 'wiederbelebung' ? '<button class="knopf b" id="takt">Takt zum Drücken abspielen</button>' : ''}
  <h2>Daran erkennst du es</h2>${punkte(x.erkennen, 'rot')}<h2>So hilfst du</h2><ol class="schritte">${x.schritte.map(p => `<li><b>${esc(p.titel)}</b><p>${et(p.text)}</p></li>`).join('')}</ol>
  <div class="arzt"><h2>Das bitte nicht</h2>${punkte(x.nicht, 'rot')}</div><details><summary>Quellen (${x.quellen.length})</summary>${quellenListe(x.quellen)}${KIHINWEIS}</details><p class="klein leise">Diese Seite ersetzt keinen Erste-Hilfe-Kurs. Die Leitstelle der 112 sagt dir am Telefon, was du tun sollst.</p>`, x.name);
  const s = leinwandSeite(id === 'wiederbelebung' ? (c, w, h, u) => zeichneUebung(c, w, h, id, u) : schild), k = $('#takt'); if (k) k.onclick = () => {
    if (takt) { taktAus(); s.nach(null); k.textContent = 'Takt zum Drücken abspielen'; return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = new A(), T0 = a.currentTime + .1, d = 60 / 110; a.resume?.(); let n = 0;
    const plan = () => { while (T0 + (n + .25) * d < a.currentTime + .4) { const t = T0 + (n + .25) * d, o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .09); o.connect(g).connect(a.destination); o.start(t); o.stop(t + .1); n++; } };
    plan(); takt = { a, i: setInterval(plan, 100) }; s.nach(() => Math.max(0, a.currentTime - T0)); k.textContent = 'Takt anhalten'; };
}
function taktAus() { if (takt) { clearInterval(takt.i); takt.a.close(); takt = null; } }
function GESUND(id) {
  const x = G.find(y => y.id === id);
  if (!x) { const e = G.filter(y => /^(ernaehrung|trinken)/.test(y.id)), v = G.filter(y => ['vorsorge', 'impfungen', 'zahnpflege', 'sonnenschutz'].includes(y.id)), r = G.filter(y => !e.includes(y) && !v.includes(y));
    schreib(`${zurueck('koerper', 'Körper')}<h1>Gesund bleiben</h1><p>Was gut belegt ist, was nicht, und was du leicht umsetzen kannst.</p><h2>Essen und Trinken</h2>${karten(e, 'gesund')}<h2>Übungen für zu Hause</h2><p>${U.length} einfache Übungen ohne Geräte. Du siehst jede Bewegung.</p><button class="knopf" data-geh="uebungen">Zu den Übungen</button><h2>Bewegung, Schlaf und Gewohnheiten</h2>${karten(r, 'gesund')}<h2>Vorsorge und Schutz</h2>${karten(v, 'gesund')}${RAT}`, 'Gesund bleiben'); zeig3d(); return; }
  schreib(`${zurueck('gesund', 'Gesund bleiben')}<h1>${esc(x.name)}</h1><div class="bild3d"><p>${et(x.text)}</p></div>${x.punkte.map(p => `<h2 class="eng">${esc(p.titel)}</h2><p>${et(p.text)}</p>`).join('')}
  ${id === 'bewegung' ? '<button class="knopf" data-geh="uebungen">Übungen für zu Hause</button>' : ''}${x.mythos ? `<div class="mythos"><h2>Oft gehört</h2><p>${et(x.mythos)}</p></div>` : ''}${x.vorsicht ? `<div class="arzt"><h2>Gut aufpassen</h2><p>${et(x.vorsicht)}</p></div>` : ''}<details><summary>Quellen (${x.quellen.length})</summary>${quellenListe(x.quellen)}${KIHINWEIS}</details>${RAT}`, x.name);
  const teil = { 'ernaehrung-adern': 'schlagadern', 'ernaehrung-gelenke': 'gelenke', 'ernaehrung-nieren': 'nieren', 'ernaehrung-knochen': 'knochen', ernaehrung: 'darm', trinken: 'nieren', bewegung: 'muskeln', schlaf: 'hirn', rauchen: 'lunge', alkohol: 'leber', stress: 'hirn', zahnpflege: 'zaehne' }[id]; zeig3d(teil ? { teil, text: '' } : {});
}
// ---- Schwangerschaft, Kinder, Blutwerte, Medikamente ----
const GRUPPEN = {
  schwanger: ['Schwangerschaft', 'Von der ersten Woche bis zum Wochenbett', 'Was im Körper passiert, was guttut und wann du Hilfe brauchst.', 'gebaermutter'],
  kinder: ['Kinder', 'Fieber, Husten, Ausschlag und mehr', 'Was bei Kindern oft vorkommt, was hilft und wann ihr zum Arzt müsst. Bei Babys lieber einmal zu viel fragen.', ''],
  werte: ['Blutwerte', 'Was auf dem Laborzettel steht', 'Was die Werte bedeuten. Der Normalbereich kann in jedem Labor etwas anders sein. Es zählt der Bereich, der auf deinem Zettel steht.', 'schlagadern'],
  medizin: ['Medikamente', 'Wie sie wirken und worauf du achtest', 'Setz verordnete Medikamente nie allein ab. Frag bei Unsicherheit in der Arztpraxis oder Apotheke.', 'magen']
};
const skala = (s, n) => { if (!s) return ''; const w = s.bis - s.von; let von = s.von; const zahl = z => String(z).replace('.', ','), l = s.bereiche.map(b => { const a = [von, Math.min(b.bis, s.bis), b]; von = b.bis; return a; });
  return `<figure class="skala"><figcaption>${esc(n || 'Einordnung')}${s.fuer ? ' · ' + esc(s.fuer) : ''}${s.einheit ? ` <span>in ${esc(s.einheit)}</span>` : ''}</figcaption><div class="balken">${l.map(([a, b, x]) => `<i class="${esc(x.art)}" style="flex:${Math.max(.13, (b - a) / w)}"></i>`).join('')}</div><ul>${l.map(([a, b, x], i) => `<li><i class="${esc(x.art)}"></i><b>${i === 0 ? 'unter ' + zahl(b) : i === l.length - 1 ? 'ab ' + zahl(a) : zahl(a) + ' bis ' + zahl(b)}</b> ${esc(x.text)}</li>`).join('')}</ul></figure>`; };
function THEMEN(gr, id) {
  const [name, , text, teil] = GRUPPEN[gr], alle = TH.filter(x => x.gruppe === gr), x = alle.find(y => y.id === id), f = (n, t) => t ? `<h2 class="eng">${n}</h2><p>${et(t)}</p>` : '', li = (n, a, c) => a?.length ? `<h2>${n}</h2>${punkte(a, c)}` : '';
  if (!x) { letzteListe = [gr, name]; schreib(`${zurueck('lernen', 'Lernen')}<h1>${name}</h1><p>${text}</p>${gr === 'schwanger' && WO.length ? `<div class="eck"><button class="gross baby" data-geh="baby"><b>Dein Baby wächst</b><span>Sieh Woche für Woche, wie groß es ist und was es schon kann</span></button></div>` : ''}<ul class="liste">${alle.map(y => `<li><button data-geh="${gr}-${y.id}"><b>${esc(y.name)}</b><span>${esc(y.kurz)}</span>${ico('weiter')}</button></li>`).join('')}</ul>${gr === 'kinder' ? '<div class="reihe"><button class="knopf rot" data-geh="hilfe-wiederbelebung-kind">Erste Hilfe: Wiederbelebung beim Kind</button><button class="knopf b" data-geh="hilfe-vergiftung">Vergiftung und Giftnotruf</button></div>' : ''}${RAT}`, name); zeig3d(teil ? { teil, text: '' } : {}); return; }
  const i = alle.indexOf(x), n = alle[i + 1]; letzteListe = [gr + '-' + id, x.name];
  schreib(`${zurueck(gr, name)}<h1>${esc(x.name)}</h1>${x.abk?.length ? `<p class="fach">Auf dem Laborzettel: ${esc(x.abk.join(', '))}</p>` : x.beispiele?.length ? `<p class="fach">Zum Beispiel ${esc([].concat(x.beispiele).join(', '))}</p>` : ''}<div class="bild3d"><p>${et(x.text)}</p></div>${skala(x.skala)}${skala(x.skala2)}
  ${f('Wenn der Wert hoch ist', x.hoch)}${f('Wenn der Wert niedrig ist', x.niedrig)}${f('Wofür es ist', x.wofuer)}${f('So wirkt es im Körper', x.wirkt)}${x.punkte.map(p => `<h2 class="eng">${esc(p.titel)}</h2><p>${et(p.text)}</p>`).join('')}
  ${li(gr === 'medizin' ? 'Worauf du achten kannst' : 'Was hilft', x.hilft, 'gruen')}${li('Mögliche Nebenwirkungen', x.neben, 'gold')}${li('Vorsicht, wenn', x.nicht_mit, 'rot')}${f('In der Schwangerschaft', x.schwanger)}
  ${x.mythos ? `<div class="mythos"><h2>Oft gehört</h2><p>${et(x.mythos)}</p></div>` : ''}${x.vorsicht ? `<div class="arzt"><h2>Wann zum Arzt</h2><p>${et(x.vorsicht)}</p></div>` : ''}${x.beschwerden?.length ? `<h2>Passt dazu</h2>${bListe(x.beschwerden.map(b => idB[b]).filter(Boolean))}` : ''}${n ? `<div class="reihe"><button class="knopf" data-geh="${gr}-${n.id}">Weiter: ${esc(n.name)}</button></div>` : ''}<details><summary>Quellen (${x.quellen.length})</summary>${quellenListe(x.quellen)}${KIHINWEIS}</details>${RAT}`, x.name);
  zeig3d(x.teil || teil ? { teil: x.teil || teil, text: '' } : {});
}
let babyJetzt = 12;
/** Animation „Dein Baby wächst“ mit Regler für die Woche */
function BABY(w) {
  if (!WO.length) return THEMEN('schwanger'); let i = WO.findIndex(x => x.woche === +w); if (i < 0) i = Math.max(0, WO.findIndex(x => x.woche === babyJetzt)); let zeigt = WO[i].woche, von = zeigt, ab = 0; const zahl = z => String(z).replace('.', ',');
  schreib(`${zurueck('schwanger', 'Schwangerschaft')}<h1>Dein Baby wächst</h1><div class="regler"><button class="rund" id="bz" aria-label="Frühere Woche">${ico('zurueck')}</button><input type="range" id="br" min="0" max="${WO.length - 1}" step="1" value="${i}" aria-label="Schwangerschaftswoche"><button class="rund" id="bv" aria-label="Spätere Woche">${ico('weiter')}</button></div><div id="bt" aria-live="polite"></div><p class="klein leise">Die Wochen zählen ab dem ersten Tag der letzten Regel. Alle Maße sind Durchschnittswerte. Jedes Baby wächst anders.</p><div class="reihe"><button class="knopf b" data-geh="schwanger">Alle Themen zur Schwangerschaft</button></div>${WO.quellen.length ? `<details><summary>Quellen (${WO.quellen.length})</summary>${quellenListe(WO.quellen)}${KIHINWEIS}</details>` : ''}${RAT}`, 'Dein Baby wächst');
  const texte = () => { const x = WO[i]; babyJetzt = x.woche; $('#bt').innerHTML = `<h2>Woche ${x.woche}: ${esc(x.vergleich)}</h2><p class="fach">${x.laenge ? `Etwa ${zahl(x.laenge)}&nbsp;cm lang, ${x.mass === 'sitz' ? 'vom Kopf bis zum Po' : 'vom Kopf bis zur Ferse'}` : ''}${x.gewicht ? ` · etwa ${x.gewicht.toLocaleString('de-DE')}&nbsp;g` : ''}</p>${x.woche === 18 || x.woche === 20 ? '<p class="klein leise">Bis Woche 18 misst man vom Kopf bis zum Po, ab Woche 20 bis zur Ferse. Darum springt die Zahl hier.</p>' : ''}<h2 class="eng">Dein Baby</h2><p>${esc(x.baby)}</p><h2 class="eng">Du</h2><p>${esc(x.mutter)}</p>`; $('#bz').disabled = !i; $('#bv').disabled = i === WO.length - 1; };
  const zu = j => { i = Math.max(0, Math.min(WO.length - 1, j)); $('#br').value = i; von = zeigt; ab = performance.now(); texte(); };
  $('#br').oninput = e => zu(+e.target.value); $('#bz').onclick = () => zu(i - 1); $('#bv').onclick = () => zu(i + 1); texte();
  leinwandSeite((c, b, h, uhr) => { const k = Math.min(1, (performance.now() - ab) / 700), s = k * k * (3 - 2 * k); zeigt = von + (WO[i].woche - von) * s; zeichneBaby(c, b, h, zeigt, uhr, { laenge: WO[i].laenge, woche: WO[i].woche }); });
}
function UEBUNGEN() {
  schreib(`${zurueck('gesund', 'Gesund bleiben')}<h1>Übungen für zu Hause</h1><p>Beweg dich langsam und atme weiter. Es darf anstrengend sein, aber nicht stechen.</p>${Object.entries(STELLEN).map(([k, n]) => { const l = U.filter(x => x.stelle === k); return l.length ? `<h2>${n}</h2><ul class="liste">${l.map(x => `<li><button data-geh="uebung-${x.id}"><b>${esc(x.name)}</b><span>${esc(x.wofuer)}</span>${ico('weiter')}</button></li>`).join('')}</ul>` : ''; }).join('')}${RAT}`, 'Übungen'); zeig3d();
}
function UEBUNG(id) {
  const i = U.findIndex(y => y.id === id), x = U[i]; if (!x) return UEBUNGEN(); const n = U[(i + 1) % U.length];
  schreib(`<div class="oben">${zurueck('uebungen', 'Übungen')}<p class="fach">${STELLEN[x.stelle]}</p></div><h1>${esc(x.name)}</h1><p>${esc(x.wofuer)}</p><button class="knopf b" id="halt"></button><h2>So geht es</h2><ol class="schritte">${x.schritte.map(p => `<li><p>${esc(p)}</p></li>`).join('')}</ol><h2>Wie oft</h2><p>${esc(x.wie_oft)}</p><div class="arzt"><h2>Wann aufhören</h2><p>${et(x.achtung)}</p></div><div class="reihe"><button class="knopf" data-geh="uebung-${n.id}">Nächste: ${esc(n.name)}</button></div><details><summary>Quellen (${x.quellen.length})</summary>${quellenListe(x.quellen)}${KIHINWEIS}</details>${RAT}`, x.name);
  const s = leinwandSeite((c, w, h, u) => zeichneUebung(c, w, h, id, u)), k = $('#halt'), t = () => { k.innerHTML = ico(s.laeuft ? 'pause' : 'spiel') + (s.laeuft ? 'Bewegung anhalten' : 'Bewegung abspielen'); }; k.onclick = () => { s.um(); t(); }; t();
}
const ARTEN = { Knochen: 'Knochen', Muskel: 'Muskeln', Nerv: 'Nerven', Organ: 'Organe', Gelenk: 'Gelenke', Band: 'Bänder', Sehne: 'Sehnen', Arterie: 'Arterien', Vene: 'Venen', Knorpel: 'Knorpel', mehr: 'Kleine Teile' };
let lexArt = 'Knochen';
let lexWo = null; // Suchwort und Stelle im Lexikon, damit „Zurück“ dort weitermacht
tafel.addEventListener('scroll', () => { if (location.hash === '#lexikon' && $('#such') && lexWo?.da) lexWo.y = tafel.scrollTop; }, { passive: true });
function LEXIKON(neu) {
  if (lexWo && !neu) lexArt = lexWo.art; const wo = !neu && lexWo;
  const l = lexArt === 'mehr' ? K.filter(x => !x.zu) : L.filter(x => x.art === lexArt), g = {}; for (const x of l) (g[lexArt === 'mehr' ? x.art : x.region || ''] ||= []).push(x);
  schreib(`<h1>Lexikon</h1><p>${L.length + K.length} Teile des Körpers mit Namen und Aufgabe.</p>${suchfeld('Knochen, Muskel oder Nerv suchen')}<div id="treffer"></div><div id="ruhe"><div class="chips" role="group" aria-label="Art">${Object.entries(ARTEN).map(([k, n]) => `<button data-art="${k}" aria-pressed="${k === lexArt}">${n}</button>`).join('')}</div>${Object.entries(g).map(([r, a]) => (r ? `<h2>${esc(r)}</h2>` : '') + lListe(a)).join('')}</div>`, 'Lexikon');
  zeig3d({ schicht: { Muskel: 'muscles', Nerv: 'nerves', Organ: 'organs', Arterie: 'vessels', Vene: 'vessels', Sehne: 'muscles' }[lexArt] || 'skeleton' });
  lexWo = { art: lexArt, q: wo?.q || '', y: wo?.y || 0 }; if (lexWo.q) { $('#such').value = lexWo.q; suchen(lexWo.q); } tafel.scrollTop = lexWo.y; setTimeout(() => { if (lexWo) lexWo.da = 1; }, 60);
}
const FELDER = { funktion: 'Aufgabe', verlauf: 'Verlauf', versorgt: 'Versorgt', ursprung: 'Ursprung', ansatz: 'Ansatz', nerv: 'Gesteuert von', schmerz: 'Wenn er schmerzt', engstelle: 'Engstelle', ausfall: 'Bei Ausfall', anzahl: 'Anzahl im Körper', wissenswert: 'Gut zu wissen' };
function EINTRAG(id) {
  const x = idL[id]; if (!x) return LEXIKON(); lexArt = x.art; const h = LH[id] || {}, l = (h.mehr || []).map(i => idB[i]).filter(Boolean);
  schreib(`${zurueck('lexikon', 'Lexikon')}<h1>${esc(x.name)}</h1><p class="fach">${esc(x.art)} · <i lang="la">${esc(x.latein)}</i></p><dl>${Object.entries(FELDER).filter(([k]) => x[k]).map(([k, n]) => `<div><dt>${n}</dt><dd>${esc(x[k])}</dd></div>`).join('')}${h.hilft ? `<div><dt>Was hilft bei Beschwerden?</dt><dd>${esc(h.hilft)}</dd></div>` : ''}</dl>${l.length ? `<h2>Beschwerden und was hilft</h2>${bListe(l)}` : ''}<div id="dazu"></div>`, x.name);
  zeig3d({ lexikon: id, text: x.name }).then(ok => { const d = $('#dazu'); if (!d || location.hash !== '#x-' + id) return; const keys = [...new Set(teileZu(id).map(i => S.teile[i][0]))];
    d.innerHTML = ok === false ? (NUR[id] && NUR[id] !== koerper ? '<div id="fehlt"></div>' : '<p class="leise">Dieses Teil ist im 3D-Körper nicht einzeln enthalten.</p>') : ok && !l.length ? beschwerdenZuTeilen(keys) : ''; if ($('#fehlt')) nurAnders('#fehlt'); });
}
/** Kleine 3D-Teile ohne großen Lexikon-Eintrag: was es ist, was dort weh tun kann, was hilft */
function TEIL(key) {
  const x = idK[key]; if (!x) return LEXIKON(); const g = idL[x.zu], h = g && !x.hilft ? LH[x.zu] || {} : x, l = (h.mehr || []).map(i => idB[i]).filter(Boolean), feld = (n, t) => t ? `<div><dt>${n}</dt><dd>${esc(t)}</dd></div>` : ''; lexArt = g ? g.art : 'mehr';
  schreib(`${zurueck('lexikon', 'Lexikon')}<h1>${esc(x.name)}</h1><p class="fach">Lateinisch · <i lang="la">${esc(x.latein)}</i></p><dl>${feld('Was ist das?', x.was)}${feld('Was kann hier sein?', x.problem)}${feld('Was hilft?', x.hilft)}</dl><div id="fehlt"></div>${g ? `<h2>Gehört zu</h2>${lListe([g])}${h.hilft && h !== x ? `<dl>${feld('Was hilft bei Beschwerden? (' + g.name + ')', h.hilft)}</dl>` : ''}` : ''}${l.length ? `<h2>Beschwerden und was hilft</h2>${bListe(l)}` : ''}<div id="dazu"></div><p class="klein leise">Mit KI geschrieben und noch nicht ärztlich geprüft.</p>`, x.name);
  zeig3d({ key, text: x.name }).then(ok => { if (!$('#dazu') || location.hash !== '#t-' + key) return; if (ok === false) nurAnders('#fehlt'); else if (ok && !l.length) $('#dazu').innerHTML = beschwerdenZuTeilen([key]); });
}
function nurAnders(wo) { const f = koerper === 'frau'; $(wo).innerHTML = `<p class="leise">Im 3D-Körper ${f ? 'der Frau' : 'vom Mann'} ist dieses Teil nicht einzeln enthalten.</p><button class="knopf b" data-koerper="${f ? 'mann' : 'frau'}">${f ? 'Am Mann' : 'An der Frau'} zeigen</button>`; }
const gruppenKarten = () => `<div class="eck">${Object.entries(GRUPPEN).map(([k, [n, t]]) => `<button class="g-${k}" data-geh="${k}"><b>${n}</b><span>${t}</span></button>`).join('')}</div>`;
function LERNEN() {
  const f = lies('fertig', []), h = k => f.includes(k) ? ' · angesehen' : '';
  schreib(`<h1>Lernen</h1><div class="eck"><button class="k-hilfe" data-geh="hilfe"><b>Erste Hilfe</b><span>${H.length} Notfälle, Schritt für Schritt</span></button><button class="k-gesund" data-geh="gesund"><b>Gesund bleiben</b><span>Mit ${U.length} Übungen zum Mitmachen</span></button></div>${gruppenKarten()}<h2>Animierte Lektionen</h2><div class="eck">${LEKTIONEN.map((l, i) => `<button${i ? '' : ' class="gross"'} data-geh="lektion-${l.id}"><b>${l.name}</b><span>${l.kurz}${h('l-' + l.id) || (l.id === 'adern' ? h('adern') : '')}</span></button>`).join('')}</div><h2>Rundgänge im 3D-Körper</h2><div class="eck">${RUNDGAENGE.map(r => `<button data-geh="tour-${r.id}"><b>${r.name}</b><span>${r.kurz}${h(r.id)}</span></button>`).join('')}</div><h2>Quiz</h2><p>Zehn Fragen: Was leuchtet da im Körper, und was stimmt wirklich?${lies('rekord', 0) ? ` Dein bestes Ergebnis: ${lies('rekord', 0)} von 10.` : ''}</p><button class="knopf" data-geh="quiz">Quiz starten</button>`, 'Lernen'); zeig3d();
}
const fertig = k => { const f = lies('fertig', []); if (!f.includes(k)) merke('fertig', [...f, k]); };
const leiste = (n, i) => `<div class="punkte">${Array.from({ length: n }, (_, j) => `<button data-schritt="${j}" class="${j <= i ? 'an' : ''}" aria-label="Schritt ${j + 1} von ${n}"></button>`).join('')}</div>`;
const TOURZONE = { knie: 'knie', schulter: 'schulter', nierensteine: 'nieren', achilles: 'achillessehne', erkaeltung: 'nase', ruecken: 'ruecken-unten' };
let schrittGeh = null;
function TOUR(id) {
  const r = RUNDGAENGE.find(x => x.id === id); if (!r) return LERNEN(); let i = 0; const n = r.schritte.length, z = TOURZONE[id]; letzteListe = ['tour-' + id, r.name];
  const m = () => { const [t, text, teil, rot] = r.schritte[i]; schreib(`<div class="oben">${zurueck('lernen', 'Lernen')}<p class="fach">${r.name}</p></div>${leiste(n, i)}<div class="schritt" aria-live="polite"><h2>${t}</h2><p>${text}</p></div><div class="reihe">${i ? `<button class="knopf b" data-schritt="${i - 1}">Zurück</button>` : ''}${i < n - 1 ? `<button class="knopf" data-schritt="${i + 1}">Weiter</button>` : `<button class="knopf" data-geh="z-${z}">Alle Beschwerden: ${ZONEN[z][0]}</button>`}</div>${arztKasten('tour-' + id)}${RAT}`, r.name); if (i === n - 1) fertig(id); zeig3d({ teil, rot, text: '' }); };
  schrittGeh = j => { i = j; m(); }; m();
}
const arztKasten = id => LEKTIONARZT[id] ? `<div class="arzt"><h2>Was der Arzt tun kann</h2><p>${et(LEKTIONARZT[id])}</p></div>` : '';
function LEKTIONSSEITE(id) {
  const LEKTION = LEKTIONEN.find(l => l.id === id); if (!LEKTION) return LERNEN(); const bild = FILME[id] || FILME2[id] || FILME3[id] || FILME4[id] || FILME5[id] || FILME6[id] || FILME7[id] || FILME8[id] || male, naechste = LEKTIONEN[LEKTIONEN.indexOf(LEKTION) + 1];
  const n = LEKTION.schritte.length, c = $('#film'), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches; letzteListe = ['lektion-' + id, LEKTION.name];
  let zeit = .9, uhr = 0, laeuft = false, neu = true, bis = 0, tempo = 1, alt = -1, vor = 0; const still = () => ruhig || modus() === 'zu'; wahlNr++;
  schreib(`<div class="oben">${zurueck('lernen', 'Lernen')}<p class="fach">${LEKTION.name}</p></div><div id="leiste"></div><div class="regler"><button class="rund" id="spiel"></button><input type="range" id="zeit" min="0" max="${n}" step="0.01" aria-label="Stelle in der Lektion"><button class="knopf b" id="tempo" aria-label="Geschwindigkeit">1×</button></div><div class="schritt" id="text" aria-live="polite"></div><div class="reihe" id="gehen"></div>${arztKasten(id)}<h2>Mehr dazu</h2>${bListe(LEKTION.mehr.map(k => idB[k]).filter(Boolean))}${LEQ[id] ? `<details><summary>Quellen (${LEQ[id].length})</summary>${quellenListe(LEQ[id])}${KIHINWEIS}</details>` : ''}${RAT}`, LEKTION.name);
  app.dataset.film = ''; fotoWeg(); $('#leinwand').hidden = $('#schichten').hidden = $('#blick').hidden = $('#geschlecht').hidden = true; c.hidden = false; sag('');
  const knopf = () => { $('#spiel').innerHTML = ico(laeuft ? 'pause' : 'spiel'); $('#spiel').setAttribute('aria-label', laeuft ? 'Pause' : 'Abspielen'); };
  const zeichne = () => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w) return; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); bild(c, w, h, zeit, uhr); };
  const texte = () => { const i = Math.min(n - 1, Math.floor(zeit)); $('#zeit').value = zeit; if (i === alt) return; alt = i; const [t, x] = LEKTION.schritte[i]; $('#leiste').innerHTML = leiste(n, i); $('#text').innerHTML = `<h2>${t}</h2><p>${et(x)}</p>`; $('#gehen').innerHTML = (i ? `<button class="knopf b" data-schritt="${i - 1}">Zurück</button>` : '') + (i < n - 1 ? `<button class="knopf" data-schritt="${i + 1}">Weiter</button>` : naechste ? `<button class="knopf" data-geh="lektion-${naechste.id}">Nächste Lektion</button>` : '<button class="knopf" data-geh="quiz">Zum Quiz</button>'); if (i === n - 1) fertig('l-' + id); };
  bis = n; schrittGeh = j => { neu = false; laeuft = !still(); zeit = laeuft ? j : j + .9; bis = j + .98; vor = 0; knopf(); texte(); zeichne(); }; filmPause = () => { laeuft = false; knopf(); };
  $('#spiel').onclick = () => { laeuft = !laeuft; bis = n; if (laeuft && (neu || zeit >= n - .01)) zeit = 0; neu = false; vor = 0; knopf(); texte(); }; $('#zeit').oninput = e => { zeit = +e.target.value; neu = laeuft = false; knopf(); texte(); zeichne(); };
  $('#tempo').onclick = e => { tempo = { 1: 1.5, 1.5: 2, 2: .5, .5: 1 }[tempo]; e.target.textContent = String(tempo).replace('.', ',') + '×'; };
  const tick = t => { const dt = vor ? Math.min(.05, (t - vor) / 1000) : 0; vor = t; if (!ruhig || laeuft) uhr += dt * tempo; if (laeuft) { zeit = Math.min(bis, zeit + dt * tempo / 11); if (zeit >= bis) { laeuft = false; knopf(); } texte(); } if (!ruhig || laeuft) zeichne(); film = requestAnimationFrame(tick); };
  knopf(); texte(); zeichne(); film = requestAnimationFrame(tick); window.kkFilm = z => { zeit = z; laeuft = false; knopf(); texte(); zeichne(); };
}
function filmAus() { taktAus(); delete app.dataset.knapp; if (film) cancelAnimationFrame(film); film = null; schrittGeh = filmPause = null; if ('film' in app.dataset) { delete app.dataset.film; $('#leinwand').hidden = $('#schichten').hidden = $('#blick').hidden = $('#geschlecht').hidden = false; $('#film').hidden = true; } }
const misch = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
async function QUIZ() {
  const hier = seitenNr; schreib('<h1>Quiz</h1><p>Fragen werden gemischt.</p>', 'Quiz'); await zeig3d({ schicht: 'skeleton' }); if (hier !== seitenNr) return;
  const mit3d = S?.teile.length ? L.filter(x => ['Knochen', 'Muskel', 'Organ'].includes(x.art) && teileZu(x.id).length) : [];
  const f3 = misch(mit3d).slice(0, 5).map(x => { const f = misch(L.filter(y => y.art === x.art && y.id !== x.id && y.name !== x.name)).sort((a, b) => (b.region === x.region) - (a.region === x.region)).slice(0, 3); return { lex: x.id, frage: { Knochen: 'Welcher Knochen leuchtet hier?', Muskel: 'Welcher Muskel leuchtet hier?', Organ: 'Welches Organ leuchtet hier?' }[x.art], antworten: [x.name, ...f.map(y => y.name)], weil: x.funktion }; });
  const fragen = misch([...f3, ...misch(FRAGEN).slice(0, 10 - f3.length)]); let i = 0, gut = 0;
  const frage = () => {
    const q = fragen[i], a = misch(q.antworten); schreib(`${zurueck('lernen', 'Quiz beenden')}<div class="quizbalken"><i style="width:${i * 10}%"></i></div><p class="fach">Frage ${i + 1} von 10</p><h1>${esc(q.frage)}</h1><div class="antwort">${a.map(t => `<button>${esc(t)}</button>`).join('')}</div><div id="weil" aria-live="polite"></div>`, 'Quiz');
    if (q.lex) zeig3d({ lexikon: q.lex, text: '' }); else zeig3d(q.teil ? { teil: q.teil, text: '' } : { schicht: 'skin' });
    tafel.querySelectorAll('.antwort button').forEach(b => b.onclick = () => { const ok = b.textContent === q.antworten[0]; if (ok) gut++; tafel.querySelectorAll('.antwort button').forEach(x => { x.disabled = true; if (x.textContent === q.antworten[0]) x.classList.add('ja'); }); if (!ok) b.classList.add('nein');
      $('#weil').innerHTML = `<p><b>${ok ? 'Richtig.' : 'Nicht ganz. Richtig ist: ' + esc(q.antworten[0]) + '.'}</b> ${esc(q.weil)}</p><button class="knopf" id="naechste">${i < 9 ? 'Nächste Frage' : 'Ergebnis'}</button>`; $('#naechste').onclick = () => { i++; i < 10 ? frage() : ende(); }; $('#naechste').scrollIntoView({ block: 'nearest' }); });
  };
  const ende = () => { merke('rekord', Math.max(gut, lies('rekord', 0))); schreib(`<h1>${gut >= 8 ? 'Stark!' : gut >= 5 ? 'Gut gemacht' : 'Ein guter Anfang'}</h1><p class="zahl">${gut} von 10</p><p>${gut >= 8 ? 'Du kennst dich im Körper aus.' : 'Schau dir die Rundgänge an und versuch es noch einmal.'}</p><div class="reihe"><button class="knopf" id="nochmal">Noch einmal</button><button class="knopf b" data-geh="lernen">Zu den Rundgängen</button></div>`, 'Quiz'); $('#nochmal').onclick = QUIZ; zeig3d(); };
  frage();
}
function MEHR() {
  schreib(`<h1>Mehr</h1><h2>Aussehen</h2>${themaKnoepfe()}
  <h2>Bitte beachten</h2><p>Diese App erklärt, wie der Körper funktioniert und woher Beschwerden kommen. Sie ist kein Medizinprodukt. Sie stellt keine Diagnose und ersetzt keine ärztliche Untersuchung.</p><p>Bei starken, plötzlichen oder unklaren Beschwerden: Arzt fragen. In Deutschland hilft außerhalb der Sprechzeiten die <a href="tel:116117">116 117</a>, im Notfall die <a href="tel:112">112</a>.</p>
  <h2>Woher die Texte kommen</h2><p>Die ${B.length} Beschwerden wurden mit KI aus öffentlich zugänglichen Quellen zusammengestellt, etwa gesundheitsinformation.de, gesund.bund.de und medizinischen Leitlinien. Das gilt auch für Erste Hilfe, Übungen, „Gesund bleiben“, Schwangerschaft, Kinder, Blutwerte, Medikamente und die Lektionen. Ausgewertet wurden Suchauszüge, nicht immer die ganzen Seiten. Warnzeichen und Angaben zur Häufigkeit beruhen teils auf allgemeinem medizinischem Wissen. <b>Eine ärztliche Prüfung steht noch aus.</b> Die Quellen stehen bei jedem Eintrag.</p>
  <details><summary>Quellen des Lexikons (${LQ.length})</summary>${quellenListe(LQ)}</details>
  <h2>Bilder und 3D-Körper</h2><p class="klein"><b>Mann und Frau von außen:</b> Fotos mit der KI von Canva erzeugt. Es sind keine echten Personen.</p><p class="klein"><b>Mann:</b> Z-Anatomy, aufbereitet von svitylo-3d-anatomy-data, Lizenz <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Haut: BodyParts3D © The Database Center for Life Science, <a href="https://creativecommons.org/licenses/by/4.0/deed.de" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, aus open-anatomy-3d. Beides angepasst: ausgewählt, eingefärbt, deutsch benannt, bekleidet.</p><p class="klein"><b>Frau:</b> dasselbe Modell, auf den Körper der Frau angepasst (CC BY-SA 4.0). Weibliche Organe aus open-anatomy-3d (CC BY 4.0) mit Daten aus dem Human Reference Atlas (HuBMAP, CC BY 4.0). Körperform von MakeHuman (CC0). Knochen und Muskeln stammen also von einem Mann, zum Beispiel ist das Becken nicht typisch weiblich geformt.</p><p class="klein">Die angepassten Modelle stehen unter denselben Lizenzen. 3D-Technik: three.js (MIT). Schrift: Manrope (SIL Open Font License).</p>
  <h2>Deine Daten</h2><p>Aussehen, Fortschritt und letzte Suche bleiben nur auf deinem Gerät. Die App hat keine Werbung, keine Cookies und zählt keine Besucher.</p>${/kompassapps/.test(location.hostname) ? '<p>Die Webseite liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie deine IP-Adresse. Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.</p>' : ''}<button class="knopf b" id="leeren">Fortschritt löschen</button>`, 'Mehr');
  $('#leeren').onclick = e => { for (const k of ['fertig', 'rekord', 'such']) merke(k, null); e.target.textContent = 'Gelöscht'; }; zeig3d();
}

// ---- Weg durch die App ----
let seitenNr = 0;
// Ist die Seite trotzdem vergrößert (Bedienungshilfe, Falt-Handy), passt sich die App in den sichtbaren Teil ein, damit kein Knopf verschwindet
{ const v = window.visualViewport, passe = () => { const st = app.style, gross = v.scale > 1.02; st.width = gross ? v.width + 'px' : ''; st.height = gross ? v.height + 'px' : ''; st.transformOrigin = '0 0'; st.transform = gross ? `translate(${v.pageLeft}px,${v.pageTop}px)` : ''; }; if (v) { v.addEventListener('resize', passe); v.addEventListener('scroll', passe); passe(); } }
const NAV = [['koerper', 'Körper'], ['suche', 'Suchen'], ['lernen', 'Lernen'], ['lexikon', 'Lexikon'], ['mehr', 'Mehr']];
async function seite() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'koerper', nr = ++seitenNr; app.toggleAttribute('data-heim', h === 'koerper'); filmAus(); await datenDa; if (nr !== seitenNr) return;
  const [a] = h.split('-'), rest = h.slice(a.length + 1), tab = { z: 'koerper', b: 'suche', bereich: 'suche', x: 'lexikon', t: 'lexikon', tour: 'lernen', lektion: 'lernen', quiz: 'lernen', hilfe: 'lernen', gesund: 'lernen', uebung: 'lernen', uebungen: 'lernen', baby: 'lernen', schwanger: 'lernen', kinder: 'lernen', werte: 'lernen', medizin: 'lernen' }[a] || a;
  $('#nav').innerHTML = NAV.map(([k, n]) => `<button data-geh="${k}"${k === tab ? ' aria-current="page"' : ''}>${ico(k)}${n}</button>`).join('');
  ({ suche: () => SUCHE(), bereich: () => SUCHE(BEREICHE[rest] ? rest : ''), z: () => ZONE(rest), b: () => BESCHWERDE(rest), lexikon: LEXIKON, x: () => EINTRAG(rest), t: () => TEIL(rest), lernen: LERNEN, tour: () => TOUR(rest), lektion: () => LEKTIONSSEITE(rest), quiz: QUIZ, mehr: MEHR, hilfe: () => HILFE(rest), gesund: () => GESUND(rest), baby: () => BABY(rest), ...Object.fromEntries(Object.keys(GRUPPEN).map(k => [k, () => THEMEN(k, rest)])), uebungen: UEBUNGEN, uebung: () => UEBUNG(rest) }[a] || START)(); griff();
}
function suchen(w) {
  const t = $('#treffer'), r = $('#ruhe'); if (!t) return; r.hidden = !!w.trim(); if (!w.trim()) { t.innerHTML = ''; return; }
  const imLex = location.hash === '#lexikon', b = finde(B, w).slice(0, imLex ? 6 : 25), l = finde([...L, ...K], w).slice(0, imLex ? 40 : 6), tb = b.length ? `<h2>Beschwerden</h2>${bListe(b)}` : '', tl = l.length ? `<h2>Lexikon</h2>${lListe(l)}` : '';
  const eh = finde(H, w).slice(0, 4), ge = finde(G, w).slice(0, 4), nw = norm(w.trim()), le = nw.length > 2 ? LEKTIONEN.filter(x => norm(x.name).includes(nw) || norm(x.kurz).includes(nw)).slice(0, 4) : [], ue = finde(U, w).slice(0, 4), te = finde(TH, w).slice(0, 6), li = (l, a, n) => l.length ? `<h2>${n}</h2><ul class="liste">${l.map(x => `<li><button data-geh="${a}-${x.id}"><b>${esc(x.name)}</b><span>${esc(x.kurz || STELLEN[x.stelle])}</span>${ico('weiter')}</button></li>`).join('')}</ul>` : '';
  const th = Object.keys(GRUPPEN).map(k => li(te.filter(x => x.gruppe === k), k, GRUPPEN[k][0])).join(''), vorn = te.some(x => norm(x.name).startsWith(nw)); // passt der Name genau, steht der Bereich oben
  t.innerHTML = (imLex ? tl + tb : li(eh, 'hilfe', 'Erste Hilfe') + (vorn ? th + tb : tb) + li(le, 'lektion', 'Animierte Lektionen') + (vorn ? '' : th) + li(ge, 'gesund', 'Gesund bleiben') + li(ue, 'uebung', 'Übungen') + tl) || `<p>Nichts gefunden zu „${esc(w)}“. Versuch ein kürzeres Wort oder den Körperteil.</p>`;
}
document.addEventListener('input', e => { if (e.target.id === 'such') { suchen(e.target.value); if (/^#suche/.test(location.hash)) merke('such', e.target.value); if (location.hash === '#lexikon' && lexWo) lexWo.q = e.target.value; } });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.geh) { if (d.geh === 'koerper' && b.closest('#nav') && modus() === 'zu') modusSetzen('normal'); geh(d.geh); } else if (d.schritt) schrittGeh?.(+d.schritt); else if (d.art) { lexArt = d.art; LEXIKON(1); }
  else if (d.thema) themaWaehlen(d.thema);
  else if (d.schicht) zeig3d({ schicht: d.schicht }); else if (d.koerper) { if (d.koerper !== koerper) { koerper = wahl = d.koerper; nurHier = location.hash; if (/^#(b|z|x|t|bereich|tour)-/.test(location.hash) && !/^#tour/.test(location.hash)) seite(); else zeig3d(letzt3d.teil || letzt3d.lexikon || letzt3d.key ? letzt3d : { schicht: aktSchicht }); } }
  else if (d.seite) { blickHinten = d.seite === 'hinten'; zeigFoto(); }
  else if (d.blick === 'dreh') { blickHinten = !blickHinten; foto.hidden ? S?.wende() : zeigFoto(); } else if (d.blick === 'ganz') { blickHinten = false; if (foto.hidden) S?.ganz(.28); else { zeigFoto(); zoomen(1, 0, 0); } } else if (d.blick === 'gross') modusSetzen(modus() === 'gross' ? 'normal' : 'gross'); else if (d.modus) modusSetzen(d.modus);
  else if (d.blick === 'thema') themaWaehlen(root.classList.contains('hell') ? 'dunkel' : 'hell');
});
addEventListener('hashchange', () => { if (modus() === 'gross') modusSetzen('normal'); seite(); });
// ---- Körper groß, normal oder weg (Handy und Klapp-Handy hochkant) ----
const MODI = ['zu', 'normal', 'gross'], modus = () => app.dataset.modus || 'normal';
function griff() {
  const m = modus(), w = 'film' in app.dataset ? 'Bild' : 'Körper', k = (z, n, i) => `<button data-modus="${z}">${ico(i)}${n}</button>`;
  $('#griff').innerHTML = (m === 'normal' ? k('gross', w + ' groß', 'runter') : '<span></span>') + '<i></i>' + (m === 'zu' ? k('normal', w + ' zeigen', 'runter') : m === 'gross' ? k('normal', 'Kleiner', 'hoch') : k('zu', 'Nur Text', 'hoch'));
}
function modusSetzen(m) {
  if (m === 'zu') filmPause?.();
  if (m === 'normal') delete app.dataset.modus; else app.dataset.modus = m; griff(); $('#gross').setAttribute('aria-pressed', m === 'gross');
  if (m !== 'zu') requestAnimationFrame(() => requestAnimationFrame(() => { if (foto.hidden && !('film' in app.dataset) && S && !S.wahl.length) S.ganz(blickHinten ? Math.PI : .28); }));
}
{ const g = $('#griff'), hoch = () => { const b = $('#buehne'), n = b.clientHeight > 0 && b.clientHeight < 335 && getComputedStyle(g).display !== 'none'; b.toggleAttribute('data-niedrig', n); }; new ResizeObserver(hoch).observe($('#buehne')); let y0 = null, gewischt = 0; g.addEventListener('pointerdown', e => { y0 = e.clientY; });
  addEventListener('pointerup', e => { if (y0 === null) return; const d = e.clientY - y0, j = MODI.indexOf(modus()) + Math.sign(d); y0 = null; if (Math.abs(d) > 22) { gewischt = performance.now(); if (MODI[j]) modusSetzen(MODI[j]); } });
  addEventListener('click', e => { if (performance.now() - gewischt < 350) { e.stopPropagation(); e.preventDefault(); } }, true); // nach dem Wischen nichts darunter auslösen
  addEventListener('pointercancel', () => { y0 = null; }); }
$('#blick').innerHTML = [['dreh', 'Andere Seite zeigen', 'dreh'], ['ganz', 'Ganzen Körper zeigen', 'ganz'], ['gross', 'Körper größer oder kleiner', 'gross'], ['thema', 'Hell oder dunkel', 'mond']].map(([k, n, i]) => `<button data-blick="${k}"${k === 'gross' ? ' id="gross"' : ''} aria-label="${n}" title="${n}">${ico(i)}</button>`).join('');
schichtKnoepfe('skin');
bereit = (async () => { try { S = buehne($('#leinwand'), { tippen: getippt, fortschritt: lade }); window.kk = S; } catch (e) { kaputt(e); } })();
seite().catch(e => { console.error(e); schreib('<h1>Das hat nicht geklappt</h1><p>Die Inhalte konnten nicht geladen werden. Prüfe deine Internetverbindung und lade die Seite neu.</p><button class="knopf" id="neuladen">Neu laden</button>'); $('#neuladen').onclick = () => location.reload(); });
// Als App installierbar und ohne Netz nutzbar, nur auf der eigenen Webseite
if ('serviceWorker' in navigator && /kompassapps\.de$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
