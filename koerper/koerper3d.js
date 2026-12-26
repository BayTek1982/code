// 3D-Bühne. Mann: Einzelteile (modelle/mann, je Schicht nachgeladen). Frau: dieselben Teile, mit modelle/frau-feld.bin auf ihren Körper verformt, dazu modelle/frau-organe.glb.
// Jedes Einzelteil ("Struktur") hat einen Eintrag [schlüssel, schicht, seite, name, latein, lexikon-id].
import * as T from './lib/three.paket.js';

export const SCHICHTEN = ['skin', 'muscles', 'skeleton', 'organs', 'vessels', 'nerves'];
const GROB = { skin: '#d9a88c', muscles: '#a8403a', skeleton: '#e6dcc4', organs: '#b8655c', vessels: '#b3272c', nerves: '#e8c65a' };
const FEIN = [[/^lung|_lung$/, '#cf8f88'], [/^liver/, '#7d3127'], [/^gallbladder|bile_duct/, '#5f8a3c'], [/^stomach/, '#c98579'], [/^spleen/, '#6b2a3d'], [/pancrea/, '#d9a86c'],
  [/heart|atrium|ventricle$/, '#a32a2c'], [/kidney|renal_(cort|pyr|col|pap)/, '#8a3a32'], [/small_int|jejunum|duodenum/, '#d89a86'], [/colon|appendix/, '#b9776a'], [/bladder|ureter|renal_pelvis|calic/, '#d9b26a'],
  [/trachea|bronch|cartilage|larynx/, '#d8cdb8'], [/thyroid_gland/, '#a8483f'], [/^eye|sclera/, '#f1ece4'], [/^teeth/, '#f4efe2'], [/^brain|cerebell|gyrus|gyri|lobule|sulcus/, '#d6a8a0'], [/ovary|uterus|fallop|vagina|breast/, '#d58f88'],
  [/vein|vena|sinus$|venous/, '#3b5f9e'], [/artery|arteries|aort|carotid/, '#b3272c']];
const HAUT = '#c98f70';
const HERZ_DATEI = /arterial_system|pulmonary_veins/;
const NUR_MANN = /testic|prostat|seminal|deferens|ejaculat|^urethra$|scrot|penis|spermat|cremaster/;
// Verformung Mann → Frau: Verschiebung in Zehntel-Millimetern auf einem Gitter (39 × 93 × 24, Abstand 2 cm)
function verschieb(f, x, y, z, o) {
  const gx = Math.min(37.999, Math.max(0, (x + .38) / .02)), gy = Math.min(91.999, Math.max(0, (y + .06) / .02)), gz = Math.min(22.999, Math.max(0, (z + .18) / .02));
  const i = gx | 0, j = gy | 0, k = gz | 0, a = gx - i, b = gy - j, c = gz - k, n = ((i * 93 + j) * 24 + k) * 3; o[0] = x; o[1] = y; o[2] = z;
  for (let m = 0; m < 8; m++) { const w = (m & 4 ? a : 1 - a) * (m & 2 ? b : 1 - b) * (m & 1 ? c : 1 - c) * 1e-4, q = n + ((m & 4 ? 93 * 24 : 0) + (m & 2 ? 24 : 0) + (m & 1)) * 3; o[0] += w * f[q]; o[1] += w * f[q + 1]; o[2] += w * f[q + 2]; }
}
const lin = h => { const c = new T.Color(h); return [c.r, c.g, c.b]; };

