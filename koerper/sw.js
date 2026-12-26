// Kompass Körper: hält Gesehenes bereit, damit die App auch ohne Netz startet
const CACHE = 'koerper-v11';
const START = ['./', 'index.html', 'stil.css', 'app.js', 'koerper3d.js', 'inhalte.js', 'fragen.js', 'film.js', 'kompass-start.js', 'kompass-farben.js', 'filme.js', 'filme2.js', 'filme3.js', 'filme4.js', 'filme5.js', 'uebungen.js', 'lib/three.paket.js', 'schrift/manrope.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'bilder/mann-vorn.webp', 'bilder/mann-hinten.webp', 'bilder/frau-vorn.webp', 'bilder/frau-hinten.webp', 'daten/beschwerden.json', ...'kopf hals arm hand herz lunge bauch nieren ruecken bein knie fuss haut psyche ganz'.split(' ').map(k => `bilder/bereich/${k}.webp`), 'daten/lexikon.json', 'daten/teile-texte.json', 'daten/teile-namen.json', 'daten/lexikon-hilft.json', 'daten/teile.json', 'daten/erste-hilfe.json', 'daten/gesund-leben.json', 'daten/gesund-vorsorge.json', 'daten/uebungen.json', 'daten/lexikon-quellen.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(START)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('koerper-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || e.request.headers.has('range')) return;
  // immer frisch vom Server (der Browser fragt nur nach, ob sich etwas geändert hat), ohne Netz aus dem Speicher
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k)).catch(() => {})); } return r; }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
