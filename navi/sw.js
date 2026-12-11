// Kompass Navi – hält die App-Dateien und bereits gesehene Kartenteile bereit
const CACHE = "navi-v1", KARTE = "navi-karte-v1", MAX_KARTE = 1500;
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== KARTE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
let zaehler = 0;
async function kuerze(){
  const c = await caches.open(KARTE), ks = await c.keys();
  if(ks.length > MAX_KARTE) await Promise.all(ks.slice(0, ks.length - MAX_KARTE + 200).map(k => c.delete(k)));
}
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Eigene Dateien: immer frisch aus dem Netz, ohne Netz aus dem Speicher
  if(url.origin === location.origin){
    e.respondWith(
      fetch(e.request, {cache: "no-cache"}).then(r => {
        if(r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html")))
    );
    return;
  }
  // Kartenbibliothek, Schriften und Kartenteile: zuerst aus dem Speicher, sonst laden und merken
  const karte = url.hostname === "tiles.openfreemap.org" && !url.pathname.startsWith("/styles/");
  const fest = url.hostname === "unpkg.com" || url.hostname === "fonts.gstatic.com";
  if(karte || fest){
    e.respondWith(
      caches.open(karte ? KARTE : CACHE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => {
        if(r.ok){ c.put(e.request, r.clone()); if(karte && ++zaehler % 200 === 0) kuerze(); }
        return r;
      })))
    );
  }
  // alles andere (Routen, Suche, Wetter, Verkehr) läuft ohne Zwischenspeicher
});
