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
  function fuselageTex() {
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
    g.fillStyle = '#17407e';
    g.beginPath();
    g.moveTo(19.6 * PX, 0); g.lineTo(23.4 * PX, H * 0.5); g.lineTo(19.6 * PX, H); g.lineTo(W, H); g.lineTo(W, 0);
    g.closePath();
    g.fill();
    g.strokeStyle = '#35b6e6';
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(19.25 * PX, 0); g.lineTo(23.05 * PX, H * 0.5); g.lineTo(19.25 * PX, H);
    g.stroke();
    // Zierlinie
    for (const y of [0.196 * H, 0.804 * H]) {
      g.fillStyle = '#17407e';
      g.fillRect(2.2 * PX, y - 5, 17.6 * PX, 10);
      g.fillStyle = '#35b6e6';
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
    g.fillStyle = '#17407e';
    g.font = 'bold 44px Arial, Helvetica, sans-serif';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillText('KOMPASS AIR', 5.2 * PX, 0.655 * H);
    g.font = 'bold 20px Arial, Helvetica, sans-serif';
    g.fillStyle = '#f1f3f5';
    g.fillText('D-AKOM', 21.6 * PX, 0.69 * H);
    g.save();
    g.translate(9.6 * PX, 0.345 * H);
    g.rotate(Math.PI);
    g.fillStyle = '#17407e';
    g.font = 'bold 44px Arial, Helvetica, sans-serif';
    g.fillText('KOMPASS AIR', 0, 0);
    g.restore();
    g.save();
    g.translate(22.9 * PX, 0.31 * H);
    g.rotate(Math.PI);
    g.font = 'bold 20px Arial, Helvetica, sans-serif';
    g.fillStyle = '#f1f3f5';
    g.fillText('D-AKOM', 0, 0);
    g.restore();
    // Blechstöße
    g.fillStyle = 'rgba(40,50,60,0.08)';
    for (let x = 2.4; x < 26; x += 1.25) g.fillRect(x * PX, 0, 1.5, H);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, GFX.maxAniso);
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
      body: S({ map: fuselageTex(), roughness: 0.4, metalness: 0.1, envMapIntensity: 0.75 }),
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

  function makeAircraft() {
    const M = materials();
    const g = new THREE.Group();
    const parts = { legs: [], flaps: [], fans: [] };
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
      const wl = add(new THREE.BoxGeometry(0.14, 1.75, 1.25), M.blue, sgn * 13.42, 1.0, 4.35);
      wl.rotation.set(-0.5, 0, sgn * -0.2);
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
    parts.engPos = [new THREE.Vector3(-4.25, -1.72, -2.1), new THREE.Vector3(4.25, -1.72, -2.1)];
    const nac = new THREE.LatheGeometry([[0.7, 0.06], [0.8, 0], [0.93, 0.12], [1.0, 0.7], [1.0, 1.7], [0.92, 2.7], [0.72, 3.5], [0.6, 3.75], [0.5, 3.6]].map((p) => new THREE.Vector2(p[0], p[1])), 22);
    nac.rotateX(Math.PI / 2);
    for (const p of parts.engPos) {
      add(nac, M.white, p.x, p.y, p.z);
      const lip = add(new THREE.TorusGeometry(0.76, 0.075, 8, 22), M.metal, p.x, p.y, p.z + 0.03);
      lip.scale.z = 1.4;
      const fan = add(new THREE.CircleGeometry(0.74, 22), M.fan, p.x, p.y, p.z + 0.42);
      fan.rotation.y = Math.PI;
      parts.fans.push(fan);
      const cone = add(new THREE.ConeGeometry(0.34, 1.1, 14), M.dark, p.x, p.y, p.z + 3.95);
      cone.rotation.x = Math.PI / 2;
      add(new THREE.BoxGeometry(0.22, 0.75, 2.6), M.white, p.x, p.y + 1.02, p.z + 1.7);
    }
    // Fahrwerk
    for (const [x, z, r, sp] of [[0, -7.0, 0.38, 0.22], [-2.8, 1.0, 0.5, 0.33], [2.8, 1.0, 0.5, 0.33]]) {
      const leg = new THREE.Group();
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.6, 8), M.metal);
      strut.position.y = -0.8;
      leg.add(strut);
      for (const dx of [-sp, sp]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.24, 14), M.tire);
        wh.rotation.z = Math.PI / 2;
        wh.position.set(dx, -1.92 + (0.5 - r), 0);
        leg.add(wh);
      }
      leg.position.set(x, -0.42, z);
      g.add(leg);
      parts.legs.push(leg);
    }
    g.userData.parts = parts;
    return g;
  }

  const Model = {
    group: null, smoke: [], emitT: 0, t: 0,

    build(scene) {
      const g = (this.group = makeAircraft());
      this.parts = g.userData.parts;
      g.visible = false;
      scene.add(g);
      this.scene = scene;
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
        strobeL: spr(0xffffff, 5), strobeR: spr(0xffffff, 5), beacon: spr(0xff2010, 3.2), land: spr(0xfff3d6, 7),
      };
      this.lights.red.position.set(-13.4, 0.35, 4.4);
      this.lights.green.position.set(13.4, 0.35, 4.4);
      this.lights.tail.position.set(0, 1.3, 14.6);
      this.lights.strobeL.position.set(-13.45, 0.4, 4.7);
      this.lights.strobeR.position.set(13.45, 0.4, 4.7);
      this.lights.beacon.position.set(0, 1.75, -1);
      this.lights.land.position.set(0, -1.5, -7.2);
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
    makeParked() {
      return makeAircraft();
    },

    hideSmoke() {
      for (const s of this.smoke) {
        s.age = 99;
        s.sp.visible = false;
      }
      for (const f of this.fireSprites) f.visible = false;
    },

    update(dt, ac, visible, wind) {
      const g = this.group, P = this.parts;
      this.t += dt;
      g.visible = visible;
      g.position.copy(ac.pos);
      g.quaternion.copy(ac.quat);
      for (let j = 0; j < 3; j++) {
        P.legs[j].visible = ac.gear[j] > 0.03;
        P.legs[j].scale.y = Math.max(0.05, ac.gear[j]);
      }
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
        const k = 3 + t * 22;
        s.sp.scale.set(k, k, 1);
        s.sp.material.opacity = (1 - t) * 0.75;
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

  const Cockpit = {
    scene: null, camera: null, t: 0,
    build(renderer) {
      const sc = (this.scene = new THREE.Scene());
      this.camera = new THREE.PerspectiveCamera(50, 2, 0.04, 30);
      const S = (p) => new THREE.MeshStandardMaterial(Object.assign({ envMapIntensity: 0.22 }, p));
      const mShield = S({ color: 0x25282c, roughness: 0.96, metalness: 0 });
      const mFrame = S({ color: 0x33373c, roughness: 0.7, metalness: 0.1 });
      const mPanel = S({ color: 0x2a2e34, roughness: 0.8, metalness: 0.05 });
      const mDark = S({ color: 0x15171a, roughness: 0.85 });
      const CL = 0.52, Y0 = -0.345, Y1 = 0.262;
      const mir = (p) => [2 * CL - p[0], p[1], p[2]];
      const add = (m, cast) => {
        m.castShadow = cast !== false;
        m.receiveShadow = true;
        sc.add(m);
        return m;
      };
      // Blendschutz mit Bedienleiste, Instrumententräger darunter
      const gs = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 0.82), mShield));
      gs.position.set(CL, Y0 - 0.03, -0.81);
      const lip = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 0.02), mPanel));
      lip.position.set(CL, Y0 - 0.08, -0.4);
      const ft = fcuTex();
      const fcu = add(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.09), S({ map: ft, roughness: 0.6, emissive: 0xffffff, emissiveMap: ft, emissiveIntensity: 0.55 })), false);
      fcu.position.set(CL, Y0 - 0.08, -0.389);
      const pan = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.75, 0.03), mDark));
      pan.position.set(CL, Y0 - 0.5, -0.36);
      pan.rotation.x = 0.12;
      // Fensterpfosten und Rahmen
      const A0 = [-0.8, Y0, -0.86], A1 = [-0.66, Y1, -0.6], C0 = [CL, Y0, -1.13], C1 = [CL, Y1, -0.8];
      const B0 = [-0.94, Y0 + 0.04, 0.25], B1 = [-0.8, 0.31, 0.25];
      add(beam(C0, C1, 0.045, 0.06, mFrame));
      add(beam(A0, A1, 0.055, 0.07, mFrame));
      add(beam(mir(A0), mir(A1), 0.055, 0.07, mFrame));
      add(beam(A1, C1, 0.06, 0.06, mFrame));
      add(beam(C1, mir(A1), 0.06, 0.06, mFrame));
      add(beam([A0[0] - 0.01, Y0 + 0.04, A0[2]], B0, 0.05, 0.05, mFrame));
      add(beam(A1, B1, 0.05, 0.05, mFrame));
      add(beam(B0, B1, 0.06, 0.07, mFrame));
      add(beam(mir([A0[0] - 0.01, Y0 + 0.04, A0[2]]), mir(B0), 0.05, 0.05, mFrame));
      add(beam(mir(A1), mir(B1), 0.05, 0.05, mFrame));
      // Deckenpanel, Decke, Wände, Boden (werfen Schatten, schließen den Raum)
      const oh = add(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.25), S({ map: overheadTex(), roughness: 0.7, side: THREE.DoubleSide })));
      oh.position.set(CL, 0.47, -0.18);
      oh.rotation.x = Math.PI / 2 - 0.3;
      const wall = (w, h, x, y, z, rx, ry) => {
        const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), S({ color: 0x2b2f35, roughness: 0.88, side: THREE.DoubleSide })));
        m.position.set(x, y, z);
        m.rotation.set(rx || 0, ry || 0, 0);
        return m;
      };
      wall(3.6, 2.6, CL, 0.66, 0.4, Math.PI / 2, 0); // Decke
      wall(3.6, 0.85, CL, 0.46, -0.375, 1.08, 0); // Augenbraue über den Scheiben
      wall(2.2, 0.9, -0.96, -0.69, -0.2, 0, Math.PI / 2); // linke Wand unter dem Fenster
      wall(2.2, 0.9, 2 * CL + 0.96, -0.69, -0.2, 0, Math.PI / 2);
      wall(1.6, 0.45, -0.84, 0.5, 0.55, 0, Math.PI / 2);
      wall(3.6, 2.2, CL, -0.2, 1.3, 0, 0); // Rückwand
      wall(3.6, 2.8, CL, -1.1, 0.1, Math.PI / 2, 0); // Boden
      // Scheibenwischer
      this.wipers = [];
      for (const [bx, dir] of [[-0.02, 1], [2 * CL + 0.02, -1]]) {
        const piv = new THREE.Group();
        piv.position.set(bx, Y0 + 0.012, -1.02);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.006, 0.006), mDark);
        arm.position.x = dir * 0.25;
        piv.add(arm);
        piv.userData.dir = dir;
        sc.add(piv);
        this.wipers.push(piv);
      }
      // Scheiben: Spiegelung des Blendschutzes, Schlieren im Gegenlicht
      this.glassU = {
        tDetail: { value: GFX.tex.detail }, uSunL: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color(1, 1, 1) }, uGlare: { value: 1 },
      };
      const gmat = new THREE.ShaderMaterial({
        uniforms: this.glassU, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: 'varying vec2 vUv; varying vec3 vP;\nvoid main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `
varying vec2 vUv; varying vec3 vP;
uniform sampler2D tDetail; uniform vec3 uSunL; uniform vec3 uSunC; uniform float uGlare;
void main() {
  vec3 v = normalize(vP);
  float gl = pow(max(dot(v, uSunL), 0.0), 4.0) * uGlare;
  float n = texture2D(tDetail, vUv * vec2(2.3, 1.7)).g;
  float n2 = texture2D(tDetail, vUv * vec2(7.0, 5.0)).r;
  float dirt = 0.18 + 0.82 * n * (0.55 + 0.45 * n2);
  float refl = smoothstep(0.42, 0.0, vUv.y) * 0.2;
  vec3 col = uSunC * gl * dirt * 0.5 + vec3(0.012, 0.013, 0.015);
  float a = clamp(gl * dirt * 0.42 + refl + 0.012, 0.0, 0.85);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      });
      const quad = (p0, p1, p2, p3) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute([].concat(p0, p1, p2, p3), 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
        geo.setIndex([0, 1, 2, 0, 2, 3]);
        const m = new THREE.Mesh(geo, gmat);
        m.renderOrder = 5;
        sc.add(m);
      };
      quad(A0, C0, C1, A1);
      quad(C0, mir(A0), mir(A1), C1);
      quad(B0, [A0[0] - 0.01, Y0 + 0.04, A0[2]], A1, B1);
      // Licht
      this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
      sc.add(this.hemi);
      this.sun = new THREE.DirectionalLight(0xffffff, 3);
      this.sun.target.position.set(CL, -0.1, -0.5);
      sc.add(this.sun);
      sc.add(this.sun.target);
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
    },

    /** Sonnenstand und Licht ins Cockpit übernehmen */
    update(dt, ac, world, shakeQ) {
      this.t += dt;
      const W = world.weather;
      this._q.copy(ac.quat).invert();
      const sl = this._v.copy(world.sunDir).applyQuaternion(this._q);
      this.sun.position.set(sl.x * 5 + 0.52, sl.y * 5 - 0.1, sl.z * 5 - 0.5);
      this.sun.color.copy(world.sunLight.color);
      this.sun.intensity = world.sunLight.intensity * (1 - world.inCloud * 0.85);
      this.hemi.color.copy(world.hemi.color);
      this.hemi.groundColor.setRGB(0.1, 0.1, 0.11);
      this.hemi.intensity = world.hemi.intensity * 0.38;
      this.glassU.uSunL.value.copy(sl);
      this.glassU.uSunC.value.copy(world.sunLight.color).multiplyScalar(world.sunLight.intensity * 0.9);
      this.glassU.uGlare.value = (W.overcast ? 0.15 : 1) * (1 - world.inCloud);
      this.scene.environment = world.envMap;
      this.camera.quaternion.copy(shakeQ);
      // Wischer laufen bei Regen
      const run = W.rain > 0;
      for (const w of this.wipers) {
        const tgt = run ? (0.5 - 0.5 * Math.cos(this.t * 4.2)) * 1.25 : 0;
        w.visible = run;
        w.rotation.z = w.userData.dir * tgt;
        w.rotation.x = 0.5;
      }
    },
  };

  FS.Model = Model;
  FS.Cockpit = Cockpit;
})();
