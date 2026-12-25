"""Legt die Canva-Fotos (vorn/hinten) auf den neutralen MakeHuman-Körper (CC0): verformt ihn zeilenweise auf die Umrisse der Fotos und speichert Punkte + zwei Textur-Koordinaten."""
import numpy as np,sys,json
from PIL import Image
from scipy.ndimage import gaussian_filter1d as gf,gaussian_filter,median_filter,distance_transform_edt as edt,binary_closing
from scipy.sparse import coo_matrix,diags
KOERPER,BILDER,ZIEL=sys.argv[1:4]
P=np.fromfile(KOERPER+'.pos',np.float32).reshape(-1,3).astype(float);F=np.fromfile(KOERPER+'.idx',np.uint32).reshape(-1,3)
u,inv=np.unique(np.round(P,5),axis=0,return_inverse=True);inv=inv.ravel();P=u;F=inv[F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
# Augenhöhlen durch eine glatte, leicht gewölbte Fläche ersetzen
from scipy.spatial import Delaunay
from scipy.interpolate import RBFInterpolator
from collections import Counter
for s in(1,-1):
    d=np.hypot((P[:,0]*s-.029)/.021,(P[:,1]-1.515)/.0125);vor=P[:,2]>.0;drin=(d<1)&vor;f=drin[F].any(1);z=Counter()
    for a_,b_ in np.sort(np.vstack([F[f][:,[0,1]],F[f][:,[1,2]],F[f][:,[2,0]]]),1).tolist():z[a_,b_]+=1
    alle=Counter(map(tuple,np.sort(np.vstack([F[~f][:,[0,1]],F[~f][:,[1,2]],F[~f][:,[2,0]]]),1).tolist()));rand_=[k for k,v in z.items() if v==1 and k in alle]
    from collections import defaultdict
    nb=defaultdict(list)
    for a_,b_ in rand_:nb[a_].append(b_);nb[b_].append(a_)
    kr=[rand_[0][0]];vorher=None
    while True:
        w=[q for q in nb[kr[-1]] if q!=vorher];vorher=kr[-1]
        if w[0]==kr[0]:break
        kr.append(w[0])
    ring=np.flatnonzero((d>1.02)&(d<1.9)&vor);ring=ring[P[ring,2]>P[ring,2].max()-.03];fl=RBFInterpolator(P[ring,:2],P[ring,2],kernel='thin_plate_spline',smoothing=1e-6)
    gx,gy=np.meshgrid(np.linspace(-.022,.022,30)+.029*s,np.linspace(-.014,.014,20)+1.515);g=np.column_stack([gx.ravel(),gy.ravel()]);from matplotlib.path import Path
    pf=Path(P[kr,:2]);g=g[pf.contains_points(g)];abst=np.min(np.linalg.norm(g[:,None]-P[kr,:2][None],axis=2),1);g=g[abst>.0009]
    r=np.hypot((g[:,0]*s-.029)/.017,(g[:,1]-1.515)/.0095);gz=fl(g)+.0022*np.clip(1-r**2,0,1)
    pt=np.vstack([P[kr,:2],g]);T_=Delaunay(pt).simplices;T_=T_[pf.contains_points(pt[T_].mean(1))];q=pt[T_];o=(q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0]);T_=np.where((o<0)[:,None],T_[:,::-1],T_)
    m_=np.r_[kr,np.arange(len(g))+len(P)];P=np.vstack([P,np.column_stack([g,gz])]);F=np.vstack([F[~f],m_[T_]]);
    # zweite Lage knapp dahinter, etwas größer: deckt feine Spalten am Rand
    gx,gy=np.meshgrid(np.linspace(-.0245,.0245,32)+.029*s,np.linspace(-.0155,.0155,22)+1.515);g2=np.column_stack([gx.ravel(),gy.ravel()]);z2=fl(g2)-.0004+.0022*np.clip(1-np.hypot((g2[:,0]*s-.029)/.017,(g2[:,1]-1.515)/.0095)**2,0,1);T2=Delaunay(g2).simplices;q=g2[T2];o=(q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0]);T2=np.where((o<0)[:,None],T2[:,::-1],T2);F=np.vstack([F,T2+len(P)]);P=np.vstack([P,np.column_stack([g2,z2])])
    print('Auge',s,'Rand',len(kr),'von',len(rand_),'neu',len(g))
