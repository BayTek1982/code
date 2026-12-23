/* Flugsimulator – Welt (Gelände): Orts- und Straßenplan, gemalte Landschaftstextur, Geländenetz, Wasser */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;
  const GFX = FS.GFX;
  const World = FS.World;
  const { clamp, lerp, smoothstep } = U;
  const SIZE = World.SIZE, HALF = World.HALF;

  const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const css = (c, a) => 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a == null ? 1 : a) + ')';
  const mkCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h || w;
    return c;
  };

  /** Ausrichtung der Felder (Blockweise, langsam veränderlich) */
  function fieldAngle(x, z) {
    const bx = Math.floor(x / 1300), bz = Math.floor(z / 1300);
    return (U.fbm(bx * 0.23 + 5, bz * 0.23 + 9, 2) * 2.2 + U.hash2(bx, bz) * 0.5) % Math.PI;
  }

  Object.assign(World, {
    /* ---------- Orte, Höfe, Straßen ---------- */
    _layout() {
      const rnd = U.rng(20261);
      const B = (this.buildings = []);
      const okGround = (x, z) => this.heightAt(x, z) > 3 && this.slopeAt(x, z, 30) < 0.13;
      const apFree = (x, z) => {
        for (const ap of this.airports) if (this.airportMask(ap, x, z).m > 0.62) return false;
        return true;
      };
      const walls = [0xf2efe6, 0xe9e2cf, 0xf6f1dc, 0xdcd8cf, 0xe6cdb4, 0xefe9e0, 0xd9c7a8];
      const roofs = [0x8e4a35, 0x9a5540, 0x7c4030, 0x5b5e63, 0x47494d, 0xa1634a, 0x6e3a2c];
      const flat = [0xf0e6cf, 0xe9d3a8, 0xe3bfa2, 0xf4f1ea, 0xd6dbd8, 0xe8dcc8, 0xd9b48f, 0xc9d2cf, 0xefe0b8];
      for (const t of this.TOWNS) {
        const n = Math.round(t.n * GFX.q.town);
        const ca = Math.cos(t.ang), sa = Math.sin(t.ang);
        const step = 29, K = Math.ceil((t.r * 1.3) / step);
        const cells = [];
        for (let j = -K; j <= K; j++) {
          for (let i = -K; i <= K; i++) {
            if (((i % 4) + 4) % 4 === 0 || ((j % 5) + 5) % 5 === 0) continue; // Straßen frei lassen
            const d = Math.hypot(i, j) * step / t.r;
            if (d > 1.3) continue;
            cells.push({ i, j, d, p: Math.exp(-d * d * 2.2) + rnd() * 0.35 });
          }
        }
        cells.sort((a, b) => b.p - a.p);
        let made = 0;
        for (const c of cells) {
          if (made >= n) break;
          const u = c.i * step + (rnd() - 0.5) * 6, v = c.j * step + (rnd() - 0.5) * 6;
          const x = t.x + u * ca - v * sa, z = t.z + u * sa + v * ca;
          if (!okGround(x, z) || !apFree(x, z)) continue;
          const center = c.d < 0.26 && t.n > 150;
          const rot = t.ang + (rnd() < 0.5 ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.08;
          if (center) {
            const pitched = rnd() < 0.78;
            B.push({ kind: 'block', x, z, rot, w: 17 + rnd() * 9, d: pitched ? 11.5 + rnd() * 3 : 14 + rnd() * 9, h: (pitched ? 9.3 : 12.4) + Math.floor(rnd() * (pitched ? 2 : 4)) * 3.1, roofH: pitched ? 4.4 + rnd() * 1.6 : 0, roof: roofs[Math.floor(rnd() * roofs.length)], wall: flat[Math.floor(rnd() * flat.length)] });
          } else {
            B.push({ kind: 'house', x, z, rot, w: 9 + rnd() * 5, d: 8 + rnd() * 3.5, h: 5.2 + rnd() * 2.6, roofH: 3 + rnd() * 1.6, wall: walls[Math.floor(rnd() * walls.length)], roof: roofs[Math.floor(rnd() * roofs.length)] });
          }
          made++;
        }
        if (t.n > 150) {
          const x = t.x + 60 * ca + 40 * sa, z = t.z + 60 * sa - 40 * ca;
          if (okGround(x, z)) B.push({ kind: 'church', x, z, rot: t.ang, w: 12, d: 30, h: 12, roofH: 7, wall: 0xece6d6, roof: 0x70392c });
        }
      }
      // Einzelhöfe in den Feldern
      const farms = Math.round(46 * GFX.q.town);
      let guard = 0;
      for (let k = 0; k < farms && guard < 3000; guard++) {
        const x = (rnd() - 0.5) * 40000, z = (rnd() - 0.5) * 40000;
        const h = this.heightAt(x, z);
        if (h < 6 || h > 320 || this.slopeAt(x, z, 60) > 0.07 || !apFree(x, z)) continue;
        let nearTown = false;
        for (const t of this.TOWNS) if (Math.hypot(x - t.x, z - t.z) < t.r * 1.5) nearTown = true;
        if (nearTown) continue;
        const rot = fieldAngle(x, z);
        const ca = Math.cos(rot), sa = Math.sin(rot);
        B.push({ kind: 'house', x, z, rot, w: 12, d: 9.5, h: 6, roofH: 3.8, wall: walls[k % walls.length], roof: roofs[k % roofs.length] });
        B.push({ kind: 'house', x: x + 24 * ca - 6 * sa, z: z + 24 * sa + 6 * ca, rot: rot + Math.PI / 2, w: 26, d: 13, h: 6.5, roofH: 4.5, wall: 0xa0795a, roof: 0x6b4233 });
        if (rnd() < 0.6) B.push({ kind: 'house', x: x - 6 * ca + 26 * sa, z: z - 6 * sa - 26 * ca, rot, w: 20, d: 11, h: 5.5, roofH: 3.6, wall: 0xb8b2a4, roof: 0x55585c });
        k++;
      }

      // Straßen: Verbindungen zwischen Flughäfen und Orten
      const T = this.TOWNS, A = this.airports;
      const apNode = (ap) => ({ x: ap.x + ap.rx * ap.side * 470, z: ap.z + ap.rz * ap.side * 470 });
      const edges = [
        [apNode(A[0]), T[1], 9], [T[1], T[2], 9], [T[2], T[3], 8], [T[3], T[0], 9], [T[0], apNode(A[1]), 10],
        [T[1], T[4], 7], [T[2], { x: 2500, z: 9800 }, 6], [T[0], { x: 15500, z: -3000 }, 6], [T[3], { x: 800, z: -5200 }, 6],
      ];
      this.roads = [];
      for (const [a, b, w] of edges) {
        const len = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(6, Math.round(len / 220));
        const nx = -(b.z - a.z) / len, nz = (b.x - a.x) / len;
        const pts = [];
        const seed = rnd() * 100;
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          const off = (U.noise2(seed + t * 4.3, 1.7) - 0.5) * Math.min(1400, len * 0.22) * Math.sin(Math.PI * t);
          pts.push({ x: lerp(a.x, b.x, t) + nx * off, z: lerp(a.z, b.z, t) + nz * off });
        }
        // Wasser und Steilhänge meiden, danach glätten
        for (let it = 0; it < 40; it++) {
          for (let i = 1; i < n; i++) {
            const p = pts[i];
            const h = this.heightAt(p.x, p.z);
            const gx = this.heightAt(p.x + 80, p.z) - this.heightAt(p.x - 80, p.z), gz = this.heightAt(p.x, p.z + 80) - this.heightAt(p.x, p.z - 80);
            const gl = Math.hypot(gx, gz) || 1;
            if (h < 3) {
              p.x += (gx / gl) * 70;
              p.z += (gz / gl) * 70;
            } else if (gl / 160 > 0.2) {
              p.x -= (gx / gl) * 40;
              p.z -= (gz / gl) * 40;
            }
          }
          for (let i = 1; i < n; i++) {
            pts[i].x = pts[i].x * 0.5 + (pts[i - 1].x + pts[i + 1].x) * 0.25;
            pts[i].z = pts[i].z * 0.5 + (pts[i - 1].z + pts[i + 1].z) * 0.25;
          }
        }
        this.roads.push({ pts, w });
      }
    },

    /* ---------- Landschaft malen ---------- */
    _bake() {
      const L = GFX.q.cls;
      const M = Math.min(GFX.q.macro, GFX.maxTex);
      const S = M / SIZE; // Pixel je Meter (große Textur)
      const SL = L / SIZE;
      const low = mkCanvas(L), lg = low.getContext('2d');
      const img = lg.createImageData(L, L), d = img.data;
      const clsC = mkCanvas(L), cg = clsC.getContext('2d');
      const cimg = cg.createImageData(L, L), c = cimg.data;
      const kind = (this.kindMap = new Uint8Array(L * L));
      this.kindL = L;
      const shore = new Uint8Array(L * L * 4);
      const cellM = SIZE / L;
      const MEADOW = [102, 120, 64], ALP = [126, 121, 80], FOREST = [60, 78, 44], CONIF = [46, 64, 44], ROCK = [128, 122, 114];
      const SNOW = [238, 242, 247], SAND = [206, 193, 154], APGR = [106, 122, 66], BOTTOM = [70, 96, 92];
      for (let py = 0; py < L; py++) {
        const z = -HALF + (py + 0.5) * cellM;
        for (let px = 0; px < L; px++) {
          const x = -HALF + (px + 0.5) * cellM;
          const i = (py * L + px) * 4;
          const h = this.heightAt(x, z);
          shore[i] = clamp(128 + h * 4, 0, 255);
          shore[i + 3] = 255;
          if (h < 0.3) {
            d[i] = BOTTOM[0]; d[i + 1] = BOTTOM[1]; d[i + 2] = BOTTOM[2]; d[i + 3] = 255;
            c[i + 3] = 255;
            kind[py * L + px] = 0;
            continue;
          }
          const slope = this.slopeAt(x, z, cellM);
          let apM = 0, aw = 0;
          for (const ap of this.airports) {
            const k = this.airportMask(ap, x, z);
            apM = Math.max(apM, k.m);
            const dd = Math.hypot(Math.max(0, Math.abs(k.along) - (ap.len / 2 + 320)), Math.max(0, Math.abs(k.lat - ap.side * 200) - 330));
            aw = Math.max(aw, 1 - smoothstep(40, 260, dd));
          }
          const fN = U.fbm(x / 1800 + 3, z / 1800 + 8, 4);
          const fN2 = U.fbm(x / 330 + 1, z / 330 + 2, 3);
          const v = U.fbm(x / 900 + 21, z / 900 + 4, 3) - 0.5;
          let townF = 1;
          for (const t of this.TOWNS) townF = Math.min(townF, smoothstep(t.r * 0.9, t.r * 1.5, Math.hypot(x - t.x, z - t.z)));
          let fw = smoothstep(0.5, 0.57, fN + (fN2 - 0.5) * 0.28 + smoothstep(0.1, 0.3, slope) * 0.22 - smoothstep(700, 1000, h) * 0.5);
          fw *= townF * (1 - smoothstep(0.3, 0.55, apM)) * smoothstep(3, 9, h);
          const rw = Math.max(smoothstep(0.42, 0.62, slope + (fN2 - 0.5) * 0.12), smoothstep(880, 1010, h + (fN2 - 0.5) * 220));
          const sw = smoothstep(1100, 1230, h + (fN2 - 0.5) * 260 - slope * 60);
          const bw = (1 - smoothstep(1.2, 4.2, h)) * (1 - aw);
          let col = mix3(MEADOW, ALP, smoothstep(380, 820, h));
          col = [col[0] + v * 44, col[1] + v * 36, col[2] + v * 26];
          const fc = mix3(FOREST, CONIF, smoothstep(280, 760, h));
          col = mix3(col, [fc[0] + v * 18, fc[1] + v * 22, fc[2] + v * 14], fw);
          col = mix3(col, APGR, aw);
          col = mix3(col, [ROCK[0] + v * 44, ROCK[1] + v * 40, ROCK[2] + v * 36], rw * (1 - aw));
          col = mix3(col, SNOW, sw);
          col = mix3(col, SAND, bw);
          const shade = 1 - 0.16 * smoothstep(0.2, 0.8, slope) * (1 - sw);
          d[i] = col[0] * shade; d[i + 1] = col[1] * shade; d[i + 2] = col[2] * shade; d[i + 3] = 255;
          const fieldW = (1 - fw) * (1 - rw) * (1 - aw) * (1 - smoothstep(0.055, 0.085, slope)) * (1 - smoothstep(300, 360, h)) * smoothstep(4, 9, h) * townF;
          c[i] = fw * (1 - rw) * (1 - sw) * 255;
          c[i + 1] = fieldW * 255;
          c[i + 2] = (fieldAngle(x, z) / Math.PI) * 255;
          c[i + 3] = 255;
          kind[py * L + px] = sw > 0.5 ? 5 : rw > 0.5 ? 4 : fw > 0.5 ? 3 : 2;
        }
      }
      lg.putImageData(img, 0, 0);

      // große Textur: Grundfarben hochskalieren
      const macro = mkCanvas(M), g = macro.getContext('2d');
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = 'high';
      g.drawImage(low, 0, 0, M, M);

      // Masken (Alpha = Anteil) aus der Klassenkarte
      const maskOf = (ch) => {
        const mc = mkCanvas(L), mg = mc.getContext('2d');
        const mi = mg.createImageData(L, L), md = mi.data;
        for (let k = 0; k < L * L; k++) {
          md[k * 4] = md[k * 4 + 1] = md[k * 4 + 2] = 255;
          md[k * 4 + 3] = c[k * 4 + ch];
        }
        mg.putImageData(mi, 0, 0);
        return mc;
      };

      // Felder: Streifenparzellen in Blöcken mit eigener Ausrichtung
      const F = mkCanvas(M), fg = F.getContext('2d');
      const ori = mkCanvas(L), og = ori.getContext('2d');
      const rnd = U.rng(555);
      const crops = [[104, 136, 58], [86, 122, 52], [122, 146, 66], [72, 106, 48], [96, 130, 60], [110, 140, 62], [176, 170, 80], [196, 182, 98], [188, 166, 112], [168, 146, 100], [136, 110, 82], [118, 96, 74]];
      const BL = 1300;
      for (let bz = -HALF; bz < HALF; bz += BL) {
        for (let bx = -HALF; bx < HALF; bx += BL) {
          const cx = bx + BL / 2, cz = bz + BL / 2;
          let any = 0;
          for (const [ox, oz] of [[0, 0], [-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) {
            const qx = clamp(Math.floor((cx + ox * BL + HALF) * SL), 0, L - 1), qz = clamp(Math.floor((cz + oz * BL + HALF) * SL), 0, L - 1);
            any = Math.max(any, c[(qz * L + qx) * 4 + 1]);
          }
          if (any < 50) continue;
          const ang = fieldAngle(cx, cz);
          fg.save();
          fg.translate((cx + HALF) * S, (cz + HALF) * S);
          fg.rotate(ang);
          og.save();
          og.translate((cx + HALF) * SL, (cz + HALF) * SL);
          og.rotate(ang);
          og.fillStyle = 'rgb(' + Math.round((ang / Math.PI) * 255) + ',0,0)';
          const E = BL * 0.74;
          for (let v = -E; v < E;) {
            const sw = 55 + rnd() * 120;
            for (let u = -E; u < E;) {
              const len = 160 + rnd() * 480;
              const cr = crops[Math.floor(rnd() * rnd() * crops.length * 0.999 + rnd() * 3) % crops.length];
              const j = (rnd() - 0.5) * 16;
              fg.fillStyle = css([cr[0] + j, cr[1] + j, cr[2] + j * 0.6]);
              fg.fillRect((u + 2.5) * S, (v + 2.5) * S, (len - 5) * S, (sw - 5) * S);
              fg.fillStyle = 'rgba(0,0,0,0.055)';
              for (let t = v + 7; t < v + sw - 4; t += 19) fg.fillRect((u + 2.5) * S, t * S, (len - 5) * S, Math.max(0.7, 2.2 * S));
              og.fillRect(u * SL, v * SL, len * SL, sw * SL);
              u += len;
            }
            v += sw;
          }
          fg.restore();
          og.restore();
        }
      }
      fg.globalCompositeOperation = 'destination-in';
      fg.imageSmoothingEnabled = true;
      fg.drawImage(maskOf(1), 0, 0, M, M);
      fg.globalCompositeOperation = 'source-over';
      g.drawImage(F, 0, 0);
      // Feldausrichtung in die Klassenkarte übernehmen
      const od = og.getImageData(0, 0, L, L).data;
      for (let k = 0; k < L * L; k++) if (od[k * 4 + 3] > 128) c[k * 4 + 2] = od[k * 4];
      cg.putImageData(cimg, 0, 0);

      // feine Körnung über alles, Baumkronen-Sprenkel im Wald
      const grain = mkCanvas(256), gg = grain.getContext('2d');
      const gi = gg.createImageData(256, 256);
      const gr = U.rng(3);
      for (let k = 0; k < 256 * 256; k++) {
        const x = k % 256, y = (k / 256) | 0;
        const val = 128 + (GFX.tfbm((x / 256) * 40, (y / 256) * 40, 40, 3, 7) - 0.5) * 150 + (gr() - 0.5) * 46;
        gi.data[k * 4] = gi.data[k * 4 + 1] = gi.data[k * 4 + 2] = clamp(val, 0, 255);
        gi.data[k * 4 + 3] = 255;
      }
      gg.putImageData(gi, 0, 0);
      g.globalCompositeOperation = 'soft-light';
      g.globalAlpha = 0.75;
      g.fillStyle = g.createPattern(grain, 'repeat');
      g.fillRect(0, 0, M, M);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      const crown = mkCanvas(256), kg = crown.getContext('2d');
      const ki = kg.createImageData(256, 256);
      for (let k = 0; k < 256 * 256; k++) {
        const x = k % 256, y = (k / 256) | 0;
        const w = GFX.tworley((x / 256) * 44, (y / 256) * 44, 44, 9);
        const val = clamp(210 - w * 190 + (gr() - 0.5) * 30, 40, 255);
        ki.data[k * 4] = ki.data[k * 4 + 1] = ki.data[k * 4 + 2] = val;
        ki.data[k * 4 + 3] = 255;
      }
      kg.putImageData(ki, 0, 0);
      fg.clearRect(0, 0, M, M);
      fg.fillStyle = fg.createPattern(crown, 'repeat');
      fg.fillRect(0, 0, M, M);
      fg.globalCompositeOperation = 'destination-in';
      fg.drawImage(maskOf(0), 0, 0, M, M);
      fg.globalCompositeOperation = 'source-over';
      g.globalCompositeOperation = 'multiply';
      g.globalAlpha = 0.6;
      g.drawImage(F, 0, 0);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';

      // Straßen
      g.lineJoin = g.lineCap = 'round';
      for (const pass of [0, 1]) {
        for (const r of this.roads) {
          g.beginPath();
          r.pts.forEach((p, k) => (k ? g.lineTo((p.x + HALF) * S, (p.z + HALF) * S) : g.moveTo((p.x + HALF) * S, (p.z + HALF) * S)));
          g.strokeStyle = pass ? 'rgba(176,172,162,0.95)' : 'rgba(70,74,60,0.45)';
          g.lineWidth = Math.max(pass ? 1.15 : 2.6, r.w * S * (pass ? 1.5 : 3.2));
          g.stroke();
        }
      }
      // Orte: Kachel mit Dächern, Gärten und Straßen (1 Pixel = 1 Meter), weich in die Landschaft eingeblendet
      const urb = mkCanvas(288, 360), ug = urb.getContext('2d');
      const ur = U.rng(404);
      ug.fillStyle = '#7f8870';
      ug.fillRect(0, 0, 288, 360);
      const roofCols = ['#8e4a35', '#9a5540', '#7c4030', '#5b5e63', '#47494d', '#a1634a', '#b7b2a6', '#6e3a2c'];
      for (let j = 0; j < 10; j++) {
        for (let i = 0; i < 8; i++) {
          if (i % 4 === 0 || j % 5 === 0) continue;
          ug.fillStyle = ur() < 0.5 ? '#6f8a50' : '#7d9460';
          ug.fillRect(i * 36 + 2, j * 36 + 2, 32, 32);
          const nb = 1 + Math.floor(ur() * 3);
          for (let k = 0; k < nb; k++) {
            ug.fillStyle = roofCols[Math.floor(ur() * roofCols.length)];
            ug.fillRect(i * 36 + 4 + ur() * 16, j * 36 + 4 + ur() * 16, 8 + ur() * 7, 7 + ur() * 6);
          }
        }
      }
      ug.fillStyle = '#9a988f';
      for (let i = 0; i < 8; i += 4) ug.fillRect(i * 36 + 13, 0, 9, 360);
      for (let j = 0; j < 10; j += 5) ug.fillRect(0, j * 36 + 13, 288, 9);
      for (const t of this.TOWNS) {
        const R = t.r * 1.25, px = Math.ceil(R * 2 * S) + 4;
        const tc = mkCanvas(px), tg = tc.getContext('2d');
        tg.save();
        tg.translate(px / 2, px / 2);
        tg.rotate(t.ang);
        tg.scale((S * 29) / 36, (S * 29) / 36);
        tg.translate(-18, -18);
        tg.fillStyle = tg.createPattern(urb, 'repeat');
        tg.fillRect(-R * 1.5, -R * 1.5, R * 3, R * 3);
        tg.restore();
        tg.globalCompositeOperation = 'destination-in';
        const grd = tg.createRadialGradient(px / 2, px / 2, R * 0.45 * S, px / 2, px / 2, R * S);
        grd.addColorStop(0, 'rgba(0,0,0,0.7)');
        grd.addColorStop(0.6, 'rgba(0,0,0,0.42)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        tg.fillStyle = grd;
        tg.fillRect(0, 0, px, px);
        g.drawImage(tc, (t.x + HALF) * S - px / 2, (t.z + HALF) * S - px / 2);
      }
      const hex = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
      for (const b of this.buildings) {
        g.save();
        g.translate((b.x + HALF) * S, (b.z + HALF) * S);
        g.rotate(b.rot);
        g.fillStyle = 'rgba(126,134,104,0.55)';
        g.fillRect((-b.w / 2 - 7) * S, (-b.d / 2 - 7) * S, (b.w + 14) * S, (b.d + 14) * S);
        g.fillStyle = css(hex(b.kind === 'block' ? 0x8d8f90 : b.roof));
        g.fillRect((-b.w / 2) * S, (-b.d / 2) * S, b.w * S, b.d * S);
        g.restore();
      }
      // Flughäfen: Bahn, Rollwege, Vorfeld, gemähter Sicherheitsstreifen
      for (const ap of this.airports) {
        g.save();
        g.translate((ap.x + HALF) * S, (ap.z + HALF) * S);
        g.rotate(ap.hdg); // lokale -y zeigt in Bahnrichtung
        const s = ap.side, Lh = ap.len / 2;
        g.fillStyle = 'rgba(122,136,78,0.5)';
        g.fillRect(-150 * S, (-Lh - 300) * S, 300 * S, (ap.len + 600) * S);
        g.fillStyle = '#55585b';
        g.fillRect(-30 * S, (-Lh - 60) * S, 60 * S, (ap.len + 120) * S);
        g.fillStyle = '#6a6d70';
        const rect = (x0, x1, z0, z1) => g.fillRect(Math.min(x0, x1) * S, z0 * S, Math.abs(x1 - x0) * S, (z1 - z0) * S);
        rect(s * 128, s * 152, -Lh, Lh);
        rect(s * 30, s * 128, -Lh + 26, -Lh + 54);
        rect(s * 30, s * 128, Lh - 54, Lh - 26);
        rect(s * 30, s * 128, -14, 14);
        g.fillStyle = '#7b7e80';
        rect(s * 152, s * 430, -260, 260);
        rect(s * 430, s * 520, -200, 120);
        g.restore();
      }

      const mt = new THREE.CanvasTexture(macro);
      mt.colorSpace = THREE.SRGBColorSpace;
      mt.anisotropy = GFX.maxAniso;
      mt.flipY = false; // Bildzeile 0 = Norden (z = -HALF)
      this.macroTex = mt;
      const ct = new THREE.CanvasTexture(clsC);
      ct.flipY = false;
      ct.anisotropy = 2;
      this.classTex = ct;
      const st = new THREE.DataTexture(shore, L, L, THREE.RGBAFormat);
      st.magFilter = st.minFilter = THREE.LinearFilter;
      st.needsUpdate = true;
      this.shoreTex = st;
      F.width = F.height = 1; // Speicher freigeben
    },

    kindAt(x, z) {
      const L = this.kindL;
      const px = clamp(Math.floor(((x + HALF) / SIZE) * L), 0, L - 1), py = clamp(Math.floor(((z + HALF) / SIZE) * L), 0, L - 1);
      return this.kindMap[py * L + px];
    },
    fieldAngle,

    /* ---------- Geländenetz ---------- */
    _buildTerrain() {
      const N = this.N, CELL = this.CELL, H = this.heights;
      const CH = 40, nc = (N - 1) / CH, V = CH + 1;
      // Wolkenschatten-Karte (wird vom Wetter gefüllt)
      this.cloudU = {
        tCloudMap: { value: null }, uCloudOff: { value: new THREE.Vector2() }, uCloudWorld: { value: 72000 }, uCloudAmt: { value: 0 },
      };
      const tU = {
        tMacro: { value: this.macroTex }, tClass: { value: this.classTex }, tDetail: { value: GFX.tex.detail }, tGrass: { value: GFX.tex.grass }, tWave: { value: GFX.tex.wave },
        uWorld: { value: SIZE }, uClsL: { value: GFX.q.cls },
      };
      const mat = GFX.lambert({ color: 0xffffff }, 'terrain', (sh) => {
        Object.assign(sh.uniforms, tU, this.cloudU);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNor;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n vWPos = position;\n vWNor = normal;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWPos;
varying vec3 vWNor;
uniform sampler2D tMacro; uniform sampler2D tClass; uniform sampler2D tDetail; uniform sampler2D tGrass; uniform sampler2D tWave; uniform sampler2D tCloudMap;
uniform float uWorld; uniform float uClsL; uniform vec2 uCloudOff; uniform float uCloudWorld; uniform float uCloudAmt;`)
          .replace('#include <map_fragment>', `
  vec2 uvM = vWPos.xz / uWorld + 0.5;
  vec4 cls = texture2D(tClass, uvM);
  vec3 alb = texture2D(tMacro, uvM).rgb;
  float tDist = length(vFogRay);
  float nearW = 1.0 - smoothstep(40.0, 650.0, tDist);
  float midW = 1.0 - smoothstep(500.0, 6000.0, tDist);
  vec3 dA = texture2D(tDetail, vWPos.xz / 9.0).rgb;
  vec3 dB = texture2D(tDetail, vWPos.xz / 73.0).rgb;
  vec3 dC = texture2D(tDetail, vWPos.xz / 617.0).rgb;
  float mott = mix(1.0, 0.74 + 0.52 * dC.g, 0.5) * mix(1.0, 0.76 + 0.48 * dB.g, midW * 0.55) * mix(1.0, 0.56 + 0.88 * (dA.g * 0.62 + dA.r * 0.38), nearW * 0.8);
  float canopy = mix(1.0, 0.72 + 0.56 * dC.g, 0.5) * mix(1.0, 0.5 + 1.0 * dB.b, midW * 0.8) * mix(1.0, 0.55 + 0.9 * dA.b, nearW * 0.8);
  // Furchenrichtung ohne Zwischenwerte lesen (sonst entstehen Ringe zwischen zwei Feldern)
  float fAng = texture2D(tClass, (floor(uvM * uClsL) + 0.5) / uClsL).b * 3.14159;
  float furrow = sin(dot(vWPos.xz, vec2(cos(fAng), sin(fAng))) * 1.963);
  alb *= mix(mott, canopy, cls.r) * (1.0 + cls.g * (1.0 - smoothstep(50.0, 230.0, tDist)) * 0.11 * furrow);
  alb = mix(alb, alb * vec3(1.16, 1.05, 0.74), clamp((dC.g - 0.42) * 1.5, 0.0, 1.0) * (1.0 - cls.r) * 0.55);
  // Halme: zwei Größen, zur Ferne ausgeblendet
  float gW = (1.0 - smoothstep(25.0, 260.0, tDist)) * (1.0 - cls.r * 0.6);
  if (gW > 0.003) {
    vec3 g1 = texture2D(tGrass, vWPos.xz / 2.6).rgb, g2 = texture2D(tGrass, vWPos.zx / 9.7).rgb;
    float gl = g1.r * 0.6 + g2.r * 0.4;
    alb *= mix(1.0, 0.42 + 1.22 * gl, gW * 0.9);
    alb = mix(alb, alb * vec3(1.32, 1.14, 0.72), clamp(g1.g * 1.3 - 0.25, 0.0, 1.0) * gW * 0.55);
  }
  // Fels an steilen Hängen: Schichtung und dunkle Rinnen
  float steep = 1.0 - normalize(vWNor).y;
  float rockW = smoothstep(0.1, 0.24, steep) * (1.0 - cls.r) * (1.0 - smoothstep(9000.0, 26000.0, tDist));
  if (rockW > 0.01) {
    float warpR = dC.g * 34.0 + dB.g * 9.0;
    float strata = texture2D(tDetail, vec2((vWPos.x + vWPos.z) / 520.0, (vWPos.y + warpR) / 46.0)).g;
    float gully = texture2D(tDetail, vec2((vWPos.x - vWPos.z) / 95.0, vWPos.y / 700.0)).g;
    alb *= mix(1.0, (0.52 + 0.96 * strata) * (0.6 + 0.8 * gully), rockW * 0.85);
  }
  alb = mix(vec3(dot(alb, vec3(0.3, 0.59, 0.11))), alb, 0.84);
  float cloudSh = texture2D(tCloudMap, (vWPos.xz + uCloudOff) / uCloudWorld + 0.5).r * uCloudAmt;
  alb *= 1.0 - 0.52 * cloudSh;
  diffuseColor.rgb *= alb;`)
          .replace('#include <normal_fragment_maps>', `
  {
    vec2 gA = texture2D(tWave, vWPos.xz / 19.0).rg - 0.5;
    vec2 gB = texture2D(tWave, vWPos.xz / 210.0).rg - 0.5;
    vec2 gN = (gA * nearW * 0.8 + gB * midW * 1.5) * mix(0.3, 1.0, cls.r);
    normal = normalize(normal + (viewMatrix * vec4(gN.x, 0.0, gN.y, 0.0)).xyz);
  }`);
      });
      this.terrainMat = mat;
      // gemeinsame Dreiecksliste
      const idx = new Uint16Array(CH * CH * 6);
      let k = 0;
      for (let j = 0; j < CH; j++) {
        for (let i = 0; i < CH; i++) {
          const a = j * V + i, b = a + 1, cc = a + V, dd = cc + 1;
          idx[k++] = a; idx[k++] = cc; idx[k++] = b;
          idx[k++] = b; idx[k++] = cc; idx[k++] = dd;
        }
      }
      const index = new THREE.BufferAttribute(idx, 1);
      const grp = new THREE.Group();
      const hAt = (i, j) => H[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)];
      for (let cj = 0; cj < nc; cj++) {
        for (let ci = 0; ci < nc; ci++) {
          const pos = new Float32Array(V * V * 3), nor = new Float32Array(V * V * 3);
          let minY = 1e9, maxY = -1e9;
          for (let j = 0; j < V; j++) {
            for (let i = 0; i < V; i++) {
              const gi = ci * CH + i, gj = cj * CH + j, o = (j * V + i) * 3;
              const h = H[gj * N + gi];
              pos[o] = -HALF + gi * CELL;
              pos[o + 1] = h < 0 ? h * 6 : h; // Seegrund tiefer legen, sonst flimmert er durch die Wasseroberfläche
              pos[o + 2] = -HALF + gj * CELL;
              const nx = hAt(gi - 1, gj) - hAt(gi + 1, gj), nz = hAt(gi, gj - 1) - hAt(gi, gj + 1), ny = 2 * CELL;
              const l = Math.hypot(nx, ny, nz);
              nor[o] = nx / l; nor[o + 1] = ny / l; nor[o + 2] = nz / l;
              if (h < minY) minY = h;
              if (h > maxY) maxY = h;
            }
          }
          if (maxY < -1) continue; // komplett unter Wasser
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
          geo.setIndex(index);
          const cx = -HALF + (ci + 0.5) * CH * CELL, cz = -HALF + (cj + 0.5) * CH * CELL;
          geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, (minY + maxY) / 2, cz), Math.hypot(CH * CELL * 0.7072, (maxY - minY) / 2) + 10);
          const m = new THREE.Mesh(geo, mat);
          m.receiveShadow = true;
          m.matrixAutoUpdate = false;
          grp.add(m);
        }
      }
      this.scene.add(grp);
      this.terrain = grp;
    },

    /* ---------- Wasser ---------- */
    _buildWater() {
      const uni = Object.assign({
        tWave: { value: GFX.tex.wave }, tShore: { value: this.shoreTex }, uWorld: { value: SIZE },
        uDeep: { value: new THREE.Color(0.006, 0.035, 0.065) }, uShallow: { value: new THREE.Color(0.03, 0.2, 0.2) },
        uAmb: { value: 1 }, uSunLight: { value: new THREE.Color(1, 1, 1) },
      }, GFX.ATMO, this.cloudU);
      const mat = new THREE.ShaderMaterial({
        uniforms: uni,
        vertexShader: `
varying vec3 vW; varying vec3 vRay;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vRay = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,
        fragmentShader: `
varying vec3 vW; varying vec3 vRay;
uniform sampler2D tWave; uniform sampler2D tShore; uniform sampler2D tCloudMap;
uniform float uWorld; uniform vec2 uCloudOff; uniform float uCloudWorld; uniform float uCloudAmt;
uniform vec3 uDeep; uniform vec3 uShallow; uniform float uAmb; uniform vec3 uSunLight;
` + GFX.GLSL_ATMO + `
void main() {
  float dist = length(vRay);
  vec3 V = -vRay / dist;
  vec2 p = vW.xz;
  float t = uTime;
  vec2 g = (texture2D(tWave, p / 61.0 + t * vec2(0.021, 0.013)).rg - 0.5)
         + (texture2D(tWave, p / 17.0 - t * vec2(0.034, 0.027)).rg - 0.5) * 0.55
         + (texture2D(tWave, p / 370.0 + t * vec2(0.006, -0.004)).rg - 0.5) * 1.1;
  float amp = 0.5 / (1.0 + dist / 2200.0) + 0.045;
  vec3 n = normalize(vec3(g.x * amp, 1.0, g.y * amp));
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 R = reflect(-V, n);
  R.y = abs(R.y) + 0.02;
  R = normalize(R);
  vec3 refl = atmoSky(R);
  vec2 uv = p / uWorld + 0.5;
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  float hh = (texture2D(tShore, uv).r * 255.0 - 128.0) / 4.0;
  float depth = mix(40.0, max(-hh, 0.0), inside);
  float sh = 1.0 - smoothstep(0.0, 13.0, depth);
  vec3 body = mix(uDeep, uShallow, sh * 0.9) * uAmb;
  float cs = texture2D(tCloudMap, (p + uCloudOff) / uCloudWorld + 0.5).r * uCloudAmt;
  body *= 1.0 - 0.45 * cs;
  float sd = max(dot(R, uSunDir), 0.0);
  vec3 spec = uSunLight * (pow(sd, 600.0) * 9.0 + pow(sd, 50.0) * 0.16) * (1.0 - uOvercast) * (1.0 - 0.8 * cs);
  vec3 col = mix(body, refl, fres) + spec;
  // Brandung: schmale, wandernde Linien nur direkt am Ufer
  float surf = 0.5 + 0.5 * sin(depth * 9.0 + t * 1.1 + texture2D(tWave, p / 90.0).b * 9.0);
  float foam = smoothstep(0.7, 0.05, depth) * inside * smoothstep(0.55, 0.95, surf) * smoothstep(0.46, 0.66, texture2D(tWave, p / 6.5 + t * 0.03).b * 0.6 + texture2D(tWave, p / 31.0 - t * 0.01).b * 0.4) * (1.0 - smoothstep(700.0, 3000.0, dist));
  col = mix(col, vec3(0.62, 0.66, 0.68) * uAmb * 6.0, foam * 0.55);
  col = atmoFog(col, vRay);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      });
      // in Kacheln unterteilt und mit der Kamera mitgeführt: genaue Tiefenwerte bis zum Horizont
      const m = new THREE.Mesh(new THREE.PlaneGeometry(200000, 200000, 80, 80), mat);
      m.rotation.x = -Math.PI / 2;
      m.frustumCulled = false;
      this.scene.add(m);
      this.water = m;
      this.waterMat = mat;
    },
  });
})();
