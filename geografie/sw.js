// Kompass Geografie – Offline-Speicher. Bei jeder neuen Version VERSION erhöhen.
const VERSION='geo-v9';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','kompass-farben.js','fonts/inter.woff2','fonts/jetbrainsmono.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  // Seite: zuerst Netz (immer aktuell), sonst Speicher
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  // Rest (Symbole, Schriften, später Ton): Speicher, sonst Netz und merken
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})))});
