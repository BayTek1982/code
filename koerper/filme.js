// Zeichnungen der animierten Lektionen Nierensteine, Kalkschulter, Schnupfen, Arthrose. zeit 0…7 (ein Schritt = 1), uhr = laufende Sekunden
import { rampe, kugel } from './film.js';
const zufall = s => () => (s = (s * 16807) % 2147483647) / 2147483647, { sin, cos, PI, min, max, sqrt, abs, hypot } = Math, viele = (n, s, f) => { const z = zufall(s); return Array.from({ length: n }, (_, i) => f(z, i)); };
export { zufall, viele, misch, zack, bahn, stoff, strich, glut, auf, pfeil, brocken, virus, lupe, szene };
const misch = (a, b, k) => a + (b - a) * k, zack = (zeit, a, b, w = .15) => rampe(zeit, a, a + w) * (1 - rampe(zeit, b - w, b));

// weiche Linie durch Punkte
function bahn(g, p, zu = true) {
  const n = p.length, q = i => zu ? p[(i + n) % n] : p[max(0, min(n - 1, i))]; g.beginPath(); g.moveTo(...p[0]);
  for (let i = 0; i < (zu ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } if (zu) g.closePath();
}
// Körper mit Licht von oben links und dunklem Rand
function stoff(g, p, hell, dunkel, rand = 3, innen) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of p) { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); } const r = hypot(x1 - x0, y1 - y0) * .62, mx = misch(x0, x1, .36), my = misch(y0, y1, .3);
  const q = g.createRadialGradient(mx, my, r * .05, mx, my, r * 1.25); q.addColorStop(0, hell); q.addColorStop(1, dunkel); g.save(); bahn(g, p); g.fillStyle = q; g.fill(); g.clip(); innen?.();
  g.lineJoin = 'round'; for (let i = 3; i > 0; i--) { bahn(g, p); g.strokeStyle = '#1c060822'; g.lineWidth = rand * i * .8; g.stroke(); } g.translate(rand * .3, rand * .35); bahn(g, p); g.strokeStyle = '#ffffff30'; g.lineWidth = rand * .35; g.stroke(); g.restore();
}
const strich = (g, p, farbe, breite) => { bahn(g, p, false); g.strokeStyle = farbe; g.lineWidth = breite; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
const glut = (g, x, y, r, a, f = '255,60,40') => { if (a <= .01) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${f},${a})`); q.addColorStop(1, `rgba(${f},0)`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const auf = (p, t) => { let l = 0; const s = p.slice(1).map((b, i) => { const d = hypot(b[0] - p[i][0], b[1] - p[i][1]); l += d; return d; }); let z = max(0, min(1, t)) * l; for (let i = 0; i < s.length; i++) { if (z <= s[i] || i === s.length - 1) { const k = z / s[i]; return [misch(p[i][0], p[i + 1][0], k), misch(p[i][1], p[i + 1][1], k)]; } z -= s[i]; } };
const pfeil = (g, x, y, w, l, f, b = 1.4) => { g.save(); g.translate(x, y); g.rotate(w); g.strokeStyle = f; g.lineWidth = b; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-l / 2, 0); g.lineTo(l / 2, 0); g.moveTo(l / 2 - b * 2.2, -b * 2); g.lineTo(l / 2, 0); g.lineTo(l / 2 - b * 2.2, b * 2); g.stroke(); g.restore(); };
function brocken(g, x, y, r, w, hell = '#fbf3df', dunkel = '#b39a6b', ecken = 9) { if (r <= .05) return; g.save(); g.translate(x, y); g.rotate(w); const p = Array.from({ length: ecken }, (_, i) => { const a = i / ecken * 2 * PI, d = r * (.82 + .28 * abs(sin(i * 2.7 + 1))); return [cos(a) * d, sin(a) * d]; }), q = g.createRadialGradient(-r * .3, -r * .4, r * .1, 0, 0, r * 1.2); q.addColorStop(0, hell); q.addColorStop(1, dunkel); g.fillStyle = q; g.beginPath(); p.forEach(a => g.lineTo(...a)); g.closePath(); g.fill(); g.strokeStyle = '#6d5a3866'; g.lineWidth = r * .07; g.stroke(); g.beginPath(); for (let i = 0; i < ecken; i += 2) { g.moveTo(...p[i]); g.lineTo(p[(i + 3) % ecken][0] * .25, p[(i + 3) % ecken][1] * .25); } g.strokeStyle = '#6d5a3840'; g.stroke(); g.restore(); }
function virus(g, x, y, r, a = 1) { if (a <= .02 || r <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = '#7fbf5a'; g.fillStyle = '#a6dc7c'; g.lineWidth = r * .2; for (let i = 0; i < 9; i++) { const w = i / 9 * 2 * PI + x * .03; g.beginPath(); g.moveTo(x + cos(w) * r * .8, y + sin(w) * r * .8); g.lineTo(x + cos(w) * r * 1.35, y + sin(w) * r * 1.35); g.stroke(); g.beginPath(); g.arc(x + cos(w) * r * 1.4, y + sin(w) * r * 1.4, r * .2, 0, 7); g.fill(); } kugel(g, x, y, r, '#c4f29a', '#3f7d2e'); g.restore(); }
// runde Lupe: malt innen in Einheiten von -1 bis 1
function lupe(g, x, y, r, zx, zy, a, grund, innen) {
  if (a <= .02) return; g.save(); g.globalAlpha = a; if (zx !== x) { const w = Math.atan2(zy - y, zx - x), d = hypot(zx - x, zy - y), b = Math.acos(min(1, r / d)); g.fillStyle = '#eaf0f41c'; g.beginPath(); g.moveTo(zx, zy); g.lineTo(x + cos(w + b) * r, y + sin(w + b) * r); g.lineTo(x + cos(w - b) * r, y + sin(w - b) * r); g.fill(); g.strokeStyle = '#eaf0f4'; g.lineWidth = .7; g.beginPath(); g.arc(zx, zy, 2.4, 0, 7); g.stroke(); }
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = grund; g.fill(); g.save(); g.clip(); g.translate(x, y); g.scale(r, r); innen(); g.restore(); g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = '#00000055'; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#eaf0f4'; g.lineWidth = 1.3; g.stroke(); g.restore();
}
// Bühne: Mitte = 0/0, sichtbar sind mindestens 160 × 112 Einheiten
function szene(c, w, h, zeit, bild, schilder) {
  const g = c.getContext('2d'), f = max(13, min(17, w / 34)), oben = f * 1.2, s = min(w / 160, (h - oben * 2) / 112); g.save(); g.clearRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.scale(s, s); bild(g); g.restore(); g.globalAlpha = 1;
  // Ränder weich ausblenden, damit nichts abgeschnitten wirkt
  g.globalCompositeOperation = 'destination-in'; for (const [l, e, q] of [[h, max(h / 2 - 70 * s, 0), g.createLinearGradient(0, 0, 0, h)], [w, max(w / 2 - 82 * s, 0), g.createLinearGradient(0, 0, w, 0)]]) { const k = min(.4, 13 * s / l), a = min(.45, e / l), nur = l === w && e < 1; if (nur) continue; q.addColorStop(0, '#0000'); q.addColorStop(a, '#0000'); q.addColorStop(min(.499, a + k), '#000'); q.addColorStop(max(.501, 1 - a - k), '#000'); q.addColorStop(1 - a, '#0000'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, w, h); } g.globalCompositeOperation = 'source-over'; g.font = `700 ${f}px Manrope,system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const hh = f * 2, grX = (x, br) => max(br / 2 + 6, min(w - br / 2 - 6, x)), grY = y => max(hh / 2 + 4, min(h - hh / 2 - 4, y));
  const orte = schilder.map(([t, x0, y0, zx, , a, b]) => { const br = g.measureText(t).width + f * 1.5; return { br, x: grX(w / 2 + x0 * s, br), y: grY(h / 2 + y0 * s), a, b, frei: zx === null || zx === undefined }; });
  // Schilder desselben Schritts auseinanderschieben, wenn sie sich überdecken (alle zusammen, damit später nichts springt)
  const st = min(6, Math.floor(zeit)), da = orte.filter(o => Math.floor(o.a) <= st && o.b > st);
  for (let n = 0; n < 30; n++) { let ruhe = true; for (let i = 0; i < da.length; i++) for (let j = i + 1; j < da.length; j++) { const p = da[i], q = da[j], dx = (p.br + q.br) / 2 + 5 - abs(q.x - p.x), dy = hh + 4 - abs(q.y - p.y); if (dx <= .5 || dy <= .5) continue; ruhe = false; const quer = n < 12 && (dx < dy || p.frei && q.frei), r = quer ? (q.x >= p.x ? 1 : -1) : (q.y >= p.y ? 1 : -1); if (quer) { p.x = grX(p.x - r * dx / 2, p.br); q.x = grX(q.x + r * dx / 2, q.br); } else { p.y = grY(p.y - r * dy / 2); q.y = grY(q.y + r * dy / 2); } } if (ruhe) break; }
  for (const [nr, [t, , , zx, zy, a, b]] of schilder.entries()) { const k = zack(zeit, a, b === 7 ? 9 : b); if (k <= .02) continue; const { br, x, y } = orte[nr], X = w / 2 + zx * s, Y = h / 2 + zy * s; g.globalAlpha = k; if (zx !== undefined && zx !== null) { g.strokeStyle = '#0b111866'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); g.strokeStyle = '#eaf0f4'; g.lineWidth = 1.6; g.stroke(); g.fillStyle = '#eaf0f4'; g.beginPath(); g.arc(X, Y, 3.5, 0, 7); g.fill(); } g.fillStyle = '#eaf0f4'; g.beginPath(); g.roundRect(x - br / 2, y - hh / 2, br, hh, hh / 2); g.fill(); g.strokeStyle = '#0b111833'; g.lineWidth = 1; g.stroke(); g.fillStyle = '#0b1118'; g.fillText(t, x, y + 1); g.globalAlpha = 1; }
  g.restore();
}

