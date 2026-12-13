import json
import pathlib,os
S=str(pathlib.Path(__file__).parent)
t=open(S+'/template.html').read()
d=open(S+'/data.js').read()+".map(([lg,club,name,city,cap,year,isNew,note],i)=>({id:lg+i,lg,club,name,city,cap,year,isNew:!!isNew,note}));"
p=json.dumps(json.load(open(S+'/photos.json')) if os.path.exists(S+'/photos.json') else {},ensure_ascii=False).replace('</','<\\/')
t=t.replace('/*DATA*/',d).replace('/*PHOTOS*/{}',p)
open(str(pathlib.Path(__file__).parent.parent/'index.html'),'w').write(t)
print('built')
