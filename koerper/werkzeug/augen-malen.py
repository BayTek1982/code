"""Scharfe Augen: vergrößerter Ausschnitt des Fotos, darauf Iris, Pupille, Lichtpunkt, Lidrand und Wimpern gemalt."""
import numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter as G
Q,Z=sys.argv[1:3];K=5;U=2
A={'mann':dict(y0=188,augen=[((524,226),(580,224.5),(551,218.3)),((676,226),(619,224.5),(649,218.6))],r=7.8,hu=10.3,hl=3.0,iris=((60,72,78),(102,115,118)),wimper=.45,haut=(150,98,82)),
   'frau':dict(y0=238,augen=[((527,272),(576,274),(554,268.8)),((673,272),(624,274),(647.5,268.4))],r=8.2,hu=11.5,hl=4.6,iris=((62,40,26),(126,86,54)),wimper=1.0,haut=(140,88,76))}
rng=np.random.default_rng(4)
for w,a in A.items():
    im=Image.open(f'{Q}/person-{w}-vorn.webp').convert('RGB').crop((500,a['y0'],700,a['y0']+60)).resize((200*K*U,60*K*U),Image.LANCZOS).filter(ImageFilter.GaussianBlur(3));B=np.array(im).astype(float);h,b=B.shape[:2];yy,xx=np.mgrid[:h,:b]/(K*U);xx+=500;yy+=a['y0']
    mix=lambda c,m:B*(1-m[...,None])+np.asarray(c,float)*m[...,None]
    weich=lambda v,k=.35:np.clip(.5+v/(2*k),0,1)
    for (ox,oy),(ix,iy),(cx,cy) in a['augen']:
        t=(xx-ox)/(ix-ox);tt=np.clip(t,0,1);ba=oy+(iy-oy)*tt;p=np.maximum(0,4*tt*(1-tt));ob=ba-a['hu']*p**.62*(1+.12*(.5-tt));un=ba+a['hl']*p**.8
        auf=np.minimum(yy-ob,un-yy)*((t>0)&(t<1))-9*((t<=0)|(t>=1));m=weich(auf)
        d=np.hypot(xx-cx,yy-cy);schatten=np.clip((yy-ob)/6.5,0,1)
        skl=np.stack([np.full_like(xx,v) for v in(204,189,181)],-1)*(.60+.36*schatten)[...,None];skl*=(1-.22*np.clip(np.abs(tt-.5)*2,0,1)**2)[...,None];skl[...,1:]*=(1-.16*np.clip(tt-.8,0,1)*5)[...,None]
        B=mix(skl,m)if 0 else B*(1-m[...,None])+skl*m[...,None]
        wi=np.arctan2(yy-cy,xx-cx);fa=.5+.5*np.sin(wi*37+3*np.sin(wi*5));fa=.6*fa+.4*(.5+.5*np.sin(wi*71+1));e=np.clip(d/a['r'],0,1);c0,c1=[np.array(c,float) for c in a['iris']]
        ir=c0+(c1-c0)*((.30+.55*fa)*np.exp(-((e-.58)/.3)**2))[...,None]*1.25;ir*=(1-.62*np.clip((e-.78)/.22,0,1)**1.5)[...,None];ir*=(.52+.48*schatten)[...,None];ir*=(1+.35*np.clip((yy-cy)/a['r'],-.3,1))[...,None]
        mi=weich(a['r']-d,.5)*m;B=B*(1-mi[...,None])+ir*mi[...,None];B=mix((14,11,11),weich(a['r']*.40-d,.35)*m)
        for lx,ly,lr,s in((-2.3,-2.4,1.35,.95),(2.6,2.7,.8,.28)):B=mix((248,250,255),weich(lr-np.hypot(xx-cx-lx,yy-cy-ly),.45)*m*s)
        # Tränenwinkel, unterer Lidrand, Lidstrich, Lidfalte
        B=mix((196,132,122),np.exp(-(((xx-ix)/3.2)**2+((yy-iy)/1.7)**2))*.75*(t<1.05))
        inn=((t>-.02)&(t<1.02));B=mix((214,164,150),np.exp(-((yy-un-.5)/.7)**2)*.45*p**.5*inn);st=a['wimper'];B=mix((40,26,22),np.clip(np.exp(-((yy-ob+.15)/(.75+.55*st*(1-tt)))**2)*(.62+.3*st),0,1)*p**.22*inn);B=mix((70,44,38),np.exp(-((yy-un-.9)/.65)**2)*(.18+.2*st)*p**.5*inn)
        B=mix(a['haut'],np.exp(-((yy-ob+4.0)/.75)**2)*.42*p**.7*inn)
        L=Image.new('L',(b,h));z=ImageDraw.Draw(L);px=lambda x,y:((x-500)*K*U,(y-a['y0'])*K*U);sg=np.sign(ox-ix)
        for oben,anz,ln in((1,int(26+20*st),3.0+2.3*st),(0,int(14+8*st),1.2+.7*st)):
            for u in np.linspace(.04,.90,anz)+rng.normal(0,.008,anz):
                q=max(0,4*u*(1-u));bx=ox+(ix-ox)*u;by=oy+(iy-oy)*u;by=by-a['hu']*q**.62*(1+.12*(.5-u)) if oben else by+a['hl']*q**.8;l=ln*(.65+.55*(1-u))*rng.uniform(.75,1.1);dx=sg*l*(.95-1.15*u);dy=(-1 if oben else .8)*l*(.75 if oben else .8)
                pk=[px(bx+dx*s_,by+dy*(s_**1.5)) for s_ in np.linspace(0,1,7)]
                for j in range(6):z.line([pk[j],pk[j+1]],fill=int((190 if oben else 90)*(1-j/8)),width=max(1,round((3.2 if oben else 2.2)*(1-j/6.5))))
        B=mix((30,20,17),G(np.array(L).astype(float)/255,.8)*(.55+.4*st))
    o=Image.fromarray(np.clip(B,0,255).astype(np.uint8)).resize((200*K,60*K),Image.LANCZOS);o.save(f'{Z}/person-{w}-augen.webp',quality=90,method=6);print(w,o.size)