// ---- Nierensteine ----
const NIERE = [[-46, -50], [-28, -47], [-17, -34], [-19, -20], [-27, -8], [-20, 5], [-16, 20], [-24, 37], [-42, 44], [-60, 33], [-70, 8], [-68, -22], [-59, -42]];
const KELCH = [[-37, -31], [-51, -27], [-56, -11], [-57, 5], [-51, 20], [-37, 26]], LEITER = [[-25, -6], [-13, -3], [-5, 8], [-3, 22], [1, 34], [12, 41], [22, 43]];
const TEIL = viele(60, 11, (z, i) => ({ x: z() * 2 - 1, y: z() * 2 - 1, v: .5 + z(), w: z() * 6.3, a: i % 2 })), TROPF = viele(26, 5, (z, i) => ({ k: i % 6, t: z(), v: .8 + z() * .5 }));
function niere(c, w, h, zeit, uhr) {
  const wenig = rampe(zeit, 1, 1.4) * (1 - rampe(zeit, 5.95, 6.3)), wachs = rampe(zeit, 2.1, 2.9), weg = rampe(zeit, 4.15, 4.85), stau = rampe(zeit, 3.35, 3.7) * (1 - rampe(zeit, 4.15, 4.4)), krampf = stau * (.55 + .45 * sin(uhr * 4)), ur = `rgb(${misch(244, 214, wenig)},${misch(218, 150, wenig)},${misch(140, 44, wenig)})`;
  szene(c, w, h, zeit, g => {
    // Harnleiter und Blase
    const lw = 4.2 + krampf * .5; strich(g, LEITER, '#8d4a3c', lw + 4.6); strich(g, LEITER, '#d99a80', lw + 3); strich(g, LEITER, '#7d3f34', lw - .4); strich(g, LEITER, ur, lw - 1.4);
    if (stau > 0) { const o = [LEITER[0], LEITER[1], LEITER[2], auf(LEITER, .43)]; strich(g, o, '#d99a80', lw + 3 + stau * 5); strich(g, o, ur, lw - 1 + stau * 5); }
    const fuell = .35 + .12 * sin(uhr * .5); stoff(g, [[22, 35], [36, 30], [50, 35], [55, 45], [48, 55], [34, 57], [22, 52], [18, 43]], '#e7a58c', '#9c5142', 2.4, () => { bahn(g, [[25, 38], [36, 34], [47, 38], [51, 45], [46, 52], [35, 53.5], [25, 50], [22, 44]]); g.fillStyle = '#5b231f'; g.fill(); g.save(); g.clip(); g.fillStyle = ur; g.fillRect(10, 54 - 20 * fuell - 4, 50, 40); g.restore(); });
    // Niere im Schnitt
    glut(g, -44, -3, 62, .28 * stau); stoff(g, NIERE, '#d2796a', '#7c2f2a', 3.6, () => {
      g.strokeStyle = '#ffd2c21c'; g.lineWidth = .5; for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * PI; g.beginPath(); g.moveTo(-42 + cos(a) * 16, -3 + sin(a) * 26); g.lineTo(-42 + cos(a) * 32, -3 + sin(a) * 52); g.stroke(); }
      for (const [x, y] of KELCH) { const dx = x + 32, dy = (y + 3), l = hypot(dx, dy), ux = dx / l, uy = dy / l, p = [[x - ux, y - uy], [x + ux * 10 - uy * 8, y + uy * 10 + ux * 8], [x + ux * 13, y + uy * 13], [x + ux * 10 + uy * 8, y + uy * 10 - ux * 8]]; stoff(g, p, '#a8413c', '#64201f', 1.6, () => { g.strokeStyle = '#f0a08a38'; g.lineWidth = .5; for (let k = -4; k < 5; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + ux * 14 - uy * k * 2, y + uy * 14 + ux * k * 2); g.stroke(); } }); }
      const dick = 1 + stau * .55; for (const [f, b] of [['#f0c9a8', 5.6], [ur, 3.4]]) { for (const [x, y] of KELCH) strich(g, [[x, y], [misch(x, -34, .55), misch(y, -4, .5)], [-31, -5]], f, b * dick); bahn(g, [[-37, -15], [-30, -11], [-22, -6], [-30, 1], [-37, 6], [-40, -4]].map(([x, y]) => b > 5 ? [x, y] : [-32 + (x + 32) * .82 * dick, -5 + (y + 5) * .82 * dick])); g.fillStyle = f; g.fill(); }
    });
    strich(g, [[-26, -6], LEITER[1]], ur, lw - 1.4 + stau * 5);
    // fließende Tropfen
    for (const t of TROPF) { const k = KELCH[t.k], z = (t.t + uhr * .07 * t.v) % 1, p = z < .3 ? auf([k, [-31, -5]], z / .3) : auf(LEITER, (z - .3) / .7); if (stau > .3 && z > .55) continue; kugel(g, p[0], p[1], .9, '#fffbe6', '#e8c65a'); }
    // Stein
    if (zeit > 2 && zeit < 5.1) { const r = 1 + wachs * 2.5, lage = zeit < 3 ? [-38, 21] : zeit < 3.4 ? auf([[-38, 21], [-33, 2], [-25, -6], LEITER[1], LEITER[2], auf(LEITER, .46)], rampe(zeit, 3, 3.4)) : auf(LEITER, .46 + .54 * weg); if (weg > .98) { lage[0] = 36; lage[1] = 50; } if (stau > .1) { glut(g, lage[0], lage[1], 15 + krampf * 6, .75 * stau); for (let i = 0; i < 3; i++) { const q = (uhr * .6 + i / 3) % 1; g.strokeStyle = `rgba(255,110,80,${(1 - q) * .8 * stau})`; g.lineWidth = 1; g.beginPath(); g.arc(lage[0], lage[1], 5 + q * 17, 0, 7); g.stroke(); } } brocken(g, lage[0], lage[1], r, zeit * 2 * (zeit > 3 ? 1 : 0)); }
    // Lupe: Urin
    const l1 = zack(zeit, .55, 3.05) + rampe(zeit, 6, 6.2), lx = 44, ly = -20, lr = 31;
    lupe(g, lx, ly, lr, -34, 0, l1, ur, () => {
      g.fillStyle = '#ffffff18'; g.fillRect(-1, -1, 2, 1); const menge = zeit > 5.5 ? 12 : 10 + 50 * wenig, zu = zeit > 5 ? 0 : wachs;
      TEIL.slice(0, menge).forEach((t, i) => { let x = ((t.x + 1 + uhr * .05 * t.v) % 2) - 1, y = t.y + sin(uhr * t.v + t.w) * .05; const an = max(0, min(1, zu * 2.2 - (i % 20) / 18)); x = misch(x, cos(t.w) * .3 * sqrt(t.v / 1.5), an); y = misch(y, sin(t.w) * .3 * sqrt(t.v / 1.5), an); if (an > .98) return; t.a ? kugel(g, x, y, .055, '#ffffff', '#9fb1c4') : kugel(g, x, y, .05, '#c5f08f', '#4f8f2d'); });
      if (zu > .15) { const n = 7; for (let i = 0; i < n; i++) { const k = max(0, min(1, zu * 1.5 - i / n * .6)); brocken(g, i ? cos(i * 1.1) * .23 * k : 0, i ? sin(i * 1.1) * .23 * k : 0, (i ? .2 : .3) * k, i, '#fff8e6', '#b8a070', 7 + i % 3); } }
      if (zeit > 5.9) for (let i = 0; i < 5; i++) pfeil(g, -.6 + ((i * .37 + uhr * .12) % 1.3), -.62 + i * .31, .1, .34, '#ffffffcc', .045);
    });
    // Lupe: Darm
    const l2 = zack(zeit, 5, 6.02); lupe(g, lx, ly, lr, lx, ly, l2, '#7d3a33', () => {
      g.fillStyle = '#c98a5e'; g.fillRect(-1, -.62, 2, 1.24); for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { g.fillStyle = '#e59c88'; g.beginPath(); g.ellipse(-.96 + i * .16, s * .66, .07, .16, 0, 0, 7); g.fill(); }
      TEIL.slice(0, 16).forEach((t, i) => { const q = (i / 16 + uhr * .05) % 1, x = -1.1 + 2.2 * q, y = t.y * .36, z = 1 - rampe(q, .25, .55); kugel(g, x - .04 - z * .12, y - z * .14, .06, '#ffffff', '#9fb1c4'); kugel(g, x + .05 + z * .1, y + z * .12, .055, '#c5f08f', '#4f8f2d'); }); pfeil(g, .1, 0, 0, .5, '#ffffffcc', .05);
    });
  }, [['Niere', -60, -56, -52, -36, .05, 1], ['Nierenbecken', 8, -30, -30, -6, .1, .62], ['Harnleiter', 34, 14, -3, 20, .15, 1], ['Blase', 66, 50, 48, 46, .2, 1], ['Kalzium', 20, 24, 34, -8, 1.15, 2, 1], ['Oxalat', 66, 24, 56, -10, 1.3, 2],
    ['Stein in der Niere', -48, 54, -38, 21, 2.4, 3], ['Kristalle wachsen', 44, 22, 44, -12, 2.2, 3], ['Urin staut sich', -52, 54, -36, -2, 3.5, 4.1], ['Stein klemmt', 44, 4, 0, 13, 3.45, 4.1], ['Stein wandert ab', 40, 4, 0, 22, 4.15, 4.75], ['Angekommen in der Blase', 40, 14, 36, 48, 4.75, 5],
    ['Im Darm', 44, -54, null, null, 5.05, 6], ['Kalzium hält Oxalat fest', 40, 22, 52, -20, 5.25, 6], ['Verdünnter Urin', 44, 22, 44, -8, 6.1, 7], ['Freie Niere', -52, 54, -44, 14, 6.3, 7]]);
}

