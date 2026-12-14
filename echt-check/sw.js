// Echt-Check – hält die App bereit und nimmt Dateien aus dem Teilen-Menü entgegen
const CACHE = "echt-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== "echt-geteilt").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Teilen-Menü: Datei oder Link merken, dann die App öffnen
  if(e.request.method === "POST" && url.pathname.endsWith("/teilen")){
    e.respondWith((async () => {
      const form = await e.request.formData();
      const c = await caches.open("echt-geteilt");
      const f = form.get("datei");
      if(f && f.size){
        await c.put("datei", new Response(f, {headers: {"content-type": f.type, "x-name": encodeURIComponent(f.name || "geteilt")}}));
      } else {
        await c.put("text", new Response(JSON.stringify({title: form.get("title") || "", text: form.get("text") || "", url: form.get("url") || ""}), {headers: {"content-type": "application/json"}}));
      }
      return Response.redirect("./?geteilt=1", 303);
    })());
    return;
  }
  if(e.request.method !== "GET" || url.origin !== location.origin) return;
  // Eigene Dateien: frisch aus dem Netz, ohne Netz aus dem Speicher
  e.respondWith(
    fetch(e.request, {cache: "no-cache"}).then(r => {
      if(r.ok){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html")))
  );
});
