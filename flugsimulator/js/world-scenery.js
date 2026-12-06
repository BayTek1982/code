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
  function treeTex(conifer) {
    const c = mkCanvas(128, 256), g = c.getContext('2d');
    const rnd = U.rng(conifer ? 31 : 47);
    g.fillStyle = '#4a3423';
    g.fillRect(60, conifer ? 214 : 170, 8, 86);
    if (conifer) {
      for (let k = 0; k < 9; k++) {
        const y0 = 8 + k * 24, hw = 10 + k * 5.6;
        const l = 22 + rnd() * 10 - k * 0.8;
        g.fillStyle = 'hsl(' + (128 + rnd() * 14) + ',30%,' + l + '%)';
        g.beginPath();
        g.moveTo(64, y0 - 12);
        g.lineTo(64 + hw, y0 + 34);
        g.lineTo(64 - hw, y0 + 34);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(255,255,220,0.07)';
        g.beginPath();
        g.moveTo(64, y0 - 12);
        g.lineTo(64 + hw, y0 + 34);
        g.lineTo(64 + hw * 0.2, y0 + 30);
        g.closePath();
        g.fill();
      }
    } else {
      for (let k = 0; k < 150; k++) {
        const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 50;
        const x = 64 + Math.cos(a) * r, y = 104 + Math.sin(a) * r * 1.5, s = 9 + rnd() * 13;
        const lit = clamp(0.5 - (y - 104) / 180 + (x - 64) / 260, 0, 1);
        g.fillStyle = 'hsl(' + (84 + rnd() * 24) + ',' + (30 + rnd() * 14) + '%,' + (15 + lit * 19 + rnd() * 5) + '%)';
        g.beginPath();
        g.arc(x, y, s, 0, 7);
        g.fill();
      }
    }
    const t = ctex(c);
    return t;
  }
  function facadeTex(lit, block) {
    const W = 256, H = block ? 256 : 128;
    const c = mkCanvas(W, H), g = c.getContext('2d');
    const rnd = U.rng(block ? 77 : 55);
    g.fillStyle = lit ? '#000' : block ? '#d4d0c6' : '#f4f1ea';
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
        for (let i = 0; i < 4; i++) win(i * 64 + 14, j * 64 + 16, 36, 30, rnd() < 0.42);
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
        gr.addColorStop(0, '#6f93b4');
        gr.addColorStop(0.45, '#3c5b79');
        gr.addColorStop(1, '#22384f');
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
    g.fillStyle = '#4c4f53';
    g.fillRect(0, 0, W, L);
    const rnd = U.rng(ap.code.charCodeAt(0) * 31);
    // Flickstellen und Längsfugen
    for (let i = 0; i < 70; i++) {
      const v = 62 + Math.floor(rnd() * 34);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 3) + ',0.45)';
      g.fillRect(7.5 + rnd() * 40, rnd() * L, 3 + rnd() * 12, 15 + rnd() * 90);
    }
    for (let i = 0; i < 14000; i++) {
      const v = 46 + Math.floor(rnd() * 60);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 4) + ',0.4)';
      g.fillRect(rnd() * W, rnd() * L, 0.2 + rnd() * 0.9, 0.5 + rnd() * 2.2);
    }
    g.fillStyle = 'rgba(20,20,22,0.35)';
    for (let x = 12; x < W - 8; x += 7.5) g.fillRect(x, 0, 0.12, L);
    g.fillStyle = 'rgba(104,106,102,0.6)';
    g.fillRect(0, 0, 7.5, L);
    g.fillRect(W - 7.5, 0, 7.5, L);
    // Gummiabrieb
    for (const y0 of [130, L - 780]) {
      for (let i = 0; i < 420; i++) {
        g.fillStyle = 'rgba(12,12,13,' + (0.04 + rnd() * 0.09) + ')';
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
    _treeMeshes(n) {
      // zwei gekreuzte Flächen (von beiden Seiten sichtbar) plus eine waagerechte Krone für den Blick von oben
      const mkGeo = (crownY, crownR) => {
        const pos = [], nor = [], uv = [], idx = [];
        const quad = (ax, az, nx, nz) => {
          const b = pos.length / 3;
          pos.push(-ax * 0.5, 0, -az * 0.5, ax * 0.5, 0, az * 0.5, ax * 0.5, 1, az * 0.5, -ax * 0.5, 1, -az * 0.5);
          for (let k = 0; k < 4; k++) nor.push(nx * 0.5, 0.85, nz * 0.5);
          uv.push(0, 0, 1, 0, 1, 1, 0, 1);
          idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
        };
        quad(1, 0, 0, 1);
        quad(-1, 0, 0, -1);
        quad(0, 1, -1, 0);
        quad(0, -1, 1, 0);
        const b = pos.length / 3, r = crownR;
        pos.push(-r, crownY, r, r, crownY, r, r, crownY, -r, -r, crownY, -r);
        for (let k = 0; k < 4; k++) nor.push(0, 1, 0);
        uv.push(0.12, 0.5, 0.88, 0.5, 0.88, 0.9, 0.12, 0.9);
        idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx);
        return geo;
      };
      if (!this.treeMats) {
        const mk = (tex) => {
          const mat = GFX.lambert({ map: tex, alphaTest: 0.45, color: 0xffffff }, 'tree');
          mat.alphaToCoverage = true;
          return mat;
        };
        this.treeMats = [mk(treeTex(true)), mk(treeTex(false))];
        this.treeGeos = [mkGeo(0.42, 0.3), mkGeo(0.6, 0.46)];
      }
      return [0, 1].map((k) => {
        const m = new THREE.InstancedMesh(this.treeGeos[k], this.treeMats[k], n);
        m.frustumCulled = false;
        m.count = 0;
        this.scene.add(m);
        return m;
      });
    },

    _buildTrees() {
      const rnd = U.rng(4242);
      const total = Math.round(GFX.q.trees * 0.3);
      const [con, dec] = this._treeMeshes(total);
      const centers = [];
      for (const ap of this.airports) centers.push({ x: ap.x, z: ap.z, r: 6000, w: 3 });
      centers.push({ x: -6500, z: 6000, r: 5000, w: 1 }, { x: -1500, z: 4500, r: 5000, w: 1 }, { x: 3800, z: 3400, r: 5000, w: 1 }, { x: 7300, z: -2700, r: 5500, w: 1 });
      for (const t of this.TOWNS) centers.push({ x: t.x, z: t.z, r: t.r * 1.5, w: 2 });
      const pick = [];
      for (const c of centers) for (let k = 0; k < c.w; k++) pick.push(c);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
      const col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
      let nc = 0, nd = 0, guard = 0;
      // Hecken, Baumgruppen, Gärten (Wald entsteht beweglich rund um die Kamera)
      while (nc + nd < total && guard++ < total * 30) {
        const c = pick[Math.floor(rnd() * pick.length)];
        const ang = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * c.r;
        const x = c.x + Math.cos(ang) * rr, z = c.z + Math.sin(ang) * rr;
        const s = this.surfaceAt(x, z);
        if (s.ap || s.type !== 'grass') continue;
        const h = this.heightAt(x, z);
        if (h < 3) continue;
        let apM = 0;
        for (const ap of this.airports) apM = Math.max(apM, this.airportMask(ap, x, z).m);
        if (apM > 0.93 || U.noise2(x / 130, z / 130) < 0.73) continue;
        const conifer = h > 420 ? rnd() < 0.85 : rnd() < 0.25;
        const hgt = conifer ? 15 + rnd() * 11 : 10 + rnd() * 8;
        const wid = conifer ? hgt * 0.42 : hgt * 0.82;
        p.set(x, h - 0.4, z);
        q.setFromAxisAngle(up, rnd() * 6.28);
        sc.set(wid, hgt, wid);
        m4.compose(p, q, sc);
        col.setHSL(0.25 + rnd() * 0.06, 0.2 + rnd() * 0.15, 0.3 + rnd() * 0.14);
        if (conifer && nc < total) {
          con.setMatrixAt(nc, m4);
          con.setColorAt(nc++, col);
        } else if (nd < total) {
          dec.setMatrixAt(nd, m4);
          dec.setColorAt(nd++, col);
        }
      }
      con.count = nc;
      dec.count = nd;
      for (const m of [con, dec]) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
      // beweglicher Wald
      const pool = Math.round(GFX.q.trees * 0.36);
      const dyn = this._treeMeshes(pool);
      for (const m of dyn) {
        m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        for (let i = 0; i < pool; i++) m.setColorAt(i, col.setHSL(0.25 + rnd() * 0.07, 0.2 + rnd() * 0.16, 0.26 + rnd() * 0.14));
        m.instanceColor.needsUpdate = true;
      }
      this.forest = { con: dyn[0], dec: dyn[1], pool, R: GFX.quality === 'high' ? 1500 : GFX.quality === 'medium' ? 1100 : 750, cell: 23, x: 1e9, z: 1e9 };
    },

    /** Wald rund um die Kamera neu setzen, sobald sie sich ein Stück bewegt hat */
    _updateForest(cam) {
      const F = this.forest;
      if (!F || Math.hypot(cam.x - F.x, cam.z - F.z) < 170) return;
      F.x = cam.x;
      F.z = cam.z;
      const c = F.cell, R = F.R, R2 = R * R;
      const m4 = this._m4 || (this._m4 = new THREE.Matrix4()), q = this._q4 || (this._q4 = new THREE.Quaternion());
      const sc = this._s4 || (this._s4 = new THREE.Vector3()), p = this._p4 || (this._p4 = new THREE.Vector3()), up = this._u4 || (this._u4 = new THREE.Vector3(0, 1, 0));
      let nc = 0, nd = 0;
      const i0 = Math.floor((cam.x - R) / c), i1 = Math.ceil((cam.x + R) / c), j0 = Math.floor((cam.z - R) / c), j1 = Math.ceil((cam.z + R) / c);
      if (cam.y - Math.max(0, this.heightAt(cam.x, cam.z)) < 3200) {
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const h1 = U.hash2(i, j);
            if (h1 < 0.22) continue;
            const x = (i + 0.15 + U.hash2(i + 91, j) * 0.7) * c, z = (j + 0.15 + U.hash2(i, j + 57) * 0.7) * c;
            const d2 = (x - cam.x) * (x - cam.x) + (z - cam.z) * (z - cam.z);
            if (d2 > R2 || this.kindAt(x, z) !== 3) continue;
            const h = this.heightAt(x, z);
            if (h < 3) continue;
            const edge = U.smoothstep(R, R * 0.72, Math.sqrt(d2));
            const h2 = U.hash2(i + 13, j + 29);
            const conifer = h > 420 ? h2 < 0.85 : h2 < 0.35;
            const hgt = (conifer ? 16 + h1 * 11 : 11 + h1 * 8) * edge;
            const wid = conifer ? hgt * 0.42 : hgt * 0.85;
            p.set(x, h - 0.4, z);
            q.setFromAxisAngle(up, h2 * 6.28);
            sc.set(wid, hgt, wid);
            m4.compose(p, q, sc);
            if (conifer) {
              if (nc < F.pool) F.con.setMatrixAt(nc++, m4);
            } else if (nd < F.pool) F.dec.setMatrixAt(nd++, m4);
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
      const roofs = new THREE.InstancedMesh(rg, GFX.lambert({ map: roofTex() }, 'roof'), houses.length);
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
        casters.push({ x: b.x, z: b.z, y: y + 1, w: b.w, d: b.d, h: b.h, rot: b.rot });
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
      if (!W.shadows || sd.y < 0.1) {
        s.visible = false;
        return;
      }
      // Punkt am Boden entlang der Sonnenrichtung suchen
      let gx = ac.pos.x, gz = ac.pos.z, gy = Math.max(0, this.heightAt(gx, gz));
      for (let k = 0; k < 3; k++) {
        const t = (ac.pos.y - 1.6 - gy) / sd.y;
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
        sh.vertexShader = sh.vertexShader.replace('#include <fog_vertex>', 'gl_PointSize = max(gl_PointSize, ' + minPx.toFixed(1) + ');\n#include <fog_vertex>');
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
      const matGlass = GFX.standard({ map: gTex, roughness: 0.18, metalness: 0.55, envMapIntensity: 1.1, emissiveMap: gTex, emissive: 0xffe2b0, emissiveIntensity: 0 }, 'glass');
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
        rw.position.y = 0.14;
        grp.add(rw);

        const flatRect = (x0, x1, z0, z1, mat, y) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0)), mat);
          m.rotation.x = -Math.PI / 2;
          m.position.set((x0 + x1) / 2, y || 0.1, (z0 + z1) / 2);
          grp.add(m);
          return m;
        };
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
          const roof = new THREE.Mesh(new THREE.CylinderGeometry(28.5, 28.5, 52, 20, 1, false, 0, Math.PI), matMetal);
          roof.rotation.set(Math.PI / 2, 0, Math.PI / 2);
          roof.scale.set(1, 1, 0.34);
          roof.position.set(s * 385, 13, hz);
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
        const cars = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), GFX.lambert({ color: 0xffffff }, 'plain'), 150);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color();
        const carCol = [0xd8dadc, 0x23262b, 0x8f1d1d, 0x1f3d6b, 0xb9bcc0, 0x4b4f55, 0xe8e6de];
        let ci = 0;
        for (let r = 0; r < 6; r++) {
          for (let k = 0; k < 22; k++) {
            if (rnd() < 0.3 || ci >= 140) continue;
            p.set(s * (440 + r * 13), 0.75, -190 + k * 13.5);
            sc.set(4.4, 1.5, 1.9);
            m4.compose(p, q, sc);
            cars.setMatrixAt(ci, m4);
            cars.setColorAt(ci++, col.set(carCol[Math.floor(rnd() * carCol.length)]));
          }
        }
        for (let k = 0; k < 8 && ci < 150; k++) {
          p.set(s * (200 + rnd() * 110), 1.1, -230 + rnd() * 460);
          sc.set(2.4, 2.2, 5.5);
          m4.compose(p, q, sc);
          cars.setMatrixAt(ci, m4);
          cars.setColorAt(ci++, col.set(k % 2 ? 0xf2c200 : 0xe9ecee));
        }
        cars.count = ci;
        cars.instanceMatrix.needsUpdate = true;
        if (cars.instanceColor) cars.instanceColor.needsUpdate = true;
        grp.add(cars);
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
      this.lightMats.push(this.rwLights.material, this.papiPts.material);
    },

    /** Abgestellte Flugzeuge an den Flugsteigen (Modell kommt aus model.js) */
    addParked(make) {
      this.airports.forEach((ap, ai) => {
        ap.gates.forEach((gp, gi) => {
          if ((ai + gi) % 3 === 1) return;
          const m = make();
          m.position.set(gp.x, ap.elev + 2.2, gp.z);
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
      if (this.townLights) this.townLights.visible = W.night > 0;
      for (const m of this.nightMats || []) m.emissiveIntensity = W.night ? 1.5 : 0;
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
    _updateScenery(camPos) {
      this._updateForest(camPos);
    },
  });
})();
