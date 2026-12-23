/* Flugsimulator – Welt (Himmel): Himmelskuppel, Sonnenlicht, Wolken mit Schatten, Wetterlagen */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;
  const GFX = FS.GFX;
  const World = FS.World;
  const { clamp, smoothstep, RAD } = U;

  // Wetterlagen: Farben linear (HDR), Sonne als Richtung (Azimut = Kompassrichtung zur Sonne, Höhe über Horizont)
  const WX = {
    clear: {
      sunAz: 132, sunEl: 37, zen: [0.07, 0.19, 0.58], hor: [0.5, 0.66, 0.88], haze: [0.34, 0.26, 0.15], ground: [0.33, 0.41, 0.49],
      sunCol: [34, 31, 26.5], fog: 5.2e-5, fogH: 1700, overcast: 0, exposure: 0.8,
      sunLight: [1, 0.95, 0.86], sunInt: 3.5, hemiSky: [0.62, 0.76, 1], hemiGnd: [0.36, 0.34, 0.26], hemiInt: 1.15,
      clouds: 80, cBase: 1500, cR: [420, 1150], cLit: [1.15, 1.13, 1.1], cDark: [0.34, 0.38, 0.46], cirrus: 0.34, cirCol: [0.85, 0.89, 0.96],
      shadows: 1, waterAmb: 1, lights: 0.6, night: 0,
      windDir: 95, windSpd: 1.5, turb: 0.12, rain: 0, lightning: false,
    },
    cloudy: {
      sunAz: 238, sunEl: 27, zen: [0.085, 0.185, 0.5], hor: [0.56, 0.645, 0.76], haze: [0.36, 0.3, 0.2], ground: [0.37, 0.43, 0.48],
      sunCol: [27, 24, 19.5], fog: 9.5e-5, fogH: 1900, overcast: 0, exposure: 0.8,
      sunLight: [1, 0.93, 0.82], sunInt: 3.0, hemiSky: [0.72, 0.8, 0.95], hemiGnd: [0.36, 0.34, 0.27], hemiInt: 1.2,
      clouds: 170, cBase: 1250, cR: [500, 1500], cLit: [1.08, 1.05, 1.0], cDark: [0.3, 0.33, 0.39], cirrus: 0.58, cirCol: [0.8, 0.83, 0.88],
      shadows: 1, waterAmb: 0.9, lights: 0.8, night: 0,
      windDir: 60, windSpd: 5, turb: 0.7, rain: 0, lightning: false,
    },
    storm: {
      sunAz: 262, sunEl: 7, zen: [0.05, 0.062, 0.082], hor: [0.215, 0.232, 0.255], haze: [0.22, 0.12, 0.05], ground: [0.115, 0.125, 0.14],
      sunCol: [6, 3.6, 1.8], fog: 2.5e-4, fogH: 2600, overcast: 1, exposure: 1.1,
      sunLight: [0.78, 0.84, 1], sunInt: 0.5, hemiSky: [0.56, 0.62, 0.72], hemiGnd: [0.2, 0.2, 0.19], hemiInt: 0.95,
      clouds: 110, cBase: 1480, cR: [1100, 2300], cLit: [0.36, 0.385, 0.42], cDark: [0.105, 0.118, 0.138], cirrus: 1, cirCol: [0.18, 0.195, 0.22],
      shadows: 0, waterAmb: 0.4, lights: 1, night: 1,
      windDir: 75, windSpd: 10, turb: 2.0, rain: 1, lightning: true,
    },
  };

  const CLOUD_WORLD = 72000;

  Object.assign(World, {
    _buildSky() {
      const scene = this.scene;
      scene.fog = new THREE.FogExp2(0xffffff, 1e-6); // schaltet nur die Dunst-Berechnung der Materialien ein
      this.skyU = Object.assign({
        tCirrus: { value: GFX.tex.cirrus }, uCirAmt: { value: 0.3 }, uCirCol: { value: new THREE.Color(1, 1, 1) },
        uSunDisk: { value: 1 }, uFlash: { value: 0 },
      }, GFX.ATMO);
      this.skyMat = new THREE.ShaderMaterial({
        uniforms: this.skyU, side: THREE.BackSide, depthWrite: false, depthTest: false,
        vertexShader: 'varying vec3 vDir;\nvoid main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
        fragmentShader: `
varying vec3 vDir;
uniform sampler2D tCirrus; uniform float uCirAmt; uniform vec3 uCirCol; uniform float uSunDisk; uniform float uFlash;
` + GFX.GLSL_ATMO + `
void main() {
  vec3 d = normalize(vDir);
  vec3 c = atmoSky(d);
  float mu = dot(d, uSunDir);
  c += uSunCol * uSunDisk * smoothstep(0.99986, 0.99996, mu) * 6.0;
  if (d.y > -0.02) {
    float yy = max(d.y, 0.0);
    vec2 p = d.xz / (yy + 0.14);
    float a = texture2D(tCirrus, p * 0.085 + uTime * 0.0004).g;
    float b = texture2D(tCirrus, p * 0.21 - uTime * 0.0003).r;
    float n = a * 0.65 + b * 0.35;
    float cov = smoothstep(mix(0.6, 0.2, uCirAmt), mix(0.84, 0.6, uCirAmt), n) * smoothstep(0.0, 0.1, yy) * min(1.0, uCirAmt * 1.6);
    vec3 cc = uCirCol * (0.8 + 0.5 * pow(max(mu, 0.0), 3.0)) * mix(1.0, 0.5 + 1.0 * b, uOvercast);
    c = mix(c, cc, cov * mix(0.72, 0.97, uOvercast));
  }
  c *= 1.0 + uFlash * 3.0;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      });
      this.sky = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), this.skyMat);
      this.sky.renderOrder = -10;
      this.sky.frustumCulled = false;
      scene.add(this.sky);
      // kleine Szene nur mit dem Himmel: daraus entsteht die Spiegelung für Lack und Glas
      this.envScene = new THREE.Scene();
      this.envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), this.skyMat));
      this.pmrem = new THREE.PMREMGenerator(this.renderer);

      this.hemi = new THREE.HemisphereLight(0xffffff, 0x666655, 1);
      scene.add(this.hemi);
      this.sunLight = new THREE.DirectionalLight(0xffffff, 3);
      scene.add(this.sunLight, this.sunLight.target);
      if (GFX.q.cockpitShadow) {
        // echter Schattenwurf des Flugzeugs (auf sich selbst und auf den Boden) in der Außenansicht
        const L = this.sunLight, sh = L.shadow;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        L.castShadow = true;
        sh.mapSize.set(1536, 1536);
        sh.camera.left = sh.camera.bottom = -19;
        sh.camera.right = sh.camera.top = 19;
        sh.camera.near = 1;
        sh.camera.far = 2600;
        sh.bias = -0.00006;
        sh.normalBias = 0.06;
        this.realShadow = true;
      }
      this.sunDir = GFX.ATMO.uSunDir.value;

      // Wolken: viele weiche Ballen in einem einzigen Zeichenaufruf
      const MAXP = 4200;
      const geo = new THREE.InstancedBufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
      geo.setIndex([0, 1, 2, 0, 2, 3]);
      this.cA = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4);
      this.cB = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 3), 3);
      this.cA.setUsage(THREE.DynamicDrawUsage);
      this.cB.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('iA', this.cA);
      geo.setAttribute('iB', this.cB);
      geo.instanceCount = 0;
      this.cloudU2 = Object.assign({ tPuff: { value: GFX.tex.puff }, uLit: { value: new THREE.Color() }, uDark: { value: new THREE.Color() } }, GFX.ATMO);
      const cmat = new THREE.ShaderMaterial({
        uniforms: this.cloudU2, transparent: true, depthWrite: false,
        vertexShader: `
attribute vec4 iA; attribute vec3 iB;
varying vec2 vUv; varying float vShade; varying float vFade; varying vec3 vRay;
void main() {
  vec4 mvPosition = viewMatrix * vec4(iA.xyz, 1.0);
  float c = cos(iB.x), s = sin(iB.x);
  mvPosition.xy += vec2(c * position.x - s * position.y, s * position.x + c * position.y) * iA.w;
  vRay = ` + GFX.GLSL_RAY + `;
  vFade = smoothstep(90.0, 600.0, -mvPosition.z);
  vShade = iB.y;
  vUv = (uv + vec2(mod(iB.z, 2.0), floor(iB.z / 2.0))) * 0.5;
  gl_Position = projectionMatrix * mvPosition;
}`,
        fragmentShader: `
varying vec2 vUv; varying float vShade; varying float vFade; varying vec3 vRay;
uniform sampler2D tPuff; uniform vec3 uLit; uniform vec3 uDark;
` + GFX.GLSL_ATMO + `
void main() {
  vec4 t = texture2D(tPuff, vUv);
  float a = t.r * vFade;
  if (a < 0.004) discard;
  float sh = clamp(vShade + (t.g - 0.55) * 0.55, 0.0, 1.0);
  vec3 col = mix(uDark, uLit, sh * sh * (3.0 - 2.0 * sh));
  float mu = max(dot(normalize(vRay), uSunDir), 0.0);
  col += uSunCol * (pow(mu, 10.0) * 0.012 * (1.0 - t.r * 0.7)) * (1.0 - uOvercast);
  col = atmoFog(col, vRay);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      });
      this.cloudMesh = new THREE.Mesh(geo, cmat);
      this.cloudMesh.frustumCulled = false;
      this.cloudMesh.renderOrder = 5;
      scene.add(this.cloudMesh);
      this.cloudPuffs = [];
      this.clouds = [];
      this.cloudSortT = 0;
      // Schattenkarte der Wolken
      this.cloudCanvas = document.createElement('canvas');
      this.cloudCanvas.width = this.cloudCanvas.height = 512;
      const ct = new THREE.CanvasTexture(this.cloudCanvas);
      ct.flipY = false;
      ct.generateMipmaps = false;
      ct.minFilter = ct.magFilter = THREE.LinearFilter;
      this.cloudU.tCloudMap.value = ct;
      this.cloudU.uCloudWorld.value = CLOUD_WORLD;
    },

    _makeClouds(W) {
      const rnd = U.rng(700 + W.clouds);
      const count = Math.round(W.clouds * (0.4 + 0.6 * GFX.q.cloud));
      const puffs = (this.cloudPuffs = []);
      const clouds = (this.clouds = []);
      const sd = this.sunDir;
      const sl = Math.hypot(sd.x, sd.z) || 1;
      let guard = 0;
      while (clouds.length < count && guard++ < count * 40) {
        const ang = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 33000;
        const x = Math.cos(ang) * rr, z = Math.sin(ang) * rr;
        const cov = U.fbm(x / 9000 + 31, z / 9000 + 17, 3);
        if (cov < 0.4 + rnd() * 0.18 && !W.overcast) continue;
        const r = W.cR[0] + Math.pow(rnd(), 1.6) * (W.cR[1] - W.cR[0]) * (0.6 + cov * 0.8);
        const base = W.cBase + (rnd() - 0.5) * 160;
        const hr = r * (W.overcast ? 0.42 : 0.62);
        clouds.push({ x, z, y: base + hr * 0.45, r, hr: hr * 0.6, base });
        const n = Math.min(26, Math.round((7 + r / 85) * (0.55 + 0.45 * GFX.q.cloud)));
        // flacher, dunkler Boden
        for (let k = 0; k < 3; k++) {
          const a = rnd() * 6.28, q = rnd() * r * 0.45;
          puffs.push([x + Math.cos(a) * q, base + r * 0.1, z + Math.sin(a) * q, r * (0.62 + rnd() * 0.25), rnd() * 6.28, 0.12 + rnd() * 0.12, Math.floor(rnd() * 4)]);
        }
        for (let k = 0; k < n; k++) {
          const a = rnd() * 6.28, q = Math.sqrt(rnd()) * r * 0.85;
          const hf = Math.pow(rnd(), 1.5) * (1 - (q / r) * (q / r) * 0.75);
          const ox = Math.cos(a) * q, oz = Math.sin(a) * q;
          const sunSide = ((ox * sd.x + oz * sd.z) / (sl * r)) * 0.28;
          const size = r * (0.36 + rnd() * 0.3) * (1 - hf * 0.42);
          puffs.push([x + ox, base + size * 0.35 + hf * hr, z + oz, size, rnd() * 6.28, clamp(0.34 + hf * 0.75 + sunSide + (rnd() - 0.5) * 0.12, 0, 1), Math.floor(rnd() * 4)]);
        }
      }
      const maxP = this.cA.count;
      if (puffs.length > maxP) puffs.length = maxP;
      this.cloudOrder = new Uint32Array(puffs.length);
      this.cloudDist = new Float32Array(puffs.length);
      for (let i = 0; i < puffs.length; i++) this.cloudOrder[i] = i;
      this.cloudMesh.geometry.instanceCount = puffs.length;
      this.cloudSortT = 0;
      this._sortClouds(this.sky.position);
      // Schattenkarte
      const cv = this.cloudCanvas, g = cv.getContext('2d'), S = cv.width / CLOUD_WORLD;
      g.fillStyle = '#000';
      g.fillRect(0, 0, cv.width, cv.height);
      if (W.shadows) {
        g.globalCompositeOperation = 'lighter';
        for (const c of clouds) {
          const px = (c.x + CLOUD_WORLD / 2) * S, pz = (c.z + CLOUD_WORLD / 2) * S, pr = Math.max(2, c.r * 1.05 * S);
          const gr = g.createRadialGradient(px, pz, 0, px, pz, pr);
          gr.addColorStop(0, 'rgba(255,255,255,0.95)');
          gr.addColorStop(0.55, 'rgba(255,255,255,0.7)');
          gr.addColorStop(1, 'rgba(255,255,255,0)');
          g.fillStyle = gr;
          g.fillRect(px - pr, pz - pr, pr * 2, pr * 2);
        }
        g.globalCompositeOperation = 'source-over';
      }
      this.cloudU.tCloudMap.value.needsUpdate = true;
      this.cloudU.uCloudAmt.value = W.shadows;
      const k = W.cBase / Math.max(0.12, sd.y);
      this.cloudU.uCloudOff.value.set(sd.x * k, sd.z * k);
    },

    _sortClouds(cam) {
      const P = this.cloudPuffs, n = P.length, ord = this.cloudOrder, dist = this.cloudDist;
      for (let i = 0; i < n; i++) {
        const p = P[i];
        dist[i] = (p[0] - cam.x) * (p[0] - cam.x) + (p[1] - cam.y) * (p[1] - cam.y) + (p[2] - cam.z) * (p[2] - cam.z);
      }
      Array.prototype.sort.call(ord, (a, b) => dist[b] - dist[a]);
      const A = this.cA.array, B = this.cB.array;
      for (let i = 0; i < n; i++) {
        const p = P[ord[i]];
        A[i * 4] = p[0]; A[i * 4 + 1] = p[1]; A[i * 4 + 2] = p[2]; A[i * 4 + 3] = p[3];
        B[i * 3] = p[4]; B[i * 3 + 1] = p[5]; B[i * 3 + 2] = p[6];
      }
      this.cA.needsUpdate = true;
      this.cB.needsUpdate = true;
    },

    /* --- Wetter --- */
    setWeather(name) {
      const W = WX[name] || WX.clear;
      this.weather = W;
      W.name = name;
      const A = GFX.ATMO;
      const az = W.sunAz * RAD, el = W.sunEl * RAD;
      A.uSunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
      A.uSunCol.value.setRGB(W.sunCol[0], W.sunCol[1], W.sunCol[2]);
      A.uZenith.value.setRGB(W.zen[0], W.zen[1], W.zen[2]);
      A.uHorizon.value.setRGB(W.hor[0], W.hor[1], W.hor[2]);
      A.uHazeSun.value.setRGB(W.haze[0], W.haze[1], W.haze[2]);
      A.uGround.value.setRGB(W.ground[0], W.ground[1], W.ground[2]);
      A.uFogDens.value = this.baseFog = W.fog;
      A.uFogH.value = W.fogH;
      A.uOvercast.value = W.overcast;
      this.skyU.uCirAmt.value = W.cirrus;
      this.skyU.uCirCol.value.setRGB(W.cirCol[0], W.cirCol[1], W.cirCol[2]);
      this.skyU.uSunDisk.value = W.overcast ? 0 : 1;
      this.cloudU2.uLit.value.setRGB(W.cLit[0], W.cLit[1], W.cLit[2]);
      this.cloudU2.uDark.value.setRGB(W.cDark[0], W.cDark[1], W.cDark[2]);
      this.sunLight.position.copy(A.uSunDir.value);
      this.sunLight.color.setRGB(W.sunLight[0], W.sunLight[1], W.sunLight[2]);
      this.sunLight.intensity = W.sunInt;
      this.hemi.color.setRGB(W.hemiSky[0], W.hemiSky[1], W.hemiSky[2]);
      this.hemi.groundColor.setRGB(W.hemiGnd[0], W.hemiGnd[1], W.hemiGnd[2]);
      this.hemi.intensity = this.baseHemi = W.hemiInt;
      this.renderer.toneMappingExposure = W.exposure;
      this.waterMat.uniforms.uAmb.value = W.waterAmb;
      this.waterMat.uniforms.uSunLight.value.setRGB(W.sunLight[0], W.sunLight[1], W.sunLight[2]).multiplyScalar(W.sunInt / 3.4);
      this._makeClouds(W);
      // Spiegelung (Himmel) neu berechnen
      if (this.envRT) this.envRT.dispose();
      this.skyU.uFlash.value = 0;
      this.envRT = this.pmrem.fromScene(this.envScene, 0, 1, 500);
      this.envMap = this.envRT.texture;
      this.scene.environment = this.envMap;
      if (this._weatherScenery) this._weatherScenery(W);
      // Windvektor (Luftbewegung), Wind kommt AUS windDir
      const wd = W.windDir * RAD;
      this.wind = new THREE.Vector3(-Math.sin(wd) * W.windSpd, 0, Math.cos(wd) * W.windSpd);
      this.lightningT = 5 + Math.random() * 6;
      this.flash = 0;
      this.inCloud = 0;
    },

    _updateSky(dt, camPos, ev) {
      this.sky.position.copy(camPos);
      this.sky.scale.setScalar(80);
      this.water.position.x = Math.round(camPos.x / 2500) * 2500;
      this.water.position.z = Math.round(camPos.z / 2500) * 2500;
      // Wolken ab und zu neu sortieren (von hinten nach vorn)
      this.cloudSortT -= dt;
      if (this.cloudSortT <= 0 && this.cloudPuffs.length) {
        this.cloudSortT = 0.6;
        this._sortClouds(camPos);
      }
      // in einer Wolke? -> dichter Dunst
      let inC = 0;
      for (const c of this.clouds) {
        const dx = (camPos.x - c.x) / c.r, dy = (camPos.y - c.y) / c.hr, dz = (camPos.z - c.z) / c.r;
        const q = dx * dx + dy * dy + dz * dz;
        if (q < 1) inC = Math.max(inC, 1 - smoothstep(0.45, 1, Math.sqrt(q)));
      }
      this.inCloud += (inC - this.inCloud) * Math.min(1, dt * 2.5 + 0.02);
      GFX.ATMO.uFogDens.value = this.baseFog + this.inCloud * 0.011;
      // Blitze
      if (this.weather && this.weather.lightning) {
        this.lightningT -= dt;
        if (this.lightningT <= 0) {
          this.lightningT = 7 + Math.random() * 12;
          this.flash = 1;
          ev.lightning = 0.6 + Math.random() * 2.2; // Donner-Verzögerung
        }
      }
      if (this.flash > 0) {
        this.flash = Math.max(0, this.flash - dt * 3.2);
        const f = this.flash * (0.6 + 0.4 * Math.sin(this.flash * 40));
        this.hemi.intensity = this.baseHemi + f * 5;
        this.skyU.uFlash.value = f;
      } else if (this.skyU.uFlash.value !== 0) {
        this.hemi.intensity = this.baseHemi;
        this.skyU.uFlash.value = 0;
      }
    },
  });
  World.WX = WX;
})();