// ---- Kalkschulter ----
const KORN = viele(46, 21, z => ({ a: z(), b: z() * 2 - 1, r: .5 + z() * .8, w: z() * 6 })), FRESS = viele(9, 8, z => ({ a: z(), b: z() * 2 - 1, v: .6 + z() * .7, w: z() * 6 }));
function schulter(c, w, h, zeit, uhr) {
  const hub = (a, b) => (.5 - .5 * cos(uhr * 1.25)) * zack(zeit, a, b, .12), th = .95 * hub(-.2, 1) + 1.0 * hub(2, 3) + .5 * hub(6, 9), kalk = rampe(zeit, 1.1, 1.85) * (1 - rampe(zeit, 3.25, 4.1)) + rampe(zeit, 5, 5.12) * (1 - .8 * rampe(zeit, 5.35, 5.9)) * (1 - rampe(zeit, 5.95, 6.05)), weich = rampe(zeit, 3, 3.3) * (1 - rampe(zeit, 4, 4.3)), wund = zack(zeit, 2.1, 4.3, .3) * (zeit < 3 ? .45 + .55 * th : 1) + .35 * zack(zeit, 5, 5.7);
  const H = [10, 0], R = 18, pol = (a, r) => [H[0] + cos(a) * r, H[1] + sin(a) * r], tub = -.62 - th * .72, dreh = (x, y) => { const k = -th; return [H[0] + x * cos(k) - y * sin(k), H[1] + x * sin(k) + y * cos(k)]; };
  szene(c, w, h, zeit, g => {
    // Haut-Umriss und Deltamuskel
    const ende = dreh(6, 44), aus = dreh(25, 20); g.globalAlpha = 1;
    stoff(g, [[-14, -41], [8, -44], [32, -38], [misch(45, aus[0] + 4, .5), misch(-16, aus[1] - 14, .5)], [aus[0] + 5, aus[1]], dreh(9, 47), dreh(3, 42), dreh(8, 24), [26, -8], [18, -26]], '#c4584d', '#6d2321', 3, () => { g.strokeStyle = '#ffb9a526'; g.lineWidth = .7; for (let i = 0; i < 9; i++) { bahn(g, [[10 + i * 2.4, -42], [28 + i * 2.6, -20], [aus[0] - 10 + i * 2, aus[1]], ende], false); g.stroke(); } });
    // Schulterblatt
    stoff(g, [[-9, -13], [-6, -4], [-8, 11], [-16, 16], [-22, 30], [-34, 52], [-46, 58], [-58, 40], [-68, 6], [-70, -14], [-54, -17], [-34, -12], [-20, -16]], '#f3e9d0', '#a8946c', 3.2, () => { glut(g, -44, 14, 26, .25, '120,90,50'); });
    // Arm
    const arm = [[-9, 12], [-3, 17], [-4, 32], [-4, 60], [-4, 90], [10, 90], [9, 60], [9, 34], [14, 16], [17, 6]].map(p => dreh(...p)); stoff(g, arm, '#f5ebd3', '#ab976e', 3);
    stoff(g, viele(18, 1, (_, i) => { const a = i / 18 * 2 * PI, d = ((a - (tub + 2 * PI)) + 9 * PI) % (2 * PI) - PI; return pol(a, R + 2.6 * Math.exp(-d * d * 9)); }), '#fbf4e2', '#b6a27a', 3); g.lineCap = 'round'; g.strokeStyle = '#bfe0ea'; g.lineWidth = 1.7; g.beginPath(); g.arc(...H, R - .4, 1.9 - th * .5, 4.3 - th * .8); g.stroke(); g.beginPath(); g.moveTo(-8.5, -13); g.quadraticCurveTo(-5, -1, -8, 11); g.stroke();
    // Sehne mit Muskel
    const dicke = a => { const d = a - (tub - .42); return 2.7 + kalk * 2 * Math.exp(-d * d * 14); }, bogen = [], n = 16, a0 = -2.15; for (let i = 0; i <= n; i++) bogen.push(misch(a0, tub, i / n));
    const auss = bogen.map(a => pol(a, R + 1 + 2 * dicke(a) * (a > tub - .12 ? .7 : 1))), inn = bogen.map(a => pol(a, R + .9)).reverse();
    const zug = 1 + th * .25; stoff(g, [[-1, -22.5], [-14, -30 * (.97 + .03 * zug)], [-34, -31 - zug * 2], [-56, -27], [-69, -18], [-58, -13], [-36, -13], [-16, -16], [-3, -17]], '#d0645a', '#7a2826', 2.6, () => { g.strokeStyle = '#ffc4b530'; g.lineWidth = .6; for (let i = 0; i < 8; i++) { bahn(g, [[-68, -18], [-36, -30 + i * 2.2], [-2, -21 + i * .4]], false); g.stroke(); } });
    stoff(g, [[-13, -21], ...auss, ...inn, [-12, -17]], '#fff3e4', '#d3b8a0', 1.4, () => { g.strokeStyle = '#b8917a55'; g.lineWidth = .35; for (let k = 1; k < 5; k++) { g.beginPath(); bogen.forEach(a => g.lineTo(...pol(a, R + 1 + k * 1.15))); g.stroke(); } glut(g, ...pol(tub - .42, R + 4), 11, .55 * wund); });
    // Schleimbeutel
    const beutel = []; for (let i = 0; i <= 8; i++) beutel.push(pol(misch(-1.95, min(-.95, tub + .1), i / 8), R + 2.6 + 2 * dicke(misch(-1.95, min(-.95, tub + .1), i / 8)))); strich(g, beutel, wund > .05 ? `rgb(${misch(126, 235, wund)},${misch(180, 84, wund)},${misch(205, 66, wund)})` : '#7eb4cd', 1.7 + wund * 1.1);
    // Schulterdach und Schlüsselbein
    stoff(g, [[-80, -47], [-50, -50], [-22, -46], [-6, -45], [-6, -37], [-24, -39], [-50, -42], [-80, -39]], '#f5ebd3', '#a8946c', 2.6); stoff(g, [[-4, -45], [10, -44], [26, -39], [31, -33], [26, -30.5], [12, -34], [-3, -36.5]], '#f7eed8', '#a8946c', 2.6);
    // Kalk
    const hart = kalk; KORN.forEach((k, i) => { const s = min(1, max(0, hart * 1.7 - i / 46 * .7)); if (s <= 0) return; const a = tub - .42 + (k.a - .5) * .52, d = dicke(a), p = pol(a, R + 1 + d + k.b * d * .62); if (weich > .3) kugel(g, p[0] + sin(uhr + k.w) * .4, p[1] + cos(uhr * 1.2 + k.w) * .3, k.r * .95 * s, '#ffffff', '#d8d2bd'); else brocken(g, p[0], p[1], k.r * 1.05 * s, k.w, '#ffffff', '#c9c3ae', 6); });
    if (weich > 0) FRESS.forEach((k, i) => { const p = pol(tub - .42 + (k.a - .5) * .8 + sin(uhr * .6 * k.v + k.w) * .08, R + 4 + k.b * 3.4), r = 1.7 * weich; g.globalAlpha = .95; kugel(g, p[0], p[1], r, '#e8f0ff', '#6f8fd0'); kugel(g, p[0] + .3, p[1] + .2, r * .42, '#8f9be0', '#3f4a9a'); g.globalAlpha = 1; });
    glut(g, ...pol(tub - .45, R + 6), 24, .5 * wund * (.75 + .25 * sin(uhr * 4)));
    // Behandlung: Nadel und Stoßwellen
    const be = zack(zeit, 5.08, 6); if (be > 0) { g.globalAlpha = be; const z = pol(tub - .4, R + 4), st = 1 - rampe(zeit, 5.1, 5.35), nx = z[0] + st * 22, ny = z[1] - st * 13; g.save(); g.translate(nx, ny); g.rotate(-.53); g.strokeStyle = '#dfe8ee'; g.lineWidth = .9; g.beginPath(); g.moveTo(0, 0); g.lineTo(30, 0); g.stroke(); g.fillStyle = '#5fb7d8'; g.beginPath(); g.roundRect(30, -2.6, 22, 5.2, 1.2); g.fill(); g.fillStyle = '#ffffffaa'; g.fillRect(32, -1.4, 13, 2.8); g.restore(); g.globalAlpha = 1; }
    const gr = zack(zeit, 6.05, 9); if (gr > 0) { g.globalAlpha = gr; g.strokeStyle = '#59d6a0'; g.lineWidth = 2; g.beginPath(); g.arc(...H, 53, PI / 2 - .12, PI / 2 - .78, true); g.stroke(); const e = PI / 2 - .8; pfeil(g, H[0] + cos(e) * 53, H[1] + sin(e) * 53, e - PI / 2, 3, '#59d6a0', 2); g.globalAlpha = 1; }
  }, [['Schulterdach', 54, -52, 24, -36, .05, 1], ['Sehne', -34, -54, 6, -22, .15, 1], ['Oberarmkopf', -40, 40, 6, 4, .25, 1], ['Kalk in der Sehne', 50, -50, 18, -22, 1.3, 2], ['Muskel', -50, 6, -40, -22, 1.1, 2], ['Enge Stelle', 54, -52, 22, -28, 2.15, 3], ['Gereizter Schleimbeutel', -34, -56, 2, -27, 2.3, 3],
    ['Fresszellen lösen den Kalk', 34, -52, 18, -23, 3.15, 4], ['Druck in der Sehne', -42, 34, 10, -20, 3.4, 4], ['Sehne heilt', 50, -50, 18, -21, 4.3, 5], ['Nadel spült Kalk heraus', -36, 34, 16, -21, 5.3, 6], ['Bewegen, so weit es gut geht', -14, 52, null, null, 6.1, 7]]);
}

