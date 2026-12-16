# Ergänzt Ersatzbilder, holt Lizenzinfos und lädt Vorschaubilder (800px) herunter
import re,json,urllib.request,urllib.parse,sys,time,html,os,hashlib
import pathlib
S=str(pathlib.Path(__file__).parent)
DST=str(pathlib.Path(__file__).parent.parent/'img')
os.makedirs(DST,exist_ok=True)
_c=os.environ.get('WIKI_CONTACT','')
if not _c: raise SystemExit('Kontakt fehlt')
UA={'User-Agent':f'StadienApp/1.0 (private non-commercial project; {_c})'}
def get(u,tries=20):
    for t in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code==429:
                ra=e.headers.get('Retry-After','1');print('429',ra,u[-50:],flush=True)
                time.sleep(min(max(int(ra) if ra.isdigit() else 1,5*(t+1)),60)); continue
            raise
    raise Exception('429')
def api(host,**p):
    p.update(format='json',formatversion=2)
    return json.loads(get(f'https://{host}/w/api.php?'+urllib.parse.urlencode(p)))
wp=json.load(open(S+'/wp.json'))
ov=json.load(open(S+'/overrides.json')) if os.path.exists(S+'/overrides.json') else {}
BAD=re.compile(r'logo|location|_map\b|map\.|plan_|crest|wappen|badge|seating|\.svg$|\.png$|locator|flag',re.I)
for name,v in wp.items():
    o=ov.get(name)
    if o and o.get('file'): v['file']=o['file']; v['article']=o.get('article',v['article'])
    elif o and o.get('article') and o['article']!=v.get('_ovart'):
        v['article']=o['article'];v['_ovart']=o['article']
        d=api('en.wikipedia.org',action='query',titles=o['article'],prop='pageimages',piprop='name',pilicense='free',redirects=1)
        v['file']=(d['query']['pages'][0]).get('pageimage')
    if v.get('article') and not v.get('_fb') and not (o and o.get('file')) and (not v.get('file') or BAD.search(v['file'])):
        d=api('en.wikipedia.org',action='query',titles=v['article'],prop='images',imlimit=50,redirects=1)
        ims=[i['title'][5:] for i in d['query']['pages'][0].get('images',[]) if i['title'].lower().endswith(('.jpg','.jpeg'))]
        ims=[i for i in ims if not BAD.search(i)]
        v['file']=ims[0].replace(' ','_') if ims else None
        v['_fb']=1;print('fallback',name,'->',v['file'],flush=True)
        json.dump(wp,open(S+'/wp.json','w'),ensure_ascii=False,indent=1)
        time.sleep(1)
# Lizenz & URL
meta={v['file'].replace(' ','_'):v['meta'] for v in wp.values() if v.get('file') and v.get('meta') and v.get('_mf')==v['file']}
files=[v['file'] for v in wp.values() if v.get('file') and v['file'].replace(' ','_') not in meta]
for i in range(0,len(files),40):
    d=api('en.wikipedia.org',action='query',titles='|'.join('File:'+f.replace('_',' ') for f in files[i:i+40]),prop='imageinfo',iiprop='url|extmetadata|size',iiurlwidth=800)
    norm={n['to']:n['from'] for n in d['query'].get('normalized',[])}
    for p in d['query']['pages']:
        if 'imageinfo' not in p: print('missing',p['title']);continue
        ii=p['imageinfo'][0];m=ii.get('extmetadata',{})
        art=re.sub(r'<[^>]+>','',html.unescape(m.get('Artist',{}).get('value',''))).strip()
        art=re.sub(r'\s+',' ',art)[:70]
        meta[p['title'][5:].replace(' ','_')]=dict(thumb=ii['thumburl'].replace('thumb.wikimedia.org','upload.wikimedia.org').split('?')[0],page=ii['descriptionurl'],lic=m.get('LicenseShortName',{}).get('value',''),art=art)
    time.sleep(1)
    for v in wp.values():
        k=(v.get('file') or '').replace(' ','_')
        if k in meta: v['meta']=meta[k];v['_mf']=v['file']
    json.dump(wp,open(S+'/wp.json','w'),ensure_ascii=False,indent=1)
out={}
for name,v in wp.items():
    f=v.get('file')
    if not f: continue
    m=meta.get(f.replace(' ','_'))
    if not m: print('nometa',name,f);continue
    slug=re.sub(r'[^a-z0-9]+','-',name.lower().encode('ascii','ignore').decode()).strip('-') or hashlib.md5(name.encode()).hexdigest()[:8]
    slug=slug+'-'+hashlib.md5(name.encode()).hexdigest()[:4]
    path=f'{DST}/{slug}.jpg'
    if not os.path.exists(path) or v.get('_f',f)!=f:
        for fn in os.listdir(DST):
            if fn.startswith(slug):os.remove(f'{DST}/{fn}')
        tu=m['thumb']
        if '/wikipedia/commons/' not in tu: print('skip',name,'nicht-frei',flush=True); continue
        if '/thumb/' not in tu:
            a,b=tu.split('/wikipedia/commons/');tu=f"{a}/wikipedia/commons/thumb/{b}/960px-{b.rsplit('/',1)[1]}"
        try: data=get(tu,tries=int(os.environ.get('WIKI_TRIES','20')))
        except Exception as e: print('skip',name,e,flush=True); continue
        open(path,'wb').write(data);time.sleep(float(os.environ.get('WIKI_PAUSE','1.5')));print('dl',slug,flush=True)
        v['_f']=f;json.dump(wp,open(S+'/wp.json','w'),ensure_ascii=False,indent=1)
        out[name]=[f'img/{slug}.jpg',m['art'],m['lic'],m['page'],v['article']];json.dump({**json.load(open(S+'/photos.json')),**out},open(S+'/photos.json','w'),ensure_ascii=False)
    v['_f']=f
    out[name]=[f'img/{slug}.jpg',m['art'],m['lic'],m['page'],v['article']]
json.dump(wp,open(S+'/wp.json','w'),ensure_ascii=False,indent=1)
json.dump(out,open(S+'/photos.json','w'),ensure_ascii=False)
print('ok',len(out))
