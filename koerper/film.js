// Animierte Lektion „Warum Adern verstopfen“: Längsschnitt durch eine Schlagader. zeit 0…7 (ein Schritt = 1)
const zuf = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
const ZELLEN = Array.from({ length: 70 }, () => ({ x: zuf(), y: zuf() * 2 - 1, r: .8 + zuf() * .45, w: zuf() * 6.3, v: .8 + zuf() * .4 }));
const LDL = Array.from({ length: 26 }, () => ({ x: zuf() * .5 - .25, t: zuf(), h: zuf(), y: zuf() * 2 - 1, v: .8 + zuf() * .4, p: zuf() }));
const SCHAUM = Array.from({ length: 16 }, () => ({ x: zuf() * 2 - 1, h: zuf(), r: .7 + zuf() * .6 })), KALK = Array.from({ length: 9 }, () => ({ x: zuf() * 1.5 - .75, h: zuf(), r: .5 + zuf(), w: zuf() * 3 }));
export const rampe = (t, a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
export function male(c, w, h, zeit, uhr) {
  const g = c.getContext('2d'); g.save(); g.clearRect(0, 0, w, h);
  const m = h * .5, E = Math.min(w * .9, h * 1.15), puls = 1 + .025 * Math.max(0, Math.sin(uhr * 6.2)), R = Math.min((h / 2 - 3.2 * Math.max(13, Math.min(17, w / 34))) / 1.76, E * .26) * puls, W = R * .42, cx = w * .53;
  const dick = rampe(zeit, 1.2, 2.9) * .42 + rampe(zeit, 3, 3.9) * .68 - rampe(zeit, 5.05, 5.8) * .24 , breit = E * .34, kalk = rampe(zeit, 3.35, 3.95), riss = rampe(zeit, 4.1, 4.4) * (1 - rampe(zeit, 5, 5.25)), ger = rampe(zeit, 4.3, 4.92) * (1 - rampe(zeit, 5, 5.3)), kappe = rampe(zeit, 3, 3.6) + rampe(zeit, 5.1, 5.8) * .9, scha = rampe(zeit, 1, 1.6) * (1 - rampe(zeit, 5, 5.8) * .6);
  const beule = x => { const d = (x - cx) / breit; return Math.abs(d) >= 1 ? 0 : R * dick * (Math.cos(d * Math.PI) * .5 + .5) ** .8; };
  const unten = x => m + R - beule(x), oben = () => m - R, linie = (f, um) => { for (let i = 0; i <= 60; i++) { const x = um ? w + 10 - (w + 20) * i / 60 : -10 + (w + 20) * i / 60; g.lineTo(x, f(x)); } };
  // Wandschichten
  const wand = (a, f1, f2) => { const q = g.createLinearGradient(0, m - R - W * 1.7, 0, m + R + W * 1.7); q.addColorStop(0, f2); q.addColorStop(.18, f1); q.addColorStop(.82, f1); q.addColorStop(1, f2); g.fillStyle = q; g.fillRect(-10, m - R - a, w + 20, 2 * (R + a)); };
  wand(W * 1.7, '#d9a489', '#8d5a4b'); wand(W * 1.25, '#b8473f', '#7a2925');
  g.strokeStyle = '#ffffff14'; g.lineWidth = 1.5; for (let k = 0; k < 3; k++) for (const s of [-1, 1]) { g.beginPath(); for (let x = -10; x <= w + 10; x += 12) g.lineTo(x, m + s * (R + W * (.4 + k * .3)) + Math.sin(x * .035 + k * 2) * 2.5); g.stroke(); }
  wand(W * .24, '#f0bfae', '#e2a390');
  // Blutraum
  g.save(); g.beginPath(); g.moveTo(-10, oben()); g.lineTo(w + 10, oben()); linie(unten, true); g.closePath(); g.clip();
  const blut = g.createLinearGradient(0, m - R, 0, m + R); blut.addColorStop(0, '#5a0d12'); blut.addColorStop(.45, '#a51e24'); blut.addColorStop(1, '#5a0d12'); g.fillStyle = blut; g.fillRect(0, m - R, w, 2 * R);
  const fluss = 1 - .93 * ger, ort = (z, i) => { const x = ((z.x + uhr * .16 * z.v) % 1) * (w + 80) - 40, u = unten(x), o = oben(); return [x, o + (u - o) * (.5 + z.y * .42)]; };
  g.globalAlpha = 1; ZELLEN.forEach((z, i) => { const [x, y] = ort(z), r = R * .125 * z.r; if (ger > .3 && x > cx + breit * .1 && i % 3) return; g.save(); g.translate(x, y); g.rotate(z.w + uhr * .5 * fluss); const q = g.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r * 1.1); q.addColorStop(0, '#f0665a'); q.addColorStop(.5, '#cf3a34'); q.addColorStop(1, '#7c1519'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, r, r * .62, 0, 0, 7); g.fill(); g.fillStyle = '#7c151966'; g.beginPath(); g.ellipse(0, 0, r * .45, r * .24, 0, 0, 7); g.fill(); g.restore(); });
  const menge = .35 + rampe(zeit, .9, 1.4) * .65 - rampe(zeit, 5, 5.6) * .65; LDL.forEach((z, i) => { if (i / LDL.length > menge) return; const [x, y] = ort({ x: z.p, y: z.y, v: z.v }); kugel(g, x, y, R * .06, '#ffe9a0', '#d99a1c'); });
  g.restore();
  // Plaque
  if (dick > .02) {
    g.save(); g.beginPath(); linie(unten); g.lineTo(w + 10, m + R + W * .3); g.lineTo(-10, m + R + W * .3); g.closePath(); g.clip();
    const q = g.createLinearGradient(0, m + R - R * dick, 0, m + R); q.addColorStop(0, '#f3cf86'); q.addColorStop(1, '#c98b3e'); g.fillStyle = q; g.beginPath(); g.moveTo(cx - breit, m + R + 2); for (let x = cx - breit; x <= cx + breit; x += 5) g.lineTo(x, unten(x)); g.lineTo(cx + breit, m + R + 2); g.fill();
    SCHAUM.forEach((s, i) => { if (i / 16 > scha) return; const x = cx + s.x * breit * .62, b = beule(x); if (b < R * .1) return; kugel(g, x, m + R - b * (.12 + s.h * .62), R * .085 * s.r, '#fff3cf', '#dcb064'); });
    KALK.forEach((s, i) => { const k = Math.min(1, Math.max(0, kalk * 9 - i)); if (!k) return; const x = cx + s.x * breit * .5, b = beule(x); g.save(); g.translate(x, m + R - b * (.12 + s.h * .4)); g.rotate(s.w); g.scale(k, k); g.fillStyle = '#fbfaf4'; g.strokeStyle = '#b9b7a8'; g.lineWidth = 1; g.beginPath(); const r = R * .12 * s.r; g.moveTo(-r, -r * .3); g.lineTo(-r * .2, -r * .7); g.lineTo(r, -r * .2); g.lineTo(r * .6, r * .5); g.lineTo(-r * .5, r * .6); g.closePath(); g.fill(); g.stroke(); g.restore(); });
    g.restore();
    if (kappe > 0) { g.strokeStyle = '#f7dccf'; g.lineCap = 'round'; g.lineWidth = R * (.035 + .05 * kappe); for (const [a, b] of riss > .02 ? [[-.8, -.09 * riss], [.09 * riss, .8]] : [[-.8, .8]]) { g.beginPath(); for (let i = 0; i <= 24; i++) { const x = cx + breit * (a + (b - a) * i / 24); g.lineTo(x, unten(x)); } g.stroke(); } }
  }
  // Innenhaut mit Zellen
  g.strokeStyle = '#ffd9ca'; g.lineWidth = Math.max(2, R * .035); g.beginPath(); g.moveTo(-10, oben()); g.lineTo(w + 10, oben()); g.stroke(); g.beginPath(); linie(unten); if (riss < .02) g.stroke();
  // LDL dringt ein
  const ein = rampe(zeit, 1, 1.25) * (1 - rampe(zeit, 2.6, 3)); if (ein > 0) LDL.forEach((z, i) => { const t = (z.t + uhr * .11) % 1, x = cx + z.x * breit * 2.1, u = unten(x), y = u - R * .5 * (1 - t) + R * .3 * Math.max(0, t - .5); g.globalAlpha = ein * Math.min(1, t * 5, (1 - t) * 5); kugel(g, x, y, R * .062, '#ffe9a0', '#d99a1c'); }); g.globalAlpha = 1;
  // Gerinnsel
  if (ger > 0) { const u = unten(cx), o = oben(), hh = (u - o) * ger; for (let i = 0; i < 34; i++) { const a = i * 2.4, d = Math.sqrt(i / 34), x = cx + Math.cos(a) * d * breit * .42 * ger, y = u - hh * .5 + Math.sin(a) * d * hh * .5; kugel(g, x, y, R * .12 * (.7 + (i % 4) * .15) * ger, '#a3262b', '#3d070b'); } }
  // Beschriftung
  const f = Math.max(13, Math.min(17, w / 34)); g.font = '700 ' + f + 'px Manrope,system-ui,sans-serif';
  const pille = (t, x, y, zx, zy, a) => { if (a <= .02) return; g.globalAlpha = a; const b = g.measureText(t).width + f * 1.5, hh = f * 2; x = Math.max(b / 2 + 8, Math.min(w - b / 2 - 8, x)); g.strokeStyle = '#eaf0f4'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(zx, zy); g.stroke(); g.fillStyle = '#eaf0f4'; g.beginPath(); g.arc(zx, zy, 3.5, 0, 7); g.fill(); g.beginPath(); g.roundRect(x - b / 2, y - hh / 2, b, hh, hh / 2); g.fill(); g.fillStyle = '#0b1118'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 1); g.globalAlpha = 1; };
  const da = (a, b) => rampe(zeit, a, a + .15) * (1 - rampe(zeit, b - .1, b)), yo = m - R - W * 1.7 - f * 2.1, yu = m + R + W * 1.7 + f * 2.1;
  pille('Glatte Innenhaut', w * .3, yo, w * .34, oben(), da(.05, 1)); pille('Muskelschicht', w * .68, yu, w * .62, m + R + W * .8, da(.25, 1));
  pille('LDL-Cholesterin', w * .3, yo, cx - breit * .3, m + R * .55, da(1.05, 2)); pille('Schaumzellen', w * .7, yu, cx + breit * .1, m + R - beule(cx) * .4, da(2.1, 3));
  pille('Kappe', w * .3, yo, cx - breit * .28, unten(cx - breit * .28), da(3.05, 4)); pille('Kalk', w * .72, yu, cx + breit * .1, m + R - beule(cx) * .3, da(3.5, 4));
  pille('Riss', w * .72, yu, cx, unten(cx) + R * .06, da(4.15, 5)); pille('Blutgerinnsel', w * .3, yo, cx - breit * .1, m - R * .3, da(4.5, 5));
  pille('Festere Kappe', w * .3, yo, cx - breit * .28, unten(cx - breit * .28), da(5.3, 6)); pille('Kalk bleibt', w * .72, yu, cx + breit * .1, m + R - beule(cx) * .3, da(5.5, 6)); pille('Blut fließt wieder besser', w * .5, yo, cx, m - R * .4, da(6.1, 7.1));
  g.restore();
}
export function kugel(g, x, y, r, hell, dunkel) { if (r <= 0) return; const q = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); q.addColorStop(0, hell); q.addColorStop(1, dunkel); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