// ---- Schnupfen ----
const VIREN = viele(16, 31, z => ({ t: z(), y: z() * 2 - 1, v: .8 + z() * .5, w: z() * 6 })), ABWEHR = viele(8, 77, z => ({ x: z() * 2 - 1, t: z(), v: .7 + z() * .6 }));
function schnupfen(c, w, h, zeit, uhr) {
  const zu = rampe(zeit, 2, 2.6) * (1 - rampe(zeit, 5.05, 5.7)), stau = rampe(zeit, 3.05, 3.7) * (1 - rampe(zeit, 5.1, 5.7)), hals = rampe(zeit, 4, 4.35) * (1 - rampe(zeit, 5.05, 5.6)), schl = rampe(zeit, 2.1, 2.7) * (1 - rampe(zeit, 5.2, 5.8)), hust = zack(zeit, 4, 5) * max(0, sin(uhr * 2.6)) ** 3;
  const X = -21, v = p => p.map(([x, y]) => [x + X, y]);
  szene(c, w, h, zeit, g => {
    stoff(g, v([[-14, -56], [-30, -46], [-36, -33], [-36, -24], [-33, -17], [-41, -6], [-52, 5], [-50, 10], [-41, 11.5], [-42, 15], [-45, 18.5], [-40, 21.5], [-44, 25], [-40, 30], [-41, 38], [-33, 45], [-16, 47], [-10, 54], [-10, 70], [38, 70], [38, 46], [48, 22], [54, -10], [46, -38], [26, -55], [4, -60]]), '#e9b798', '#a9654f', 3.4, () => {
      // Schädel und Gehirn
      g.fillStyle = '#c67b69'; bahn(g, v([[-8, -52], [-28, -40], [-31, -24], [-24, -16], [-34, 0], [-36, 12], [-34, 40], [-12, 42], [-4, 70], [30, 70], [32, 40], [42, 16], [47, -12], [38, -38], [18, -52]])); g.fill();
      stoff(g, v([[-10, -48], [-22, -38], [-20, -27], [-4, -22], [14, -16], [30, -10], [42, -16], [42, -30], [30, -44], [10, -51]]), '#efc3b4', '#b1786c', 2.4, () => { g.strokeStyle = '#8b4d4699'; g.lineWidth = .8; for (let i = 0; i < 9; i++) { bahn(g, v([[-18 + i * 6, -48 + (i % 3) * 2], [-15 + i * 6.4, -40], [-19 + i * 6.6, -33], [-13 + i * 6.4, -26]]), false); g.stroke(); } }); strich(g, v([[-20, -26], [-4, -20], [12, -15]]), '#f1e4c6', 2.4);
    });
    // Nasenhöhle, Rachen, Luftröhre
    const hohl = '#4a171c', rot = `rgb(${misch(222, 214, zu)},${misch(140, 62, zu)},${misch(130, 58, zu)})`; strich(g, v([[-3, -2], [7, 4], [10, 18], [8, 34], [2, 48], [0, 72]]), rot, 12.5); strich(g, v([[-3, -2], [7, 4], [10, 18], [8, 34], [2, 48], [0, 72]]), hohl, 8 - hals * 1.6);
    bahn(g, v([[-49.5, 8.5], [-44, -2], [-36, -12], [-22, -18], [-6, -14], [2, -5], [3, 8], [-10, 10.5], [-30, 10], [-41, 10.5]])); g.fillStyle = rot; g.fill(); bahn(g, v([[-48, 8.8], [-42.5, -1], [-34.5, -10], [-22, -15.6], [-7, -12], [1, -4], [3, 7], [-10, 8.4], [-30, 8], [-41, 8.6]])); g.fillStyle = hohl; g.fill();
    const m = 1 + zu * .62; for (const [x, y, l, d] of [[-20, 3.6, 15.5, 2.5], [-17, -4, 13, 2.3], [-13, -10.4, 9, 1.4]]) stoff(g, v([[x - l, y + .6], [x - l * .6, y - d * m], [x, y - d * 1.05 * m], [x + l * .7, y - d * .8 * m], [x + l, y], [x + l * .6, y + d * .9 * m], [x, y + d * m], [x - l * .6, y + d * .9 * m]]), zu > .4 ? '#f0746a' : '#f0a79c', zu > .4 ? '#a12a2c' : '#b95f5a', 1.2);
    // Nebenhöhlen
    for (const [p, y0, hh] of [[v([[-31, -37], [-27, -38], [-25, -30], [-27, -23], [-31, -22], [-33, -29]]), -38, 17], [v([[3, -17], [10, -17], [13, -12], [9, -7], [4, -8], [1, -12]]), -17, 10]]) { bahn(g, p); g.fillStyle = '#4a171c'; g.fill(); g.strokeStyle = rot; g.lineWidth = 1.3; g.stroke(); if (stau > 0) { g.save(); bahn(g, p); g.clip(); g.fillStyle = '#d9cf6b'; g.fillRect(p[0][0] - 9, y0 + hh * (1 - .85 * stau), 26, hh); g.restore(); } } glut(g, X - 28, -30, 17, .7 * stau * (.7 + .3 * sin(uhr * 3))); glut(g, X + 6, -12, 11, .4 * stau);
    // Gaumen, Zunge, Zähne
    strich(g, v([[-40, 13.5], [-24, 13], [-8, 13]]), '#f1e4c6', 3); strich(g, v([[-10, 13], [0, 14.5], [5, 21]]), '#e39084', 3.6); stoff(g, v([[-37, 24], [-30, 18.5], [-16, 17], [-3, 22], [2, 32], [-4, 41], [-20, 40], [-33, 34]]), '#e48579', '#96403c', 2.2); g.fillStyle = '#fffaf0'; for (const y of [15, 21]) { g.beginPath(); g.roundRect(X - 41, y, 3.4, 5, 1); g.fill(); } strich(g, v([[3, 33], [5, 38], [3, 42]]), '#eab0a0', 2);
    glut(g, X + 9, 24, 17, .75 * hals * (.75 + .25 * sin(uhr * 3))); glut(g, X - 20, -3, 24, .3 * zu);
    // Schleim
    if (schl > 0) { g.globalAlpha = .9 * schl; strich(g, v([[-45, 7.5], [-34, 7.6], [-16, 7.4], [0, 6]]), '#d6dd96', 1.3); const t = (uhr * .35) % 1; kugel(g, X - 47.5, 10 + t * t * 22, 1.7 * (1 - t * .3), '#f2f6cf', '#aab765'); if (zeit > 4 || zeit < 3) for (let i = 0; i < 4; i++) { const p = auf(v([[0, 5], [8, 8], [11, 20], [8, 38], [2, 52]]), (uhr * .12 + i / 4) % 1); kugel(g, p[0] + 2, p[1], 1.4, '#f2f6cf', '#aab765'); } g.globalAlpha = 1; }
    // Husten
    if (hust > .05) for (let i = 0; i < 12; i++) { const d = 4 + hust * (16 + (i * 7) % 22), a = PI + (i / 11 - .5) * .7; g.globalAlpha = 1 - hust * .5; kugel(g, X - 43 + cos(a) * d, 21 + sin(a) * d, .6 + (i % 3) * .4, '#ffffff', '#b8d3df'); } g.globalAlpha = 1;
    // Viren fliegen ein
    const ein = zack(zeit, -.2, 1.15) ; if (ein > 0) VIREN.forEach(k => { const t = (k.t + uhr * .1 * k.v) % 1, p = auf([[X - 80, 8 + k.y * 26], [X - 58, 14 + k.y * 6], [X - 46, 7], [X - 36, -1 + k.y * 5], [X - 12, k.y * 7]], t); virus(g, p[0], p[1] + sin(uhr * 2 + k.w), 1.5, ein * min(1, t * 6, (1 - t) * 6)); });
    // Lupe: Schleimhaut
    const la = zack(zeit, 1, 4) + zack(zeit, 5, 6.02); lupe(g, 46, 14, 32, X - 18, 6, la, '#33181d', () => {
      const krank = zack(zeit, 1.35, 5.5, .4), schleim = misch(.1, .34, schl); g.fillStyle = '#c9d38a66'; g.fillRect(-1, -.12 - schleim, 2, schleim + .1);
      for (let i = 0; i < 6; i++) { const x = -1 + i * .36, bef = krank * (i === 2 ? 1 : (i === 1 || i === 3) ? rampe(zeit, 1.75, 2.1) : i === 4 ? .5 * rampe(zeit, 2, 2.6) : 0), b = .17 * (1 + bef * .08); const q = g.createLinearGradient(0, 0, 0, .8); q.addColorStop(0, bef > .3 ? '#e07a68' : '#f2b3a3'); q.addColorStop(1, bef > .3 ? '#8f3a35' : '#b56f66'); g.fillStyle = q; g.beginPath(); g.roundRect(x - b, 0, b * 2, .74, .06); g.fill(); g.strokeStyle = '#5e2826'; g.lineWidth = .014; g.stroke(); kugel(g, x, .5, .09, '#c98bb8', '#6d3b72'); g.strokeStyle = bef > .3 ? '#d9a99b' : '#ffe0d5'; g.lineWidth = .017; for (let k = 0; k < 7; k++) { const u = x - b * .8 + k * b * .27, s = sin(uhr * 7 * (1 - bef * .85) - u * 6) * .05 * (1 - bef * .7); g.beginPath(); g.moveTo(u, 0); g.quadraticCurveTo(u, -.07, u + s + bef * .02, -.13 + bef * .03); g.stroke(); }
        if (bef > .2) for (let k = 0; k < 7 * bef; k++) virus(g, x + sin(k * 2.4 + uhr * .4) * b * .55, .14 + (k * .083) % .5, .028); }
      g.fillStyle = '#7c2b2b'; g.fillRect(-1, .74, 2, .4); g.fillStyle = '#c23a38'; g.fillRect(-1, .82, 2, misch(.08, .2, zu));
      if (zeit < 2.4) { const t = rampe(zeit, 1.1, 1.45); virus(g, misch(-.7, -.28, t), misch(-.75, .1, t), .075, 1 - rampe(zeit, 1.45, 1.6)); } const frei = zack(zeit, 1.7, 5.4, .3); if (frei > 0) VIREN.slice(0, 9).forEach((k, i) => virus(g, -.28 + sin(k.w + uhr * .3) * .6, -.2 - ((k.t + uhr * .08) % 1) * .6, .04, frei * (1 - rampe(zeit, 5, 5.35))));
      const ab = rampe(zeit, 2.1, 2.5) * (1 - rampe(zeit, 5.6, 6)); if (ab > 0) ABWEHR.forEach(k => { const y = .85 - 1.35 * (.5 - .5 * cos(uhr * .3 * k.v + k.t * 6)); g.globalAlpha = ab; kugel(g, k.x * .85, y, .1, '#f4f7ff', '#8fa3d6'); kugel(g, k.x * .85 + .015, y + .01, .045, '#9a8fdc', '#4c3f95'); }); g.globalAlpha = 1;
    });
    // Lupe: Händewaschen
    const lb = zack(zeit, 6, 9); lupe(g, 46, 14, 32, X - 48, 9, lb, '#1c4a63', () => {
      const hand = '#e8b596'; for (const [s, y] of [[1, .28], [-1, .02]]) { g.save(); g.translate(sin(uhr * 4) * .07 * s, y); g.scale(s, 1); g.rotate(-.12); stoff(g, [[-1.2, .02], [-.5, -.06], [-.1, -.12], [.1, -.2], [.22, -.16], [.16, -.06], [.55, -.04], [.62, .04], [.6, .2], [.45, .3], [0, .3], [-.5, .28], [-1.2, .34]], '#f6cdb2', '#b8785c', .05, () => { g.strokeStyle = '#8f553f77'; g.lineWidth = .014; for (const k of [.05, .13, .21]) { g.beginPath(); g.moveTo(.2, k); g.lineTo(.62, k - .02); g.stroke(); } }); g.restore(); }
      for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .1 + (i % 5) * .02, x = cos(a) * sqrt(i / 26) * .62, y = .14 + sin(a) * sqrt(i / 26) * .34 - ((uhr * .1 + i * .13) % 1) * .2; g.fillStyle = '#ffffff38'; g.strokeStyle = '#ffffffcc'; g.lineWidth = .012; g.beginPath(); g.arc(x, y, r * .7, 0, 7); g.fill(); g.stroke(); } VIREN.slice(0, 8).forEach((k, i) => { const t = (k.t + uhr * .16) % 1; virus(g, k.y * .5 + t * .2, .3 + t * .8, .045, 1 - t); });
      g.strokeStyle = '#bfe8ff88'; g.lineWidth = .03; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-.12 + i * .05, -1); g.lineTo(-.14 + i * .055 + sin(uhr * 9 + i) * .01, -.12); g.stroke(); }
    });
  }, [['Viren', -58, 38, -70, 10, .05, 1], ['Nasenhöhle', 24, -10, -34, 0, .2, 1], ['Rachen', 40, 28, -11, 20, .3, 1], ['Flimmerhärchen', 48, -28, 58, 10, 1.05, 1.5], ['Neue Viren', 48, -28, 37, 20, 1.55, 2], ['Schleimhaut geschwollen', -40, 42, -42, 4, 2.2, 3], ['Abwehrzellen', 50, -28, 44, 14, 2.3, 3],
    ['Stirnhöhle voll Schleim', 14, -46, -49, -28, 3.2, 4], ['Rachen gereizt', 44, 4, -11, 22, 4.1, 5], ['Husten', -56, 44, -68, 21, 4.2, 5], ['Schwellung geht zurück', -34, 44, -42, 3, 5.3, 6], ['Gesunde Schleimhaut', 46, -28, 46, 16, 5.6, 6], ['20 bis 30 Sekunden mit Seife', 40, -28, null, null, 6.1, 7]]);
}

