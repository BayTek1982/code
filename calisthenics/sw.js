// Kompass Calisthenics – läuft nach dem ersten Öffnen auch ohne Internet
const CACHE = "calisthenics-v1";
const FILES = ["./", "index.html", "daten.js", "app.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("calisthenics-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  const url = new URL(e.request.url), merke = r => { if(r.ok){ const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; };
  // Eigene Dateien: frisch aus dem Netz, ohne Netz aus dem Speicher
  if(url.origin === location.origin) e.respondWith(fetch(e.request, {cache: "no-cache"}).then(merke).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
  // Schriften: zuerst aus dem Speicher
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(merke)));
});
