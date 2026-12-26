#!/usr/bin/env python3
"""Baut modelle/mann/ (Dateien je Schicht + index.json) aus dem npm-Paket @authorod/svitylo-3d-anatomy-data 1.2.0.
Aufruf: python3 werkzeug/modell-bauen.py <Ordner releases/1.2.0> [--fehlt]"""
import json,re,sys,shutil,pathlib
Q=pathlib.Path(sys.argv[1]);HIER=pathlib.Path(__file__).resolve().parent.parent;Z=HIER/'modelle/mann'
M=json.load(open(Q/'manifest.json'));LA=json.load(open(Q/'names/la.json'))['entries']
S=M['structures']
SCHICHT={'muscular':'muscles','skeletal':'skeleton','joints':'skeleton','visceral':'organs','cardiovascular':'vessels','nervous':'nerves','lymphoid':'organs'}
WEG=re.compile(r'fascia|_septum|segment_of_liver|omentum|mesocolon|meso_appendix|pleura$|taenia|peritone|dura|pia$|falx|tentorium|pubic_hair|arch$|superficial_transverse_meta|membrane_of|obturator_membrane|penis|testis|epididymis|glans|corpus_|scrot|ventricle_wall|mucosa|white_matter|fibrous_capsule|platysma|epicranial_apo|brachial_cutaneous.*fascia')
BEHALTEN=re.compile(r'plantar_aponeurosis|palmar_aponeurosis|retinaculum|corpus_callosum|aortic_arch|plantar_arch|palmar_arch')
lex={}
def norm(t):
    t=t.lower().replace('buccinator','bucinator');t=re.sub(r'\(.*?\)|,.*','',t);return re.sub(r'[^a-z]','',re.sub(r'\b(musculus|musculi)\b','',t))
for f in ['muskeln','nerven','weitere','knochen']:
    for e in json.load(open(HIER/f'daten/anatomie-{f}.json'))['eintraege']: lex.setdefault(norm(e['latein']),e)
nach_name={e['name']:e for e in lex.values()}
REGELN=json.load(open(HIER/'werkzeug/namen.json'))
regeln=[(re.compile('^(?:'+a+')$'),b,c) for a,b,c in REGELN]
ORD=dict(first=1,second=2,third=3,fourth=4,fifth=5,sixth=6,seventh=7,eighth=8,ninth=9,tenth=10,eleventh=11,twelfth=12)
def deutsch(k,la):
    """liefert (Name, Lexikon-id)"""
    for r,n,l in regeln:
        m=r.match(k)
        if m:
            n=re.sub(r'\$(\d)',lambda x:str(ORD.get(m[int(x[1])],m[int(x[1])])).upper(),n)
            e=nach_name.get(l or n);
            if l and not e: print('Regel ohne Lexikon:',l)
            return n,(e or {}).get('id')
    e=lex.get(norm(la)) if la else None
    return (e['name'],e['id']) if e else (None,None)
idx={s['id']:s for s in S};strukt=[];netz=[-1]*3193;dateien={'skin':[['../haut-mann.glb',(HIER/'modelle/haut-mann.glb').stat().st_size]],**{v:[] for v in SCHICHT.values()}};fehlt=[]
strukt.append(['haut','skin','','Haut','Cutis','an-haut']);strukt.append(['haare','skin','','Haare','Capilli',''])
for s in S:
    if not s.get('meshes') or s['system'] not in SCHICHT: continue
    k=s['id'].split('.',1)[1];seite=''
    if s.get('side') in('left','right'): seite=s['side'][0];k=re.sub(r'_[lr](_\d)?$','',k)
    if WEG.search(k) and not BEHALTEN.search(k): continue
    sch='organs' if s['system']=='nervous' and re.search(r'^nervous',s['id']) and any(c['meshStart']<=s['meshes'][0]<c['meshStart']+c['meshCount'] and re.search('brain|telenc|sense',c['id']) for c in M['chunks']) else SCHICHT[s['system']]
    if s['system']=='lymphoid' and not re.search('^(spleen|thymus)',k): continue
    la=(LA.get(s['id']) or {}).get('name') or '';n,l=deutsch(k,la)
    p=s
    while not l and p.get('parent') and s['system']!='regions':
        p=idx[p['parent']];pn,pl=deutsch(re.sub(r'_[lr]$','',p['id'].split('.')[-1]),(LA.get(p['id'])or{}).get('name'))
        if pl: l=pl
    if not n and sch!='skin': fehlt.append((sch,k,la,l))
    i=len(strukt);strukt.append([k,sch,seite,n or la or k.replace('_',' ').capitalize(),la,l or ''])
    for m in s['meshes']: netz[m]=i
if Z.exists(): shutil.rmtree(Z)
for c in M['chunks']:
    r=range(c['meshStart'],c['meshStart']+c['meshCount'])
    if c['system'] not in SCHICHT or not any(netz[m]>=0 for m in r if m<len(netz)): continue
    sch=next(strukt[netz[m]][1] for m in r if netz[m]>=0)
    z=Z/c['files']['economy']['path'].split('/',1)[1];z.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy(Q/c['files']['economy']['path'],z);dateien[sch].append([str(z.relative_to(Z)),z.stat().st_size])
KOR=json.load(open(HIER/'werkzeug/korrektur.json'));EIG={**json.load(open(HIER/'daten/teile-namen.json')),**json.load(open(HIER/'daten/teile-texte.json'))}  # geprüfte Zuordnungen und Namen
for x in strukt:
    if x[0] in KOR: x[5]=KOR[x[0]]
    if x[0] in EIG: x[3],x[4]=EIG[x[0]]['name'],EIG[x[0]]['latein']
json.dump({'dateien':dateien,'netz':netz,'strukturen':strukt,'farben':[[m['kind'],m['color']] for m in M['materials']]},open(Z/'index.json','w'),ensure_ascii=False,separators=(',',':'))
shutil.copy(Q/'ATTRIBUTION.md',Z/'QUELLEN.md')
for a,b in dateien.items(): print(a,len(b),sum(x[1] for x in b)//1024,'KB',sum(s[1]==a for s in strukt))
print('ohne deutschen Namen',len(fehlt))
if '--fehlt' in sys.argv:
    g=set()
    for a,k,la,l in fehlt:
        if k not in g: g.add(k);print(a[:2],k,'=',la,'>',l)
