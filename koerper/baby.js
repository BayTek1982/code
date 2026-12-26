// „Dein Baby wächst“: Schnitt durch die Gebärmutter, Woche 4 bis 40. zeichneBaby(canvas, w, h, woche, uhr, {laenge, einheit})
import { rampe, kugel } from './film.js';
import { bahn, stoff, strich, lupe, szene, misch } from './filme.js';
const { sin, cos, PI, min, max } = Math;
const linie = (w, p) => { for (let i = 1; i < p.length; i++) if (w <= p[i][0]) return misch(p[i - 1][1], p[i][1], (w - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1]; };
const HELL = '#f7cdb2', DUNKEL = '#c98468', RAND = '#a8604a';
// Fötus in Einheiten: Scheitel bei y=-1, Steiß bei y=1, Gesicht nach links
function foetus(g, w, uhr) {
  const r = linie(w, [[8, .6], [12, .5], [16, .44], [22, .4], [40, .35]]), l = linie(w, [[8, .35], [11, .6], [16, .9], [22, 1], [40, 1.05]]), voll = linie(w, [[8, .8], [20, .84], [28, .95], [40, 1.2]]), tritt = max(0, sin(uhr * .9)) ** 6 * rampe(w, 15, 20), atem = sin(uhr * 1.3) * .012;
  const kx = -.14, ky = -1 + r, y0 = ky + r * .72, hu = [.1, .66], glieder = (t, f = '#f0ba9b') => { for (const [p, b] of t) strich(g, p, '#b9705788', b + .035); for (const [p, b] of t) strich(g, p, f, b); g.save(); for (const [p, b] of t) { strich(g, p.map(([x, y]) => [x - b * .12, y - b * .14]), '#ffe0ca55', b * .5); strich(g, p.map(([x, y]) => [x - b * .16, y - b * .18]), '#ffeadb66', b * .22); } g.restore(); };
  // hinteres Bein und hinterer Arm
  const knie2 = [hu[0] - .5 * l, hu[1] - .36 * l], fuss2 = [knie2[0] + .2 * l, knie2[1] + .5 * l]; glieder([[[hu, knie2], .24 * voll], [[knie2, fuss2], .18 * voll], [[fuss2, [fuss2[0] - .17 * l, fuss2[1] + .06]], .12]], '#dc9f82');
  glieder([[[[-.05, y0 + .16], [-.36 * l - .05, y0 + .36 * l]], .16 * voll], [[[-.36 * l - .05, y0 + .36 * l], [-.52 * l, y0 + .12 * l]], .13 * voll]], '#dc9f82');
  // Rumpf
  stoff(g, [[kx - .1, y0 - .06], [kx + .34, y0 - .1], [.44 * voll + .04, y0 + .3], [.5 * voll + atem, .24], [.4 * voll, .72], [.12, .96], [-.16, .86], [-.36 * voll - atem, .5], [-.36 * voll - atem * 2, .1], [-.26, y0 + .2]], HELL, DUNKEL, .06);
  // Kopf: Schädel und Gesicht
  stoff(g, [[kx - r * .82, ky + r * .1], [kx - r * .8, ky - r * .45], [kx - r * .3, ky - r * .97], [kx + r * .45, ky - r * .9], [kx + r * 1.02, ky - r * .2], [kx + r * .86, ky + r * .5], [kx + r * .3, ky + r * .84], [kx - r * .24, ky + r * 1.02], [kx - r * .62, ky + r * .92], [kx - r * .84, ky + r * .62], [kx - r * .97, ky + r * .32]], HELL, DUNKEL, .05);
  if (w > 27) { g.save(); g.globalAlpha = rampe(w, 27, 34) * .55; bahn(g, [[kx - r * .5, ky - r * .82], [kx + r * .3, ky - r * .96], [kx + r * .98, ky - r * .2], [kx + r * .8, ky + r * .42], [kx + r * .5, ky - r * .1], [kx, ky - r * .5]]); g.fillStyle = '#7a4a34'; g.fill(); g.restore(); }
  g.lineCap = 'round'; g.strokeStyle = '#8a4a38'; g.lineWidth = .035; g.beginPath(); g.arc(kx - r * .46, ky + r * .06, r * .15, .2, PI - .3); g.stroke(); g.beginPath(); g.arc(kx - r * .66, ky + r * .58, r * .13, .1, 1.3); g.stroke();
  g.strokeStyle = '#b06a52'; g.lineWidth = .04; g.beginPath(); g.ellipse(kx + r * .3, ky + r * .22, r * .12, r * .19, .1, 0, 7); g.stroke(); g.beginPath(); g.arc(kx + r * .31, ky + r * .24, r * .06, 0, 4); g.stroke();
  { const q = g.createRadialGradient(kx - r * .36, ky + r * .46, 0, kx - r * .36, ky + r * .46, r * .36); q.addColorStop(0, '#ff927e88'); q.addColorStop(1, '#ff927e00'); g.fillStyle = q; g.beginPath(); g.arc(kx - r * .36, ky + r * .46, r * .36, 0, 7); g.fill(); }
  // vorderes Bein
  const knie = [hu[0] - (.6 + tritt * .06) * l, hu[1] - (.26 + tritt * .05) * l], fuss = [knie[0] + (.3 - tritt * .34) * l, knie[1] + .52 * l]; glieder([[[hu, [misch(hu[0], knie[0], .55), misch(hu[1], knie[1], .7)]], .34 * voll], [[hu, knie], .25 * voll], [[knie, fuss], .19 * voll], [[fuss, [fuss[0] - .18 * l, fuss[1] + .05]], .13]]);
  // vorderer Arm, Hand am Gesicht
  const e = [-.28 * l + .02, y0 + .52 * l], ha = [kx - r * (.5 + .1 * sin(uhr * .5)), y0 + .1 + .06 * sin(uhr * .5)]; glieder([[[[.06, y0 + .2], e], .2 * voll], [[e, ha], .15 * voll], ...(w > 10 ? [0, 1, 2].map(i => [[[ha[0] - .02, ha[1] - .05 + i * .05], [ha[0] - .11, ha[1] - .08 + i * .055]], .045]) : []), [[ha, [ha[0] - .01, ha[1]]], .17]]);
}
// Woche 5 bis 9: gekrümmter Keim mit Kopf, Herz, Knospen
function embryo(g, w, uhr) {
  const k = rampe(w, 5, 8.5), kn = rampe(w, 5.6, 8);
  stoff(g, [[-.12, -.96], [.36, -.8], [.6, -.2], [.52, .42], [.16, .84], [-.3, .82], [-.42, .6 + k * .06], [-.16, .56], [-.02, .3], [-.24, .1], [-.3, -.12], [-.58 - k * .12, -.26], [-.7 - k * .08, -.62], [-.46, -.92]], HELL, DUNKEL, .06);
  for (let i = 0; i < 7; i++) { const a = -.5 + i * .27; g.fillStyle = '#c98468' + (k < .8 ? '88' : '33'); g.beginPath(); g.ellipse(.44 * cos(a) + .06, .1 + .56 * sin(a), .055, .035, a, 0, 7); g.fill(); }
  const p = 1 + .14 * max(0, sin(uhr * 7)); kugel(g, -.2, .02, .13 * p, '#ff8f7a', '#b03a34');
  kugel(g, -.46, -.56, .075, '#5a6a80', '#26303e');
  if (kn > 0) for (const [x, y, a] of [[-.02, .1, 2.6], [.1, .56, 2.9]]) { strich(g, [[x, y], [x + cos(a) * .36 * kn, y + sin(a) * .36 * kn]], RAND, .2); strich(g, [[x, y], [x + cos(a) * .36 * kn, y + sin(a) * .36 * kn]], '#f3c0a2', .15); kugel(g, x + cos(a) * .38 * kn, y + sin(a) * .38 * kn, .1 * kn, '#f9d5bc', '#d2937a'); }
}
const kind = (g, w, uhr) => { if (w < 5) { kugel(g, 0, 0, .5, '#ffe3cf', '#d58f70'); kugel(g, .1, .12, .24, '#ffd58a', '#c98f3a'); } else if (w < 9.2) embryo(g, w, uhr); else foetus(g, w, uhr); };
export function zeichneBaby(c, w, h, woche, uhr, d = {}) {
  const R = linie(woche, [[4, 24], [10, 31], [16, 37], [24, 43], [40, 48]]), frueh = 1 - rampe(woche, 11.5, 13.5), X = -24 * frueh, br = R * .84, kl = linie(woche, [[4, 2.2], [6, 3], [8, 5], [10, 8], [12, 12], [16, 21], [22, 30], [30, 38], [40, 43]]), dreh = misch(-.5, -PI + .28, rampe(woche, 30.1, 31.9)), wieg = sin(uhr * .5) * .05 * (1 - rampe(woche, 32, 38) * .7);
  szene(c, w, h, 0, g => {
    const wand = misch(7.5, 3.6, rampe(woche, 6, 26)), form = q => [[X, -R - 2 + q], [X + br * .72 - q, -R * .8 + q * .7], [X + br + 2 - q, -R * .1], [X + br * .74 - q, R * .66 - q * .5], [X + 6 - q * .3, R + 2 - q], [X - 6 + q * .3, R + 2 - q], [X - br * .74 + q, R * .66 - q * .5], [X - br - 2 + q, -R * .1], [X - br * .72 + q, -R * .8 + q * .7]];
    stoff(g, [[X - 8, R - 5], [X + 8, R - 5], [X + 6, R + 9], [X - 6, R + 9]], '#e59a8c', '#a04a48', 2.4); strich(g, [[X, R - 2], [X, R + 8]], '#7a2f36', 1.2);
    stoff(g, form(0), '#ee9f92', '#a34a4c', 3);
    g.save(); bahn(g, form(wand)); g.clip(); const q = g.createRadialGradient(X - 8, -12, 4, X, 0, R * 1.1); q.addColorStop(0, '#ffd9b8'); q.addColorStop(.55, '#d98a74'); q.addColorStop(1, '#7c3440'); g.fillStyle = q; g.fillRect(-90, -70, 180, 140);
    // Mutterkuchen oben rechts
    const pk = rampe(woche, 7, 14), px = X + br * .62, py = -R * .62; if (pk > 0) { stoff(g, [[px - 16 * pk, py - 14], [px + 6, py - 6], [px + 14, py + 14 * pk + 4], [px + 6, py + 16 * pk], [px - 3, py + 4], [px - 15 * pk, py - 6]], '#c9485a', '#6d1c30', 2.4); }
    // Schwebteilchen im Fruchtwasser
    for (let i = 0; i < 12; i++) { g.fillStyle = '#fff3e444'; g.beginPath(); g.arc(X + sin(i * 2.4 + uhr * .13) * br * .8, cos(i * 1.7 + uhr * .11) * R * .8, .7, 0, 7); g.fill(); }
    const bx = X + (woche < 13 ? 0 : -br * .06), by = misch(2, 3, rampe(woche, 20, 40)); g.save(); g.translate(bx, by); g.rotate(dreh + wieg);
    const nab = woche >= 9.2 ? [-.36 * kl, .36 * kl] : [-.1 * kl, .4 * kl], a = -(dreh + wieg), ex = px - 5 - bx, ey = py + 2 - by, ziel = [ex * cos(a) - ey * sin(a), ex * sin(a) + ey * cos(a)];
    const schnur = [nab, [nab[0] - kl * .34 - 2, nab[1] - kl * .1], [misch(nab[0], ziel[0], .4) - kl * .2, misch(nab[1], ziel[1], .4) + kl * .3], [misch(nab[0], ziel[0], .75), misch(nab[1], ziel[1], .75) + 3 + sin(uhr) * .8], ziel];
    
    if (woche >= 7) { const b = misch(1.2, 3.4, rampe(woche, 8, 24)); strich(g, schnur, '#8f4a5c', b + 1); strich(g, schnur, '#e3a9b4', b); strich(g, schnur, '#6f86c8aa', b * .35); }
    g.scale(kl, kl); kind(g, woche, uhr); g.restore();
    g.fillStyle = '#ffb48a14'; g.fillRect(-90, -70, 180, 140); g.restore();
    // früh: Lupe zeigt das winzige Baby groß
    if (frueh > .02) lupe(g, 40, -2, 32, X + 1, 2, frueh, '#b8685e', () => { const q2 = g.createRadialGradient(-.2, -.2, .1, 0, 0, 1.1); q2.addColorStop(0, '#ffd9b8'); q2.addColorStop(1, '#a8564f'); g.fillStyle = q2; g.fillRect(-1.1, -1.1, 2.2, 2.2); g.rotate(-.25 + wieg); g.scale(.74, .74); kind(g, woche, uhr + 1); });
  }, [[`Woche ${d.woche || Math.round(woche)}`, X - (frueh > .5 ? 10 : 48), -45, null, null, -1, 7], ...(d.laenge ? [[`etwa ${String(d.laenge).replace('.', ',')} cm`, frueh > .5 ? 40 : 54, frueh > .5 ? 40 : 46, null, null, -1, 7]] : []), ...(woche >= 12 ? [['Mutterkuchen', 58, -46, X + br * .66, -R * .56, -1, 7]] : [])]);
}
