# Baut die Artefakt-Variante: Fotos gebündelt in Paketen (pk/*.jpg als Bildbögen je Land, max. 7000 px hoch),
# weil ein Artefakt höchstens 512 Dateien halten darf. Aufruf: python3 artifact.py <zielordner>
import json, os, re, sys, pathlib
S = pathlib.Path(__file__).parent
R = S.parent
out = pathlib.Path(sys.argv[1]); (out/'pk').mkdir(parents=True, exist_ok=True)
for f in (out/'pk').glob('*'): f.unlink()
P = json.load(open(S/'photos.json'))
rows = re.findall(r"^\['([a-z]+)[0-9]?(?:-n)?','(?:[^'\\]|\\.)*','((?:[^'\\]|\\.)*)'", open(S/'data.js').read(), re.M)
order, seen = [], set()
for cc, name in rows:
    name = name.replace("\\'", "'")
    if name in P and name not in seen: seen.add(name); order.append((cc, name))
for n in P:
    if n not in seen: order.append(('xx', n))
from PIL import Image
MAXH = 7000
sheets = {}; cur = {}; ims = {}
for cc, name in order:
    im = Image.open(R/P[name][0]).convert('RGB')
    if im.width > 960: im = im.resize((960, round(im.height*960/im.width)), Image.LANCZOS)
    k = cur.get(cc)
    if k is None or sheets[k][1] + im.height > MAXH:
        k = f'pk/{cc}{sum(1 for x in sheets if x.startswith("pk/"+cc) and x[len("pk/"+cc)].isdigit())+1}.jpg'; sheets[k] = [[], 0]; cur[cc] = k
    sh = sheets[k]; x = (960-im.width)//2
    sh[0].append((im, x, sh[1])); P[name] = [f'{k},{x},{sh[1]},{im.width},{im.height}'] + P[name][1:]; sh[1] += im.height
packs = {}
for k, (lst, h) in sheets.items():
    c = Image.new('RGB', (960, h), (13, 17, 23))
    for im, x, y in lst: c.paste(im, (x, y))
    c.save(out/k, quality=88, optimize=True, progressive=True); packs[k] = (out/k).read_bytes()
t = open(S/'template.html').read()
d = open(S/'data.js').read()+".map(([lg,club,name,city,cap,year,isNew,note],i)=>({id:lg+i,lg,club,name,city,cap,year,isNew:!!isNew,note}));"
p = json.dumps(P, ensure_ascii=False).replace('</', '<\\/')
loader = """<script>(()=>{const B={},U={};
const get=f=>B[f]||(B[f]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=f}));
const cut=k=>U[k]||(U[k]=(()=>{const[f,x,y,w,h]=k.split(',');return get(f).then(s=>new Promise(ok=>{const c=document.createElement('canvas');c.width=+w;c.height=+h;
c.getContext('2d').drawImage(s,+x,+y,+w,+h,0,0,+w,+h);c.toBlob(b=>ok(URL.createObjectURL(b)),'image/jpeg',.92)}))})());
const load=im=>cut(im.dataset.pk).then(u=>im.src=u);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);load(e.target)}}),{rootMargin:'400px'});
const scan=n=>{if(!n.querySelectorAll)return;(n.matches&&n.matches('img[data-pk]')?[n]:[]).concat([...n.querySelectorAll('img[data-pk]')]).forEach(im=>{if(im.dataset.q)return;im.dataset.q=1;io.observe(im)})};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true});scan(document)})()</script>
</body>"""
t = t.replace('/*DATA*/', d).replace('/*PHOTOS*/{}', p)
assert t.count('</body>') == 1
t = t.replace('</body>', loader)
open(out/'index.html', 'w').write(t)
print(len(packs), 'pakete', sum(len(b) for b in packs.values())//1048576, 'MB')
json.dump([{'as': 'index.html', 'path': str(out/'index.html')}] + [{'as': k, 'path': str(out/k)} for k in packs], open(out/'files.json', 'w'))