export function buehne(el, { tippen, fortschritt } = {}) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .92;
  const szene = new T.Scene(), kamera = new T.PerspectiveCamera(28, 1, .02, 30);
  const pm = new T.PMREMGenerator(r); szene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; szene.environmentIntensity = .34;
  const licht = new T.DirectionalLight(0xffeedd, 2), kante = new T.DirectionalLight(0x86ccff, 1.8), fuell = new T.DirectionalLight(0xffffff, .5);
  szene.add(kamera); kamera.add(licht, kante, fuell); licht.position.set(1.4, 1.6, .6); kante.position.set(-2, 1.2, -4.5); fuell.position.set(-1.5, 0, 1);
  for (const l of [licht, kante, fuell]) { l.target.position.set(0, 0, -3); kamera.add(l.target); }
  const st = new T.OrbitControls(kamera, r.domElement);
  Object.assign(st, { enableDamping: true, dampingFactor: .09, minDistance: .16, maxDistance: 7, screenSpacePanning: true });
  r.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none';
  r.domElement.setAttribute('role', 'img');
  r.domElement.setAttribute('aria-label', '3D-Körper. Ziehen dreht, zwei Finger zoomen, Tippen wählt aus.');
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lader = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
  const koerper = {};               // mann | frau → {strukturen, netz, schichten:{name:Promise}, gruppe, boxen, zust}
  let akt = null, schicht = 'skin', gewaehlt = [], schmerz = false, schmutz = 4, flug = null, dreh = 0, ladeNr = 0;
  const neu = () => { schmutz = 4; };

  // ---- Person von außen: Körper mit den Fotos (vorn und hinten) als Haut ----
  const leute = {}; let person = null;
  const sicht = () => { for (const k of Object.values(koerper)) k.gruppe.visible = k === akt && !!k.da && !person; for (const [n, p] of Object.entries(leute)) if (p.mesh) p.mesh.visible = n === person; neu(); };
  function holePerson(name) {
    return (leute[name] ??= { laedt: (async () => {
      const bild = async s => { const t = await new T.TextureLoader().loadAsync(`person/person-${name}-${s}.webp`); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 8; return t; };
      const [g, vorn, hinten, augen] = await Promise.all([lader.loadAsync(`person/person-${name}.glb`), bild('vorn'), bild('hinten'), bild('augen')]);
      const m = new T.ShaderMaterial({ side: T.DoubleSide, toneMapped: false, uniforms: { vorn: { value: vorn }, hinten: { value: hinten }, augen: { value: augen }, oben: { value: name === 'mann' ? 188 : 238 } },
        vertexShader: 'attribute vec2 uv1; varying vec2 a, b; varying vec3 n, w, o, q; void main(){ q = normalize(normalMatrix * vec3(0., .1, 1.)); o = (modelMatrix * vec4(position, 1.)).xyz; a = uv; b = uv1; n = normal; w = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: 'uniform sampler2D vorn, hinten, augen; uniform float oben; varying vec2 a, b; varying vec3 n, w, o, q; void main(){ float k = mix(smoothstep(-.22, .22, normalize(n).z), smoothstep(-.05, -.02, o.z), smoothstep(1.43, 1.47, o.y)); /* am Kopf Übergang erst hinter den Ohren */ vec2 e = (a * vec2(1200., 2700.) - vec2(500., oben)) / vec2(200., 60.), r = min(e, 1. - e); float au = smoothstep(0., .12, r.x) * smoothstep(0., .2, r.y); vec3 f = mix(texture2D(vorn, a).rgb, texture2D(augen, clamp(e, 0., 1.)).rgb, au); vec3 c = mix(texture2D(hinten, b).rgb, f, k); float l = .72 + .34 * max(0., dot(normalize(w), normalize(vec3(.25, .45, .85)))); l = mix(l, .72 + .34 * max(0., dot(q, normalize(vec3(.25, .45, .85)))), au * k); gl_FragColor = vec4(c * l, 1.);\n#include <colorspace_fragment>\n}' });
      g.scene.updateMatrixWorld(true); let mesh; g.scene.traverse(o => { if (o.isMesh) mesh = o; }); mesh.material = m; g.scene.traverse(o => { if (o !== mesh) o.visible = true; }); mesh.visible = false; szene.add(g.scene); leute[name].mesh = mesh;
    })().catch(e => { delete leute[name]; throw e; }) }).laedt;
  }
  async function zeigePerson(name) { await holePerson(name); person = name; flug = null; sicht(); }

  // ---- Laden ----
  async function hole(url, bytes, melde) {
    const a = await fetch(url); if (!a.ok) throw new Error(url + ': ' + a.status);
    if (!a.body) return a.arrayBuffer();
    const l = a.body.getReader(), st = []; for (;;) { const { done, value } = await l.read(); if (done) break; st.push(value); melde?.(value.length); }
    return new Blob(st).arrayBuffer();
  }
  async function kopf(name) {
    if (koerper[name]) return koerper[name];
    const k = { name, gruppe: new T.Group(), schichten: {}, meshes: [], boxen: [] };
    const d = await (await fetch('modelle/mann/index.json')).json(); Object.assign(k, { strukturen: d.strukturen, netz: d.netz, dateien: d.dateien, farben: d.farben });
    if (name === 'frau') {
      const [namen, feld] = await Promise.all([fetch('modelle/frau-namen.json').then(a => a.json()), hole('modelle/frau-feld.bin')]);
      k.feld = new Int16Array(feld); const weg = d.strukturen.map(x => NUR_MANN.test(x[0]));
      k.strukturen = d.strukturen.map((x, i) => weg[i] ? ['', x[1], '', '', '', ''] : x); k.netz = d.netz.map(i => i < 0 || weg[i] ? -1 : i); k.eigen = {};
      for (const key of ['breast_l', 'breast_r', 'uterus', 'ovary_l', 'ovary_r', 'fallopian_tubes', 'vagina', 'thymus']) { const roh = key.replace(/_[lr]$/, ''), nam = namen[roh] || [roh, '']; k.eigen[key] = k.strukturen.push([roh, 'organs', /_([lr])$/.exec(key)?.[1] || '', nam[0], '', nam[1], 1]) - 1; }
      k.dateien = { ...d.dateien, skin: [['../../person/person-frau.glb', 632024]], organs: [...d.dateien.organs, ['../frau-organe.glb', 786044]] };
    }
    return koerper[name] ??= k;
  }
  function zustandTextur(k) {
    const n = k.strukturen.length, h = Math.max(1, Math.ceil(n / 64)); k.zust = new Uint8Array(64 * h * 4);
    k.tex = new T.DataTexture(k.zust, 64, h); k.tex.needsUpdate = true; k.uni = { zust: { value: k.tex }, zh: { value: h }, glut: { value: new T.Color('#ff3b30') } };
  }
  function material(k, glas, haut) {
    const m = glas ? new T.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .5 }) : new T.MeshPhysicalMaterial({ roughness: haut ? .55 : .46, sheen: haut ? .2 : 0, sheenColor: new T.Color('#ffb199'), clearcoat: haut ? 0 : .12, clearcoatRoughness: .45 });
    m.vertexColors = true; m.side = haut && !glas ? T.FrontSide : glas ? T.FrontSide : T.DoubleSide; if (glas) m.userData.dichte = { value: .4 };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, k.uni); if (glas) s.uniforms.dichte = m.userData.dichte;
      s.vertexShader = 'attribute float strukt; uniform sampler2D zust; uniform float zh; varying float vWahl; varying vec3 vOrt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vOrt=(modelMatrix*vec4(position,1.)).xyz; vWahl=texture2D(zust,vec2((mod(strukt,64.)+.5)/64.,(floor(strukt/64.)+.5)/zh)).r;');
      s.fragmentShader = 'uniform vec3 glut; varying float vWahl; varying vec3 vOrt;' + (glas ? 'uniform float dichte;' : '') + '\n' + s.fragmentShader;
      if (glas) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `if(vWahl>.5) discard; float rand=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.7); diffuseColor.a=dichte*mix(.10,1.,rand);\n#include <opaque_fragment>`);
      else s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `if(wahlAn>.5){ if(vWahl<.5) discard; diffuseColor.rgb=mix(diffuseColor.rgb,glut,.72); totalEmissiveRadiance+=glut*(.10+.35*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.)); }`).replace('uniform vec3 glut;', 'uniform vec3 glut; uniform float wahlAn;');
      if (!glas) s.uniforms.wahlAn = k.wahlAn;
      if (haut && !glas) s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + STOFF[k.name]);
    };
    m.customProgramCacheKey = () => [k.name, glas, haut].join();
    return m;
  }
  // Neutrale Unterwäsche: Stofffarbe nach Lage am Körper
  const STOFF = {
    mann: 'if(vOrt.y>1.617+.42*vOrt.z){ float h=fract(sin(dot(floor(vec2(vOrt.x*900.,vOrt.z*900.)),vec2(12.9,78.2)))*43758.5); float k=smoothstep(0.,.008,vOrt.y-1.617-.42*vOrt.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.024,.013,.009)*(.7+.6*h),k); roughnessFactor=.8; } if(abs(vOrt.x)<(vOrt.y>.9?.18:.205) && vOrt.y<.985 && vOrt.y>.69){ float n=fract(sin(dot(floor(vOrt.xy*1400.),vec2(12.9,78.2)))*43758.5); diffuseColor.rgb=(vOrt.y>.962?vec3(.055,.065,.08):vec3(.035,.045,.06))*(.9+.2*n); roughnessFactor=.92; }',
    frau: 'if(vOrt.y>1.53+.65*vOrt.z){ float h=fract(sin(dot(floor(vec2(vOrt.x*900.,vOrt.z*900.)),vec2(12.9,78.2)))*43758.5); float k=smoothstep(0.,.008,vOrt.y-1.53-.65*vOrt.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.02,.011)*(.7+.6*h),k); roughnessFactor=.8; } if((abs(vOrt.x)<mix(.2,.168,smoothstep(.8,.87,vOrt.y)) && vOrt.y<.93 && vOrt.y>.75)||(abs(vOrt.x)<.143 && vOrt.y<1.262 && vOrt.y>1.105)){ float n=fract(sin(dot(floor(vOrt.xy*1400.),vec2(12.9,78.2)))*43758.5); diffuseColor.rgb=vec3(.035,.045,.06)*(.9+.2*n); roughnessFactor=.92; }' };

  const v = new T.Vector3(), nm = new T.Matrix3();
  const p1 = [0, 0, 0], p2 = [0, 0, 0], p3 = [0, 0, 0], p4 = [0, 0, 0];
  function einbauen(k, s, mesh, zuordnung, fertig) { // fertig: schon in Form, nicht verformen
    const feld = !fertig && s !== 'skin' && k.feld;
    // zuordnung(vertexIndex) → [Struktur, Farbe] ; -1 = weglassen
    mesh.updateWorldMatrix(true, false); const g0 = mesh.geometry, p0 = g0.attributes.position, n0 = g0.attributes.normal, n = p0.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), far = new Float32Array(n * 3), str = new Float32Array(n);
    nm.getNormalMatrix(mesh.matrixWorld);
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(p0, i).applyMatrix4(mesh.matrixWorld); const [sn, f] = zuordnung(i); str[i] = sn;
      if (s === 'skin') glaette(k.name, v); const x0 = v.x, y0 = v.y, z0 = v.z; if (feld && sn >= 0) { verschieb(feld, x0, y0, z0, p1); v.set(p1[0], p1[1], p1[2]); }
      v.toArray(pos, i * 3); far.set(f, i * 3);
      if (sn >= 0) { const b = k.boxen[sn] ||= [9, 9, 9, -9, -9, -9]; if (v.x < b[0]) b[0] = v.x; if (v.y < b[1]) b[1] = v.y; if (v.z < b[2]) b[2] = v.z; if (v.x > b[3]) b[3] = v.x; if (v.y > b[4]) b[4] = v.y; if (v.z > b[5]) b[5] = v.z; }
      v.fromBufferAttribute(n0, i).applyMatrix3(nm).normalize();
      if (feld && sn >= 0) { // Normale mitdrehen: n' = (a × b) mit den Bildern zweier Tangenten
        const h = .008, ux = Math.abs(v.y) < .9 ? v.z : 0, uy = Math.abs(v.y) < .9 ? 0 : -v.z, uz = Math.abs(v.y) < .9 ? -v.x : v.y, ul = h / Math.hypot(ux, uy, uz), a = ux * ul, b = uy * ul, c = uz * ul, d = v.y * c - v.z * b, e = v.z * a - v.x * c, f = v.x * b - v.y * a;
        verschieb(feld, x0 + a, y0 + b, z0 + c, p1); verschieb(feld, x0 - a, y0 - b, z0 - c, p2); verschieb(feld, x0 + d, y0 + e, z0 + f, p3); verschieb(feld, x0 - d, y0 - e, z0 - f, p4);
        const q = p1[0] - p2[0], r = p1[1] - p2[1], w = p1[2] - p2[2], l = p3[0] - p4[0], m = p3[1] - p4[1], o = p3[2] - p4[2]; v.set(r * o - w * m, w * l - q * o, q * m - r * l).normalize();
      }
      v.toArray(nor, i * 3);
    }
    const alt = g0.index.array, ix = new Uint32Array(alt.length); let c = 0;
    for (let i = 0; i < alt.length; i += 3) if (str[alt[i]] >= 0) { ix[c++] = alt[i]; ix[c++] = alt[i + 1]; ix[c++] = alt[i + 2]; }
    if (!c) return;
    const g = new T.BufferGeometry(); g.setIndex(new T.BufferAttribute(ix.slice(0, c), 1));
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(far, 3)); g.setAttribute('strukt', new T.BufferAttribute(str, 1));
    if (s === 'skin' && k.name === 'mann' && !/haare/.test(mesh.name + mesh.parent?.name)) stoffGlatt(g, k.name);
    g0.dispose();
    const fest = new T.Mesh(g, k.mat[s === 'skin' ? 'haut' : 'fest']), glas = new T.Mesh(g, k.mat['glas_' + s]); glas.renderOrder = s === 'skin' ? 5 : 3;
    fest.userData.s = glas.userData.s = s; k.gruppe.add(fest, glas); k.meshes.push({ s, fest, glas });
  }
  // Vorderseite im Schritt flach ziehen, damit die Kleidung glatt sitzt
  function glaette(name, p) { if (name === 'mann' && Math.abs(p.x) < .085 && p.y > .70 && p.y < .95 && p.z > 0) { const t = Math.min(1, Math.max(0, (p.y - .74) / .2)), g = .062 + .052 * t; if (p.z > g) p.z = g + (p.z - g) * .05; } }
  // Stoff glatt spannen: Punkte im Kleidungsbereich mitteln (Laplace), danach dort die Normalen neu rechnen
  const IM_STOFF = { mann: (x, y, z) => Math.abs(x) < .2 && y > .672 && y < .975 ? 1 : 0, frau: (x, y, z) => (Math.abs(x) < .17 && y > .74 && y < .92) || (Math.abs(x) < .135 && y > 1.095 && y < 1.255 && z > -.02) ? 1 : 0 };
  function stoffGlatt(g, name) {
    const p = g.attributes.position, ix = g.index.array, n = p.count, drin = IM_STOFF[name], id = new Int32Array(n), karte = new Map(), rep = [];
    for (let i = 0; i < n; i++) { const s = Math.round(p.getX(i) * 2e4) + '_' + Math.round(p.getY(i) * 2e4) + '_' + Math.round(p.getZ(i) * 2e4); let k = karte.get(s); if (k === undefined) { karte.set(s, k = rep.length); rep.push(i); } id[i] = k; }
    const m = rep.length, pos = new Float32Array(m * 3), an = new Uint8Array(m), nb = Array.from({ length: m }); rep.forEach((i, k) => { pos[k * 3] = p.getX(i); pos[k * 3 + 1] = p.getY(i); pos[k * 3 + 2] = p.getZ(i); an[k] = drin(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]); });
    for (let i = 0; i < ix.length; i += 3) for (let a = 0; a < 3; a++) { const u = id[ix[i + a]], w = id[ix[i + (a + 1) % 3]]; if (an[u]) (nb[u] ||= new Set()).add(w); if (an[w]) (nb[w] ||= new Set()).add(u); }
    if (name === 'frau') { let hz = 0; const oben = k => an[k] && pos[k * 3 + 1] > 1.09; for (let k = 0; k < m; k++) if (oben(k)) hz = Math.max(hz, pos[k * 3 + 2]); const g0 = hz - .034; for (let k = 0; k < m; k++) if (oben(k) && pos[k * 3 + 2] > g0) pos[k * 3 + 2] = g0 + (pos[k * 3 + 2] - g0) * .12; }
    const l = []; for (let k = 0; k < m; k++) if (an[k] && nb[k]) l.push([k, [...nb[k]]]);
    for (let r = 0; r < 60; r++) for (const [k, b] of l) for (let c = 0; c < 3; c++) { let s = 0; for (const q of b) s += pos[q * 3 + c]; pos[k * 3 + c] += .6 * (s / b.length - pos[k * 3 + c]); }
    const nn = new Float32Array(m * 3); for (let i = 0; i < ix.length; i += 3) { const [a, b, c] = [id[ix[i]] * 3, id[ix[i + 1]] * 3, id[ix[i + 2]] * 3], ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const q of [a, b, c]) { nn[q] += x; nn[q + 1] += y; nn[q + 2] += z; } }
    const no = g.attributes.normal; for (let i = 0; i < n; i++) { const k = id[i]; if (!an[k]) continue; const q = k * 3, len = Math.hypot(nn[q], nn[q + 1], nn[q + 2]) || 1; p.setXYZ(i, pos[q], pos[q + 1], pos[q + 2]); no.setXYZ(i, nn[q] / len, nn[q + 1] / len, nn[q + 2] / len); }
  }

  function stoffe(k) { zustandTextur(k); k.wahlAn = { value: 0 }; k.mat = { haut: material(k, false, true), fest: material(k, false, false) }; for (const s of SCHICHTEN) k.mat['glas_' + s] = material(k, true, s === 'skin'); szene.add(k.gruppe); k.gruppe.visible = false; }
  function braucht(k, s) {
    return k.schichten[s] ??= (async () => {
      const nr = ++ladeNr;
      {
        if (!k.mat) stoffe(k);
        const soll = k.dateien[s].reduce((a, b) => a + b[1], 0); let ist = 0;
        const pal = k.farben.map(([art, h]) => ({ art, f: lin(h) })), cache = {};
        const farbe = (sn, mi) => cache[sn + '_' + mi] ??= (() => { const p = pal[mi], key = k.strukturen[sn][0]; if (s === 'skin') return /hair|brow|lash/.test(key) ? lin('#2f221b') : /nail/.test(key) ? lin('#e6b9a6') : lin(HAUT); if (s === 'muscles') return p.art === 'muscle' ? lin('#a8403a') : p.art === 'tendon' ? lin('#e6dccb') : p.f; if (s === 'skeleton') return p.art === 'bone' ? lin('#e6dcc4') : p.f; if (s === 'nerves') return lin('#ecc95c'); const x = FEIN.find(x => x[0].test(key)); return x ? lin(x[1]) : p.f; })();
        await Promise.all([...k.dateien[s], ...(s === 'organs' ? k.dateien.vessels.filter(x => HERZ_DATEI.test(x[0])).map(x => [...x, 1]) : [])].map(async ([d, b, nurHerz]) => { // das Herz liegt bei den Adern, gehört aber auch zu den Organen
          const g = await lader.parseAsync(await hole('modelle/mann/' + d, b, n => { ist += n; if (nr === ladeNr) fortschritt?.(Math.min(.97, ist / soll)); }), '');
          g.scene.updateMatrixWorld(true); const ms = []; g.scene.traverse(o => o.isMesh && ms.push(o));
          for (const o of ms) { if (k.eigen && s === 'skin') { einbauen(k, s, o, () => [0, lin(HAUT)]); continue; } if (d === '../frau-organe.glb') { let key = o.name; for (let p = o; p; p = p.parent) if (p.name in k.eigen) key = p.name; const z = [k.eigen[key], lin('#d58f88')]; einbauen(k, s, o, () => z, true); continue; } if (s === 'skin') { const haar = /haare/.test(o.name) || /haare/.test(o.parent?.name), z = haar ? [1, lin('#2b1f19')] : [0, lin(HAUT)]; einbauen(k, s, o, () => z); continue; } const id = o.geometry.attributes._id; einbauen(k, s, o, i => { const sn = k.netz[id.getX(i)] ?? -1; return sn < 0 || (nurHerz && k.strukturen[sn][5] !== 'an-herz') ? [-1, [0, 0, 0]] : [sn, farbe(sn, id.getY(i))]; }); }
        }));
      }
      fortschritt?.(1); faerbe();
    })().catch(e => { delete k.schichten[s]; fortschritt?.(1); throw e; });
  }

  // ---- Darstellung ----
  function faerbe() {
    const k = akt; if (!k?.mat) return;
    const eigen = gewaehlt.length > 0; k.zust.fill(0); for (const i of gewaehlt) k.zust[i * 4] = 255; k.tex.needsUpdate = true;
    k.wahlAn.value = eigen ? 1 : 0; k.uni.glut.value.set(schmerz ? '#ff3527' : '#0fae9c');
    const wahlS = new Set(gewaehlt.map(i => k.strukturen[i][1]));
    for (const m of k.meshes) {
      const s = m.s; let fest, d = 0;
      if (eigen) { fest = wahlS.has(s); d = s === 'skin' ? .34 : s === 'skeleton' ? .5 : s === schicht ? .3 : 0; }
      else { fest = s === schicht || (s === 'skeleton' && schicht === 'muscles'); if (!fest) d = s === 'skin' && schicht !== 'muscles' ? .3 : s === 'skeleton' && schicht !== 'skin' ? .42 : 0; }
      m.fest.visible = fest; m.glas.visible = d > 0; m.glas.material.userData.dichte.value = d;
    }
    neu();
  }
  async function koerperWahl(name) {
    const k = await kopf(name); const wechsel = akt !== k; akt = k; if (wechsel) gewaehlt = []; sicht();
    await braucht(k, 'skin'); if (akt !== k) return; k.da = true; sicht(); await zeigeSchicht(schicht);
  }
  async function zeigeSchicht(s) { schicht = s; gewaehlt = []; const k = akt; faerbe(); await Promise.all([...new Set(['skin', s, ...(s === 'skin' ? [] : ['skeleton'])])].map(x => braucht(k, x))); faerbe(); }
  const box = new T.Box3();
  function grenzen(nrs) { box.makeEmpty(); for (const i of nrs) { const b = akt.boxen[i]; if (b) { box.expandByPoint(v.set(b[0], b[1], b[2])); box.expandByPoint(v.set(b[3], b[4], b[5])); } } return box.isEmpty() ? null : box.clone(); }
  const hoehe = () => person ? (person === 'frau' ? 1.66 : 1.74) : akt?.name === 'frau' ? 1.66 : 1.74;
  const passend = (h, b) => { const t = Math.tan(kamera.fov * Math.PI / 360); return Math.max(h / 2 / t, b / 2 / t / kamera.aspect); };
  function fliege(ziel, abstand, winkel, sofort, neig = .05) {
    const w = winkel ?? Math.atan2(kamera.position.x - st.target.x, kamera.position.z - st.target.z), c = Math.sqrt(1 - neig * neig);
    const pb = new T.Vector3(Math.sin(w) * abstand * c, abstand * neig, Math.cos(w) * abstand * c);
    if (sofort || ruhig) { st.target.copy(ziel); kamera.position.copy(ziel).add(pb); flug = null; } else flug = { t: 0, a: st.target.clone(), b: ziel.clone(), pa: kamera.position.clone().sub(st.target), pb };
    neu();
  }
  const ganz = (winkel = 0, sofort) => fliege(new T.Vector3(0, hoehe() / 2, .02), passend(hoehe() * 1.05, .74), winkel, sofort);
  /** Strukturen finden: „fein“ für alle Teile, „grob“ nur für die eigenen Organe der Frau */
  function finde({ fein, grob }, seite) {
    if (!akt) return []; const f = fein && new RegExp('^(?:' + fein + ')$'), g = grob && new RegExp('^(?:' + grob + ')$'), re = { test: (k, x) => (f && f.test(k)) || (x[6] && g && g.test(k)) }; if (!f && !g) return [];
    const aus = []; akt.strukturen.forEach((x, i) => { if (x[1] !== 'skin' && re.test(x[0], x) && (!seite || !x[2] || x[2] === seite)) aus.push(i); }); return aus;
  }
  async function zeige(was, { rot = false, winkel, rand = 1.7, mind = .2, neig, sofort, fokus, nah } = {}) {
    const nrs = Array.isArray(was) ? was : finde(was, was.seite), k = akt; if (!nrs.length) return false;
    await Promise.all([...new Set([...nrs.map(i => k.strukturen[i][1]), 'skeleton', 'skin'])].map(s => braucht(k, s))); if (akt !== k) return false;
    gewaehlt = nrs; schmerz = rot; faerbe(); let bn = fokus ? finde({ fein: fokus }) : nrs; if (!bn.some(i => k.boxen[i])) bn = nrs; if (nah) bn = bn.filter(i => k.strukturen[i][2] !== 'r'); const b = grenzen(bn.length ? bn : nrs); if (!b) return false;
    const g = b.getSize(new T.Vector3()); fliege(b.getCenter(new T.Vector3()), passend(Math.max(mind, g.y * rand), Math.max(mind * .8, Math.hypot(g.x, g.z) * .8 * rand)), winkel, sofort, neig); return true;
  }

  // ---- Antippen ----
  const strahl = new T.Raycaster(); let ab = null; const finger = new Set();
  r.domElement.addEventListener('pointerdown', e => { finger.add(e.pointerId); ab = finger.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; flug = null; dreh = 0; });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => finger.delete(e.pointerId));
  r.domElement.addEventListener('pointerup', e => {
    if (!ab || Math.hypot(e.clientX - ab.x, e.clientY - ab.y) > 9 || performance.now() - ab.t > 600 || !(akt || person)) return;
    const q = r.domElement.getBoundingClientRect(); strahl.setFromCamera(new T.Vector2((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2), kamera);
    if (person) { const t = strahl.intersectObject(leute[person].mesh, false)[0]; if (!t) return tippen?.(null); const vorn = t.face.normal.z >= 0, p = vorn ? t.uv : t.uv1; return tippen?.({ person, vorn, u: p.x, v: p.y, x: e.clientX, y: e.clientY }); }
    const triff = f => strahl.intersectObjects(akt.meshes.filter(f).map(m => m.fest), false)[0];
    // Adern und Nerven sind dünn: erst im Umkreis des Fingers danach suchen, dann erst den Knochen dahinter nehmen
    let nah = null; if (schicht === 'vessels' || schicht === 'nerves') { const X = e.clientX - q.left, Y = e.clientY - q.top; suche: for (const d of [0, 6, 12, 18]) for (let i = 0; i < (d ? 8 : 1); i++) { strahl.setFromCamera(new T.Vector2((X + d * Math.cos(i * Math.PI / 4)) / q.width * 2 - 1, 1 - (Y + d * Math.sin(i * Math.PI / 4)) / q.height * 2), kamera); nah = triff(m => m.s === schicht); if (nah) break suche; } strahl.setFromCamera(new T.Vector2(X / q.width * 2 - 1, 1 - Y / q.height * 2), kamera); }
    const t = nah || triff(m => m.s === schicht || (schicht === 'muscles' && m.s === 'skeleton')) || (schicht !== 'skin' && triff(m => m.s === 'skeleton')) || null; if (!t) return tippen?.(null);
    const i = t.object.geometry.attributes.strukt.getX(t.face.a); tippen?.({ nr: i, teil: akt.strukturen[i], schicht: t.object.userData.s, punkt: t.point.toArray() });
  });
  st.addEventListener('change', neu);

  let bw = 0, bh = 0; const ro = new ResizeObserver(() => mass());
  function mass() { const p = r.domElement.parentElement; if (!p) return; const w = p.clientWidth, h = p.clientHeight; if (!w || !h || (w === bw && h === bh)) return; bw = w; bh = h; r.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); neu(); }
  function haenge(ziel) { ro.disconnect(); ziel.append(r.domElement); ro.observe(ziel); bw = 0; mass(); }
  haenge(el);
  let zuletzt = 0;
  r.setAnimationLoop(t => {
    const dt = Math.min(.05, (t - zuletzt) / 1000); zuletzt = t; if (!r.domElement.isConnected || !r.domElement.clientWidth) return;
    if (flug) { flug.t = Math.min(1, flug.t + dt / .9); const k = 1 - (1 - flug.t) ** 3, { pa, pb } = flug, la = pa.length(), lb = pb.length(), wa = Math.atan2(pa.x, pa.z), dw = Math.atan2(pb.x, pb.z) - wa; st.target.lerpVectors(flug.a, flug.b, k);
      const w = wa + Math.atan2(Math.sin(dw), Math.cos(dw)) * k, l = la + (lb - la) * k, y = pa.y / la + (pb.y / lb - pa.y / la) * k, c = Math.sqrt(Math.max(0, 1 - y * y));
      kamera.position.set(st.target.x + Math.sin(w) * l * c, st.target.y + y * l, st.target.z + Math.cos(w) * l * c); if (flug.t >= 1) flug = null; neu(); }
    if (dreh && !ruhig) { v.subVectors(kamera.position, st.target).applyAxisAngle(T.Object3D.DEFAULT_UP, dreh * dt); kamera.position.addVectors(st.target, v); neu(); }
    st.update(); if (schmutz > 0) { schmutz--; r.render(szene, kamera); }
  });
  return { vonHinten(b) { return (b.min.z + b.max.z) / 2 < (akt?.name === 'frau' ? -.02 : .027); }, person: zeigePerson, personDa: n => !!leute[n]?.mesh, ohnePerson() { if (person) { person = null; sicht(); } }, get hinten() { return Math.cos(Math.atan2(kamera.position.x - st.target.x, kamera.position.z - st.target.z)) < 0; }, koerper: koerperWahl, schicht: zeigeSchicht, zeige, finde, ganz, fliege, haenge, grenzen, loese() { gewaehlt = []; faerbe(); }, dreh(x) { dreh = x; neu(); },
    wende() { const a = kamera.position.distanceTo(st.target), w = Math.atan2(kamera.position.x - st.target.x, kamera.position.z - st.target.z); fliege(st.target.clone(), a, w + Math.PI); },
    punktfarbe(rot) { schmerz = rot; }, get akt() { return akt?.name; }, get schichtName() { return schicht; }, get teile() { return akt?.strukturen || []; }, get wahl() { return gewaehlt; } };
}
