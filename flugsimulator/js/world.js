/* Flugsimulator – Welt (Kern): Höhenmodell, Flughäfen, Route, Abfragen für die Flugphysik */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;
  const GFX = FS.GFX;
  const { clamp, lerp, smoothstep, RAD, DEG } = U;

  const SIZE = 56000; // Kantenlänge des Geländes in m
  const HALF = SIZE / 2;
  const GS_TAN = Math.tan(3 * RAD);
  const RW_MESH_W = 60; // Bahn inkl. Schultern

  const MOUNTAINS = [
    { x: -6000, z: -8000, r: 8500, a: 1.0 },
    { x: 9000, z: 10500, r: 7000, a: 0.85 },
    { x: 0, z: -17000, r: 6000, a: 0.7 },
    { x: 20000, z: -1000, r: 4000, a: 0.5 },
    { x: -17500, z: -4000, r: 4500, a: 0.55 },
  ];
  const LAKES = [
    { x: -7200, z: 10800, r: 2900, d: 170 },
    { x: 1200, z: 400, r: 2100, d: 150 },
  ];
  const TOWNS = [
    { name: 'Adlerhorst', x: 7400, z: -5600, r: 1150, n: 860, ang: 0.52 },
    { name: 'Seeblick', x: -9800, z: 8300, r: 820, n: 480, ang: -0.3 },
    { name: 'Talheim', x: -1800, z: 6300, r: 600, n: 280, ang: 0.15 },
    { name: 'Bergdorf', x: 3600, z: -1700, r: 380, n: 130, ang: 0.9 },
    { name: 'Hafen', x: -17500, z: 9000, r: 420, n: 140, ang: 0.4 },
  ];

  function mkAirport(o) {
    const hdg = o.hdgDeg * RAD;
    const fx = Math.sin(hdg), fz = -Math.cos(hdg);
    const rx = Math.cos(hdg), rz = Math.sin(hdg);
    const ap = Object.assign({}, o, { hdg, fx, fz, rx, rz });
    const id = (d) => U.pad(Math.round(U.wrap360(d) / 10) || 36, 2);
    const mkEnd = (hdgDeg) => {
      const h = hdgDeg * RAD;
      const efx = Math.sin(h), efz = -Math.cos(h);
      const thr = { x: o.x - efx * o.len / 2, z: o.z - efz * o.len / 2 };
      return {
        ap, id: id(hdgDeg), hdg: h, hdgDeg: U.wrap360(hdgDeg), fx: efx, fz: efz,
        rx: Math.cos(h), rz: Math.sin(h), thr,
        aim: { x: thr.x + efx * 300, z: thr.z + efz * 300 },
      };
    };
    ap.ends = [mkEnd(o.hdgDeg), mkEnd(o.hdgDeg + 180)];
    return ap;
  }

  const airports = [
    mkAirport({ name: 'Seeblick', code: 'SBK', x: -13000, z: 6000, elev: 14, hdgDeg: 90, len: 2400, width: 45, side: 1 }),
    mkAirport({ name: 'Adlerhorst', code: 'ADL', x: 11000, z: -9000, elev: 90, hdgDeg: 30, len: 2400, width: 45, side: -1 }),
  ];

  /* ---------- Höhenfunktion ---------- */
  function airportMask(ap, x, z) {
    const dx = x - ap.x, dz = z - ap.z;
    const along = dx * ap.fx + dz * ap.fz;
    const lat = dx * ap.rx + dz * ap.rz;
    const da = Math.max(0, Math.abs(along) - (ap.len / 2 + 700));
    const dist = Math.hypot(da, lat);
    return { m: 1 - smoothstep(900, 3800, dist), along, lat };
  }

  function rawHeight(x, z) {
    const d = Math.hypot(x * 0.92, z) / 24000;
    const coastN = U.fbm(x / 6000 + 40, z / 6000 + 40, 4);
    const isl = smoothstep(1.02, 0.72, d + (coastN - 0.5) * 0.3);
    // Koordinaten leicht verzerren -> natürlichere Formen
    const wx = x + (U.fbm(x / 9000 + 3, z / 9000 + 7, 3) - 0.5) * 2400;
    const wz = z + (U.fbm(x / 9000 - 5, z / 9000 + 1, 3) - 0.5) * 2400;
    const hills = U.fbm(wx / 3500, wz / 3500, 5);
    let mw = 0;
    for (const m of MOUNTAINS) {
      const dd = ((wx - m.x) * (wx - m.x) + (wz - m.z) * (wz - m.z)) / (m.r * m.r);
      mw = Math.max(mw, m.a * Math.exp(-dd * 1.2));
    }
    const n = U.fbm(wx / 6500 + 11, wz / 6500 + 5, 6);
    // Grate (ridged multifractal)
    let rr = 0, amp = 0.5, f = 1, norm = 0, prev = 1;
    for (let o = 0; o < 5; o++) {
      let v = 1 - Math.abs(2 * U.noise2((wx / 5200) * f - 7 + o * 13.7, (wz / 5200) * f + 3 - o * 5.1) - 1);
      v *= v;
      rr += v * amp * prev;
      norm += amp;
      prev = clamp(v * 1.6, 0, 1);
      amp *= 0.5;
      f *= 2.1;
    }
    rr /= norm;
    const rough = (U.fbm(x / 640 + 9, z / 640 - 4, 3) - 0.5) * 130;
    let h = 16 + hills * 110 + mw * (Math.pow(n, 1.3) * 1050 + rr * 1250 + rough);
    for (const l of LAKES) {
      const dd = ((x - l.x) * (x - l.x) + (z - l.z) * (z - l.z)) / (l.r * l.r);
      h -= l.d * Math.exp(-dd);
    }
    h = h * isl - (1 - isl) * 60;
    return h;
  }

  function terrainHeight(x, z) {
    let h = rawHeight(x, z);
    for (const ap of airports) {
      const k = airportMask(ap, x, z);
      h = lerp(h, ap.elev, k.m);
      const out = Math.abs(k.along) - ap.len / 2;
      if (out > 0 && out < 17000) {
        const capW = 1 - smoothstep(1500, 4500, Math.abs(k.lat));
        const capH = ap.elev + 15 + out * 0.027;
        if (h > capH) h = lerp(h, capH, capW);
      }
    }
    return h;
  }

  // ein Bild zeichnen lassen, damit der Ladebalken wirklich weiterläuft (im Hintergrund-Tab trotzdem weiter)
  const tick = () => new Promise((r) => {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setTimeout(r, 0);
      }
    };
    requestAnimationFrame(go);
    setTimeout(go, 80);
  });

  const World = {
    SIZE, HALF, RW_MESH_W, N: 0, CELL: 0, airports, TOWNS, LAKES,
    heights: null,
    scene: null, weather: null,
    gates: [], gateMeshes: [],
    obstacles: [],
    flash: 0,
    airportMask,

    /** Welt aufbauen (in Schritten, damit der Ladebalken mitläuft) */
    async build(scene, renderer, progress) {
      this.scene = scene;
      this.renderer = renderer;
      const step = async (txt, pct, fn) => {
        progress(txt, pct);
        await tick();
        fn();
      };
      await step('Gelände wird geformt …', 5, () => this._buildHeights());
      await step('Orte und Straßen werden geplant …', 22, () => this._layout());
      await step('Landschaft wird bemalt …', 30, () => this._bake());
      await step('Gelände wird aufgebaut …', 55, () => { this._buildTerrain(); this._buildWater(); });
      await step('Himmel und Wolken …', 68, () => this._buildSky());
      await step('Flughäfen werden gebaut …', 76, () => this._buildAirports());
      await step('Wälder und Orte …', 86, () => { this._buildTrees(); this._buildTowns(); this._buildRoads(); });
      await step('Fast fertig …', 96, () => { this._buildRoute(); this.cloudTex = GFX.tex.smoke; });
      progress('Fertig', 100);
    },

    _buildHeights() {
      const CELL = (this.CELL = GFX.q.grid);
      const N = (this.N = Math.round(SIZE / CELL) + 1);
      const H = (this.heights = new Float32Array(N * N));
      for (let j = 0; j < N; j++) {
        const z = -HALF + j * CELL;
        for (let i = 0; i < N; i++) H[j * N + i] = terrainHeight(-HALF + i * CELL, z);
      }
    },

    /** Geländehöhe (exakt wie das gerenderte Dreiecksnetz) */
    heightAt(x, z) {
      const N = this.N, CELL = this.CELL;
      const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
      if (gx < 0 || gz < 0 || gx >= N - 1 || gz >= N - 1) return -60;
      const i = Math.floor(gx), j = Math.floor(gz);
      const fx = gx - i, fz = gz - j;
      const H = this.heights;
      const a = H[j * N + i], b = H[j * N + i + 1], c = H[(j + 1) * N + i], d = H[(j + 1) * N + i + 1];
      if (fx + fz <= 1) return a + (b - a) * fx + (c - a) * fz;
      return d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
    },

    slopeAt(x, z, e) {
      e = e || 60;
      return Math.hypot(this.heightAt(x + e, z) - this.heightAt(x - e, z), this.heightAt(x, z + e) - this.heightAt(x, z - e)) / (2 * e);
    },

    /** befestigte Flächen eines Flughafens (lokale Koordinaten: along, seitlich*side) */
    pavedAt(ap, along, lat) {
      if (Math.abs(along) <= ap.len / 2 + 60 && Math.abs(lat) <= RW_MESH_W / 2) return 'runway';
      const sl = lat * ap.side;
      if (sl > 30 && sl < 430 && Math.abs(along) < ap.len / 2) {
        if ((sl > 128 && sl < 152) || (sl >= 152 && Math.abs(along) < 260) ||
          (sl <= 128 && (Math.abs(Math.abs(along) - (ap.len / 2 - 40)) < 14 || Math.abs(along) < 14))) return 'paved';
      }
      return null;
    },

    /** Untergrund-Art an einer Position */
    surfaceAt(x, z) {
      for (const ap of airports) {
        const dx = x - ap.x, dz = z - ap.z;
        const along = dx * ap.fx + dz * ap.fz;
        const lat = dx * ap.rx + dz * ap.rz;
        const pv = this.pavedAt(ap, along, lat);
        if (pv) return { type: pv, ap, along, lat, slope: 0 };
        if (Math.abs(along) < ap.len / 2 + 900 && Math.abs(lat) < 700) return { type: 'grass', ap, along, lat, slope: 0 };
      }
      const h = this.heightAt(x, z);
      if (h < 0.2) return { type: 'water', slope: 0 };
      const slope = this.slopeAt(x, z, 40);
      const kind = this.kindAt ? this.kindAt(x, z) : 2;
      const type = kind === 3 ? 'forest' : kind >= 4 ? 'rock' : 'grass';
      return { type, slope };
    },

    /* --- Route & Tore --- */
    _buildRoute() {
      const A = airports[0], B = airports[1];
      const eB = B.ends[0];
      const g = [];
      const farA = { x: A.x + A.fx * A.len / 2, z: A.z + A.fz * A.len / 2 };
      const add = (x, z, alt, tag) => g.push({ x, z, y: alt, tag: tag || '' });
      add(farA.x + A.fx * 2200, farA.z + A.fz * 2200, A.elev + 330, 'climb');
      add(farA.x + A.fx * 4700, farA.z + A.fz * 4700, A.elev + 640, 'climb');
      add(farA.x + A.fx * 6900, farA.z + A.fz * 6900, 900, 'cruise');
      const P = { x: eB.thr.x - eB.fx * 13200, z: eB.thr.z - eB.fz * 13200 };
      const last = g[g.length - 1];
      add(lerp(last.x, P.x, 0.36), lerp(last.z, P.z, 0.36), 900, 'cruise');
      add(lerp(last.x, P.x, 0.7), lerp(last.z, P.z, 0.7), 900, 'cruise');
      add(P.x, P.z, B.elev + 13500 * GS_TAN + 30, 'turn');
      for (const d of [11000, 9000, 7000, 5000, 3500, 2200, 1200]) {
        add(eB.thr.x - eB.fx * d, eB.thr.z - eB.fz * d, B.elev + (d + 300) * GS_TAN, 'final');
      }
      for (let i = 0; i < g.length; i++) {
        const a = g[Math.max(0, i - 1)], b = g[Math.min(g.length - 1, i + 1)];
        let dx = b.x - a.x, dz = b.z - a.z;
        if (g[i].tag === 'final') {
          dx = eB.fx;
          dz = eB.fz;
        }
        const l = Math.hypot(dx, dz) || 1;
        g[i].dx = dx / l;
        g[i].dz = dz / l;
      }
      this.gates = g;
      this.dep = A.ends[0];
      this.dest = eB;
      const geo = new THREE.TorusGeometry(95, 4.5, 8, 40);
      this.gateMatNext = new THREE.MeshBasicMaterial({ color: 0x5dff7a, transparent: true, opacity: 0.95, fog: false, toneMapped: false });
      this.gateMatFar = new THREE.MeshBasicMaterial({ color: 0x38c8ff, transparent: true, opacity: 0.45, fog: false, toneMapped: false });
      this.gateMeshes = g.map((gt) => {
        const m = new THREE.Mesh(geo, this.gateMatFar);
        m.position.set(gt.x, gt.y, gt.z);
        m.lookAt(gt.x + gt.dx, gt.y, gt.z + gt.dz);
        m.visible = false;
        this.scene.add(m);
        return m;
      });
    },

    showGates(nextIdx, enabled) {
      for (let i = 0; i < this.gateMeshes.length; i++) {
        const m = this.gateMeshes[i];
        m.visible = enabled && i >= nextIdx && i < nextIdx + 3;
        m.material = i === nextIdx ? this.gateMatNext : this.gateMatFar;
      }
    },

    /** ILS-Daten zur am besten passenden Landebahn */
    ilsFor(pos, preferDest, hdg) {
      let best = null, bestScore = 1e12;
      for (const ap of airports) {
        for (const e of ap.ends) {
          if (hdg != null && Math.abs(U.wrapPi(e.hdg - hdg)) > 1.75) continue;
          const dx = pos.x - e.aim.x, dz = pos.z - e.aim.z;
          const dist = -(dx * e.fx + dz * e.fz);
          const lat = dx * e.rx + dz * e.rz;
          if (dist < -(ap.len - 250) || dist > 30000) continue;
          const locDeg = Math.atan2(lat, dist + ap.len) * DEG;
          if (Math.abs(locDeg) > 40) continue;
          let score = Math.abs(dist) + Math.abs(lat) * 2;
          if (e === preferDest) score -= 6000;
          if (score < bestScore) {
            bestScore = score;
            const hAbove = pos.y - FS.Aircraft.GEAR_H - ap.elev;
            const gsDeg = Math.atan2(hAbove, Math.max(dist, 1)) * DEG;
            best = { end: e, ap, dist, lat, loc: locDeg, gs: gsDeg - 3, gsValid: dist > 150, thrDist: dist - 300 };
          }
        }
      }
      return best;
    },

    obstacleHit(pos) {
      for (const o of this.obstacles) {
        const ap = o.ap;
        if (pos.y - ap.elev > o.h + 1) continue;
        const dx = pos.x - ap.x, dz = pos.z - ap.z;
        const lx = dx * ap.rx + dz * ap.rz;
        const lz = -(dx * ap.fx + dz * ap.fz);
        if (lx > o.x0 - 1 && lx < o.x1 + 1 && lz > o.z0 - 1 && lz < o.z1 + 1) return true;
      }
      // Häuser in den Orten (Raster, damit die Suche schnell bleibt)
      if (!this.bGrid) {
        this.bGrid = new Map();
        for (const b of this.buildings) {
          const k = Math.floor(b.x / 64) + ',' + Math.floor(b.z / 64);
          if (!this.bGrid.has(k)) this.bGrid.set(k, []);
          this.bGrid.get(k).push(b);
        }
      }
      const gx = Math.floor(pos.x / 64), gz = Math.floor(pos.z / 64);
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          for (const b of this.bGrid.get((gx + i) + ',' + (gz + j)) || []) {
            const dx = pos.x - b.x, dz = pos.z - b.z, ca = Math.cos(b.rot), sa = Math.sin(b.rot);
            if (Math.abs(dx * ca + dz * sa) > b.w / 2 + 1 || Math.abs(-dx * sa + dz * ca) > b.d / 2 + 1) continue;
            if (pos.y < this.heightAt(b.x, b.z) + b.h + (b.roofH || 0) * 0.7 + 1.5) return true;
          }
        }
      }
      return false;
    },

    /** pro Frame: Himmel mitführen, PAPI, Blitze, Wolken. Gibt Ereignisse zurück. */
    update(dt, camPos, acPos, ac) {
      const ev = {};
      GFX.ATMO.uTime.value += dt;
      this._updateSky(dt, camPos, ev);
      this._updateAirports(dt, acPos);
      this._updateScenery(camPos, dt);
      if (ac) this._updateLandingLight(ac);
      if (ac && this._updateShadow) this._updateShadow(ac);
      return ev;
    },
  };

  World.rawHeight = rawHeight;
  FS.World = World;
})();
