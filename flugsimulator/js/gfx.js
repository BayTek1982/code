/* Flugsimulator – Grafik-Grundlagen: Qualitätsstufen, Atmosphäre (Himmel + Dunst), erzeugte Texturen */
(function () {
  'use strict';
  const FS = window.FS;
  const U = FS.U;

  /* ---------- Qualitätsstufen ---------- */
  const QUAL = {
    high: { label: 'Hoch', grid: 100, macro: 4096, cls: 1024, trees: 34000, cloud: 1, dpr: 2, cockpitShadow: true, town: 1 },
    medium: { label: 'Mittel', grid: 100, macro: 2048, cls: 1024, trees: 15000, cloud: 0.6, dpr: 1.5, cockpitShadow: false, town: 0.8 },
    low: { label: 'Niedrig', grid: 200, macro: 2048, cls: 512, trees: 5000, cloud: 0.35, dpr: 1, cockpitShadow: false, town: 0.5 },
  };
  function pickQuality() {
    let q = 'auto';
    try {
      q = localStorage.getItem('flugsim_gfx') || 'auto';
    } catch (e) { /* egal */ }
    const chosen = q;
    if (!QUAL[q]) {
      const mobile = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      const mem = navigator.deviceMemory;
      q = mobile ? (mem && mem < 4 ? 'low' : 'medium') : 'high';
    }
    return { key: q, chosen: QUAL[chosen] ? chosen : 'auto' };
  }

  /* ---------- Atmosphäre: gemeinsame Werte für alle Materialien ---------- */
  const ATMO = {
    uSunDir: { value: new THREE.Vector3(0.45, 0.72, 0.35).normalize() },
    uSunCol: { value: new THREE.Color(1, 0.93, 0.8) },
    uZenith: { value: new THREE.Color(0.09, 0.24, 0.7) },
    uHorizon: { value: new THREE.Color(0.55, 0.7, 0.9) },
    uHazeSun: { value: new THREE.Color(0.5, 0.4, 0.25) },
    uGround: { value: new THREE.Color(0.3, 0.36, 0.4) },
    uFogDens: { value: 0.00006 },
    uFogH: { value: 1800 },
    uOvercast: { value: 0 },
    uTime: { value: 0 },
  };

  const GLSL_ATMO = `
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uHazeSun; uniform vec3 uGround;
uniform float uFogDens; uniform float uFogH; uniform float uOvercast; uniform float uTime;
// Himmelsfarbe in Blickrichtung d (linear, HDR)
vec3 atmoSky(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float h = max(d.y, 0.0);
  float t2 = pow(1.0 - h, 2.6);
  float t5 = pow(1.0 - h, 9.0);
  vec3 c = mix(uZenith, uHorizon, t2 * 0.7 + t5 * 0.3);
  c += uHazeSun * (pow(mu, 5.0) * (0.25 + 0.75 * t2));
  c += uSunCol * (pow(mu, 40.0) * 0.03 + pow(mu, 380.0) * 0.16) * (1.0 - uOvercast);
  if (d.y < 0.0) c = mix(c, uGround, smoothstep(0.0, -0.16, d.y));
  return c;
}
// Durchlässigkeit der Luft entlang des Sehstrahls (Dunst nimmt mit der Höhe ab)
float atmoTrans(vec3 ray) {
  float dist = length(ray);
  float k = clamp(ray.y / uFogH, -18.0, 18.0);
  float f = abs(k) < 0.001 ? 1.0 : (1.0 - exp(-k)) / k;
  return exp(-uFogDens * exp(-max(cameraPosition.y, 0.0) / uFogH) * f * dist);
}
vec3 atmoFog(vec3 col, vec3 ray) {
  float T = atmoTrans(ray);
  vec3 dir = ray / max(length(ray), 1.0);
  vec3 insc = atmoSky(normalize(vec3(dir.x, 0.035 + max(dir.y, 0.0) * 0.45, dir.z)));
  return mix(insc, col, T);
}
`;
  const GLSL_RAY = 'vec3(dot(viewMatrix[0].xyz, mvPosition.xyz), dot(viewMatrix[1].xyz, mvPosition.xyz), dot(viewMatrix[2].xyz, mvPosition.xyz))';

  /** Dunst in alle eingebauten Materialien einbauen (vor der Farbumrechnung, in HDR) */
  function installChunks() {
    const C = THREE.ShaderChunk;
    if (C._fsPatched) return;
    C._fsPatched = true;
    C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogRay;\n#endif';
    C.fog_vertex = '#ifdef USE_FOG\n vFogRay = ' + GLSL_RAY + ';\n#endif';
    C.fog_pars_fragment = '#ifdef USE_FOG\n varying vec3 vFogRay;\n' + GLSL_ATMO + '\n#endif';
    C.fog_fragment = '';
    C.tonemapping_fragment = '#ifdef USE_FOG\n #ifdef FOG_ADDITIVE\n  gl_FragColor.rgb *= atmoTrans(vFogRay);\n #else\n  gl_FragColor.rgb = atmoFog(gl_FragColor.rgb, vFogRay);\n #endif\n#endif\n' + C.tonemapping_fragment;
  }

  /** Material mit den Atmosphären-Werten versorgen; fn kann den Shader zusätzlich anpassen */
  function patch(mat, key, fn) {
    mat.onBeforeCompile = function (sh) {
      for (const k in ATMO) sh.uniforms[k] = ATMO[k];
      if (fn) fn(sh);
    };
    mat.customProgramCacheKey = function () {
      return 'fs-' + (key || 'atmo');
    };
    return mat;
  }
  const lambert = (p, key, fn) => patch(new THREE.MeshLambertMaterial(p), key, fn);
  const standard = (p, key, fn) => patch(new THREE.MeshStandardMaterial(p), key, fn);
  const basic = (p, key, fn) => patch(new THREE.MeshBasicMaterial(p), key, fn);

  /** Feine Oberflächenstruktur (Asphalt, Beton) über die Weltposition legen */
  function detailFn(scale, amount) {
    return function (sh) {
      sh.uniforms.tDetail = { value: GFX.tex.detail };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\n #ifdef USE_INSTANCING\n vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;\n #else\n vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n #endif');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nuniform sampler2D tDetail;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n {\n  float dd = length(vFogRay);\n  vec3 a = texture2D(tDetail, vWPos.xz / ' + scale.toFixed(1) + ').rgb;\n  vec3 b = texture2D(tDetail, vWPos.xz / ' + (scale * 9.3).toFixed(1) + ').rgb;\n' +
          '  float m = mix(1.0, 0.6 + 0.8 * (a.r * 0.5 + a.g * 0.5), (1.0 - smoothstep(30.0, 400.0, dd)) * ' + amount.toFixed(2) + ') * mix(1.0, 0.8 + 0.4 * b.g, ' + (amount * 0.7).toFixed(2) + ');\n  diffuseColor.rgb *= m;\n }');
    };
  }

  /* ---------- Kachelbares Rauschen ---------- */
  function tnoise(x, y, per, seed) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const x0 = ((ix % per) + per) % per, x1 = (x0 + 1) % per;
    const y0 = ((iy % per) + per) % per, y1 = (y0 + 1) % per;
    const a = U.hash2(x0 + seed, y0 - seed), b = U.hash2(x1 + seed, y0 - seed);
    const c = U.hash2(x0 + seed, y1 - seed), d = U.hash2(x1 + seed, y1 - seed);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  function tfbm(x, y, per, oct, seed) {
    let s = 0, amp = 0.5, norm = 0, f = 1;
    for (let o = 0; o < oct; o++) {
      s += amp * tnoise(x * f, y * f, per * f, seed + o * 131);
      norm += amp;
      amp *= 0.5;
      f *= 2;
    }
    return s / norm;
  }
  /** kachelbares Zellrauschen: 0 an Zellkernen, wächst nach außen */
  function tworley(x, y, per, seed) {
    const ix = Math.floor(x), iy = Math.floor(y);
    let best = 9;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const cx = ix + i, cy = iy + j;
        const wx = ((cx % per) + per) % per, wy = ((cy % per) + per) % per;
        const px = cx + U.hash2(wx + seed, wy + 7), py = cy + U.hash2(wx - 11, wy + seed);
        const d = (px - x) * (px - x) + (py - y) * (py - y);
        if (d < best) best = d;
      }
    }
    return Math.sqrt(best);
  }

  function dataTex(data, size, opt) {
    const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    t.wrapS = t.wrapT = (opt && opt.clamp) ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    if (opt && opt.aniso) t.anisotropy = opt.aniso;
    t.needsUpdate = true;
    return t;
  }

  function buildTextures(maxAniso) {
    const T = {};
    // Detail: R = feines Korn, G = wolkige Flecken, B = Baumkronen/Klumpen
    {
      const S = 512, d = new Uint8Array(S * S * 4);
      const rnd = U.rng(11);
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = (y * S + x) * 4;
          const fine = 0.55 * tfbm((x / S) * 96, (y / S) * 96, 96, 3, 3) + 0.45 * rnd();
          const cloudy = tfbm((x / S) * 6, (y / S) * 6, 6, 5, 19);
          const w = tworley((x / S) * 22, (y / S) * 22, 22, 5);
          const w2 = tworley((x / S) * 61, (y / S) * 61, 61, 23);
          const crown = U.clamp(1.15 - w * 1.25, 0, 1) * 0.75 + U.clamp(1.1 - w2 * 1.3, 0, 1) * 0.25;
          d[i] = U.clamp(fine * 255, 0, 255);
          d[i + 1] = U.clamp((0.5 + (cloudy - 0.5) * 2.1) * 255, 0, 255);
          d[i + 2] = U.clamp(crown * 255, 0, 255);
          d[i + 3] = 255;
        }
      }
      T.detail = dataTex(d, S, { aniso: maxAniso });
    }
    // Wellen: RG = Gefälle eines kachelbaren Rauschens, B = Höhe
    {
      const S = 256, d = new Uint8Array(S * S * 4), hgt = new Float32Array(S * S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) hgt[y * S + x] = tfbm((x / S) * 8, (y / S) * 8, 8, 5, 41);
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = (y * S + x) * 4;
          const gx = hgt[y * S + ((x + 1) % S)] - hgt[y * S + ((x + S - 1) % S)];
          const gy = hgt[((y + 1) % S) * S + x] - hgt[((y + S - 1) % S) * S + x];
          d[i] = U.clamp(128 + gx * 2600, 0, 255);
          d[i + 1] = U.clamp(128 + gy * 2600, 0, 255);
          d[i + 2] = U.clamp(hgt[y * S + x] * 255, 0, 255);
          d[i + 3] = 255;
        }
      }
      T.wave = dataTex(d, S, { aniso: Math.min(4, maxAniso) });
    }
    // Hohe Wolken: R = flockig, G = faserig (Cirrus)
    {
      const S = 512, d = new Uint8Array(S * S * 4);
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = (y * S + x) * 4;
          const a = tfbm((x / S) * 5, (y / S) * 5, 5, 6, 77);
          const wx = (x / S) * 3 + (tfbm((x / S) * 4, (y / S) * 4, 4, 3, 5) - 0.5) * 0.9;
          const b = tfbm(wx, (y / S) * 14, 1024, 5, 91) * 0.6 + tfbm((x / S) * 3, (y / S) * 12, 3, 4, 13) * 0.4;
          d[i] = U.clamp(a * 255, 0, 255);
          d[i + 1] = U.clamp(b * 255, 0, 255);
          d[i + 2] = 0;
          d[i + 3] = 255;
        }
      }
      // faserige Schicht an den Rändern sauber kacheln
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < 32; x++) {
          const t = x / 32, i0 = (y * S + x) * 4 + 1, i1 = (y * S + (S - 32 + x)) * 4 + 1;
          const m = (d[i0] + d[i1]) / 2;
          d[i0] = d[i0] * t + m * (1 - t);
          d[i1] = d[i1] * (1 - t) + m * t;
        }
      }
      T.cirrus = dataTex(d, S, {});
    }
    // Wolkenballen: 2x2 Varianten, R = Dichte, G = innere Schattierung
    {
      const S = 512, H = 256, d = new Uint8Array(S * S * 4);
      for (let v = 0; v < 4; v++) {
        const ox = (v % 2) * H, oy = Math.floor(v / 2) * H;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < H; x++) {
            const i = ((oy + y) * S + ox + x) * 4;
            const nx = (x / H) * 2 - 1, ny = (y / H) * 2 - 1;
            const r = Math.sqrt(nx * nx + ny * ny * 1.25);
            const n = tfbm((x / H) * 5 + v * 9, (y / H) * 5, 64, 5, 200 + v * 17);
            const n2 = tfbm((x / H) * 11, (y / H) * 11 + v * 5, 64, 3, 300 + v);
            const dens = U.smoothstep(0.0, 0.42, 1.02 - r - (1 - n) * 0.62) * (0.82 + 0.18 * n2);
            d[i] = U.clamp(dens * 255, 0, 255);
            d[i + 1] = U.clamp((0.25 + n * 0.75) * 255, 0, 255);
            d[i + 2] = 0;
            d[i + 3] = 255;
          }
        }
      }
      const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat);
      t.magFilter = THREE.LinearFilter;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true;
      t.needsUpdate = true;
      T.puff = t;
    }
    // Leuchtpunkt
    {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.18, 'rgba(255,255,255,0.95)');
      gr.addColorStop(0.45, 'rgba(255,255,255,0.28)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
      T.glow = new THREE.CanvasTexture(c);
      T.glow.colorSpace = THREE.SRGBColorSpace;
    }
    // weicher Rauch-/Dunstballen (für Rauch am Triebwerk)
    {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d');
      const rnd = U.rng(99);
      for (let i = 0; i < 16; i++) {
        const x = 64 + (rnd() - 0.5) * 60, y = 68 + (rnd() - 0.5) * 34, r = 16 + rnd() * 26;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(255,255,255,0.55)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 128, 128);
      }
      T.smoke = new THREE.CanvasTexture(c);
      T.smoke.colorSpace = THREE.SRGBColorSpace;
    }
    return T;
  }

  const GFX = {
    QUAL, ATMO, GLSL_ATMO, GLSL_RAY,
    q: QUAL.high, quality: 'high', chosen: 'auto',
    tex: {},
    init(renderer) {
      const pick = pickQuality();
      this.quality = pick.key;
      this.chosen = pick.chosen;
      this.q = QUAL[pick.key];
      this.maxAniso = renderer.capabilities.getMaxAnisotropy();
      this.maxTex = renderer.capabilities.maxTextureSize;
      installChunks();
      this.tex = buildTextures(this.maxAniso);
    },
    setQuality(q) {
      try {
        localStorage.setItem('flugsim_gfx', q);
      } catch (e) { /* egal */ }
    },
    patch, lambert, standard, basic, detailFn, tnoise, tfbm, tworley, dataTex,
  };
  FS.GFX = GFX;
})();
