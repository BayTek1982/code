/* Flugsimulator – Welt (Bebauung): Bäume, Orte, Flughäfen, Befeuerung, Schattenwurf */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;
  const GFX = FS.GFX;
  const World = FS.World;
  const { clamp, DEG } = U;

  const mkCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h || w;
    return c;
  };
  const ctex = (c, repeat) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, GFX.maxAniso);
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const speckle = (g, w, h, n, a, rnd) => {
    for (let i = 0; i < n; i++) {
      const v = Math.floor(rnd() * 255);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + a + ')';
      g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  };

  /* ---------- Texturen ---------- */
  /** Baum-Atlas 1024 x 1280: Reihe 1 Laubbäume, Reihe 2 Nadelbäume, Reihe 3 Kronen von oben */
  function treeAtlas() {
    const W = 1024, H = 1280, c = mkCanvas(W, H), g = c.getContext('2d', { willReadFrequently: true });
    const rnd = U.rng(3101);
    g.lineCap = 'round';
    const branch = (x, y, a, l, w, d) => {
      const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l;
      g.strokeStyle = 'hsl(28,' + (16 + rnd() * 8) + '%,' + (17 + rnd() * 9) + '%)';
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x1, y1);
      g.stroke();
      if (d > 0) for (let k = 0; k < 3; k++) branch(x + (x1 - x) * (0.5 + k * 0.25), y + (y1 - y) * (0.5 + k * 0.25), a + (rnd() - 0.5) * 1.7, l * (0.55 + rnd() * 0.15), w * 0.6, d - 1);
    };
    // Laub: Büschel aus kleinen Blättern, oben heller, innen und unten dunkler
    const leaves = (x, y, r, n, hue, sat, base, x0, x1) => {
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.283, q = Math.pow(rnd(), 0.6) * r;
        const lx = x + Math.cos(a) * q, ly = y + Math.sin(a) * q * 0.8;
        if (lx < x0 + 5 || lx > x1 - 5) continue;
        const top = 0.5 - (ly - y) / (r * 1.7);
        g.fillStyle = 'hsl(' + (hue + (rnd() - 0.5) * 16) + ',' + (sat + rnd() * 12) + '%,' + U.clamp(base * (0.5 + top * 0.95) + rnd() * 7, 5, 52) + '%)';
        const s = 2 + rnd() * 3.4;
        g.beginPath();
        g.ellipse(lx, ly, s, s * (0.45 + rnd() * 0.4), rnd() * 3.14, 0, 6.283);
        g.fill();
      }
    };
    const kinds = [{ hue: 96, sat: 23, l: 31, w: 104, y: 178, ry: 150 }, { hue: 88, sat: 26, l: 34, w: 92, y: 190, ry: 165 }, { hue: 106, sat: 21, l: 28, w: 112, y: 200, ry: 135 }, { hue: 84, sat: 24, l: 37, w: 78, y: 172, ry: 158 }];
    for (let v = 0; v < 4; v++) {
      const K = kinds[v], x0 = v * 256, cx = x0 + 128, y0 = 0;
      g.save();
      g.beginPath();
      g.rect(x0 + 2, y0, 252, 512);
      g.clip();
      branch(cx, y0 + 512, -Math.PI / 2 + (rnd() - 0.5) * 0.1, 210, 15, 3);
      const cl = [];
      for (let i = 0; i < 54; i++) {
        const a = rnd() * 6.283, q = Math.sqrt(rnd());
        const wob = 0.82 + 0.3 * Math.sin(a * 3 + v * 2) * Math.cos(a * 2 + v);
        cl.push({ x: cx + Math.cos(a) * q * K.w * wob * 0.86, y: y0 + K.y + 14 + Math.sin(a) * q * K.ry * wob * 0.92, r: 22 + rnd() * 20 });
      }
      cl.sort((a, b) => b.y - a.y + (rnd() - 0.5) * 60);
      for (const k of cl) {
        const t = U.clamp(1 - (k.y - y0 - (K.y - K.ry)) / (K.ry * 2), 0, 1), side = U.clamp((k.x - cx) / K.w, -1, 1);
        leaves(k.x, k.y, k.r, 120, K.hue, K.sat, K.l * (0.5 + 0.62 * t + side * 0.1), x0, x0 + 256);
      }
      g.restore();
    }
    // Nadelbäume: Äste in Etagen, hängende Nadeln
    for (let v = 0; v < 4; v++) {
      const x0 = v * 256, cx = x0 + 128, y0 = 512, hue = [128, 116, 138, 100][v], wm = [92, 78, 102, 88][v];
      g.save();
      g.beginPath();
      g.rect(x0 + 2, y0, 252, 512);
      g.clip();
      g.strokeStyle = '#3a2b20';
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(cx, y0 + 512);
      g.lineTo(cx, y0 + 30);
      g.stroke();
      const rows = 40 - v * 3;
      for (let r = rows; r >= 0; r--) {
        const t = r / rows, y = y0 + 12 + t * (v === 3 ? 390 : 455), hw = (6 + Math.pow(t, 0.86) * wm) * (0.78 + rnd() * 0.34);
        for (let k = 0; k < 9; k++) {
          const s = k % 2 ? 1 : -1, reach = hw * (0.35 + rnd() * 0.65), droop = 8 + reach * (0.26 + rnd() * 0.2);
          const lit = 13 + (1 - t) * 10 + rnd() * 9 + (s > 0 ? 2 : 0);
          for (let q = 0; q < 16; q++) {
            const f = q / 16 + rnd() * 0.05, bx = cx + s * reach * f, by = y + droop * f * f - 4;
            g.strokeStyle = 'hsl(' + (hue + (rnd() - 0.5) * 20) + ',' + (20 + rnd() * 12) + '%,' + (lit * (0.72 + f * 0.6)) + '%)';
            g.lineWidth = 1.4 + rnd() * 1.6;
            g.beginPath();
            g.moveTo(bx, by);
            g.lineTo(bx + s * (3 + rnd() * 6), by + 5 + rnd() * 10);
            g.stroke();
          }
        }
      }
      g.restore();
    }
    // Kronen von oben
    for (let v = 0; v < 4; v++) {
      const x0 = v * 256, cx = x0 + 128, cy = 1152, conifer = v > 1;
      g.save();
      g.beginPath();
      g.rect(x0 + 2, 1026, 252, 252);
      g.clip();
      if (conifer) {
        for (let i = 0; i < 1500; i++) {
          const a = Math.round(rnd() * 15) / 15 * 6.283 + (rnd() - 0.5) * 0.24, q = Math.pow(rnd(), 0.75) * 104;
          const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q;
          g.strokeStyle = 'hsl(' + ((v === 2 ? 126 : 112) + (rnd() - 0.5) * 20) + ',' + (20 + rnd() * 12) + '%,' + (21 - q * 0.1 + rnd() * 8) + '%)';
          g.lineWidth = 1.6 + rnd() * 2;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + Math.cos(a) * 9 + (rnd() - 0.5) * 8, y + Math.sin(a) * 9 + (rnd() - 0.5) * 8);
          g.stroke();
        }
      } else {
        const K = kinds[v];
        for (let i = 0; i < 46; i++) {
          const a = rnd() * 6.283, q = Math.sqrt(rnd()) * 84;
          leaves(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 20 + rnd() * 17, 105, K.hue, K.sat, K.l * (1.12 - q / 220), x0, x0 + 256);
        }
      }
      g.restore();
    }
    // durchsichtige Bildpunkte mit Laubfarbe füllen (sonst dunkle Säume in der Ferne)
    const im = g.getImageData(0, 0, W, H), src = im.data, out = new Uint8Array(W * H * 4);
    for (let row = 0; row < 3; row++) {
      const ya = row === 0 ? 0 : row === 1 ? 512 : 1024, yb = row === 2 ? 1280 : ya + 512;
      for (let v = 0; v < 4; v++) {
        let r = 0, gg = 0, b = 0, n = 0;
        for (let y = ya; y < yb; y += 2) for (let x = v * 256; x < v * 256 + 256; x += 2) { const i = (y * W + x) * 4; if (src[i + 3] > 200) { r += src[i]; gg += src[i + 1]; b += src[i + 2]; n++; } }
        r /= n || 1; gg /= n || 1; b /= n || 1;
        for (let y = ya; y < yb; y++) {
          for (let x = v * 256; x < v * 256 + 256; x++) {
            const i = (y * W + x) * 4, o = ((H - 1 - y) * W + x) * 4, a = src[i + 3];
            const m = a > 120 ? 1 : a / 120;
            out[o] = r + (src[i] - r) * m; out[o + 1] = gg + (src[i + 1] - gg) * m; out[o + 2] = b + (src[i + 2] - b) * m; out[o + 3] = a;
          }
        }
      }
    }
    const t = new THREE.DataTexture(out, W, H, THREE.RGBAFormat);
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = Math.min(4, GFX.maxAniso);
    t.needsUpdate = true;
    return t;
  }
  function facadeTex(lit, block) {
    const W = 256, H = block ? 256 : 128;
    const c = mkCanvas(W, H), g = c.getContext('2d');
    const rnd = U.rng(block ? 77 : 55);
    g.fillStyle = lit ? '#000' : block ? '#f1ede4' : '#f4f1ea';
    g.fillRect(0, 0, W, H);
    if (!lit) speckle(g, W, H, 900, 0.05, rnd);
    const win = (x, y, w, h, on) => {
      if (lit) {
        if (on) {
          g.fillStyle = 'rgb(255,' + Math.round(196 + rnd() * 40) + ',' + Math.round(120 + rnd() * 50) + ')';
          g.fillRect(x, y, w, h);
        }
        return;
      }
      g.fillStyle = block ? '#b9b5aa' : '#fbfaf6';
      g.fillRect(x - 2, y - 2, w + 4, h + 4);
      const gr = g.createLinearGradient(x, y, x + w, y + h);
      gr.addColorStop(0, '#2f3f52');
      gr.addColorStop(0.5, '#51667c');
      gr.addColorStop(1, '#1f2a38');
      g.fillStyle = gr;
      g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255,255,255,0.5)';
      g.fillRect(x + w / 2 - 0.6, y, 1.2, h);
    };
    if (block) {
      for (let j = 0; j < 4; j++) {
        if (!lit) {
          g.fillStyle = 'rgba(0,0,0,0.1)';
          g.fillRect(0, j * 64 + 60, W, 4);
        }
        for (let i = 0; i < 4; i++) {
          const wx = i * 64 + 18, wy = j * 64 + 12, balc = (i + j) % 4 === 1;
          if (!lit) {
            g.fillStyle = 'rgba(70,60,50,0.22)';
            g.fillRect(wx - 3, wy + 37, 34, 4); // Fensterbank-Schatten
            if (!balc && rnd() < 0.55) { // Fensterläden
              g.fillStyle = ['#5d6b5a', '#6b5a4a', '#56626e'][Math.floor(rnd() * 3)];
              g.fillRect(wx - 11, wy, 9, 36);
              g.fillRect(wx + 30, wy, 9, 36);
            }
          }
          win(wx, wy, 28, balc ? 42 : 36, rnd() < 0.42);
          if (balc && !lit) {
            g.fillStyle = 'rgba(60,62,66,0.9)';
            g.fillRect(wx - 12, wy + 27, 52, 2.5);
            for (let k = 0; k <= 13; k++) g.fillRect(wx - 12 + k * 4, wy + 27, 1.2, 18);
            g.fillStyle = '#8d8a84';
            g.fillRect(wx - 14, wy + 45, 56, 5);
          }
        }
      }
    } else {
      if (!lit) {
        g.fillStyle = 'rgba(90,80,70,0.25)';
        g.fillRect(0, H - 12, W, 12);
      }
      for (let i = 0; i < 4; i++) win(22 + i * 58, 16, 30, 34, rnd() < 0.45);
      for (let i = 0; i < 4; i++) {
        if (i === 1) {
          if (!lit) {
            g.fillStyle = '#5a4030';
            g.fillRect(22 + i * 58 + 3, 70, 24, 46);
          }
        } else win(22 + i * 58, 72, 30, 32, rnd() < 0.5);
      }
    }
    return ctex(c, true);
  }
  function roofTex() {
    const c = mkCanvas(128), g = c.getContext('2d');
    const rnd = U.rng(5);
    g.fillStyle = '#d6d2cc';
    g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 8) {
      g.fillStyle = 'rgba(0,0,0,0.22)';
      g.fillRect(0, y, 128, 1.5);
      for (let x = (y / 8) % 2 ? 0 : 5; x < 128; x += 10) {
        g.fillStyle = 'rgba(0,0,0,' + (0.05 + rnd() * 0.12) + ')';
        g.fillRect(x, y + 1.5, 9, 6.5);
      }
    }
    return ctex(c, true);
  }
  function glassTex() {
    const c = mkCanvas(256), g = c.getContext('2d');
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 4; i++) {
        const gr = g.createLinearGradient(i * 64, j * 64, i * 64 + 64, j * 64 + 64);
        gr.addColorStop(0, '#7f8f9a');
        gr.addColorStop(0.45, '#4a5a66');
        gr.addColorStop(1, '#2b3740');
        g.fillStyle = gr;
        g.fillRect(i * 64, j * 64, 64, 64);
      }
    }
    g.fillStyle = '#c9ced2';
    for (let k = 0; k <= 4; k++) {
      g.fillRect(k * 64 - 2, 0, 4, 256);
      g.fillRect(0, k * 64 - 1.5, 256, 3);
    }
    return ctex(c, true);
  }
  function metalTex() {
    const c = mkCanvas(128), g = c.getContext('2d');
    g.fillStyle = '#c3c7ca';
    g.fillRect(0, 0, 128, 128);
    for (let x = 0; x < 128; x += 8) {
      const gr = g.createLinearGradient(x, 0, x + 8, 0);
      gr.addColorStop(0, 'rgba(255,255,255,0.22)');
      gr.addColorStop(0.5, 'rgba(0,0,0,0.16)');
      gr.addColorStop(1, 'rgba(255,255,255,0.1)');
      g.fillStyle = gr;
      g.fillRect(x, 0, 8, 128);
    }
    return ctex(c, true);
  }
  function runwayTex(ap) {
    const c = mkCanvas(512, 4096), g = c.getContext('2d');
    const L = ap.len, W = World.RW_MESH_W;
    g.scale(c.width / W, c.height / L); // ab hier Einheiten in Metern
    g.fillStyle = '#66696c';
    g.fillRect(0, 0, W, L);
    const rnd = U.rng(ap.code.charCodeAt(0) * 31);
    // Flickstellen und Längsfugen
    for (let i = 0; i < 70; i++) {
      const v = 80 + Math.floor(rnd() * 34);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 3) + ',0.45)';
      g.fillRect(7.5 + rnd() * 40, rnd() * L, 3 + rnd() * 12, 15 + rnd() * 90);
    }
    for (let i = 0; i < 14000; i++) {
      const v = 66 + Math.floor(rnd() * 66);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 4) + ',0.4)';
      g.fillRect(rnd() * W, rnd() * L, 0.2 + rnd() * 0.9, 0.5 + rnd() * 2.2);
    }
    g.fillStyle = 'rgba(20,20,22,0.35)';
    for (let x = 12; x < W - 8; x += 7.5) g.fillRect(x, 0, 0.12, L);
    g.fillStyle = 'rgba(122,124,120,0.6)';
    g.fillRect(0, 0, 7.5, L);
    g.fillRect(W - 7.5, 0, 7.5, L);
    // Gummiabrieb
    for (const y0 of [130, L - 780]) {
      for (let i = 0; i < 420; i++) {
        g.fillStyle = 'rgba(20,20,21,' + (0.03 + rnd() * 0.06) + ')';
        g.fillRect(W / 2 - 10 + rnd() * 20 - 0.6, y0 + rnd() * 650, 0.5 + rnd() * 1.1, 25 + rnd() * 120);
      }
    }
    const white = 'rgba(232,232,226,0.93)';
    g.fillStyle = white;
    g.fillRect(7.5, 0, 0.9, L);
    g.fillRect(W - 8.4, 0, 0.9, L);
    for (let y = 110; y < L - 110; y += 50) g.fillRect(W / 2 - 0.45, y, 0.9, 30);
    const endMarks = (flip) => {
      g.save();
      if (flip) {
        g.translate(W, L);
        g.rotate(Math.PI);
      }
      g.fillStyle = white;
      for (let i = 0; i < 6; i++) {
        g.fillRect(10.5 + i * 3.1, L - 36, 1.8, 30);
        g.fillRect(W - 12.3 - i * 3.1, L - 36, 1.8, 30);
      }
      g.fillRect(8, L - 3, W - 16, 1.5);
      const id = flip ? ap.ends[1].id : ap.ends[0].id;
      g.save();
      g.translate(W / 2, L - 48);
      g.scale(1, 2.6);
      g.font = 'bold 9px Arial, Helvetica, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'bottom';
      g.fillText(id, 0, 0);
      g.restore();
      g.fillRect(W / 2 - 13, L - 345, 6, 45);
      g.fillRect(W / 2 + 7, L - 345, 6, 45);
      for (const d of [150, 450, 600]) {
        for (let k = 0; k < 3; k++) {
          g.fillRect(W / 2 - 15 + k * 2.6, L - d - 22, 1.5, 22);
          g.fillRect(W / 2 + 8.5 + k * 2.6, L - d - 22, 1.5, 22);
        }
      }
      g.restore();
    };
    endMarks(false);
    endMarks(true);
    const t = ctex(c);
    t.anisotropy = GFX.maxAniso;
    return t;
  }

  function stopwayTex() {
    const c = mkCanvas(256), g = c.getContext('2d');
    const rnd = U.rng(66);
    g.fillStyle = '#56595c';
    g.fillRect(0, 0, 256, 256);
    speckle(g, 256, 256, 2600, 0.07, rnd);
    g.strokeStyle = 'rgba(214,176,40,0.9)';
    g.lineWidth = 5;
    for (let y = -40; y < 300; y += 62) {
      g.beginPath();
      g.moveTo(34, y + 92);
      g.lineTo(128, y);
      g.lineTo(222, y + 92);
      g.stroke();
    }
    return ctex(c);
  }
  /** mehrere Quader zu einer Form mit Farben je Ecke zusammenfassen: [w,h,d,x,y,z,farbe] */
  function boxes(list) {
    const pos = [], nor = [], col = [], idx = [], c = new THREE.Color();
    for (const [w, h, d, x, y, z, f] of list) {
      const b = new THREE.BoxGeometry(w, h, d), P = b.attributes.position, N = b.attributes.normal, base = pos.length / 3;
      c.set(f);
      for (let i = 0; i < P.count; i++) {
        pos.push(P.getX(i) + x, P.getY(i) + y, P.getZ(i) + z);
        nor.push(N.getX(i), N.getY(i), N.getZ(i));
        col.push(c.r, c.g, c.b);
      }
      for (let i = 0; i < b.index.count; i++) idx.push(b.index.getX(i) + base);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    return geo;
  }
  // Fahrzeuge (Länge entlang x): Karosserie weiß = wird über die Instanzfarbe eingefärbt
  const CAR = [[4.3, 0.62, 1.76, 0, 0.62, 0, 0xffffff], [2.2, 0.52, 1.56, -0.2, 1.18, 0, 0x14181d], [1.7, 0.06, 1.44, -0.25, 1.46, 0, 0xffffff],
    [0.62, 0.62, 1.86, 1.35, 0.31, 0, 0x0c0d0f], [0.62, 0.62, 1.86, -1.35, 0.31, 0, 0x0c0d0f], [0.06, 0.16, 1.5, 2.16, 0.72, 0, 0xfff2cc], [0.06, 0.14, 1.5, -2.16, 0.78, 0, 0x7a1010]];
  const TRUCK = [[1.9, 1.9, 2.3, 2.5, 1.45, 0, 0xffffff], [0.06, 0.8, 2.0, 3.47, 1.85, 0, 0x14181d], [4.9, 2.3, 2.4, -1.0, 1.85, 0, 0xe4e6e8], [7.2, 0.35, 2.2, 0, 0.6, 0, 0x202327],
    [0.95, 0.95, 2.44, 2.4, 0.48, 0, 0x0c0d0f], [0.95, 0.95, 2.44, -1.6, 0.48, 0, 0x0c0d0f], [0.95, 0.95, 2.44, -2.7, 0.48, 0, 0x0c0d0f]];
  const TUG = [[3.4, 0.9, 1.9, 0, 0.75, 0, 0xffffff], [1.1, 0.75, 1.6, -0.6, 1.5, 0, 0x1a1f25], [1.2, 0.07, 1.7, -0.6, 1.9, 0, 0xffffff], [0.8, 0.8, 2.0, 1.0, 0.4, 0, 0x0c0d0f], [0.8, 0.8, 2.0, -1.0, 0.4, 0, 0x0c0d0f],
    [2.6, 0.5, 1.5, -3.6, 0.6, 0, 0x6d7176], [2.2, 0.9, 1.3, -3.6, 1.3, 0, 0x7d4a2e], [2.6, 0.5, 1.5, -6.8, 0.6, 0, 0x6d7176], [2.0, 0.75, 1.3, -6.8, 1.2, 0, 0x2d4a6e]];

  /** Quader mit gekachelter Textur */
  function boxGeo(w, h, d, tu, tv) {
    const geo = new THREE.BoxGeometry(w, h, d);
    if (tu) {
      const uv = geo.attributes.uv;
      const span = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      for (let f = 0; f < 6; f++) {
        for (let k = 0; k < 4; k++) {
          const i = f * 4 + k;
          uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(span[f][0] / tu)), uv.getY(i) * Math.max(1, Math.round(span[f][1] / tv)));
        }
      }
    }
    return geo;
  }

  Object.assign(World, {
    /* ---------- Bäume ---------- */
    _treeMat() {
      if (this.treeMat) return this.treeMat;
      const mat = GFX.lambert({ map: treeAtlas(), alphaTest: 0.38, color: 0xffffff, side: THREE.DoubleSide }, 'tree2', (sh) => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aVar;\nvarying float vAO;')
          .replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv.x = fract(uv.x + aVar * 0.25);\n vAO = mix(0.5, 1.12, smoothstep(0.0, 0.85, position.y));');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAO;')
          // Alpha in der Ferne anheben, damit die Kronen nicht ausdünnen
          .replace('#include <map_fragment>', `#include <map_fragment>
  { vec2 tx = vMapUv * vec2(1024.0, 1280.0); vec2 ddx = dFdx(tx), ddy = dFdy(tx);
    float mip = 0.5 * log2(max(dot(ddx, ddx), dot(ddy, ddy)) + 1e-6);
    diffuseColor.a = clamp(diffuseColor.a * (1.0 + max(mip, 0.0) * 0.3), 0.0, 1.0);
    diffuseColor.rgb *= vAO; }`)
          .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);'); // Kronenform statt Kartenrückseite
      });
      mat.alphaToCoverage = true;
      return (this.treeMat = mat);
    },
    /** Baumgruppe: list = [{x, z, h, w, con, col}] – je Baum zwei gekreuzte Karten und die Krone von oben */
    _treeGeo(list) {
      const pos = [], nor = [], uv = [], idx = [];
      const e = 0.006;
      const v = (x, y, z, nx, ny, nz, u, t) => { pos.push(x, y, z); nor.push(nx, ny, nz); uv.push(u, t); };
      const face = () => { const b = pos.length / 3 - 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
      for (const T of list) {
        const c0 = T.col * 0.25 + e, c1 = (T.col + 1) * 0.25 - e;
        const v0 = T.con ? 256 / 1280 : 768 / 1280, v1 = v0 + 512 / 1280 - 0.002; // Reihen im Atlas (v von unten)
        for (let k = 0; k < 2; k++) {
          const a = T.rot + k * Math.PI / 2, dx = Math.cos(a) * T.w / 2, dz = Math.sin(a) * T.w / 2;
          const n = (sx, up) => { const l = Math.hypot(sx * dx, up, sx * dz) || 1; return [(sx * dx) / l, up / l, (sx * dz) / l]; };
          const R = T.w * 0.42, lo = n(1, R * 0.35), hi = n(1, R * 1.5), lo2 = n(-1, R * 0.35), hi2 = n(-1, R * 1.5);
          v(T.x - dx, 0, T.z - dz, lo2[0], lo2[1], lo2[2], c0, v0);
          v(T.x + dx, 0, T.z + dz, lo[0], lo[1], lo[2], c1, v0);
          v(T.x + dx, T.h, T.z + dz, hi[0], hi[1], hi[2], c1, v1);
          v(T.x - dx, T.h, T.z - dz, hi2[0], hi2[1], hi2[2], c0, v1);
          face();
        }
        const r = T.w * (T.con ? 0.46 : 0.5), y = T.h * (T.con ? 0.4 : 0.66), ca = Math.cos(T.rot), sa = Math.sin(T.rot);
        const t0 = 0.002, t1 = 256 / 1280 - 0.002, cc = (T.con ? 2 : 0) + (T.col % 2), d0 = cc * 0.25 + e, d1 = (cc + 1) * 0.25 - e;
        [[-1, -1, d0, t0], [1, -1, d1, t0], [1, 1, d1, t1], [-1, 1, d0, t1]].forEach(([a, b, u, t]) => v(T.x + (a * ca - b * sa) * r, y, T.z + (a * sa + b * ca) * r, a * 0.25, 0.94, b * 0.25, u, t));
        face();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      return geo;
    },
    _treeMesh(list, n, dynamic) {
      const geo = this._treeGeo(list);
      const va = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
      if (dynamic) va.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('aVar', va);
      const m = new THREE.InstancedMesh(geo, this._treeMat(), n);
      if (dynamic) m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      this.scene.add(m);
      return m;
    },

    _buildTrees() {
      const rnd = U.rng(4242);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
      const col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
      // Einzelbäume, Hecken, Gärten (fest)
      const total = Math.round(GFX.q.trees * 0.3);
      const con = this._treeMesh([{ x: 0, z: 0, h: 1, w: 1, rot: 0, con: true, col: 0 }], total);
      const dec = this._treeMesh([{ x: 0, z: 0, h: 1, w: 1, rot: 0, con: false, col: 0 }], total);
      const cVar = con.geometry.attributes.aVar.array, dVar = dec.geometry.attributes.aVar.array;
      let nc = 0, nd = 0;
      const plant = (x, z, h, conifer, hgt) => {
        const wid = conifer ? hgt * (0.36 + rnd() * 0.1) : hgt * (0.78 + rnd() * 0.26);
        p.set(x, h - 0.35, z);
        q.setFromAxisAngle(up, rnd() * 6.28);
        sc.set(wid, hgt, wid);
        m4.compose(p, q, sc);
        const l = 0.78 + rnd() * 0.36;
        col.setRGB(l * (0.94 + rnd() * 0.2), l, l * (0.82 + rnd() * 0.16));
        if (conifer) {
          if (nc >= total) return;
          cVar[nc] = Math.floor(rnd() * 4);
          con.setMatrixAt(nc, m4);
          con.setColorAt(nc++, col);
        } else {
          if (nd >= total) return;
          dVar[nd] = Math.floor(rnd() * 4);
          dec.setMatrixAt(nd, m4);
          dec.setColorAt(nd++, col);
        }
      };
      // Gärten: Bäume zwischen den Häusern
      for (const b of this.buildings) {
        if (nc + nd > total * 0.4) break;
        const k = b.kind === 'block' ? 1 : 2;
        for (let i = 0; i < k; i++) {
          if (rnd() < 0.42) continue;
          const side = rnd() < 0.5 ? -1 : 1, off = b.d / 2 + 4.5 + rnd() * 3, al = (rnd() - 0.5) * b.w * 1.3;
          const x = b.x + Math.cos(b.rot) * al - Math.sin(b.rot) * off * side, z = b.z + Math.sin(b.rot) * al + Math.cos(b.rot) * off * side;
          plant(x, z, this.heightAt(x, z), rnd() < 0.2, 5 + rnd() * 6);
        }
      }
      // Alleen entlang der Landstraßen
      for (const r of this.roads) {
        for (let i = 0; i < r.pts.length - 1; i++) {
          if (U.hash2(i, Math.round(r.pts[0].x)) < 0.45) continue;
          const a = r.pts[i], b = r.pts[i + 1], L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
          for (let t = 0; t < L && nc + nd < total * 0.6; t += 17) {
            for (const s of [-1, 1]) {
              if (rnd() < 0.25) continue;
              const x = a.x + ((b.x - a.x) * t) / L - ((b.z - a.z) / L) * s * (r.w / 2 + 5), z = a.z + ((b.z - a.z) * t) / L + ((b.x - a.x) / L) * s * (r.w / 2 + 5);
              const sf = this.surfaceAt(x, z);
              if (sf.ap || sf.type !== 'grass') continue;
              plant(x, z, this.heightAt(x, z), false, 9 + rnd() * 5);
            }
          }
        }
      }
      // Hecken und Baumgruppen in den Feldern
      const pick = [];
      for (const ap of this.airports) for (let k = 0; k < 3; k++) pick.push({ x: ap.x, z: ap.z, r: 6000 });
      pick.push({ x: -6500, z: 6000, r: 5000 }, { x: -1500, z: 4500, r: 5000 }, { x: 3800, z: 3400, r: 5000 }, { x: 7300, z: -2700, r: 5500 });
      for (const t of this.TOWNS) pick.push({ x: t.x, z: t.z, r: t.r * 1.7 });
      let guard = 0;
      while (nc + nd < total && guard++ < total * 40) {
        const c = pick[Math.floor(rnd() * pick.length)];
        const ang = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * c.r;
        const x = c.x + Math.cos(ang) * rr, z = c.z + Math.sin(ang) * rr;
        const s = this.surfaceAt(x, z);
        if (s.ap || s.type !== 'grass') continue;
        const h = this.heightAt(x, z);
        if (h < 3) continue;
        let apM = 0;
        for (const ap of this.airports) apM = Math.max(apM, this.airportMask(ap, x, z).m);
        // schmale Bänder (Hecken) und kleine Inseln (Feldgehölze)
        const hedge = Math.abs(U.noise2(x / 260 + 9, z / 260) - 0.5) < 0.014, grove = U.noise2(x / 130, z / 130) > 0.8;
        if (apM > 0.93 || !(hedge || grove)) continue;
        plant(x, z, h, h > 420 ? rnd() < 0.85 : rnd() < 0.14, 8 + rnd() * 9);
      }
      con.count = nc;
      dec.count = nd;
      for (const m of [con, dec]) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
      // Wald: Gruppen aus mehreren Bäumen, die rund um die Kamera gesetzt werden
      const C = 23, group = (conifer) => {
        const L = [], n = conifer ? 6 : 5;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.28 + rnd() * 0.7, r = i === 0 ? 1.5 : C * (0.3 + rnd() * 0.2);
          const con2 = conifer ? rnd() < 0.86 : rnd() < 0.12, h = con2 ? 0.78 + rnd() * 0.3 : 0.62 + rnd() * 0.26;
          L.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, h, w: (con2 ? 0.36 : 0.7) * 19 * (0.85 + rnd() * 0.35), rot: rnd() * 3.14, con: con2, col: Math.floor(rnd() * 4) });
        }
        return L;
      };
      const pool = GFX.q.forest;
      const F = (this.forest = { con: this._treeMesh(group(true), pool, true), dec: this._treeMesh(group(false), pool, true), pool, R: GFX.q.forestR, cell: C, x: 1e9, z: 1e9 });
      for (const m of [F.con, F.dec]) {
        for (let i = 0; i < pool; i++) {
          const l = 0.72 + rnd() * 0.34;
          m.setColorAt(i, col.setRGB(l * (0.92 + rnd() * 0.22), l, l * (0.8 + rnd() * 0.18)));
          m.geometry.attributes.aVar.array[i] = Math.floor(rnd() * 4);
        }
        m.instanceColor.needsUpdate = true;
      }
    },

    /** Wald rund um die Kamera neu setzen, sobald sie sich ein Stück bewegt hat */
    _updateForest(cam) {
      const F = this.forest;
      if (!F || Math.hypot(cam.x - F.x, cam.z - F.z) < 170) return;
      F.x = cam.x;
      F.z = cam.z;
      const c = F.cell, R = F.R, R2 = R * R;
      const A = F.con.instanceMatrix.array, B = F.dec.instanceMatrix.array;
      let nc = 0, nd = 0;
      const i0 = Math.floor((cam.x - R) / c), i1 = Math.ceil((cam.x + R) / c), j0 = Math.floor((cam.z - R) / c), j1 = Math.ceil((cam.z + R) / c);
      if (cam.y - Math.max(0, this.heightAt(cam.x, cam.z)) < 3200) {
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const h1 = U.hash2(i, j), h2 = U.hash2(i + 13, j + 29);
            const x = (i + 0.35 + U.hash2(i + 91, j) * 0.3) * c, z = (j + 0.35 + U.hash2(i, j + 57) * 0.3) * c;
            const d2 = (x - cam.x) * (x - cam.x) + (z - cam.z) * (z - cam.z);
            if (d2 > R2 || this.kindAt(x, z) !== 3) continue;
            const h = this.heightAt(x, z);
            if (h < 3) continue;
            const conifer = h > 420 ? h2 < 0.88 : h2 < 0.3 + (U.noise2(x / 420, z / 420) - 0.5) * 1.3;
            const M = conifer ? A : B, n = conifer ? nc : nd;
            if (n >= F.pool) continue;
            const edge = U.smoothstep(R, R * 0.7, Math.sqrt(d2));
            const hgt = (conifer ? 17 + h1 * 9 : 15 + h1 * 7) * edge, w = 0.55 + 0.45 * edge;
            // Gelände-Neigung als Scherung: Bäume bleiben senkrecht und stehen trotzdem auf dem Hang
            const gx = (this.heightAt(x + 12, z) - this.heightAt(x - 12, z)) / 24, gz = (this.heightAt(x, z + 12) - this.heightAt(x, z - 12)) / 24;
            const a = h2 * 6.283, ca = Math.cos(a) * w, sa = Math.sin(a) * w, o = n * 16;
            M[o] = ca; M[o + 1] = gx * ca - gz * sa; M[o + 2] = -sa; M[o + 3] = 0;
            M[o + 4] = 0; M[o + 5] = hgt; M[o + 6] = 0; M[o + 7] = 0;
            M[o + 8] = sa; M[o + 9] = gx * sa + gz * ca; M[o + 10] = ca; M[o + 11] = 0;
            M[o + 12] = x; M[o + 13] = h - 0.5; M[o + 14] = z; M[o + 15] = 1;
            if (conifer) nc++;
            else nd++;
          }
        }
      }
      F.con.count = nc;
      F.dec.count = nd;
      F.con.instanceMatrix.needsUpdate = true;
      F.dec.instanceMatrix.needsUpdate = true;
    },

    /* ---------- Orte ---------- */
    _buildTowns() {
      const B = this.buildings;
      const houses = B.filter((b) => b.kind !== 'block'), blocks = B.filter((b) => b.kind === 'block');
      this.nightMats = [];
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
      const col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
      const unit = new THREE.BoxGeometry(1, 1, 1);
      unit.translate(0, 0.5, 0);
      // Häuser: Wände
      const wallMat = GFX.lambert({ map: facadeTex(false, false), emissiveMap: facadeTex(true, false), emissive: 0xffffff, emissiveIntensity: 0 }, 'house');
      this.nightMats.push(wallMat);
      const walls = new THREE.InstancedMesh(unit, wallMat, houses.length);
      // Dächer (Satteldach)
      const rg = new THREE.BufferGeometry();
      rg.setAttribute('position', new THREE.Float32BufferAttribute([
        -0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 1, 0, -0.5, 1, 0,
        0.5, 0, -0.5, -0.5, 0, -0.5, -0.5, 1, 0, 0.5, 1, 0,
        -0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 1, 0,
        0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 1, 0], 3));
      rg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 3, 0, 3, 2, 0, 2, 0, 0, 3, 0, 3, 2, 0, 2, 0, 0, 1, 0, 0.5, 1, 0, 0, 1, 0, 0.5, 1], 2));
      rg.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 11, 12, 13]);
      rg.computeVertexNormals();
      const townRoofs = blocks.filter((b) => b.roofH > 0);
      const roofs = new THREE.InstancedMesh(rg, GFX.lambert({ map: roofTex() }, 'roof'), houses.length + townRoofs.length);
      townRoofs.forEach((b, k) => {
        q.setFromAxisAngle(up, -b.rot);
        p.set(b.x, this.heightAt(b.x, b.z) - 1 + b.h + 1, b.z);
        sc.set(b.w + 0.9, b.roofH, b.d + 1.1);
        m4.compose(p, q, sc);
        roofs.setMatrixAt(houses.length + k, m4);
        roofs.setColorAt(houses.length + k, col.set(b.roof));
      });
      const casters = (this.shadowCasters = this.shadowCasters || []);
      houses.forEach((b, i) => {
        const y = this.heightAt(b.x, b.z) - 0.8;
        q.setFromAxisAngle(up, -b.rot);
        p.set(b.x, y, b.z);
        sc.set(b.w, b.h + 0.8, b.d);
        m4.compose(p, q, sc);
        walls.setMatrixAt(i, m4);
        walls.setColorAt(i, col.set(b.wall));
        p.set(b.x, y + b.h + 0.8, b.z);
        sc.set(b.w + 0.9, b.roofH, b.d + 0.9);
        m4.compose(p, q, sc);
        roofs.setMatrixAt(i, m4);
        roofs.setColorAt(i, col.set(b.roof));
        casters.push({ x: b.x, z: b.z, y: y + 0.8, w: b.w, d: b.d, h: b.h + b.roofH * 0.6, rot: b.rot });
        if (b.kind === 'church') {
          const tw = new THREE.Mesh(new THREE.BoxGeometry(6.5, 30, 6.5), GFX.lambert({ color: b.wall }, 'plain'));
          tw.position.set(b.x + Math.sin(b.rot) * -(b.d / 2 + 2), y + 15, b.z + Math.cos(b.rot) * (b.d / 2 + 2));
          tw.rotation.y = -b.rot;
          this.scene.add(tw);
          const sp = new THREE.Mesh(new THREE.ConeGeometry(5.2, 13, 4), GFX.lambert({ color: 0x4d5a52 }, 'plain'));
          sp.position.set(tw.position.x, y + 36.5, tw.position.z);
          sp.rotation.y = -b.rot + Math.PI / 4;
          this.scene.add(sp);
          casters.push({ x: tw.position.x, z: tw.position.z, y: y + 0.8, w: 6.5, d: 6.5, h: 38, rot: b.rot });
        }
      });
      // größere Gebäude mit Flachdach: Fenster kacheln je nach Größe
      const blockMat = GFX.lambert({ map: facadeTex(false, true), emissiveMap: facadeTex(true, true), emissive: 0xffffff, emissiveIntensity: 0 }, 'block', (sh) => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vRoof;')
          .replace('#include <uv_vertex>', `#include <uv_vertex>
 #ifdef USE_INSTANCING
  vec3 bsc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vMapUv = uv * vec2((abs(normal.x) > 0.5 ? bsc.z : bsc.x) / 14.4, bsc.y / 12.4);
  #ifdef USE_EMISSIVEMAP
   vEmissiveMapUv = vMapUv;
  #endif
  vRoof = step(0.5, normal.y);
 #endif`);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vRoof;')
          .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.2, 0.215), vRoof);')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= 1.0 - vRoof;');
      });
      this.nightMats.push(blockMat);
      const blk = new THREE.InstancedMesh(unit, blockMat, Math.max(1, blocks.length));
      blocks.forEach((b, i) => {
        const y = this.heightAt(b.x, b.z) - 1;
        q.setFromAxisAngle(up, -b.rot);
        p.set(b.x, y, b.z);
        sc.set(b.w, b.h + 1, b.d);
        m4.compose(p, q, sc);
        blk.setMatrixAt(i, m4);
        blk.setColorAt(i, col.set(b.wall));
        casters.push({ x: b.x, z: b.z, y: y + 1, w: b.w, d: b.d, h: b.h + (b.roofH || 0) * 0.6, rot: b.rot });
      });
      blk.count = blocks.length;
      for (const m of [walls, roofs, blk]) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
        m.frustumCulled = false;
        this.scene.add(m);
      }
      // Straßenlaternen und Fenster als Lichtpunkte (nur bei Dämmerung sichtbar)
      const lp = [], lc = [];
      const rnd = U.rng(9);
      for (const b of B) {
        if (rnd() < 0.55) continue;
        lp.push(b.x + (rnd() - 0.5) * 20, this.heightAt(b.x, b.z) + 5.5, b.z + (rnd() - 0.5) * 20);
        lc.push(1, 0.72 + rnd() * 0.12, 0.38 + rnd() * 0.1);
      }
      this.townLights = this._points(lp, lc, 5, 1.6);
      this.townLights.visible = false;
      this._buildDecals();
    },

    /* ---------- Straßen als eigene Flächen (aus der Nähe scharf) und fahrende Autos ---------- */
    _buildRoads() {
      const mkTex = (street) => {
        const c = mkCanvas(128, 256), g = c.getContext('2d');
        const rnd = U.rng(street ? 12 : 13);
        g.fillStyle = street ? '#a39f96' : '#7f8a62';
        g.fillRect(0, 0, 128, 256);
        g.fillStyle = street ? '#8b8d8f' : '#7d8083';
        if (street) g.fillRect(24, 0, 80, 256);
        else g.fillRect(10, 0, 108, 256);
        speckle(g, 128, 256, 2200, 0.07, rnd);
        if (street) {
          g.fillStyle = '#c4c0b6';
          g.fillRect(21, 0, 3, 256);
          g.fillRect(104, 0, 3, 256);
        } else {
          g.fillStyle = 'rgba(232,232,226,0.9)';
          g.fillRect(16, 0, 2.6, 256);
          g.fillRect(109, 0, 2.6, 256);
          g.fillRect(62.7, 0, 2.6, 96);
        }
        const t = ctex(c, true);
        t.anisotropy = GFX.maxAniso;
        return t;
      };
      const strip = () => ({ pos: [], nor: [], uv: [], idx: [] });
      const lay = (B, pts, w, vs) => {
        let v = 0, open = false;
        for (let i = 0; i < pts.length; i++) {
          const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], P = pts[i];
          const L = Math.hypot(b.x - a.x, b.z - a.z) || 1, nx = -(b.z - a.z) / L, nz = (b.x - a.x) / L;
          if (i) v += Math.hypot(P.x - pts[i - 1].x, P.z - pts[i - 1].z) / vs;
          if (P.gap) { open = false; continue; }
          for (const s of [-1, 1]) {
            const x = P.x + nx * s * w / 2, z = P.z + nz * s * w / 2;
            B.pos.push(x, Math.max(this.heightAt(x, z), this.heightAt(P.x, P.z) - 0.3) + 0.4, z);
            B.nor.push(0, 1, 0);
            B.uv.push(s < 0 ? 0 : 1, v);
          }
          const n = B.pos.length / 3;
          if (open) B.idx.push(n - 4, n - 3, n - 2, n - 3, n - 1, n - 2);
          open = true;
        }
      };
      const dense = (pts, step) => {
        const out = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.z - a.z) / step));
          for (let k = 0; k < n; k++) out.push({ x: a.x + ((b.x - a.x) * k) / n, z: a.z + ((b.z - a.z) * k) / n });
        }
        out.push(pts[pts.length - 1]);
        return out;
      };
      const finish = (B, street) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(B.pos, 3));
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(B.nor, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2));
        geo.setIndex(B.idx);
        const mat = GFX.lambert({ map: mkTex(street), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 }, 'road', (sh) => {
          sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a = 1.0 - smoothstep(2200.0, 4600.0, length(vFogRay));\n if (diffuseColor.a < 0.01) discard;')
            .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);');
        });
        const m = new THREE.Mesh(geo, mat);
        m.frustumCulled = false;
        m.renderOrder = 1;
        this.scene.add(m);
      };
      const R = strip(), T = strip();
      this.lanes = [];
      for (const r of this.roads) {
        // in den Orten übernimmt das Straßennetz
        const pts = dense(r.pts, 24);
        for (const P of pts) if (this.surfaceAt(P.x, P.z).type === 'water') P.gap = true;
        lay(R, pts, r.w + 1.5, 12);
        let len = 0;
        const cum = pts.map((P, i) => (len += i ? Math.hypot(P.x - pts[i - 1].x, P.z - pts[i - 1].z) : 0));
        this.lanes.push({ pts, cum, len, w: r.w });
      }
      const STEP = 29;
      // nur dort Straßen, wo auch Häuser stehen
      const occ = new Set();
      for (const b of this.buildings) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) occ.add((Math.round(b.x / 48) + i) + ',' + (Math.round(b.z / 48) + j));
      const near = (P) => occ.has(Math.round(P.x / 48) + ',' + Math.round(P.z / 48));
      for (const t of this.TOWNS) {
        const ca = Math.cos(t.ang), sa = Math.sin(t.ang), K = Math.ceil((t.r * 1.2) / STEP);
        const line = (fix, alongX) => {
          const pts = [];
          for (let k = -K; k <= K; k++) {
            const u = alongX ? k * STEP : fix * STEP, v = alongX ? fix * STEP : k * STEP;
            const P = { x: t.x + u * ca - v * sa, z: t.z + u * sa + v * ca };
            if (!near(P) || Math.hypot(u, v) > t.r * 1.2 || this.heightAt(P.x, P.z) < 2.5 || this.slopeAt(P.x, P.z, 30) > 0.16 || this.surfaceAt(P.x, P.z).ap) P.gap = true;
            pts.push(P);
          }
          lay(T, pts, 8.2, 12);
        };
        for (let i = -K; i <= K; i++) {
          if (((i % 4) + 4) % 4 === 0) line(i, false);
          if (((i % 5) + 5) % 5 === 0) line(i, true);
        }
      }
      finish(T, true);
      finish(R, false);
      // Verkehr
      const n = GFX.q.cars, rnd = U.rng(808);
      const cols = [0xd8dadc, 0x23262b, 0x8f1d1d, 0x1f3d6b, 0xb9bcc0, 0x4b4f55, 0xe8e6de];
      const col = new THREE.Color();
      this.cars = [];
      this.carMesh = new THREE.InstancedMesh(boxes(CAR), GFX.lambert({ color: 0xffffff, vertexColors: true }, 'veh'), n);
      this.carMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.carMesh.frustumCulled = false;
      for (let i = 0; i < n; i++) {
        const lane = this.lanes[Math.floor(Math.pow(rnd(), 1.4) * Math.min(6, this.lanes.length))];
        this.cars.push({ lane, s: rnd() * lane.len, dir: rnd() < 0.5 ? 1 : -1, v: 15 + rnd() * 9, k: 1 });
        this.carMesh.setColorAt(i, col.set(cols[i % cols.length]));
      }
      this.scene.add(this.carMesh);
    },
    _updateTraffic(dt) {
      if (!this.cars) return;
      const M = this.carMesh.instanceMatrix.array;
      this.cars.forEach((c, i) => {
        const L = c.lane, P = L.pts;
        c.s += c.v * c.dir * dt;
        if (c.s < 0) { c.s = 0; c.dir = 1; }
        if (c.s > L.len) { c.s = L.len; c.dir = -1; }
        while (c.k < P.length - 1 && L.cum[c.k] < c.s) c.k++;
        while (c.k > 1 && L.cum[c.k - 1] > c.s) c.k--;
        const a = P[c.k - 1], b = P[c.k], sl = L.cum[c.k] - L.cum[c.k - 1] || 1, t = (c.s - L.cum[c.k - 1]) / sl;
        const dx = ((b.x - a.x) / sl) * c.dir, dz = ((b.z - a.z) / sl) * c.dir, off = L.w * 0.23;
        const x = a.x + (b.x - a.x) * t - dz * off, z = a.z + (b.z - a.z) * t + dx * off; // Rechtsverkehr
        const hid = a.gap || b.gap ? 0 : 1, o = i * 16;
        const y = this.heightAt(x, z) + 0.45, sl2 = (this.heightAt(x + dx * 4, z + dz * 4) - this.heightAt(x - dx * 4, z - dz * 4)) / 8;
        M[o] = dx * hid; M[o + 1] = sl2 * hid; M[o + 2] = dz * hid; M[o + 3] = 0;
        M[o + 4] = 0; M[o + 5] = hid; M[o + 6] = 0; M[o + 7] = 0;
        M[o + 8] = -dz * hid; M[o + 9] = 0; M[o + 10] = dx * hid; M[o + 11] = 0;
        M[o + 12] = x; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1;
      });
      this.carMesh.instanceMatrix.needsUpdate = true;
    },

    /** Landescheinwerfer: bei Dunkelheit beleuchtet er Bahn und Boden vor dem Flugzeug */
    _updateLandingLight(ac) {
      const L = this.landLight;
      if (!L || !L.visible) return;
      const v = this._llv || (this._llv = new THREE.Vector3());
      L.position.copy(ac.pos).add(v.set(0, -1.2, -7).applyQuaternion(ac.quat));
      L.target.position.copy(ac.pos).add(v.set(0, -7.5, -110).applyQuaternion(ac.quat));
      L.target.updateMatrixWorld();
      L.intensity = ac.sys.elec || ac.sys.emerPower ? 26000 : 0;
    },

    /* ---------- Schattenwurf (flache Schatten am Boden) ---------- */
    _buildDecals() {
      const c = mkCanvas(64), g = c.getContext('2d');
      g.fillStyle = '#000';
      g.fillRect(0, 0, 64, 64);
      g.filter = 'blur(3px)';
      g.fillStyle = '#fff';
      g.fillRect(6, 6, 52, 52);
      const am = new THREE.CanvasTexture(c);
      const geo = new THREE.PlaneGeometry(1, 1);
      geo.rotateX(-Math.PI / 2);
      const mat = GFX.basic({ color: 0x000000, alphaMap: am, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 }, 'decal');
      const n = this.shadowCasters.length;
      this.decals = new THREE.InstancedMesh(geo, mat, Math.max(1, n));
      this.decals.frustumCulled = false;
      this.decals.renderOrder = 2;
      this.scene.add(this.decals);
      // Schatten des eigenen Flugzeugs
      const pc = mkCanvas(128), pg = pc.getContext('2d');
      pg.fillStyle = '#000';
      pg.fillRect(0, 0, 128, 128);
      pg.filter = 'blur(2px)';
      pg.fillStyle = '#fff';
      pg.beginPath();
      pg.ellipse(64, 64, 6.5, 56, 0, 0, 7); // Rumpf
      pg.fill();
      pg.beginPath(); // Tragflächen
      pg.moveTo(64, 50); pg.lineTo(122, 74); pg.lineTo(122, 81); pg.lineTo(64, 70); pg.lineTo(6, 81); pg.lineTo(6, 74);
      pg.closePath();
      pg.fill();
      pg.beginPath(); // Höhenleitwerk
      pg.moveTo(64, 106); pg.lineTo(86, 118); pg.lineTo(86, 122); pg.lineTo(64, 117); pg.lineTo(42, 122); pg.lineTo(42, 118);
      pg.closePath();
      pg.fill();
      const pm = new THREE.CanvasTexture(pc);
      const pgeo = new THREE.PlaneGeometry(29, 29);
      pgeo.rotateX(-Math.PI / 2);
      this.acShadow = new THREE.Mesh(pgeo, GFX.basic({ color: 0x000000, alphaMap: pm, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -12 }, 'decal'));
      this.acShadow.renderOrder = 3;
      this.scene.add(this.acShadow);
    },

    _updateDecals() {
      const sd = this.sunDir, W = this.weather;
      const show = W.shadows > 0 && sd.y > 0.1;
      this.decals.visible = show;
      if (!show) return;
      const hl = Math.hypot(sd.x, sd.z) || 1;
      const dx = -sd.x / hl, dz = -sd.z / hl, cot = Math.min(4, hl / sd.y);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
      const yaw = Math.atan2(-dz, dx); // lokale x-Achse -> Schattenrichtung
      q.setFromAxisAngle(up, yaw);
      this.shadowCasters.forEach((s, i) => {
        const L = s.h * cot;
        const cs = Math.abs(Math.cos(s.rot) * dx + Math.sin(s.rot) * dz), sn = Math.sqrt(Math.max(0, 1 - cs * cs));
        const ea = cs * s.w / 2 + sn * s.d / 2, ec = sn * s.w / 2 + cs * s.d / 2;
        p.set(s.x + dx * L / 2, s.y + 0.35, s.z + dz * L / 2);
        sc.set((ea + L / 2) * 2.1, 1, ec * 2.1);
        m4.compose(p, q, sc);
        this.decals.setMatrixAt(i, m4);
      });
      this.decals.count = this.shadowCasters.length;
      this.decals.instanceMatrix.needsUpdate = true;
    },

    /** Schatten des Flugzeugs auf dem Boden */
    _updateShadow(ac) {
      const s = this.acShadow, sd = this.sunDir;
      const W = this.weather;
      if (this.realShadow) {
        const L = this.sunLight, on = this.modelVisible && ac.pos.y - Math.max(0, this.heightAt(ac.pos.x, ac.pos.z)) < 1200;
        L.position.copy(ac.pos).addScaledVector(sd, 60);
        L.target.position.copy(ac.pos);
        L.shadow.autoUpdate = this.modelVisible;
        if (this.wasVisible !== this.modelVisible) L.shadow.needsUpdate = true;
        this.wasVisible = this.modelVisible;
        if (on) {
          s.visible = false;
          return;
        }
      }
      if (!W.shadows || sd.y < 0.1) {
        s.visible = false;
        return;
      }
      // Punkt am Boden entlang der Sonnenrichtung suchen
      let gx = ac.pos.x, gz = ac.pos.z, gy = Math.max(0, this.heightAt(gx, gz));
      for (let k = 0; k < 3; k++) {
        const t = (ac.pos.y - 1.8 - gy) / sd.y;
        gx = ac.pos.x - sd.x * t;
        gz = ac.pos.z - sd.z * t;
        gy = Math.max(0, this.heightAt(gx, gz));
      }
      const hgt = ac.pos.y - gy;
      s.visible = hgt < 700;
      if (!s.visible) return;
      s.position.set(gx, gy + 0.3, gz);
      s.rotation.y = -ac.hdg;
      const k = 1 + hgt / 260;
      s.scale.set(k, 1, k);
      s.material.opacity = 0.66 / (k * k) * (1 - this.inCloud);
    },

    /* ---------- Lichtpunkte ---------- */
    _points(posArr, colArr, size, minPx) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(posArr), 3));
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colArr), 3));
      const mat = new THREE.PointsMaterial({
        size, map: GFX.tex.glow, vertexColors: true, transparent: true, depthWrite: false,
        blending: THREE.AdditiveBlending, sizeAttenuation: true,
      });
      mat.defines = { FOG_ADDITIVE: '' };
      mat.toneMapped = false;
      GFX.patch(mat, 'pts' + minPx, (sh) => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uLp;')
          .replace('#include <fog_vertex>', 'gl_PointSize = clamp(gl_PointSize * uLp, ' + minPx.toFixed(1) + ' * uLp, 20.0 * uLp);\n#include <fog_vertex>');
      });
      const pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      pts.renderOrder = 6;
      this.scene.add(pts);
      return pts;
    },

    /* ---------- Flughäfen ---------- */
    _buildAirports() {
      this.papi = [];
      this.anim = [];
      this.lightMats = [];
      const casters = (this.shadowCasters = this.shadowCasters || []);
      const lightPos = [], lightCol = [], papiPos = [], papiCol = [], floodPos = [], floodCol = [];
      const matPaved = GFX.lambert({ color: 0x7c7f82, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }, 'paved', GFX.detailFn(2.4, 0.8));
      const matApron = GFX.lambert({ color: 0x96999b, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }, 'paved', GFX.detailFn(2.4, 0.8));
      const matLine = GFX.basic({ color: 0xd9b21c, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -12 }, 'plainb');
      const matConc = GFX.lambert({ color: 0xcfd2d4 }, 'conc', GFX.detailFn(3.1, 0.5));
      const matWhite = GFX.lambert({ color: 0xe9ecee }, 'plain');
      const matDark = GFX.lambert({ color: 0x33373c }, 'plain');
      const matRoof = GFX.lambert({ color: 0x5c6167 }, 'plain');
      const gTex = glassTex();
      const matGlass = GFX.standard({ map: gTex, roughness: 0.12, metalness: 0.25, envMapIntensity: 0.9, emissiveMap: gTex, emissive: 0xffe2b0, emissiveIntensity: 0 }, 'glass');
      const matMetal = GFX.lambert({ map: metalTex() }, 'metal');
      this.nightMats = this.nightMats || [];
      this.glassMat = matGlass;

      for (const ap of this.airports) {
        const grp = new THREE.Group();
        grp.position.set(ap.x, ap.elev, ap.z);
        grp.rotation.y = -ap.hdg;
        this.scene.add(grp);
        ap.group = grp;
        const L = ap.len, s = ap.side;
        const toWorld = (lx, lz) => ({ x: ap.x + lx * ap.rx - lz * ap.fx, z: ap.z + lx * ap.rz - lz * ap.fz });
        const pushL = (arr, carr, lx, lz, ly, r, g, b) => {
          const w = toWorld(lx, lz);
          arr.push(w.x, ap.elev + ly, w.z);
          carr.push(r, g, b);
        };

        const rw = new THREE.Mesh(new THREE.PlaneGeometry(World.RW_MESH_W, L), GFX.lambert({
          map: runwayTex(ap), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -10,
        }, 'runway', GFX.detailFn(1.9, 0.9)));
        rw.rotation.x = -Math.PI / 2;
        rw.receiveShadow = true;
        rw.position.y = 0.14;
        grp.add(rw);

        const flatRect = (x0, x1, z0, z1, mat, y) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0)), mat);
          m.rotation.x = -Math.PI / 2;
          m.receiveShadow = true;
          m.position.set((x0 + x1) / 2, y || 0.1, (z0 + z1) / 2);
          grp.add(m);
          return m;
        };
        for (const e of [1, -1]) {
          const st = new THREE.Mesh(new THREE.PlaneGeometry(World.RW_MESH_W, 60), GFX.lambert({ map: stopwayTex(), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -10 }, 'runway', GFX.detailFn(1.9, 0.9)));
          st.rotation.set(-Math.PI / 2, 0, e > 0 ? 0 : Math.PI);
          st.position.set(0, 0.13, e * (L / 2 + 30));
          grp.add(st);
        }
        flatRect(s * 128, s * 152, -L / 2, L / 2, matPaved); // Rollweg
        flatRect(s * 30, s * 128, -L / 2 + 26, -L / 2 + 54, matPaved);
        flatRect(s * 30, s * 128, L / 2 - 54, L / 2 - 26, matPaved);
        flatRect(s * 30, s * 128, -14, 14, matPaved);
        flatRect(s * 152, s * 430, -260, 260, matApron); // Vorfeld
        flatRect(s * 430, s * 520, -200, 120, matPaved, 0.08); // Parkplatz / Zufahrt
        // gelbe Rollleitlinien
        flatRect(s * 139.7, s * 140.3, -L / 2 + 20, L / 2 - 20, matLine, 0.16);
        for (const zc of [-L / 2 + 40, 0, L / 2 - 40]) flatRect(s * 30, s * 140, zc - 0.3, zc + 0.3, matLine, 0.16);
        for (const zc of [-150, 0, 150]) flatRect(s * 140, s * 330, zc - 0.3, zc + 0.3, matLine, 0.16);

        const box = (w, h, d, x, z, mat, o) => {
          o = o || {};
          const m = new THREE.Mesh(o.tile ? boxGeo(w, h, d, o.tile[0], o.tile[1]) : new THREE.BoxGeometry(w, h, d), mat);
          m.position.set(x, (o.y0 || 0) + h / 2, z);
          if (o.ry) m.rotation.y = o.ry;
          grp.add(m);
          if (!o.y0 && !o.noHit) this.obstacles.push({ ap, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h });
          if (!o.noShadow) {
            const w0 = toWorld(x, z);
            casters.push({ x: w0.x, z: w0.z, y: ap.elev, w, d, h: (o.y0 || 0) + h, rot: ap.hdg });
          }
          return m;
        };
        // Terminal mit Glasfront, Fluggastbrücken
        box(46, 16, 190, s * 395, -30, matConc);
        box(1.2, 11, 186, s * (395 - 23.4), -30, matGlass, { y0: 2.5, tile: [14, 11], noShadow: true });
        box(52, 1.6, 198, s * 395, -30, matRoof, { y0: 16, noShadow: true });
        box(20, 9, 60, s * 395, -30, matGlass, { y0: 17.6, tile: [14, 9], noShadow: true });
        ap.gates = [];
        for (const gz of [-95, -30, 35]) {
          box(34, 3, 3.4, s * 355, gz, matWhite, { y0: 3.8, noHit: true });
          box(3, 3.8, 3, s * 340, gz, matDark, { noHit: true, noShadow: true });
          ap.gates.push(toWorld(s * 322, gz));
        }
        // Hangars mit Tonnendach
        for (let i = 0; i < 3; i++) {
          const hz = 115 + i * 62;
          box(56, 13, 52, s * 385, hz, matMetal, { tile: [8, 8] });
          const rgeo = new THREE.CylinderGeometry(26.6, 26.6, 57, 24, 1, false, 0, Math.PI);
          rgeo.rotateZ(Math.PI / 2); // Achse von der Torseite nach hinten, Wölbung nach oben
          const roof = new THREE.Mesh(rgeo, matMetal);
          roof.scale.set(1, 0.34, 1);
          roof.position.set(s * 385, 12.9, hz);
          grp.add(roof);
          box(1, 10.5, 40, s * (385 - 28.2), hz, matDark, { noHit: true, noShadow: true });
        }
        // Tower
        const tx = s * 330, tz = -215;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 5, 34, 14), matConc);
        shaft.position.set(tx, 17, tz);
        grp.add(shaft);
        const cab = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 6.4, 6.5, 14), matGlass);
        cab.position.set(tx, 37.2, tz);
        grp.add(cab);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 1.2, 14), matRoof);
        cap.position.set(tx, 41, tz);
        grp.add(cap);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 9, 5), matDark);
        ant.position.set(tx, 46, tz);
        grp.add(ant);
        this.obstacles.push({ ap, x0: tx - 8, x1: tx + 8, z0: tz - 8, z1: tz + 8, h: 46 });
        { const w0 = toWorld(tx, tz); casters.push({ x: w0.x, z: w0.z, y: ap.elev, w: 10, d: 10, h: 42, rot: ap.hdg }); }
        // Radar (dreht sich)
        box(5, 14, 5, s * 300, 230, matConc);
        const dish = new THREE.Mesh(new THREE.BoxGeometry(9, 2.6, 0.5), matWhite);
        dish.position.set(s * 300, 16, 230);
        grp.add(dish);
        this.anim.push({ o: dish, spin: 1.3 });
        // Tanklager
        for (let i = 0; i < 3; i++) {
          const t = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 9, 18), matWhite);
          t.position.set(s * (470 + i * 17), 4.5, 190);
          grp.add(t);
          const w0 = toWorld(s * (470 + i * 17), 190);
          casters.push({ x: w0.x, z: w0.z, y: ap.elev, w: 13, d: 13, h: 9, rot: ap.hdg });
        }
        // Windsack
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 6.5, 6), matDark);
        pole.position.set(-s * 62, 3.25, L / 2 - 330);
        grp.add(pole);
        const sockGeo = new THREE.ConeGeometry(0.75, 4.2, 10, 1, true);
        sockGeo.rotateZ(Math.PI / 2);
        sockGeo.translate(-2.1, 0, 0);
        const sock = new THREE.Mesh(sockGeo, GFX.lambert({ color: 0xff6a1a, side: THREE.DoubleSide }, 'plain'));
        sock.position.set(-s * 62, 6.3, L / 2 - 330);
        this.scene.add(sock);
        { const w0 = toWorld(-s * 62, L / 2 - 330); sock.position.set(w0.x, ap.elev + 6.3, w0.z); }
        ap.sock = sock;
        // Fahrzeuge auf dem Vorfeld, Autos auf dem Parkplatz
        const rnd = U.rng(ap.code.charCodeAt(1) * 7);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
        const fleet = (parts, list) => {
          const im = new THREE.InstancedMesh(boxes(parts), GFX.lambert({ color: 0xffffff, vertexColors: true }, 'veh'), Math.max(1, list.length));
          list.forEach((v, i) => {
            p.set(v[0], 0.12, v[1]);
            q.setFromAxisAngle(up, v[2]);
            m4.compose(p, q, sc);
            im.setMatrixAt(i, m4);
            im.setColorAt(i, col.set(v[3]));
          });
          im.count = list.length;
          im.instanceMatrix.needsUpdate = true;
          if (im.instanceColor) im.instanceColor.needsUpdate = true;
          grp.add(im);
        };
        const carCol = [0xd8dadc, 0x23262b, 0x8f1d1d, 0x1f3d6b, 0xb9bcc0, 0x4b4f55, 0xe8e6de, 0x2f4f3a];
        const parked = [];
        for (let r = 0; r < 6; r++) {
          for (let k = 0; k < 44; k++) {
            if (rnd() < 0.34) continue;
            parked.push([s * (440 + r * 13) + (rnd() - 0.5) * 0.5, -192 + k * 6.6, rnd() < 0.5 ? 0 : Math.PI, carCol[Math.floor(rnd() * carCol.length)]]);
          }
        }
        fleet(CAR, parked);
        fleet(TRUCK, [[s * 312, -82, 0.3, 0xf2c200], [s * 338, -45, Math.PI / 2, 0xe9ecee], [s * 300, 52, 1.2, 0xe9ecee], [s * 262, 214, Math.PI / 2, 0xc23b22], [s * 268, 226, Math.PI / 2, 0xc23b22]]);
        fleet(TUG, [[s * 306, -112, 2.4, 0xf2c200], [s * 334, 8, 1.7, 0xe9ecee], [s * 288, 70, 0.4, 0xf2c200], [s * 346, -130, 1.5, 0x2f6db3]]);
        // Flutlichtmasten
        for (const fz of [-220, -70, 80, 230]) {
          const mst = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 22, 6), matDark);
          mst.position.set(s * 160, 11, fz);
          grp.add(mst);
          pushL(floodPos, floodCol, s * 161, fz, 22.5, 1, 0.95, 0.82);
        }

        // Befeuerung
        for (let z = -L / 2; z <= L / 2 + 1; z += 60) {
          pushL(lightPos, lightCol, -23.5, z, 0.6, 1, 0.97, 0.85);
          pushL(lightPos, lightCol, 23.5, z, 0.6, 1, 0.97, 0.85);
        }
        for (let z = -L / 2 + 30; z < L / 2; z += 30) pushL(lightPos, lightCol, 0, z, 0.3, 0.75, 0.75, 0.7);
        for (const e of [1, -1]) {
          const zt = e * (L / 2 + 3);
          for (let x = -21; x <= 21; x += 3.5) pushL(lightPos, lightCol, x, zt, 0.6, 0.15, 1, 0.3);
          for (let d = 30; d <= 450; d += 30) {
            pushL(lightPos, lightCol, 0, e * (L / 2 + d), 1.2, 1, 1, 0.92);
            if (d <= 150) {
              pushL(lightPos, lightCol, -1.5, e * (L / 2 + d), 1.2, 1, 1, 0.92);
              pushL(lightPos, lightCol, 1.5, e * (L / 2 + d), 1.2, 1, 1, 0.92);
            }
          }
          for (let x = -15; x <= 15; x += 3) pushL(lightPos, lightCol, x, e * (L / 2 + 300), 1.2, 1, 1, 0.92);
        }
        for (let z = -L / 2 + 20; z < L / 2 - 20; z += 45) pushL(lightPos, lightCol, s * 152.5, z, 0.4, 0.2, 0.35, 1); // Rollweg blau
        for (const end of ap.ends) {
          const pp = { end, idx: papiPos.length / 3 };
          for (let i = 0; i < 4; i++) {
            const lat = -(52 - i * 8);
            papiPos.push(end.aim.x + end.rx * lat, ap.elev + 1.2, end.aim.z + end.rz * lat);
            papiCol.push(1, 1, 1);
          }
          this.papi.push(pp);
        }
      }
      this.rwLights = this._points(lightPos, lightCol, 3.2, 2.2);
      this.papiPts = this._points(papiPos, papiCol, 6, 3.6);
      this.floodPts = this._points(floodPos, floodCol, 14, 3);
      if (GFX.quality !== 'low') {
        this.landLight = new THREE.SpotLight(0xfff1d6, 0, 900, 0.26, 0.75, 2);
        this.landLight.visible = false;
        this.scene.add(this.landLight, this.landLight.target);
      }
      this.lightMats.push(this.rwLights.material, this.papiPts.material);
    },

    /** Abgestellte Flugzeuge an den Flugsteigen (Modell kommt aus model.js) */
    addParked(make) {
      this.airports.forEach((ap, ai) => {
        ap.gates.forEach((gp, gi) => {
          if ((ai + gi) % 3 === 1) return;
          const m = make(ai + gi);
          m.position.set(gp.x, ap.elev + FS.Aircraft.GEAR_H, gp.z);
          m.rotation.y = -(ap.hdg + (Math.PI / 2) * ap.side);
          this.scene.add(m);
          this.shadowCasters.push({ x: gp.x, z: gp.z, y: ap.elev, w: 27, d: 5, h: 5, rot: ap.hdg });
        });
      });
      this._buildDecalsResize();
    },
    _buildDecalsResize() {
      if (this.decals.instanceMatrix.count < this.shadowCasters.length) {
        const old = this.decals;
        this.decals = new THREE.InstancedMesh(old.geometry, old.material, this.shadowCasters.length);
        this.decals.frustumCulled = false;
        this.decals.renderOrder = 2;
        this.scene.remove(old);
        this.scene.add(this.decals);
      }
      if (this.weather) this._updateDecals();
    },

    _weatherScenery(W) {
      for (const m of this.lightMats) m.opacity = W.lights;
      this.floodPts.visible = W.night > 0;
      if (this.landLight) this.landLight.visible = W.night > 0;
      GFX.ATMO.uWet.value = W.rain > 0 ? 1 : 0;
      GFX.ATMO.uLp.value = W.night ? 1.75 : 0.8;
      if (this.townLights) this.townLights.visible = W.night > 0;
      for (const m of this.nightMats || []) m.emissiveIntensity = W.night ? 1.5 : 0;
      if (FS.Model && FS.Model.cabinMat) FS.Model.cabinMat.emissiveIntensity = W.night ? 1.4 : 0;
      if (this.glassMat) this.glassMat.emissiveIntensity = W.night ? 0.5 : 0;
      if (this.decals) this._updateDecals();
      // Windsack in Windrichtung, je nach Windstärke gestreckt
      const wd = W.windDir * U.RAD;
      for (const ap of this.airports) {
        if (!ap.sock) continue;
        ap.sock.rotation.set(0, 0, 0);
        ap.sock.rotation.y = Math.PI / 2 - wd; // Spitze zeigt mit dem Wind
        ap.sock.rotation.z = clamp(1.2 - W.windSpd * 0.14, 0.05, 1.2);
        ap.sock.rotation.order = 'YZX';
      }
    },

    _updateAirports(dt, acPos) {
      const colA = this.papiPts.geometry.attributes.color;
      const th = [2.5, 2.83, 3.17, 3.5];
      for (const p of this.papi) {
        const e = p.end;
        const dx = acPos.x - e.aim.x, dz = acPos.z - e.aim.z;
        const dist = -(dx * e.fx + dz * e.fz);
        const ang = dist > 5 ? Math.atan2(acPos.y - e.ap.elev, dist) * DEG : 3;
        for (let i = 0; i < 4; i++) {
          if (dist < -150) colA.setXYZ(p.idx + i, 0, 0, 0);
          else if (ang > th[i]) colA.setXYZ(p.idx + i, 1, 1, 1);
          else colA.setXYZ(p.idx + i, 1, 0.04, 0.02);
        }
      }
      colA.needsUpdate = true;
      for (const a of this.anim) a.o.rotation.y += a.spin * dt;
    },
    _updateScenery(camPos, dt) {
      this._updateForest(camPos);
      this._updateTraffic(dt);
    },
  });
})();
