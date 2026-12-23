/* Offline-Speicher für Kompass Geschichte. Bei jeder neuen Version VERSION erhöhen. */
const VERSION='kg-2026-12-23-1';
const FILES=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','kompass-farben.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  /* Seite: erst Netz (neuester Stand), sonst Speicher */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  /* Rest (Symbole, Schriften): Speicher zuerst, nebenbei auffrischen */
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))});