// ---- Arthrose im Knie ----
const RAUH = viele(80, 41, z => z()), SPLIT = viele(12, 9, z => ({ x: z() * 2 - 1, y: z(), v: .5 + z(), w: z() * 6, r: .5 + z() * .6 }));
function knie(c, w, h, zeit, uhr) {
  const rau = rampe(zeit, 2.05, 2.9), eng = rampe(zeit, 3.05, 3.8), sporn = rampe(zeit, 4.1, 4.85), wund = rampe(zeit, 5.05, 5.5) * (1 - .92 * rampe(zeit, 6.05, 6.5)), kraft = rampe(zeit, 6.1, 6.6), last = (.5 + .5 * sin(uhr * 2.4)) * (zack(zeit, 1, 2) + .35 * (zeit < 1) + .5 * kraft), ab = 3.2 + eng * 4.6 + last * .7, kipp = -.05 * eng;
  const dick = (s, k) => max(.35, 3.5 * (1 - (s < 0 ? .5 : .22) * rau - (s < 0 ? .42 : .3) * eng * (1 - .4 * abs(k * 2 - 1))) - last * .35);
  szene(c, w, h, zeit, g => {
    const q = wund, bl = 1 + wund * .16 + .03 * sin(uhr * 2) * wund;
    // Muskeln seitlich oben, Wadenbein
    for (const s of [-1, 1]) stoff(g, [[s * 12, -66], [s * 34, -66], [s * (40 + kraft * 6), -48], [s * (37 + kraft * 5), -32], [s * 28, -20], [s * 19, -26], [s * 14, -40]], kraft > .1 ? '#e06a5c' : '#b9564c', '#6d2321', 3, () => { g.strokeStyle = '#ffc4b530'; g.lineWidth = .7; for (let i = 0; i < 9; i++) { bahn(g, [[s * (12 + i * 3), -66], [s * (17 + i * 3), -44], [s * 25, -21]], false); g.stroke(); } });
    stoff(g, [[33, 25], [39, 24], [42, 30], [39, 38], [38, 66], [33, 66], [33, 38], [31, 31]], '#efe3c8', '#9f8b64', 2.4);
    // Kapsel mit Gelenkflüssigkeit
    const kap = [[-24, -24], [-36 * bl, -12], [-38 * bl, 4], [-35 * bl, 20], [-27, 27], [0, 30], [27, 27], [35 * bl, 20], [38 * bl, 4], [36 * bl, -12], [24, -24], [0, -26]]; stoff(g, kap, q > .3 ? '#c24a40' : '#c98a78', q > .3 ? '#7a1f1e' : '#7d4a40', 3); bahn(g, kap.map(([x, y]) => [x * .93, y * .9 + .4])); g.fillStyle = `rgb(${misch(214, 232, q)},${misch(196, 170, q)},${misch(128, 92, q)})`; g.fill(); g.strokeStyle = q > .3 ? '#ff7a66' : '#e8b6a4'; g.lineWidth = 1 + q * 1.6; g.stroke();
    // Schienbein
    const S = sporn, tibia = [[-31 - S * 5, 16 - S * 2.5], [-29, 17.5], [-15, 18.5], [-5, 16], [-2.5, 11.5], [0, 13], [2.5, 11.5], [5, 16], [15, 18.5], [29, 17.5], [31 + S * 3, 16 - S * 1.5], [32, 25], [23, 37], [16, 52], [15, 72], [-15, 72], [-16, 52], [-23, 37], [-32, 25]];
    const poren = (y0, y1) => { g.fillStyle = '#8f7a5226'; for (let i = 0; i < 80; i += 2) { g.beginPath(); g.ellipse((RAUH[i] - .5) * 58, misch(y0, y1, RAUH[i + 1]), .9, .6, RAUH[i] * 6, 0, 7); g.fill(); } };
    stoff(g, tibia, '#f6ecd4', '#ab976e', 3.4, () => { poren(22, 60); if (S > 0) for (const s of [-1, 1]) { g.globalAlpha = S * (s < 0 ? .8 : .4); g.fillStyle = '#fffdf6'; g.beginPath(); g.ellipse(s * 16, 20.5, 13, 3.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; } });
    const band = (s, oben) => { const o = [], u = [], n = 22; for (let i = 0; i <= n; i++) { const k = i / n, z = RAUH[(i * 3 + (s > 0 ? 40 : 0)) % 80], d = max(.2, dick(s, k) * min(1, sin(k * PI) * 2.4 + .15) - rau * (z * 1.7 + (z > .8 ? 1.4 : 0)) * (s < 0 ? 1 : .55)); if (oben) { const a = misch(.12, PI - .12, k), x = s * 16.5, y = -7 + ab; o.push([x + cos(a) * 14.6, y + sin(a) * 11.6]); u.push([x + cos(a) * (14.6 + d * .8), y + sin(a) * (11.6 + d)]); } else { const x = s * misch(5, 29, k), y = 17.2 + sin(k * PI) * 1.2; o.push([x, y + .5]); u.push([x, y - d * .85]); } } const p = [...o, ...u.reverse()]; g.beginPath(); p.forEach(a => g.lineTo(...a)); g.closePath(); const f = g.createLinearGradient(0, oben ? 0 : 13, 0, oben ? 10 : 19); f.addColorStop(0, rau > .5 ? '#b9cfcf' : '#a9d9e8'); f.addColorStop(1, rau > .5 ? '#dbe2d8' : '#dff4fa'); g.fillStyle = f; g.fill(); g.strokeStyle = '#5f8e9c99'; g.lineWidth = .35; g.stroke(); };
    band(-1, 0); band(1, 0);
    // Menisken
    const mb = ab - 3.2; for (const s of [-1, 1]) stoff(g, [[s * 33, 5 + mb * .9], [s * 34, 10 + mb * .5], [s * 32, 14.5], [s * 25, 13.6], [s * 20 - s * last, 13 + mb * .2], [s * 27, 9.5 + mb * .9]], '#f2d9c2', '#a8705a', 1.2);
    // Oberschenkelknochen
    g.save(); g.translate(17, 8); g.rotate(kipp); g.translate(-17, -8);
    const femur = [[-13, -72], [13, -72], [14, -44], [19, -32], [29, -23], [32, -10], [31 + S * 5, -1 + S * 1.5], [27, 1.5], [17, 4.8], [7, 1], [3, -7], [0, -9.5], [-3, -7], [-7, 1], [-17, 4.8], [-27, 1.5], [-31 - S * 6, -1 + S * 2], [-32, -10], [-29, -23], [-19, -32], [-14, -44]].map(([x, y]) => [x, y + ab]);
    stoff(g, femur, '#f8efd9', '#ab976e', 3.4, () => { poren(-40, -6); if (S > 0) { g.globalAlpha = S * .55; g.fillStyle = '#fffdf6'; g.beginPath(); g.ellipse(-17, 1 + ab, 12, 3.4, 0, 0, 7); g.fill(); g.globalAlpha = 1; } }); band(-1, 1); band(1, 1); g.restore();
    // Nährstoffe
    const nah = zack(zeit, 1.05, 2) + .8 * zack(zeit, 6.3, 9); if (nah > 0) for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, t = (uhr * .38 + i / 14) % 1, x = s * (9 + (i * 5) % 17), y = i % 4 < 2 ? misch(13.4, 9.5, t) : misch(13.4, 17, t); g.globalAlpha = nah * min(1, t * 4, (1 - t) * 4); kugel(g, x, y, .85, '#fff6b0', '#e39a1c'); } g.globalAlpha = 1;
    if (nah > 0 && zeit < 2) { g.globalAlpha = nah * last; for (const s of [-1, 1]) pfeil(g, s * 16.5, -16, PI / 2, 9, '#ffffff', 1.6); g.globalAlpha = 1; }
    // Abrieb
    const sp = eng * (1 - .6 * kraft); if (sp > 0) SPLIT.forEach(k => { g.globalAlpha = sp; brocken(g, k.x * 32, misch(9, 15, k.y) + sin(uhr * k.v + k.w) * 1.2, k.r, k.w + uhr * .2, '#f3fbfd', '#8fb3bd', 6); }); g.globalAlpha = 1;
    glut(g, -17, 14, 18, .5 * (eng * .8 + rau * .15) * (.7 + .3 * sin(uhr * 3)) * (1 - kraft * .85)); for (const s of [-1, 1]) glut(g, s * 37, 4, 26, .5 * wund * (.75 + .25 * sin(uhr * 3)));
    if (kraft > 0) for (const s of [-1, 1]) glut(g, s * 31, -44, 22, .32 * kraft * (.7 + .3 * sin(uhr * 2.4)), '89,214,160');
  }, [['Oberschenkelknochen', -44, -54, -6, -40, .05, 1], ['Knorpel', 58, -14, 24, 9, .15, 1], ['Meniskus', 60, 20, 31, 11, .25, 1], ['Schienbein', -52, 46, -10, 40, .3, 1], ['Druck und Entlastung', 48, -40, 17, -14, 1.1, 2], ['Gelenkflüssigkeit', -50, 42, -33, 8, 1.2, 2], ['Rauer Knorpel', -52, 42, -18, 12, 2.35, 3], ['Hier noch glatter', 54, 42, 18, 12, 2.55, 3],
    ['Engster Spalt', -54, 42, -17, 15, 3.35, 4], ['Abrieb', 58, -16, 22, 13, 3.5, 4], ['Knochenzacken', -56, 42, -34, 15, 4.35, 5], ['Dichterer Knochen', 50, 42, 16, 21, 4.5, 5], ['Kapsel entzündet', -52, 44, -38, 8, 5.25, 6], ['Mehr Flüssigkeit', 54, 44, 36, 10, 5.35, 6], ['Starke Muskeln', 52, -56, 34, -44, 6.2, 7], ['Knie entlastet', -54, 42, -18, 15, 6.45, 7]]);
}
export const FILME = { nierensteine: niere, kalkschulter: schulter, schnupfen, arthrose: knie };