b_=np.unique(F);nn_=-np.ones(len(P),int);nn_[b_]=np.arange(len(b_));P=P[b_];F=nn_[F]
n=len(P)
def lap(P,F):
    e=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.vstack([e,e[:,::-1]]);A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(P),len(P))).tocsr();A.data[:]=1;return diags(1/np.maximum(1,np.asarray(A.sum(1)).ravel()))@A
L=lap(P,F)
def glatt(P,w,k):
    for _ in range(k): P=P+(w[:,None]*.6)*(L@P-P)
    return P
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
S0=1.0
# Arme: Handflächen nach vorn drehen
def ist_arm(P): return (P[:,1]<1.125)&(P[:,1]>.6)&(np.abs(P[:,0])>np.interp(P[:,1],[.6,.66,.72,.84,.9,.96,1.02,1.08,1.13],[.19,.18,.187,.186,.17,.155,.14,.133,.128]))
arm=ist_arm(P)
for s in(1,-1):
    m=arm&(P[:,0]*s>0);ys=np.linspace(.66,1.12,40);cx=[];cz=[]
    for y in ys:
        q=P[m&(np.abs(P[:,1]-y)<.02)];cx.append((q[:,0].min()+q[:,0].max())/2);cz.append((q[:,2].min()+q[:,2].max())/2)
    cx=gf(cx,3);cz=gf(cz,3);q=P[m];th=np.radians(82)*(1-ss(.83,1.04,q[:,1]))*s
    X=q[:,0]-np.interp(q[:,1],ys,cx);Z=q[:,2]-np.interp(q[:,1],ys,cz);P[m,0]+=X*np.cos(th)+Z*np.sin(th)-X;P[m,2]+=-X*np.sin(th)+Z*np.cos(th)-Z
def netzmaske(P,F,px=1200):  # Umriss von vorn als Raster, 1 px = 1.62/px m
    from PIL import ImageDraw
    im=Image.new('L',(px,px));d=ImageDraw.Draw(im);f=px/1.70
    for a in np.column_stack([P[F][:,:,0]*f+px/2,(1.66-P[F][:,:,1])*f]): d.polygon([(a[0],a[3]),(a[1],a[4]),(a[2],a[5])],fill=255)
    return np.array(im)>0,f
def knoten(M,cx,oben,unten,yhand):
    """je Zeile und Seite: Körper innen/außen, Arm innen/außen (Pixel ab Mitte)"""
    H=M.shape[0];R={}
    for s in(1,-1):
        K=np.full((H,4),np.nan)
        for y in range(oben,unten+1):
            z=M[y,cx:] if s>0 else M[y,:cx][::-1];d=np.flatnonzero(np.diff(np.r_[0,z.astype(int),0]));st,en=d[::2],d[1::2];ok=en-st>3;st,en=st[ok],en[ok]
            if not len(st):continue
            K[y,0]=st[0];K[y,1]=en[0]
            if len(st)>1 and y<yhand:K[y,2]=st[1];K[y,3]=en[-1]
        g=np.flatnonzero(~np.isnan(K[:,2]));mitte=(oben+unten)//2;g0=g[g>oben+(unten-oben)*.2][0]
        # Achsel: erste Zeile, ab der die Lücke dauerhaft offen ist
        for y in g:
            if y>oben+(unten-oben)*.2 and not np.isnan(K[y:y+12,2]).any():g0=y;break
        g1=g[-1];gx=np.median((K[g0:g0+6,1]+K[g0:g0+6,2])/2)
        for y in range(oben,g0):
            a=K[y,1] if np.isnan(K[y,3]) else K[y,3];q=min(gx,.75*a);K[y]=[0,q,q,a]
        for y in range(g0,g1+1):
            if np.isnan(K[y,2]):K[y,2:]=np.nan
        for c in range(4):
            v=K[oben:unten+1,c];i=np.flatnonzero(~np.isnan(v));v=np.interp(np.arange(len(v)),i,v[i]);j=g0-oben;v[j:]=median_filter(v[j:],41,mode='nearest');K[oben:unten+1,c]=v
        R[s]=(K,g0,g1)
    return R
