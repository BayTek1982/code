# Baut die Webseiten-Version für stadien.kompassapps.de in den Ordner, der als Argument kommt
import sys,shutil,pathlib,json
from PIL import Image,ImageDraw
SRC=pathlib.Path(__file__).parent.parent
OUT=pathlib.Path(sys.argv[1])
(OUT/'icons').mkdir(parents=True,exist_ok=True)
h=open(SRC/'index.html').read()
head='''<meta name="theme-color" content="#0a0d12">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-180.png">
'''
h=h.replace('<link rel="preconnect"',head+'<link rel="preconnect"',1)
h=h.replace('</body>','<script>if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))</script>\n</body>',1)

# Kompass-Startseite: Zurück-Knopf und Farbschemata (nur Webseite)
KZ_HEAD="<script>/* Zurück zur Kompass-Startseite nur zeigen, wenn man von dort kommt (geteilte Links bleiben eigenständig) */(function(){var h=document.documentElement;try{var k=\"kompassVonStart\";if(/^https:\\/\\/start\\.kompassapps\\.de/.test(document.referrer))sessionStorage.setItem(k,\"1\");if(sessionStorage.getItem(k)!==\"1\")h.classList.add(\"ohne-start\")}catch(e){h.classList.add(\"ohne-start\")}})();</script><style>.ohne-start a[href^=\"https://start.kompassapps.de\"]{display:none!important}</style>"
KZ_CSS="<style id=\"kz-zurueck-css\">.kz-zurueck{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;font:700 13px/1 \"JetBrains Mono\",ui-monospace,Consolas,monospace;color:inherit;text-decoration:none;border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:10px;padding:8px 12px;margin-right:10px;background:color-mix(in srgb,currentColor 6%,transparent);white-space:nowrap}@media (max-width:460px){.kz-zurueck .kzt{display:none}.kz-zurueck{padding:8px 11px;margin-right:6px}}.kz-zurueck.frei{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + env(safe-area-inset-bottom));z-index:99999;color:#fff;background:rgba(0,0,0,.55);border-color:rgba(255,255,255,.3);backdrop-filter:blur(6px);padding:6px 10px;font-size:12px}</style>"
KZ_BAR="<div class=\"wrap\" style=\"display:flex;justify-content:space-between;align-items:center;padding-top:12px\"><a class=\"kz-zurueck\" href=\"https://start.kompassapps.de\" aria-label=\"Zurück zur Startseite\">‹<span class=\"kzt\"> Zurück</span></a><span class=\"thema\" style=\"margin-left:auto\"></span></div>"
h=h.replace('<head>','<head>'+KZ_HEAD,1).replace('</head>',KZ_CSS+'\n</head>',1).replace('<header>','<header>'+KZ_BAR,1)
h=h.replace('</body>','<script src="kompass-farben.js"></script>\n</body>',1)
open(OUT/'index.html','w').write(h)
# nur Fotos kopieren, die mit Urheber und Lizenz eingebaut sind
shutil.rmtree(OUT/'img',ignore_errors=True);(OUT/'img').mkdir()
_pj=pathlib.Path(__file__).parent/'photos.json'
for _v in (json.load(open(_pj)).values() if _pj.exists() else []):
    shutil.copy(SRC/_v[0],OUT/_v[0])
def icon(n,pad=0.0):
    S=n*4;im=Image.new('RGB',(S,S),'#0a0d12');d=ImageDraw.Draw(im)
    m=S*(0.12+pad);d.ellipse([m,m*1.35,S-m,S-m*1.35],fill='#1b212c',outline='#4c9aff',width=int(S*.045))
    p=S*(0.27+pad*.8);d.rectangle([p,S*.38,S-p,S*.62],fill='#2a6fdb')
    w=int(S*.012)or 1
    d.rectangle([p,S*.38,S-p,S*.62],outline='#eef2f7',width=w)
    d.line([S/2,S*.38,S/2,S*.62],fill='#eef2f7',width=w)
    r=S*.05;d.ellipse([S/2-r,S/2-r,S/2+r,S/2+r],outline='#eef2f7',width=w)
    for x,y in [(.14,.16),(.86,.16),(.14,.84),(.86,.84)]:
        q=S*.035;d.ellipse([S*x-q,S*y-q,S*x+q,S*y+q],fill='#f5c542')
    im.resize((n,n),Image.LANCZOS).save(OUT/'icons'/f'icon-{n}.png')
icon(180);icon(192);icon(512)
im=Image.open(OUT/'icons'/'icon-512.png');bg=Image.new('RGB',(512,512),'#0a0d12');bg.paste(im.resize((400,400),Image.LANCZOS),(56,56));bg.save(OUT/'icons'/'icon-maskable-512.png')
json.dump({"name":"Stadien der ersten Ligen","short_name":"Stadien","description":"Alle Stadien der ersten Ligen und Nationalstadien in Deutschland, der Türkei, England, Spanien, Italien und Frankreich","lang":"de","start_url":"./","scope":"./","display":"standalone","background_color":"#0a0d12","theme_color":"#0a0d12",
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icons/icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(OUT/'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(OUT/'sw.js','w').write('''// Stadien-App: eigene Dateien frisch aus dem Netz, ohne Netz aus dem Speicher; Fotos und Schriften aus dem Speicher
const CACHE="stadien-v3";
const FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  const fest=(u.origin===location.origin&&u.pathname.includes("/img/"))||u.hostname==="fonts.gstatic.com"||u.hostname==="fonts.googleapis.com";
  if(fest){e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}))));return;}
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k));}return r;})
      .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
  }
});
''')
open(OUT/'CNAME','w').write('stadien.kompassapps.de\n')
open(OUT/'README.md','w').write('# Stadien der ersten Ligen\n\nhttps://stadien.kompassapps.de\n\nQuelle und Werkzeuge: Repo `code`, Ordner `stadien/`. Diese Seite wird mit `stadien/tools/web.py` erzeugt.\n\nFotos: Wikimedia Commons, Urheber und Lizenz im Steckbrief jedes Stadions.\n')
print('web ok')
