/* Flugsimulator – Flugzeugmodell (Außenansicht, abgestellte Maschinen), Rauch/Feuer und räumliches Cockpit */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;
  const GFX = FS.GFX;
  const { clamp, RAD } = U;

  const mkCanvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h || w;
    return c;
  };

  /* ---------- Hilfen für Formen ---------- */
  /** Körper aus aufeinanderfolgenden Querschnitten (Ringe mit gleicher Punktzahl) */
  function loft(rings, flip) {
    const n = rings[0].length, pos = [], idx = [];
    for (const r of rings) for (const p of r) pos.push(p[0], p[1], p[2]);
    for (let s = 0; s < rings.length - 1; s++) {
      for (let k = 0; k < n; k++) {
        const a = s * n + k, b = s * n + ((k + 1) % n), c = a + n, d = b + n;
        if (flip) idx.push(a, b, c, b, d, c);
        else idx.push(a, c, b, b, c, d);
      }
    }
    // Endflächen
    for (const s of [0, rings.length - 1]) {
      const base = pos.length / 3;
      let cx = 0, cy = 0, cz = 0;
      for (const p of rings[s]) { cx += p[0] / n; cy += p[1] / n; cz += p[2] / n; }
      pos.push(cx, cy, cz);
      for (let k = 0; k < n; k++) {
        const a = s * n + k, b = s * n + ((k + 1) % n);
        if ((s === 0) !== !!flip) idx.push(base, b, a);
        else idx.push(base, a, b);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  /** Flügelprofil: Punkte (z entlang der Tiefe, y Dicke) */
  function airfoil(chord, tau) {
    const ts = [0, 0.04, 0.14, 0.3, 0.5, 0.75, 1];
    const yt = (t) => 5 * tau * chord * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1036 * t * t * t * t);
    const pts = [];
    for (const t of ts) pts.push([t * chord, yt(t) * 1.15]);
    for (let i = ts.length - 2; i > 0; i--) pts.push([ts[i] * chord, -yt(ts[i]) * 0.75]);
    return pts;
  }
  function beam(p0, p1, w, d, mat) {
    const a = new THREE.Vector3(p0[0], p0[1], p0[2]), b = new THREE.Vector3(p1[0], p1[1], p1[2]);
    const len = a.distanceTo(b);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    return m;
  }

  /* ---------- Texturen ---------- */
  // erfundene Fluggesellschaften: die eigene Maschine und zwei für das Vorfeld
  const LIVERY = [
    { name: 'KOMPASS AIR', reg: 'D-AKOM', main: '#17407e', acc: '#35b6e6' },
    { name: 'ALPENWIND', reg: 'D-ALPW', main: '#9b1c22', acc: '#e9b23c' },
    { name: 'NORDLICHT', reg: 'D-ANOL', main: '#0f5a52', acc: '#7ed0a8' },
  ];
  function fuselageTex(L) {
    L = L || LIVERY[0];
    const W = 2048, H = 512, c = mkCanvas(W, H), g = c.getContext('2d');
    const PX = W / 27.3, PY = H / 9.11; // Pixel je Meter: längs / um den Rumpf
    g.fillStyle = '#f1f3f5';
    g.fillRect(0, 0, W, H);
    // grauer Bauch (oben und unten im Bild = Unterseite)
    for (const [y0, y1] of [[0, 62], [H - 62, H]]) {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(y0 === 0 ? 0 : 1, '#aab3bd');
      gr.addColorStop(y0 === 0 ? 1 : 0, '#f1f3f5');
      g.fillStyle = gr;
      g.fillRect(0, y0, W, y1 - y0);
    }
    // blaues Heck, das zum Leitwerk hochschwingt
    g.fillStyle = L.main;
    g.beginPath();
    g.moveTo(19.6 * PX, 0); g.lineTo(23.4 * PX, H * 0.5); g.lineTo(19.6 * PX, H); g.lineTo(W, H); g.lineTo(W, 0);
    g.closePath();
    g.fill();
    g.strokeStyle = L.acc;
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(19.25 * PX, 0); g.lineTo(23.05 * PX, H * 0.5); g.lineTo(19.25 * PX, H);
    g.stroke();
    // Zierlinie
    for (const y of [0.196 * H, 0.804 * H]) {
      g.fillStyle = L.main;
      g.fillRect(2.2 * PX, y - 5, 17.6 * PX, 10);
      g.fillStyle = L.acc;
      g.fillRect(2.2 * PX, y + (y < H / 2 ? -9 : 6), 17.6 * PX, 3);
    }
    // Fenster und Türen
    for (const y of [0.283 * H, 0.717 * H]) {
      for (let x = 4.7; x < 19.3; x += 0.53) {
        if (Math.abs(x - 11.4) < 0.3) continue;
        g.fillStyle = '#c9ced4';
        g.fillRect(x * PX - 9.5, y - 12.5, 19, 25);
        g.fillStyle = '#1a222c';
        g.beginPath();
        g.ellipse(x * PX, y, 7, 10, 0, 0, 7);
        g.fill();
      }
      g.strokeStyle = 'rgba(70,78,88,0.8)';
      g.lineWidth = 2;
      for (const dx of [3.45, 20.2]) g.strokeRect(dx * PX - 0.42 * PX, y - 1.0 * PY, 0.84 * PX, 1.85 * PY);
    }
    // Cockpitscheiben (oben um die Nase)
    g.fillStyle = '#10161d';
    const pane = (x0, x1, u0, u1, sk) => {
      g.beginPath();
      g.moveTo(x0 * PX, u0 * H); g.lineTo(x1 * PX, (u0 + sk) * H); g.lineTo(x1 * PX, (u1 - sk) * H); g.lineTo(x0 * PX, u1 * H);
      g.closePath();
      g.fill();
    };
    pane(1.15, 2.25, 0.405, 0.495, -0.012);
    pane(1.15, 2.25, 0.505, 0.595, -0.012);
    pane(1.5, 2.6, 0.335, 0.398, 0.004);
    pane(1.5, 2.6, 0.602, 0.665, 0.004);
    // Schriftzug (rechte Seite um 180° gedreht, damit er von außen richtig lesbar ist)
    g.fillStyle = L.main;
    g.font = 'bold 44px Arial, Helvetica, sans-serif';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillText(L.name, 5.2 * PX, 0.655 * H);
    g.font = 'bold 20px Arial, Helvetica, sans-serif';
    g.fillStyle = '#f1f3f5';
    g.fillText(L.reg, 21.6 * PX, 0.69 * H);
    g.save();
    g.translate(9.6 * PX, 0.345 * H);
    g.rotate(Math.PI);
    g.fillStyle = L.main;
    g.font = 'bold 44px Arial, Helvetica, sans-serif';
    g.fillText(L.name, 0, 0);
    g.restore();
    g.save();
    g.translate(22.9 * PX, 0.31 * H);
    g.rotate(Math.PI);
    g.font = 'bold 20px Arial, Helvetica, sans-serif';
    g.fillStyle = '#f1f3f5';
    g.fillText(L.reg, 0, 0);
    g.restore();
    // Blechstöße
    g.fillStyle = 'rgba(40,50,60,0.08)';
    for (let x = 2.4; x < 26; x += 1.25) g.fillRect(x * PX, 0, 1.5, H);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, GFX.maxAniso);
    return t;
  }
  /** beleuchtete Kabinenfenster (nur bei Dämmerung) */
  function windowGlow() {
    const W = 2048, H = 512, c = mkCanvas(W, H), g = c.getContext('2d'), PX = W / 27.3, rnd = U.rng(4);
    g.fillStyle = '#000';
    g.fillRect(0, 0, W, H);
    for (const y of [0.283 * H, 0.717 * H]) {
      for (let x = 4.7; x < 19.3; x += 0.53) {
        if (Math.abs(x - 11.4) < 0.3 || rnd() < 0.2) continue;
        g.fillStyle = 'rgba(255,' + Math.round(214 + rnd() * 24) + ',160,' + (0.55 + rnd() * 0.45) + ')';
        g.beginPath();
        g.ellipse(x * PX, y, 6.5, 9.5, 0, 0, 7);
        g.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function fanTex() {
    const c = mkCanvas(128), g = c.getContext('2d');
    g.fillStyle = '#0b0d10';
    g.fillRect(0, 0, 128, 128);
    g.translate(64, 64);
    for (let i = 0; i < 22; i++) {
      g.rotate((Math.PI * 2) / 22);
      g.fillStyle = i % 2 ? '#3b4148' : '#2a2f35';
      g.beginPath();
      g.moveTo(0, 0); g.lineTo(60, -7); g.lineTo(62, 5);
      g.closePath();
      g.fill();
    }
    g.fillStyle = '#c9ced4';
    g.beginPath();
    g.arc(0, 0, 15, 0, 7);
    g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  /* ================= Flugzeug ================= */
  let MAT = null;
  function materials() {
    if (MAT) return MAT;
    const S = (p) => GFX.standard(p, 'ac');
    MAT = {
      body: S({ map: fuselageTex(), emissiveMap: windowGlow(), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.36, metalness: 0.08, envMapIntensity: 0.85 }),
      belly: S({ color: 0xc3cad1, roughness: 0.42, metalness: 0.1, envMapIntensity: 0.7 }),
      wing: S({ color: 0xd9dee3, roughness: 0.45, metalness: 0.35, envMapIntensity: 0.8, side: THREE.DoubleSide }),
      blue: S({ color: 0x17407e, roughness: 0.38, metalness: 0.15, envMapIntensity: 0.75, side: THREE.DoubleSide }),
      white: S({ color: 0xeef0f2, roughness: 0.4, metalness: 0.1, envMapIntensity: 0.75, side: THREE.DoubleSide }),
      metal: S({ color: 0xb9bec5, roughness: 0.22, metalness: 0.95 }),
      dark: S({ color: 0x15181c, roughness: 0.7, metalness: 0.1 }),
      fan: S({ map: fanTex(), roughness: 0.5, metalness: 0.4 }),
      tire: GFX.lambert({ color: 0x17181a }, 'plain'),
    };
    return MAT;
  }

  function makeAircraft(liv) {
    let M = materials();
    if (liv) {
      const body = M.body.clone(), blue = M.blue.clone();
      body.map = fuselageTex(LIVERY[liv]);
      blue.color.set(LIVERY[liv].main);
      for (const m of [body, blue]) GFX.patch(m, 'ac');
      M = Object.assign({}, M, { body, blue });
    }
    const g = new THREE.Group();
    const parts = { legs: [], flaps: [], fans: [], wheels: [] };
    const add = (geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      g.add(m);
      return m;
    };
    // Rumpf: Drehkörper mit hochgezogenem Heck
    const prof = [[0.01, 0], [0.3, 0.12], [0.62, 0.5], [0.95, 1.15], [1.22, 2.1], [1.4, 3.4], [1.45, 4.8], [1.45, 17.6], [1.38, 19.6], [1.16, 22], [0.82, 24.3], [0.45, 26.2], [0.16, 27.1], [0.01, 27.3]];
    const fus = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 28);
    fus.rotateX(Math.PI / 2);
    {
      const p = fus.attributes.position, uv = fus.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        const z = p.getZ(i);
        let y = p.getY(i);
        if (z > 18) y += Math.pow((z - 18) / 9.3, 2) * 1.05;
        if (z < 3.2) y -= Math.pow((3.2 - z) / 3.2, 2) * 0.28;
        p.setY(i, y);
        uv.setXY(i, z / 27.3, 1 - uv.getX(i));
      }
      fus.computeVertexNormals();
    }
    add(fus, M.body, 0, 0, -12.6);

    // Tragflächen, Leitwerk
    const wingRings = (sgn) => {
      const st = [[1.25, -0.85, -1.9, 5.3, 0.125], [5.6, -0.55, 0.3, 3.3, 0.115], [9.6, -0.2, 2.0, 2.2, 0.105], [13.25, 0.2, 3.5, 1.4, 0.1]];
      return st.map(([x, y, le, ch, tau]) => airfoil(ch, tau).map(([z, t]) => [sgn * x, y + t, le + z]));
    };
    add(loft(wingRings(1), false), M.wing);
    add(loft(wingRings(-1), true), M.wing);
    for (const sgn of [1, -1]) {
      // Winglet: geht gerundet aus der Flügelspitze hervor, gepfeilt und verjüngt
      const wr = [[13.2, 0.2, 3.5, 1.4, 0.1, 0], [13.55, 0.32, 3.75, 1.24, 0.1, 0.6], [13.78, 0.66, 4.05, 1.04, 0.095, 1.15], [13.9, 1.25, 4.5, 0.82, 0.09, 1.42], [14.02, 1.95, 5.05, 0.5, 0.085, 1.5]]
        .map(([x, y, le, ch, tau, a]) => airfoil(ch, tau).map(([z, t]) => [sgn * (x - t * Math.sin(a)), y + t * Math.cos(a), le + z]));
      add(loft(wr, sgn < 0), M.blue);
      // Verkleidungen der Klappenführungen unter dem Flügel
      for (const [fx, fz] of [[2.7, 3.05], [6.4, 3.4], [9.0, 3.7]]) {
        const fg = new THREE.SphereGeometry(0.5, 10, 8);
        fg.scale(0.26, 0.34, 1.9);
        add(fg, M.wing, sgn * fx, -0.98 + fx * 0.065, fz);
      }
      const st = [[0.5, 0.95, 9.9, 3.1, 0.1], [4.9, 1.25, 12.0, 1.25, 0.09]];
      const rings = st.map(([x, y, le, ch, tau]) => airfoil(ch, tau).map(([z, t]) => [sgn * x, y + t * 0.8, le + z]));
      add(loft(rings, sgn < 0), M.white);
    }
    {
      const st = [[1.1, 7.4, 5.4, 0.1], [3.6, 9.6, 3.6, 0.095], [6.3, 12.1, 2.0, 0.09]];
      const rings = st.map(([y, le, ch, tau]) => airfoil(ch, tau).map(([z, t]) => [t, y, le + z]));
      add(loft(rings, true), M.blue);
    }
    // Landeklappen (klappen an der Hinterkante nach unten)
    for (const sgn of [1, -1]) {
      const piv = new THREE.Group();
      piv.position.set(sgn * 4.2, -0.72, 2.75);
      piv.rotation.y = sgn * -0.2;
      const f = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, 1.25), M.wing);
      f.position.set(0, 0, 0.55);
      piv.add(f);
      g.add(piv);
      parts.flaps.push(piv);
    }
    // Triebwerke
    // Rumpf-Flügel-Übergang, Antennen, Hilfstriebwerk
    const ff = new THREE.SphereGeometry(1, 22, 14);
    ff.scale(1.42, 0.62, 4.6);
    add(ff, M.belly, 0, -1.12, 1.1);
    for (const [az, ah] of [[-6.2, 0.3], [1.6, 0.3], [-3.4, 0.14]]) {
      const an = add(new THREE.BoxGeometry(0.03, ah, 0.22), M.white, 0, 1.43 + ah / 2, az);
      an.rotation.x = -0.35;
    }
    const apu = add(new THREE.CylinderGeometry(0.13, 0.16, 0.3, 12), M.dark, 0, 1.02, 14.62);
    apu.rotation.x = Math.PI / 2 - 0.2;
    parts.engPos = [new THREE.Vector3(-4.25, -1.55, -2.1), new THREE.Vector3(4.25, -1.55, -2.1)];
    const nac = new THREE.LatheGeometry([[0.7, 0.4], [0.72, 0.12], [0.8, 0], [0.89, 0.1], [0.96, 0.6], [0.97, 1.6], [0.9, 2.5], [0.76, 3.1], [0.74, 3.1], [0.62, 3.0], [0.52, 3.5], [0.4, 3.95], [0.36, 3.8]].map((p) => new THREE.Vector2(p[0], p[1])), 22);
    nac.rotateX(Math.PI / 2);
    for (const p of parts.engPos) {
      add(nac, M.white, p.x, p.y, p.z);
      const lip = add(new THREE.TorusGeometry(0.76, 0.075, 8, 22), M.metal, p.x, p.y, p.z + 0.03);
      lip.scale.z = 1.4;
      const fan = add(new THREE.CircleGeometry(0.74, 22), M.fan, p.x, p.y, p.z + 0.42);
      fan.rotation.y = Math.PI;
      parts.fans.push(fan);
      const cone = add(new THREE.ConeGeometry(0.27, 1.0, 14), M.metal, p.x, p.y, p.z + 4.05);
      cone.rotation.x = Math.PI / 2;
      const py = [[0.62, 0.9, 1.9], [0.95, 1.2, 2.9], [1.18, 1.9, 2.4]].map(([y, z0, l]) => airfoil(l, 0.09).map(([z, t]) => [p.x + t, p.y + y, p.z + z0 + z - 0.3]));
      add(loft(py, true), M.white);
    }
    // Fahrwerk
    for (const [x, z, r, sp] of [[0, -7.0, 0.36, 0.2], [-2.8, 1.0, 0.5, 0.33], [2.8, 1.0, 0.5, 0.33]]) {
      const leg = new THREE.Group(), main = x !== 0;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(main ? 0.15 : 0.11, main ? 0.15 : 0.11, 1.35, 12), M.white);
      cyl.position.y = -0.7;
      leg.add(cyl);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(main ? 0.09 : 0.07, main ? 0.09 : 0.07, 0.9, 10), M.metal);
      strut.position.y = -1.75;
      leg.add(strut);
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, sp * 2 + 0.2, 8), M.metal);
      axle.rotation.z = Math.PI / 2;
      axle.position.y = -2.58 + r;
      leg.add(axle);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.25, 0.09), M.metal);
      brace.position.set(main ? -Math.sign(x) * 0.45 : 0, -0.62, main ? 0 : 0.42);
      brace.rotation.set(main ? 0 : 0.7, 0, main ? -Math.sign(x) * 0.75 : 0);
      leg.add(brace);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.05, main ? 1.1 : 0.7, main ? 0.95 : 1.1), M.belly);
      door.position.set(main ? Math.sign(x) * 0.3 : 0.42, main ? -0.62 : -0.95, 0);
      leg.add(door);
      if (!main) {
        const d2 = door.clone();
        d2.position.x = -0.42;
        leg.add(d2);
      }
      for (const dx of [-sp, sp]) {
        const wh = new THREE.Group();
        const ti = new THREE.Mesh(new THREE.TorusGeometry(r - 0.13, 0.13, 10, 22), M.tire);
        ti.rotation.y = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.16, r - 0.16, 0.2, 14), M.metal);
        rim.rotation.z = Math.PI / 2;
        wh.add(ti, rim);
        wh.position.set(dx, -2.58 + r, 0);
        leg.add(wh);
        parts.wheels.push([wh, r]);
      }
      leg.position.set(x, -0.42, z);
      g.add(leg);
      parts.legs.push(leg);
    }
    g.userData.parts = parts;
    return g;
  }

  /** alle Teile eines Modells je Material zu einer Form verschmelzen (viel weniger Zeichenaufrufe) */
  function mergeByMaterial(root) {
    root.updateMatrixWorld(true);
    const map = new Map();
    root.traverse((o) => {
      if (!o.isMesh) return;
      if (!map.has(o.material)) map.set(o.material, { pos: [], nor: [], uv: [], idx: [] });
      const B = map.get(o.material), g = o.geometry, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, base = B.pos.length / 3;
      const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
        B.pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
        B.nor.push(v.x, v.y, v.z);
        B.uv.push(T ? T.getX(i) : 0, T ? T.getY(i) : 0);
      }
      if (g.index) for (let i = 0; i < g.index.count; i++) B.idx.push(g.index.getX(i) + base);
      else for (let i = 0; i < P.count; i++) B.idx.push(i + base);
    });
    return [...map].map(([mat, B]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(B.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(B.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2));
      g.setIndex(B.idx);
      return [g, mat];
    });
  }

  const Model = {
    group: null, smoke: [], emitT: 0, t: 0,

    build(scene) {
      const g = (this.group = makeAircraft());
      this.parts = g.userData.parts;
      g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      g.visible = false;
      scene.add(g);
      this.scene = scene;
      this.cabinMat = materials().body;
      // Positionslichter, Blitzlichter, Landescheinwerfer
      const spr = (color, size) => {
        const m = GFX.patch(new THREE.SpriteMaterial({ map: GFX.tex.glow, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 'spr');
        m.defines = { FOG_ADDITIVE: '' };
        m.toneMapped = false;
        const s = new THREE.Sprite(m);
        s.scale.set(size, size, 1);
        g.add(s);
        return s;
      };
      this.lights = {
        red: spr(0xff2a1a, 1.5), green: spr(0x26ff62, 1.5), tail: spr(0xffffff, 1.2),
        strobeL: spr(0xffffff, 5), strobeR: spr(0xffffff, 5), beacon: spr(0xff2010, 2.4), land: spr(0xfff3d6, 6),
      };
      this.lights.red.position.set(-13.62, 0.36, 3.85);
      this.lights.green.position.set(13.62, 0.36, 3.85);
      this.lights.tail.position.set(0, 1.3, 14.6);
      this.lights.strobeL.position.set(-13.7, 0.5, 4.9);
      this.lights.strobeR.position.set(13.7, 0.5, 4.9);
      this.lights.beacon.position.set(0, 1.75, -1);
      this.lights.land.position.set(0, -1.75, -7.15);
      // Rauch
      for (let i = 0; i < 44; i++) {
        const sp = new THREE.Sprite(GFX.patch(new THREE.SpriteMaterial({ map: GFX.tex.smoke, color: 0x30302e, transparent: true, depthWrite: false, opacity: 0 }), 'smk'));
        sp.visible = false;
        scene.add(sp);
        this.smoke.push({ sp, age: 9, life: 1, vel: new THREE.Vector3() });
      }
      this.fireSprites = this.parts.engPos.map(() => {
        const m = GFX.patch(new THREE.SpriteMaterial({ map: GFX.tex.smoke, color: 0xff7a18, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 }), 'spr');
        m.defines = { FOG_ADDITIVE: '' };
        const sp = new THREE.Sprite(m);
        sp.visible = false;
        scene.add(sp);
        return sp;
      });
      this._v = new THREE.Vector3();
    },

    /** abgestellte Maschine (teilt Formen und Lack mit dem eigenen Flugzeug) */
    makeParked(k) {
      const n = GFX.quality === 'low' ? 0 : k % 3;
      this.parkedCache = this.parkedCache || {};
      const src = this.parkedCache[n] || (this.parkedCache[n] = mergeByMaterial(makeAircraft(n)));
      const g = new THREE.Group();
      for (const [geo, mat] of src) g.add(new THREE.Mesh(geo, mat));
      return g;
    },

    /** Aufprall: Feuerball und Rauchsäule, im Wasser eine Fontäne */
    explode(ac, water) {
      this.wreck = true;
      this.smoke.forEach((s, i) => {
        const fire = !water && i % 5 < 2, a = Math.random() * 6.283, v = 3 + Math.random() * (fire ? 13 : 10);
        s.age = fire ? 0 : -Math.random() * 0.45;
        s.life = fire ? 0.7 + Math.random() * 1.1 : 2.6 + Math.random() * 3.2;
        s.small = fire ? 0.62 : 1.15;
        s.op = fire ? 0.95 : 0.85;
        s.sp.material.color.set(water ? 0xe6eef2 : fire ? (i % 2 ? 0xffb347 : 0xff6a1c) : i % 3 ? 0x1d1b1a : 0x4a4038);
        s.sp.material.blending = fire ? THREE.AdditiveBlending : THREE.NormalBlending;
        s.sp.position.copy(ac.pos).add(this._v.set((Math.random() - 0.5) * 12, Math.random() * 3, (Math.random() - 0.5) * 12));
        s.vel.set(Math.cos(a) * v + ac.vel.x * 0.14, (water ? 9 : fire ? 6 : 5) + Math.random() * (water ? 12 : 9), Math.sin(a) * v + ac.vel.z * 0.14);
      });
    },

    /** Reifenqualm beim Aufsetzen */
    puff(ac, k) {
      for (const sx of [-2.8, 2.8]) {
        for (let i = 0; i < Math.round(3 + 5 * k); i++) {
          const s = this.smoke.find((q) => q.age >= q.life);
          if (!s) return;
          s.age = 0;
          s.life = 0.7 + Math.random() * 0.9;
          s.sp.position.copy(this._v.set(sx, -2.2, 1 + Math.random() * 2).applyQuaternion(ac.quat).add(ac.pos));
          s.vel.set(ac.vel.x * 0.12 + (Math.random() - 0.5) * 4, 0.6 + Math.random() * 1.6, ac.vel.z * 0.12 + (Math.random() - 0.5) * 4);
          s.sp.material.color.set(0xb9bcbe);
          s.sp.material.blending = THREE.NormalBlending;
          s.op = 0.42;
          s.small = 0.42;
        }
      }
    },

    hideSmoke() {
      this.wreck = false;
      for (const s of this.smoke) {
        s.age = 99;
        s.sp.visible = false;
      }
      for (const f of this.fireSprites) f.visible = false;
    },

    update(dt, ac, visible, wind) {
      const g = this.group, P = this.parts;
      this.t += dt;
      FS.World.modelVisible = visible;
      // Lichter wirken bei Tag viel kleiner als in der Dämmerung
      const lk = FS.World.weather && FS.World.weather.night ? 1 : 0.42;
      for (const k in this.lights) {
        const l = this.lights[k];
        if (!l.userData.s) l.userData.s = l.scale.x;
        l.scale.setScalar(l.userData.s * lk);
      }
      g.visible = visible && !this.wreck;
      g.position.copy(ac.pos);
      g.quaternion.copy(ac.quat);
      for (let j = 0; j < 3; j++) {
        P.legs[j].visible = ac.gear[j] > 0.03;
        P.legs[j].scale.y = Math.max(0.05, ac.gear[j]);
        // Federbein: am Boden eingefedert, in der Luft ausgefahren
        const tgt = ac.wow[j] ? 0 : -0.2;
        const l = P.legs[j];
        l.userData.e = l.userData.e == null ? tgt : l.userData.e + (tgt - l.userData.e) * Math.min(1, dt * 9);
        l.position.y = -0.42 + l.userData.e * ac.gear[j];
      }
      if (ac.onGround) for (const [w, r] of P.wheels) w.rotation.x -= (ac.gs / r) * dt;
      const fa = (ac.flaps / 3) * 0.62;
      P.flaps[0].rotation.x = fa;
      P.flaps[1].rotation.x = fa;
      for (let i = 0; i < 2; i++) P.fans[i].rotation.z += dt * (2 + ac.eng[i].n1 * 60);
      // Lichter
      const L = this.lights, ph = this.t % 1.3;
      const strobe = ph < 0.06 || (ph > 0.16 && ph < 0.21);
      L.strobeL.visible = L.strobeR.visible = strobe && !ac.onGround;
      L.beacon.visible = this.t % 1.1 < 0.14;
      L.land.visible = ac.gear[0] > 0.9;
      // Rauch erzeugen
      this.emitT -= dt;
      const emit = this.emitT <= 0;
      if (emit) this.emitT = 0.045;
      for (let i = 0; i < 2; i++) {
        const e = ac.eng[i];
        const smoking = e.fire || (!e.running && e.egt > 330);
        const fs = this.fireSprites[i];
        fs.visible = visible && e.fire;
        if (e.fire) {
          fs.position.copy(this._v.copy(P.engPos[i]).applyQuaternion(ac.quat).add(ac.pos));
          const k = 4 + Math.random() * 3;
          fs.scale.set(k, k, 1);
        }
        if (smoking && emit && visible) {
          const s = this.smoke.find((q) => q.age >= q.life);
          if (s) {
            s.age = 0;
            s.small = 1;
            s.op = 0.75;
            s.sp.material.blending = THREE.NormalBlending;
            s.life = 1.6 + Math.random() * 1.2;
            s.sp.position.copy(this._v.copy(P.engPos[i]).applyQuaternion(ac.quat).add(ac.pos));
            s.vel.set(wind.x + (Math.random() - 0.5) * 3, 2 + Math.random() * 3, wind.z + (Math.random() - 0.5) * 3);
            s.sp.material.color.set(e.fire ? 0x262422 : 0x8a8f94);
          }
        }
      }
      for (const s of this.smoke) {
        if (s.age >= s.life) {
          if (s.sp.visible) s.sp.visible = false;
          continue;
        }
        s.age += dt;
        const t = s.age / s.life;
        s.sp.visible = visible;
        s.sp.position.addScaledVector(s.vel, dt);
        const k = (3 + t * 22) * (s.small || 1);
        s.sp.scale.set(k, k, 1);
        s.sp.material.opacity = (1 - t) * (s.op || 0.75) * (t < 0 ? 0 : 1);
      }
    },
  };

  /* ================= Cockpit (räumlich, eigenes Licht) ================= */
  function overheadTex() {
    const c = mkCanvas(512, 256), g = c.getContext('2d');
    const rnd = U.rng(81);
    g.fillStyle = '#3d444c';
    g.fillRect(0, 0, 512, 256);
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 7; i++) {
        const x = 10 + i * 72, y = 8 + j * 62;
        g.fillStyle = '#2b3138';
        g.fillRect(x, y, 64, 54);
        g.strokeStyle = '#59626c';
        g.strokeRect(x + 0.5, y + 0.5, 63, 53);
        for (let k = 0; k < 6; k++) {
          const sx = x + 8 + (k % 3) * 18, sy = y + 12 + Math.floor(k / 3) * 22;
          g.fillStyle = '#c7ccd2';
          g.fillRect(sx, sy, 5, 10);
          g.fillStyle = rnd() < 0.2 ? '#ffb020' : rnd() < 0.3 ? '#3ddc6a' : '#16191d';
          g.fillRect(sx - 2, sy - 7, 9, 4);
        }
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function fcuTex() {
    const c = mkCanvas(512, 64), g = c.getContext('2d');
    g.fillStyle = '#2a2f36';
    g.fillRect(0, 0, 512, 64);
    g.font = 'bold 24px ui-monospace, Menlo, Consolas, monospace';
    g.textBaseline = 'middle';
    [['220', 40], ['090', 160], ['3000', 285], ['+0000', 400]].forEach(([s, x]) => {
      g.fillStyle = '#0b0d0f';
      g.fillRect(x - 8, 10, 92, 30);
      g.fillStyle = '#ffb648';
      g.fillText(s, x, 26);
      g.fillStyle = '#9aa3ad';
      g.beginPath();
      g.arc(x + 38, 52, 7, 0, 7);
      g.fill();
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function noiseTex(base, amt, seed, size) {
    const c = mkCanvas(size || 256), g = c.getContext('2d'), S = c.width, im = g.createImageData(S, S), rnd = U.rng(seed);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = (y * S + x) * 4;
        const n = (GFX.tfbm((x / S) * 40, (y / S) * 40, 40, 3, seed) - 0.5) * amt * 1.6 + (rnd() - 0.5) * amt * 0.7;
        for (let k = 0; k < 3; k++) im.data[i + k] = clamp(base[k] + n, 0, 255);
        im.data[i + 3] = 255;
      }
    }
    g.putImageData(im, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = Math.min(8, GFX.maxAniso);
    return t;
  }
  /** Leiste mit abgerundetem Querschnitt von p0 nach p1 */
  function bar(p0, p1, w, d, mat) {
    const a = new THREE.Vector3(p0[0], p0[1], p0[2]), b = new THREE.Vector3(p1[0], p1[1], p1[2]);
    const len = a.distanceTo(b), ring = [], r = Math.min(w, d) * 0.42;
    for (const [cx, cz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
      for (let k = 0; k < 4; k++) {
        const t = (a0 + k / 3) * Math.PI / 2;
        ring.push([cx * (w / 2 - r) + Math.cos(t) * r, cz * (d / 2 - r) + Math.sin(t) * r]);
      }
    }
    const geo = loft([-len / 2, len / 2].map((y) => ring.map((p) => [p[0], y, p[1]])), false);
    const uv = new Float32Array(geo.attributes.position.count * 2), P = geo.attributes.position;
    for (let i = 0; i < P.count; i++) {
      uv[i * 2] = (P.getX(i) + P.getZ(i)) * 6;
      uv[i * 2 + 1] = P.getY(i) * 6;
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return m;
  }

  const Cockpit = {
    scene: null, camera: null, t: 0,
    build(renderer) {
      const sc = (this.scene = new THREE.Scene());
      this.camera = new THREE.PerspectiveCamera(50, 2, 0.04, 30);
      const S = (p) => new THREE.MeshStandardMaterial(Object.assign({ envMapIntensity: 0.3 }, p));
      const paint = noiseTex([150, 156, 160], 10, 5), leather = noiseTex([128, 128, 128], 120, 9);
      leather.repeat.set(1, 1);
      const mFrame = S({ color: 0xb4bbc0, map: paint, roughness: 0.72, metalness: 0.05 });
      const mTrim = S({ color: 0x8d9499, map: paint, roughness: 0.8, metalness: 0.05 });
      const mSeal = S({ color: 0x121315, roughness: 0.95 });
      const mPanel = S({ color: 0x3a4046, roughness: 0.8, metalness: 0.05 });
      const mDark = S({ color: 0x17191c, roughness: 0.7 });
      const CL = 0.52, Y0 = -0.345, Y1 = 0.262;
      const mir = (p) => [2 * CL - p[0], p[1], p[2]];
      const add = (m, cast) => {
        m.castShadow = cast !== false;
        m.receiveShadow = true;
        sc.add(m);
        return m;
      };
      // Blendschutz: gewölbte Fläche mit Kunstleder und Naht an der Kante
      {
        const c = mkCanvas(512, 256), g = c.getContext('2d');
        g.fillStyle = '#2b2d30';
        g.fillRect(0, 0, 512, 256);
        g.globalAlpha = 0.16;
        g.fillStyle = g.createPattern(leather.image, 'repeat');
        g.fillRect(0, 0, 512, 256);
        g.globalAlpha = 1;
        g.strokeStyle = 'rgba(0,0,0,0.55)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(0, 205);
        g.lineTo(512, 205);
        g.stroke();
        g.strokeStyle = 'rgba(170,170,165,0.55)';
        g.lineWidth = 1.6;
        g.setLineDash([7, 5]);
        for (const y of [199, 211]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
        const map = new THREE.CanvasTexture(c);
        map.colorSpace = THREE.SRGBColorSpace;
        map.wrapS = THREE.RepeatWrapping;
        map.repeat.set(5, 1);
        map.anisotropy = GFX.maxAniso;
        const bump = leather.clone();
        bump.colorSpace = THREE.NoColorSpace;
        bump.repeat.set(26, 7);
        bump.needsUpdate = true;
        const NU = 60, NV = 14, pos = [], uv = [], idx = [];
        // Profil von der Scheibe (v=0) zum Piloten (v=1), dann um die Kante nach unten
        const prof = [[0, 0.004], [0.16, 0.012], [0.32, 0.018], [0.48, 0.02], [0.62, 0.018], [0.74, 0.012], [0.83, 0.002], [0.89, -0.014], [0.92, -0.035], [0.93, -0.06], [0.925, -0.085], [0.9, -0.1], [0.87, -0.105], [0.6, -0.11], [0.4, -0.11]];
        for (let j = 0; j <= NV; j++) {
          for (let i = 0; i <= NU; i++) {
            const u = i / NU, x = CL - 1.55 + u * 3.1, dx = Math.abs(x - CL);
            const zf = -1.17 + Math.max(0, dx - 0.05) * 0.215; // folgt der Scheibe
            const hump = 0.016 * Math.exp(-Math.pow((dx - 0.52) / 0.3, 2)); // Wölbung über den Instrumenten
            pos.push(x, Y0 - 0.012 + prof[j][1] + (j > 1 && j < 9 ? hump * Math.sin((j / 9) * Math.PI) : 0), zf + prof[j][0] * (-0.43 - zf) / 0.93);
            uv.push(u, 1 - Math.min(1, (j / NV) * 1.35));
          }
        }
        for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, d = a + NU + 1; idx.push(a, d, b, b, d, d + 1); }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        geo.setIndex(idx);
        geo.computeVertexNormals();
        add(new THREE.Mesh(geo, S({ map, bumpMap: bump, bumpScale: 0.22, roughness: 0.93, side: THREE.DoubleSide, envMapIntensity: 0.18 })));
        // Defrosterschlitze vor der Scheibe
        for (const s of [-1, 1]) {
          const v = add(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.004, 0.022), mDark), false);
          v.position.set(CL + s * 0.5, Y0 + 0.0, -1.0);
          v.rotation.y = -s * 0.21;
        }
      }
      const ft = fcuTex();
      const fcu = add(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.09), S({ map: ft, roughness: 0.6, emissive: 0xffffff, emissiveMap: ft, emissiveIntensity: 0.55 })), false);
      fcu.position.set(CL, Y0 - 0.08, -0.405);
      const pan = add(new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.75, 0.03), mPanel));
      pan.position.set(CL, Y0 - 0.5, -0.38);
      pan.rotation.x = 0.12;
      // Fensterpfosten und Rahmen, jeweils mit dunkler Dichtung zur Scheibe
      const A0 = [-0.8, Y0, -0.86], A1 = [-0.66, Y1, -0.6], C0 = [CL, Y0, -1.13], C1 = [CL, Y1, -0.8];
      const Bz = 0.25, B0 = [-0.94, Y0 + 0.02, Bz], B1 = [-0.8, 0.31, Bz], S0 = [A0[0] - 0.01, Y0 + 0.02, A0[2] + 0.02];
      const post = (p0, p1, w, d) => {
        add(bar(p0, p1, w, d, mFrame));
        const o = (p) => { const l = Math.hypot(p[0], p[1], p[2]), k = 1 + (d * 0.55) / l; return [p[0] * k, p[1] * k, p[2] * k]; };
        add(bar(o(p0), o(p1), w * 1.42, d * 0.35, mSeal), false);
      };
      post(C0, C1, 0.05, 0.055);
      post(A0, A1, 0.062, 0.07);
      post(mir(A0), mir(A1), 0.062, 0.07);
      post(A1, C1, 0.06, 0.05);
      post(C1, mir(A1), 0.06, 0.05);
      post(S0, B0, 0.05, 0.05);
      post(A1, B1, 0.05, 0.05);
      post(B0, B1, 0.07, 0.07);
      post(mir(S0), mir(B0), 0.05, 0.05);
      post(mir(A1), mir(B1), 0.05, 0.05);
      post(mir(B0), mir(B1), 0.07, 0.07);
      // Haltegriff am linken Pfosten, Schrauben
      const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const screwG = new THREE.CylinderGeometry(0.0055, 0.0055, 0.004, 8);
      screwG.rotateX(Math.PI / 2);
      const mScrew = S({ color: 0x6b7075, roughness: 0.4, metalness: 0.7 });
      for (const [p, q, d] of [[C0, C1, 0.03], [A0, A1, 0.038], [mir(A0), mir(A1), 0.038]]) {
        for (const t of [0.12, 0.5, 0.88]) {
          const c = lerp3(p, q, t), l = Math.hypot(c[0], c[1], c[2]), m = add(new THREE.Mesh(screwG, mScrew), false);
          m.position.set(c[0] - (c[0] / l) * d, c[1] - (c[1] / l) * d, c[2] - (c[2] / l) * d);
          m.lookAt(0, 0, 0);
        }
      }
      // Magnetkompass am Mittelpfosten
      {
        const c = mkCanvas(1024, 64), g = c.getContext('2d');
        g.fillStyle = '#0c0d0e';
        g.fillRect(0, 0, 1024, 64);
        g.fillStyle = '#e8e4d2';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        for (let d = 0; d < 360; d += 5) {
          const x = (d / 360) * 1024;
          g.fillRect(x - 1, 64 - (d % 10 ? 9 : 16), 2, 16);
          if (d % 30 === 0) {
            g.font = 'bold 30px Arial, sans-serif';
            for (const o of [0, 1024]) g.fillText({ 0: 'N', 90: 'O', 180: 'S', 270: 'W' }[d] || String(d / 10), x + o, 25);
          }
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = THREE.RepeatWrapping;
        t.repeat.set(0.17, 1);
        this.compassTex = t;
        const cp = lerp3(C0, C1, 0.86), grp = new THREE.Group();
        grp.position.set(cp[0], cp[1], cp[2] + 0.055);
        grp.lookAt(0, 0, 0);
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.052, 0.05), mDark);
        const face = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.032), S({ map: t, roughness: 0.3, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.12 }));
        face.position.z = 0.0255;
        const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.0012, 0.032), new THREE.MeshBasicMaterial({ color: 0xff7a1a }));
        ln.position.z = 0.026;
        grp.add(body, face, ln);
        body.castShadow = true;
        sc.add(grp);
      }
      // Deckenpanel, Decke, Wände, Boden (werfen Schatten, schließen den Raum)
      const oh = add(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.25), S({ map: overheadTex(), roughness: 0.7, side: THREE.DoubleSide })));
      oh.position.set(CL, 0.47, -0.18);
      oh.rotation.x = Math.PI / 2 - 0.3;
      const wall = (w, h, x, y, z, rx, ry, mat) => {
        const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat || S({ color: 0x9aa1a6, map: paint, roughness: 0.88, side: THREE.DoubleSide })));
        m.position.set(x, y, z);
        m.rotation.set(rx || 0, ry || 0, 0);
        return m;
      };
      wall(3.6, 2.6, CL, 0.66, 0.4, Math.PI / 2, 0); // Decke
      wall(3.6, 0.85, CL, 0.46, -0.375, 1.08, 0); // Augenbraue über den Scheiben
      wall(1.75, 0.9, -0.965, -0.79, 0.03, 0, Math.PI / 2); // Seitenwand unter dem Fenster
      wall(1.75, 0.9, 2 * CL + 0.965, -0.79, 0.03, 0, Math.PI / 2);
      wall(1.6, 0.45, -0.84, 0.5, 0.55, 0, Math.PI / 2);
      // Seitenwände hinter den Fenstern, Verkleidung neben dem Instrumententräger
      wall(1.1, 1.7, -0.93, 0.1, 0.8, 0, Math.PI / 2);
      wall(1.1, 1.7, 2 * CL + 0.93, 0.1, 0.8, 0, Math.PI / 2);
      wall(1.6, 0.45, 2 * CL + 0.84, 0.5, 0.55, 0, Math.PI / 2);
      for (const s of [-1, 1]) {
        const f = add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.62), mPanel));
        f.position.set(CL + s * 1.42, Y0 - 0.36, -0.62);
      }
      wall(3.6, 2.2, CL, -0.2, 1.3, 0, 0); // Rückwand
      wall(3.6, 2.8, CL, -1.1, 0.1, Math.PI / 2, 0, mDark); // Boden
      // Scheibenwischer: Arm und Wischblatt
      this.wipers = [];
      const gl = [[A0, C0, C1, A1], [C0, mir(A0), mir(A1), C1], [B0, S0, A1, B1], [mir(S0), mir(B0), mir(B1), mir(A1)]];
      for (const [bx, dir] of [[-0.02, 1], [2 * CL + 0.02, -1]]) {
        const piv = new THREE.Group();
        piv.position.set(bx, Y0 + 0.02, -1.035);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.007, 0.006), mDark);
        arm.position.x = dir * 0.15;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.0045, 0.01), mSeal);
        blade.position.set(dir * 0.29, 0.008, 0.004);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.02, 12), mDark);
        hub.rotation.x = Math.PI / 2;
        piv.add(arm, blade, hub);
        piv.userData.dir = dir;
        sc.add(piv);
        this.wipers.push(piv);
      }
      // Scheiben: Spiegelung, Schlieren im Gegenlicht, Regentropfen
      this.glassU = {
        tDetail: { value: GFX.tex.detail }, uSunL: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color(1, 1, 1) }, uGlare: { value: 1 },
        uRain: { value: 0 }, uT: { value: 0 }, uFlow: { value: 0 }, uSkyC: { value: new THREE.Color() }, uGndC: { value: new THREE.Color() },
      };
      const gmat = new THREE.ShaderMaterial({
        uniforms: this.glassU, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: 'attribute vec2 aM; attribute vec3 aPiv; varying vec2 vUv; varying vec2 vM; varying vec3 vP; varying vec3 vPiv;\nvoid main() { vUv = uv; vM = aM; vPiv = aPiv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `
varying vec2 vUv; varying vec2 vM; varying vec3 vP; varying vec3 vPiv;
uniform sampler2D tDetail; uniform vec3 uSunL; uniform vec3 uSunC; uniform float uGlare;
uniform float uRain; uniform float uT; uniform float uFlow; uniform vec3 uSkyC; uniform vec3 uGndC;
vec3 h3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
// sitzende Tropfen: wachsen, werden vom Fahrtwind mitgenommen. xy = Wölbung, z = Deckung
vec3 beads(vec2 p, float sc, float dens) {
  vec2 q = p * sc, id = floor(q), f = fract(q) - 0.5;
  vec3 r = h3(id + sc);
  float life = fract(uT * (0.05 + 0.5 * uFlow) * (0.5 + r.z) + r.x * 7.0);
  float rad = (0.1 + 0.3 * r.y) * smoothstep(0.0, 0.25, life) * (1.0 - smoothstep(0.86, 1.0, life)) * step(r.z, dens);
  vec2 d = (f - (r.xy - 0.5) * 0.5) / max(rad, 0.001);
  d.x *= 1.0 + 0.25 * sin(r.x * 40.0 + d.y * 2.0);
  float l = length(d);
  return vec3(d, (1.0 - smoothstep(0.82, 1.0, l)) * step(0.02, rad));
}
// laufende Tropfen mit Spur
vec3 runs(vec2 p, vec2 dir, float sc, float dens) {
  vec2 q = vec2(dot(p, vec2(dir.y, -dir.x)), dot(p, dir)) * sc;
  q.x += sin(q.y * 1.3 + floor(q.x) * 5.0) * 0.12;
  float cx = floor(q.x), fx = fract(q.x) - 0.5;
  vec3 r = h3(vec2(cx, 3.0 + sc));
  float y = q.y * 0.22 - uT * (0.07 + 0.55 * uFlow) * (0.6 + r.x) + r.y * 9.0, cy = floor(y), fy = fract(y);
  vec3 r2 = h3(vec2(cx, cy));
  float on = step(r2.z, dens);
  vec2 d = vec2((fx - (r2.x - 0.5) * 0.5) / 0.16, (fy - 0.82) / 0.055);
  float head = 1.0 - smoothstep(0.8, 1.0, length(d));
  float tr = (1.0 - smoothstep(0.35, 0.6, abs(d.x))) * smoothstep(0.1, 0.8, fy) * step(fy, 0.82) * 0.4;
  return vec3(d.x, head > 0.0 ? d.y : 0.0, max(head, tr) * on);
}
void main() {
  vec3 v = normalize(vP);
  float gl = pow(max(dot(v, uSunL), 0.0), 4.0) * uGlare;
  float n = texture2D(tDetail, vUv * vec2(2.3, 1.7)).g;
  float n2 = texture2D(tDetail, vUv * vec2(7.0, 5.0)).r;
  float dirt = 0.18 + 0.82 * n * (0.55 + 0.45 * n2);
  float refl = smoothstep(0.42, 0.0, vUv.y) * 0.14;
  vec3 col = uSunC * gl * dirt * 0.5 + vec3(0.012, 0.013, 0.015);
  float a = clamp(gl * dirt * 0.42 + refl + 0.012, 0.0, 0.85);
  if (uRain > 0.01) {
    // Wischer: kurz nach dem Durchgang ist die Scheibe frei
    float dens = 1.0;
    if (abs(vPiv.z) > 0.5) {
      vec2 w = vM - vPiv.xy; w.x *= sign(vPiv.z);
      float ang = atan(w.y, w.x), rr = length(w);
      if (rr < 0.47 && rr > 0.11 && ang > 0.0 && ang < 1.27) {
        float ph1 = acos(clamp(1.0 - 2.0 * ang / 1.25, -1.0, 1.0)), ph = mod(uT * 4.2, 6.28318);
        float since = min(mod(ph - ph1, 6.28318), mod(ph + ph1, 6.28318)) / 4.2;
        dens = smoothstep(0.0, 1.5, since) * 0.42;
      }
    }
    vec2 fd = normalize(mix(vec2(0.0, -1.0), vec2((vUv.x - 0.45) * 0.9, 1.0), smoothstep(0.25, 0.5, uFlow)));
    vec3 b = beads(vM, 34.0, 0.62 * dens), b2 = beads(vM + 3.7, 78.0, 0.7 * dens), b3 = runs(vM, fd, 26.0, 0.5 * dens);
    vec3 dr = b3.z > 0.05 ? b3 : b.z > 0.05 ? b : b2;
    float m = max(max(b.z, b2.z * 0.85), b3.z) * uRain;
    if (m > 0.01) {
      // jeder Tropfen ist eine kleine Linse: oben Boden, unten Himmel
      float e = clamp(length(dr.xy), 0.0, 1.0);
      vec3 lens = mix(uSkyC * 1.25, uGndC, smoothstep(-0.55, 0.6, dr.y));
      lens *= 1.0 - 0.45 * smoothstep(0.6, 1.0, e);
      lens += uSkyC * 1.6 * (1.0 - smoothstep(0.0, 0.3, length(dr.xy - vec2(-0.3, 0.42))));
      col = mix(col, lens, m);
      a = max(a, m * (0.5 + 0.38 * e));
    }
    // feuchter Film
    float film = texture2D(tDetail, vM * 1.7 + fd * uT * 0.02).g;
    a = max(a, 0.07 * uRain * film * dens);
    if (m < 0.01) col = mix(col, uSkyC, 0.6 * uRain);
  }
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      });
      const v3 = (p) => new THREE.Vector3(p[0], p[1], p[2]);
      gl.forEach((Q, k) => {
        const [p0, p1, p2, p3] = Q.map(v3), ux = p1.clone().sub(p0).normalize();
        const nrm = ux.clone().cross(p3.clone().sub(p0)).normalize(), uy = nrm.clone().cross(ux).normalize();
        const M = [], pv = v3(k === 0 ? [-0.02, Y0 + 0.02, -1.02] : [2 * CL + 0.02, Y0 + 0.02, -1.02]).sub(p0);
        for (const p of [p0, p1, p2, p3]) { const d = p.clone().sub(p0); M.push(d.dot(ux), d.dot(uy)); }
        const piv = k > 1 ? [0, 0, 0] : [pv.dot(ux), Math.max(0.01, pv.dot(uy)), k === 0 ? 1 : -1];
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute([].concat(...Q), 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
        geo.setAttribute('aM', new THREE.Float32BufferAttribute(M, 2));
        geo.setAttribute('aPiv', new THREE.Float32BufferAttribute([].concat(piv, piv, piv, piv), 3));
        geo.setIndex([0, 1, 2, 0, 2, 3]);
        const m = new THREE.Mesh(geo, gmat);
        m.renderOrder = 5;
        sc.add(m);
      });
      // Licht
      this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
      sc.add(this.hemi);
      this.sun = new THREE.DirectionalLight(0xffffff, 3);
      this.sun.target.position.set(CL, -0.1, -0.5);
      sc.add(this.sun);
      sc.add(this.sun.target);
      this.dome = new THREE.PointLight(0xffe9cc, 0, 4, 1.6); // Deckenlicht bei Gewitter
      this.dome.position.set(CL - 0.1, 0.38, -0.15);
      this.glow = new THREE.PointLight(0x9fc4ff, 0.05, 1.6, 1.8); // Schein der Bildschirme
      this.glow.position.set(0.05, -0.3, -0.33);
      sc.add(this.dome, this.glow);
      if (GFX.q.cockpitShadow) {
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.sun.castShadow = true;
        const sh = this.sun.shadow;
        sh.mapSize.set(1024, 1024);
        sh.camera.left = -2.3; sh.camera.right = 2.3; sh.camera.top = 2; sh.camera.bottom = -2;
        sh.camera.near = 0.5; sh.camera.far = 12;
        sh.bias = -0.0015;
        sh.normalBias = 0.012;
      }
      this._q = new THREE.Quaternion();
      this._v = new THREE.Vector3();
      this._white = new THREE.Color(1, 0.98, 0.95);
    },

    /** Sonnenstand und Licht ins Cockpit übernehmen */
    update(dt, ac, world, shakeQ) {
      this.t += dt;
      const W = world.weather, A = GFX.ATMO;
      this._q.copy(ac.quat).invert();
      const sl = this._v.copy(world.sunDir).applyQuaternion(this._q);
      this.sun.position.set(sl.x * 5 + 0.52, sl.y * 5 - 0.1, sl.z * 5 - 0.5);
      this.sun.color.copy(world.sunLight.color);
      this.sun.intensity = world.sunLight.intensity * 0.8 * (1 - world.inCloud * 0.85);
      this.hemi.color.copy(world.hemi.color).lerp(this._white, 0.6);
      this.hemi.groundColor.setRGB(0.42, 0.41, 0.39); // Licht, das Boden und Verkleidung zurückwerfen
      this.hemi.intensity = world.hemi.intensity * 0.72;
      const pow = ac.sys.elec ? 1 : ac.sys.emerPower ? 0.45 : 0;
      this.dome.intensity = W.night ? 0.34 * pow : 0;
      this.glow.intensity = (W.night ? 0.05 : 0.02) * pow;
      this.glassU.uSunL.value.copy(sl);
      this.glassU.uSunC.value.copy(world.sunLight.color).multiplyScalar(world.sunLight.intensity * 0.9);
      this.glassU.uGlare.value = (W.overcast ? 0.15 : 1) * (1 - world.inCloud);
      this.glassU.uRain.value = W.rain;
      this.glassU.uT.value = this.t;
      this.glassU.uFlow.value = clamp((ac.tas || 0) / 75, 0, 1);
      const fl = 1 + world.skyU.uFlash.value * 3;
      this.glassU.uSkyC.value.copy(A.uHorizon.value).multiplyScalar(1.5 * fl);
      this.glassU.uGndC.value.copy(A.uGround.value).multiplyScalar(0.4);
      this.compassTex.offset.x = ac.hdg / (2 * Math.PI) - 0.085;
      this.scene.environment = world.envMap;
      this.camera.quaternion.copy(shakeQ);
      // Wischer laufen bei Regen
      const run = W.rain > 0;
      for (const w of this.wipers) {
        const tgt = run ? (0.5 - 0.5 * Math.cos(this.t * 4.2)) * 1.25 : 0;
        w.rotation.z = w.userData.dir * tgt;
        w.rotation.x = 0.5;
      }
    },
  };

  FS.Model = Model;
  FS.Cockpit = Cockpit;
})();