def werte(K,y,c,o,u): return np.interp(y,np.arange(o,u+1),K[o:u+1,c])
LM={'koerper':[1.62,1.515,1.475,1.452,1.414,1.372,1.335,None,.715,.45,.085,0],'arm':[None,.845,.672]}
FOTO={'mann':dict(H=1.74,vorn=([45,212,282,322,397,430,516,None,1500,1968,2472,0],[None,1356,1613]),hinten=([49,212,282,322,372,430,505,None,1470,1920,2460,0],[None,1356,1590])),
      'frau':dict(H=1.66,vorn=([89,265,330,360,425,447,535,None,1450,1896,2472,0],[None,1351,1597]),hinten=([89,265,330,360,405,447,530,None,1430,1896,2460,0],[None,1351,1575]))}
nurl=[a for a in sys.argv[4:] if a[0]!='-'] or['mann','frau']
for wer in nurl:
    Q=P.copy();y=Q[:,1];x=np.abs(Q[:,0]);torso=~arm
    # Brust/Becken glätten: Stoff bzw. Männerbrust
    br=torso*ss(1.04,1.10,y)*(1-ss(1.27,1.33,y))*(Q[:,2]>-.02)*(1-ss(.13,.16,x));be=torso*ss(.60,.66,y)*(1-ss(.93,.97,y))*(1-ss(.17,.2,x))
    if wer=='mann':
        Q=glatt(Q,br,1600);
    else: Q=glatt(Q,br,150)
    Q=glatt(Q,be,60)
    MT,f=netzmaske(Q,F);H=MT.shape[0];zy=lambda y:(1.66-y)*f
    o,un=[int(v) for v in np.flatnonzero(MT.any(1))[[0,-1]]];KT=knoten(MT,H//2,o,un,zy(.60))
    erg={}
    for seite in('vorn','hinten'):
        A=np.array(Image.open(f'{BILDER}/{wer}-{seite}.webp').convert('RGBA'))[:,:,3];
        if seite=='hinten':A=A[:,::-1]
        M=binary_closing(A>128,iterations=2);from scipy.ndimage import label
        lb,k=label(M);M=lb==1+np.argmax(np.bincount(lb.ravel())[1:]);r=np.flatnonzero(M.any(1));po,pu=int(r[0]),int(r[-1]);c=[int((np.flatnonzero(M[yy])[0]+np.flatnonzero(M[yy])[-1])/2) for yy in range(po+100,po+250,10)];cx=int(np.median(c))
        kl,al=[list(v) for v in FOTO[wer][seite]];kl[-1]=pu;kl[0]=po;KP=knoten(M,cx,po,pu,al[2]+60)
        nx=np.zeros(n);ny=np.zeros(n);kz=np.ones(n)
        for s in(1,-1):
            (kt,t0,t1),(kp,p0,p1)=KT[s],KP[s];yt0=1.66-t0/f
            for teil in('koerper','arm'):
                m=(Q[:,0]*s>=0) if s>0 else (Q[:,0]<0);m=m&(arm if teil=='arm' else ~arm)
                lt=[v if v is not None else yt0 for v in LM[teil]];lp=[v if v is not None else p0 for v in(kl if teil=='koerper' else al)]
                if teil=='arm':lt=[1.372,1.335]+lt+[.64];lp=[kl[5],kl[6]]+lp+[lp[-1]+(lp[-1]-lp[-2])*.18]
                lt,lp=np.array(lt),np.array(lp,float);yy=np.linspace(-.01,1.63,700);yp=gf(np.interp(yy,lt[::-1],lp[::-1]),4,mode='nearest');yp+=0
                Yp=np.interp(Q[m,1],yy,yp);Yt=zy(Q[m,1]);X=np.abs(Q[m,0])*f
                sg=lambda K,a,b,q=3:np.column_stack([gf(K[a:b+1,c],q if c<2 else 5,mode='nearest') for c in range(4)])
                kts,kps=sg(kt,o,un,6),sg(kp,po,pu,14);NT=np.column_stack([np.interp(Yt,np.arange(o,un+1),kts[:,c]) for c in range(4)]);NP=np.column_stack([np.interp(Yp,np.arange(po,pu+1),kps[:,c]) for c in range(4)])
                i0,i1=(0,1) if teil=='koerper' else (2,3)
                ueber=Yt<t0  # oberhalb der Achsel stückweise über alle Knoten
                a=(X-NT[:,i0])/np.maximum(4,NT[:,i1]-NT[:,i0]);x1=NP[:,i0]+a*(NP[:,i1]-NP[:,i0])
                innen=X<=NT[:,1];b=np.where(innen,X/np.maximum(1,NT[:,1])*NP[:,1],NP[:,1]+(X-NT[:,1])/np.maximum(3,NT[:,3]-NT[:,1])*(NP[:,3]-NP[:,1]))
                x1=np.where(ueber,b,x1)
                if teil=='koerper':
                    kp_=dict(mann=[0,47,119,131,150],frau=[0,49,120,130,150])[wer];kopf=ss(1.375,1.425,Q[m,1]);x1=x1*(1-kopf)+kopf*np.interp(np.abs(Q[m,0]),[0,.029,.068,.0815,.095],kp_)
                nx[m]=s*x1;ny[m]=Yp
                g=(1.62*f)/(pu-po);kz[m]=np.clip(np.where(ueber,NP[:,3]/np.maximum(8,NT[:,3]),(NP[:,i1]-NP[:,i0])/np.maximum(8,NT[:,i1]-NT[:,i0]))*g,.8,1.3)
        erg[seite]=(nx,ny,kz,po,pu,cx)
    nx,ny,kz,po,pu,cx=erg['vorn'];m=FOTO[wer]['H']/(pu-po)
    kk=ss(1.375,1.425,Q[:,1])*(~arm);kz=kz*(1-kk)+kk*(1.13 if wer=='mann' else 1.1)
    kz=glatt(np.column_stack([kz]*3),np.ones(n),60)[:,0]
    zc=np.zeros(n)
    for grp in(arm&(Q[:,0]>0),arm&(Q[:,0]<0),~arm):
        ys=np.linspace(0,1.62,100);c=[]
        for yy in ys:
            q=Q[grp&(np.abs(Q[:,1]-yy)<.02),2];c.append((q.min()+q.max())/2 if len(q) else np.nan)
        c=np.array(c);i=~np.isnan(c);zc[grp]=np.interp(Q[grp,1],ys,gf(np.interp(ys,ys[i],c[i]),2.5))
    V=np.column_stack([nx*m,(pu-ny)*m,(zc+(Q[:,2]-zc)*kz)*FOTO[wer]['H']/1.62])
    V[:,2]=glatt(V,np.clip((~arm)*ss(.55,.62,Q[:,1])*(1-ss(.98,1.04,Q[:,1])),0,1),25)[:,2]
    if wer=='mann': # Brustkorb und Bauch: Tiefe aus dem anatomischen Mann-Modell (haut-mann), statt aus dem geglätteten Grundkörper
        MP=np.fromfile('mann.pos',np.float32).reshape(-1,3).astype(float);MF=np.fromfile('mann.idx',np.uint32).reshape(-1,3);zuf=np.random.default_rng(3)
        def punkte(P,F,k=600000):
            fl=np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1);i=zuf.choice(len(F),k,p=fl/fl.sum());u,v=zuf.random((2,k));g=u+v>1;u[g],v[g]=1-u[g],1-v[g];return P[F[i,0]]+u[:,None]*(P[F[i,1]]-P[F[i,0]])+v[:,None]*(P[F[i,2]]-P[F[i,0]])
        armM=lambda q:(q[:,1]<1.17)&(np.abs(q[:,0])>np.interp(q[:,1],[.88,.9,1.02,1.08,1.14,1.17],[.2,.2,.165,.165,.155,.15]))
        a_=punkte(MP,MF);a_=a_[~armM(a_)];b_=punkte(V,F[~arm[F].any(1)]);Y0,YS,NY,NX=.88,.008,78,26
        def karte(q):
            q=q[(q[:,1]>Y0)&(q[:,1]<Y0+NY*YS)];iy=((q[:,1]-Y0)/YS).astype(int);W=np.array([np.percentile(np.abs(q[iy==k,0]),99.5) for k in range(NY)]);W=np.minimum(gf(W,2),.19);ix=np.minimum((np.abs(q[:,0])/W[iy]*20).astype(int),NX-1);v_=np.full((NY,NX),-9.);h_=np.full((NY,NX),9.);np.maximum.at(v_,(iy,ix),q[:,2]);np.minimum.at(h_,(iy,ix),q[:,2])
            for m_ in(v_,h_):
                for k in range(NY):
                    ok=np.abs(m_[k])<5;m_[k]=np.interp(np.arange(NX),np.flatnonzero(ok),m_[k][ok])
            return W,gaussian_filter(v_,1.3,mode='nearest'),gaussian_filter(h_,1.3,mode='nearest')
        WM,vM,hM=karte(a_);WV,vV,hV=karte(b_)
        from scipy.ndimage import map_coordinates
        iy=(V[:,1]-Y0)/YS-.5;fr=np.abs(V[:,0])/np.interp(iy,np.arange(NY),WV)*20-.5;ho=lambda K:map_coordinates(K,[iy,fr],order=1,mode='nearest')
        zv,zh,mv,mh=ho(vV),ho(hV),ho(vM),ho(hM);off=np.mean([(vV[k,:12]+hV[k,:12]-vM[k,:12]-hM[k,:12]).mean()/2 for k in(8,9,10,11,66,67,68)])
        ra=np.clip((V[:,2]-zh)/np.maximum(.03,zv-zh),0,1);zn=off+mh+ra*(mv-mh);w_=(~arm)*ss(.93,1.01,V[:,1])*(1-ss(1.41,1.47,V[:,1]))*np.where(V[:,1]>1.15,1-ss(.12,.17,np.abs(V[:,0])),1);V[:,2]+=w_*(zn-V[:,2])
        V[:,2]=glatt(V,(~arm)*ss(.90,.95,V[:,1])*(1-ss(1.42,1.48,V[:,1])),14)[:,2];print('Mann-Tiefe angepasst, Versatz',off.round(3))
    rand=lambda a,c:a*(1-3/np.maximum(40,np.abs(a)))+c
    uv=np.column_stack([rand(nx,cx)/1200,ny/2700]);bx,by,_,_,_,bc=erg['hinten'];ub=np.column_stack([1-rand(bx,bc)/1200,by/2700])
    # Hände aus dem Foto-Umriss aufbauen (Finger genau wie im Bild)
    A={};
    for seite in('vorn','hinten'):
        a=np.array(Image.open(f'{BILDER}/{wer}-{seite}.webp').convert('RGBA'))[:,:,3].astype(float)/255;A[seite]=a if seite=='vorn' else a[:,::-1]
    hg=int(FOTO[wer]['vorn'][1][1])+6;hb=int(FOTO[wer]['hinten'][1][1])+6
    ny_=ny.copy();weg=arm&(ny>hg+30);Fk=F[~weg[F].any(1)]
    neuV=[];neuU=[];neuB=[];neuF=[];basis=n
    for s in(1,-1):
        def feld(a,y0,c):
            y1=y0+330;tl=a[y0:y1]
            if s>0:x0=c+int(KP_[0]);R=tl[:,x0:]
            else:x0=0;R=tl[:,:c-int(KP_[0])]
            lb,k=label(R>.5);z=np.bincount(lb.ravel());z[0]=0;return np.where(lb==z.argmax(),R,0),x0
        from scipy.ndimage import label
        KP_=[230];Rv,xv=feld(A['vorn'],hg,cx);KP_=[230];Rh,xh=feld(A['hinten'],hb,bc)
        bb=lambda R:(lambda y,x:(y[0],y[-1],x[0],x[-1]))(np.flatnonzero((R>.5).any(1)),np.flatnonzero((R>.5).any(0)))
        bv,bh=bb(Rv),bb(Rh);R=gaussian_filter(np.pad(Rv,3),1.0);yy,xx=np.arange(0,R.shape[0],3),np.arange(0,R.shape[1],3)
        inn=R>.5;di=edt(inn)-edt(~inn);G=di[np.ix_(yy,xx)]>-3.6
        gy,gx=np.gradient(gaussian_filter(di,1.2));idx=-np.ones(G.shape,int);pt=np.argwhere(G);idx[G]=np.arange(len(pt));py,px=yy[pt[:,0]].astype(float),xx[pt[:,1]].astype(float)
        dd=di[py.astype(int),px.astype(int)];rd=dd<.9;gl=np.hypot(gy,gx)+1e-6
        a_,b_=py.astype(int),px.astype(int);py=np.where(rd,py-gy[a_,b_]/gl[a_,b_]*dd,py);px=np.where(rd,px-gx[a_,b_]/gl[a_,b_]*dd,px);dd=np.where(rd,0,dd)
        # Dicke: Finger rund, Handfläche etwa 26 mm, am Handgelenk wie der Arm
        dm=dd*m;D=.0125*(1-np.exp(-(dm/.0085)));D=np.where(dd==0,0,np.sqrt(np.maximum(0,D*.0125)));D=gaussian_filter(np.where(G,0,0.),1)[pt[:,0],pt[:,1]]+D
        w=arm&(Q[:,0]*s>0)&(np.abs(ny-hg-8)<22);zm=(V[w,2].min()+V[w,2].max())/2;w2=arm&(Q[:,0]*s>0)&(np.abs(ny-hg-110)<60);zf=V[w2,2].mean();dick=(V[w,2].max()-V[w,2].min())/2
        hoch=py-3;D=D*np.interp(hoch,[0,60],[dick*.86/.0125,1.0]);zz=zm+(zf-zm)*np.clip(hoch/200,0,1)
        X=(px-3+xv-cx);U=np.column_stack([(px-3+xv)/1200,(hoch+hg)/2700]);qy=bh[0]+(hoch-bv[0])*(bh[1]-bh[0])/(bv[1]-bv[0]);qx=bh[2]+(px-3-bv[2])*(bh[3]-bh[2])/(bv[3]-bv[2]);UB=np.column_stack([1-(qx+xh)/1200,(qy+hb)/2700])
        k=len(pt);tri=[]
        for i,j in np.argwhere(G[:-1,:-1]&G[1:,1:]):
            a,d_=idx[i,j],idx[i+1,j+1]
            if G[i,j+1]:tri.append((a,d_,idx[i,j+1]))
            if G[i+1,j]:tri.append((a,idx[i+1,j],d_))
        for i,j in np.argwhere(G[:-1,1:]&G[1:,:-1]&~(G[:-1,:-1]&G[1:,1:])):
            a,d_=idx[i,j+1],idx[i+1,j]
            if G[i,j]:tri.append((idx[i,j],d_,a))
            if G[i+1,j+1]:tri.append((a,d_,idx[i+1,j+1]))
        tri=np.array(tri);ce=np.column_stack([py[tri].mean(1),px[tri].mean(1)]).round().astype(int);tri=tri[di[ce[:,0],ce[:,1]]>-.8]
        for sg_ in(1,-1):
            neuV.append(np.column_stack([X*m,(pu-hoch-hg)*m,zz+sg_*D]));neuU.append(U);neuB.append(UB);neuF.append((tri if sg_>0 else tri[:,::-1])+basis);basis+=k
    V=np.vstack([V]+neuV);uv=np.vstack([uv]+neuU);ub=np.vstack([ub]+neuB);Fk=np.vstack([Fk]+neuF);nutz=np.unique(Fk);nn=-np.ones(len(V),int);nn[nutz]=np.arange(len(nutz));V,uv,ub,Fk=V[nutz],uv[nutz],ub[nutz],nn[Fk]
    aus=np.column_stack([V,uv,ub]).astype(np.float32)
    aus.tofile(f'{ZIEL}/person-{wer}.pos');Fk.astype(np.uint32).tofile(f'{ZIEL}/person-{wer}.idx')
    print(wer,len(V),len(Fk),V.min(0).round(3),V.max(0).round(3),'Achsel',[ (KT[s][1],KP[s][1]) for s in(1,-1)])
    # Fotos mit ausgedehntem Rand (keine dunklen Säume)
    for seite in('vorn','hinten'):
        I=np.array(Image.open(f'{BILDER}/{wer}-{seite}.webp').convert('RGBA'));voll=I[:,:,3]>250;from scipy.ndimage import binary_erosion
        voll=binary_erosion(voll,iterations=2);ix=edt(~voll,return_distances=False,return_indices=True);B_=I[ix[0],ix[1]][:,:,:3].copy()
        if (wer,seite)==('frau','vorn'): # Haarknoten, der unter den Ohren hervorschaut, durch Haut ersetzen
            Vor=B_.astype(float).copy();mm_=np.zeros(B_.shape[:2])
            for y_ in range(334,425):
                z_=B_[y_].astype(float).sum(1);gr=.72*np.median(z_[560:640])
                for r_ in(1,-1):
                    x_=600+70*r_
                    while 440<x_<760 and z_[x_]>gr:x_+=r_
                    if 440<x_<760:
                        c_=B_[y_,x_-14*r_-4:x_-14*r_+5].mean(0);xs=np.arange(x_-10*r_,600+230*r_,r_);Vor[y_,xs]=c_;mm_[y_,xs]=1
            mm_=gaussian_filter(mm_,2);Vor=np.stack([gaussian_filter(Vor[:,:,q_],(4,1)) for q_ in range(3)],-1);B_=(B_*(1-mm_[...,None])+Vor*mm_[...,None]).astype(np.uint8)
        Image.fromarray(B_).save(f'{ZIEL}/person-{wer}-{seite}.webp',quality=86,method=6)
