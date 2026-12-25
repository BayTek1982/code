"""Verformungsfeld Mann (Z-Anatomy) → Frau (Foto-Körper): Haut auf Haut, innen glatt fortgesetzt. Ausgabe: Gitter int16 (Zehntel-mm)."""
import numpy as np,json,sys
from PIL import Image,ImageDraw
from scipy.spatial import cKDTree as KD
from scipy.interpolate import RBFInterpolator as RBF
from scipy.ndimage import gaussian_filter1d as gf,median_filter
P=np.fromfile('mann.pos',np.float32).reshape(-1,3).astype(float);F=np.fromfile('mann.idx',np.uint32).reshape(-1,3)
A=np.fromfile('flach/person-frau.pos',np.float32).reshape(-1,7)[:,:3].astype(float);B=np.fromfile('flach/person-frau.idx',np.uint32).reshape(-1,3)
u,inv=np.unique(np.round(P,4),axis=0,return_inverse=True);P=u;F=inv.ravel()[F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
# Die Haut ist doppelt (außen + innen): nur die äußere Schicht behalten
n0=np.zeros_like(P);cr=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
for k in range(3):np.add.at(n0,F[:,k],cr)
n0/=np.maximum(1e-12,np.linalg.norm(n0,axis=1))[:,None];dk,nk=KD(P).query(P,k=60);op=(n0[nk]*n0[:,None]).sum(2)<-.5;to=((P[nk]-P[:,None])*n0[:,None]).sum(2);erst=np.where(op.any(1),op.argmax(1),0);sg=to[np.arange(len(P)),erst];beh=~op.any(1)|(sg<0);print('gegenüber gefunden',op.any(1).mean().round(2),'Dicke mm',(np.median(np.abs(sg[op.any(1)]))*1e3).round(1),'außen',beh.mean().round(2))
F=F[beh[F].all(1)];nz=np.unique(F);nn=-np.ones(len(P),int);nn[nz]=np.arange(len(nz));P=P[nz];F=nn[F]
f=700
def sil(P,F):
    im=Image.new('L',(1000,1300));d=ImageDraw.Draw(im)
    for a in np.column_stack([P[F][:,:,0]*f+500,(1.8-P[F][:,:,1])*f]):d.polygon([(a[0],a[3]),(a[1],a[4]),(a[2],a[5])],fill=255)
    return np.array(im)>0
def kn(P,F,yh):
    M=sil(P,F);r=np.flatnonzero(M.any(1));o,u=r[0],r[-1];R={}
    for s in(1,-1):
        K=np.full((1300,4),np.nan)
        for y in range(o,u+1):
            z=M[y,500:] if s>0 else M[y,:500][::-1];d=np.flatnonzero(np.diff(np.r_[0,z.astype(int),0]));st,en=d[::2],d[1::2];ok=en-st>3;st,en=st[ok],en[ok]
            if len(st)==0:continue
            K[y,:2]=st[0],en[0]
            if len(st)>1 and 1.8-y/f>yh:K[y,2:]=st[1],en[-1]
        lo=int((1.8-1.36)*f);g=[y for y in np.flatnonzero(~np.isnan(K[:,2])) if y>lo and not np.isnan(K[y:y+12,2]).any()][0];gx=(K[g:g+6,1]+K[g:g+6,2]).mean()/2
        for y in range(o,g):a=np.nanmax(K[y,[1,3]]);q=min(gx,.75*a);K[y]=[0,q,q,a]
        for c in range(4):i=np.flatnonzero(~np.isnan(K[:,c]));K[:,c]=np.interp(np.arange(1300),i,K[i,c]);K[g:,c]=median_filter(K[g:,c],31,mode='nearest');K[:,c]=gf(K[:,c],5)
        R[s]=(K/f,1.8-g/f)
    return R
KP,KA=kn(P,F,.70),kn(A,B,.62);print('Achsel',[(KP[s][1].round(3),KA[s][1].round(3)) for s in(1,-1)])
ko=[1.715,1.592,1.555,1.535,1.483,1.465,1.42,None,.765,.445,.075,-.022],[A[:,1].max(),1.544,1.501,1.481,1.438,1.423,1.365,None,.760,.465,.080,A[:,1].min()]
hand=lambda Q,x:Q[(np.abs(Q[:,0])>x)&(Q[:,1]<.85),1].min()
ar=[1.465,1.42,None,1.10,.875,hand(P,.24)],[1.423,1.365,None,1.058,.826,hand(A,.21)];print('Finger',ar[0][-1],ar[1][-1])
def glied(Q,R):
    X=np.abs(Q[:,0]);s=np.where(Q[:,0]>=0,1,-1);y=(1.8-Q[:,1])*f;N=np.zeros((len(Q),4));ax=np.zeros(len(Q))
    for k in(1,-1):m=s==k;N[m]=np.column_stack([np.interp(y[m],np.arange(1300),R[k][0][:,c]) for c in range(4)]);ax[m]=R[k][1]
    return X,s,N,Q[:,1]>ax,(Q[:,1]<=ax)&(X>(N[:,1]+N[:,2])/2)
Xp,sp,Np,ob,arm=glied(P,KP);Xa,sa,Na,oa,arma=glied(A,KA)
Y=np.zeros_like(P);ymap={}
for t,(a,b) in(('k',ko),('a',ar)):
    for s in(1,-1):
        l=[v if v is not None else KP[s][1] for v in a];r=[v if v is not None else KA[s][1] for v in b];yy=np.linspace(-.05,1.75,900);ymap[t,s]=(yy,gf(np.interp(yy,l[::-1],r[::-1]),6,mode='nearest'))
        if t=='a':
            i=yy<l[-1]+.02;
        m=(sp==s)&(arm if t=='a' else ~arm);Y[m,1]=np.interp(P[m,1],*ymap[t,s])+(np.minimum(0,P[m,1]+.022))
for s in(1,-1):
    m=sp==s;y=(1.8-Y[m,1])*f;T=np.column_stack([np.interp(y,np.arange(1300),KA[s][0][:,c]) for c in range(4)]);N=Np[m];X=Xp[m];o,a=ob[m],arm[m]
    k=X/np.maximum(.004,N[:,1])*T[:,1];k2=np.where(X<=N[:,1],k,T[:,1]+(X-N[:,1])/np.maximum(.004,N[:,3]-N[:,1])*(T[:,3]-T[:,1]))
    lin=lambda i,j:T[:,i]+(X-N[:,i])/np.maximum(.005,N[:,j]-N[:,i])*(T[:,j]-T[:,i]);Y[m,0]=s*np.where(o,k2,np.where(a,lin(2,3),lin(0,1)))
def zprof(Q,m,h):
    c=[]
    for y in np.linspace(-.02,1.72,175):
        q=Q[m&(np.abs(Q[:,1]-y)<h),2];c.append([np.percentile(q,1),np.percentile(q,99)] if len(q)>8 else [np.nan]*2)
    c=np.array(c);yy=np.linspace(-.02,1.72,175)
    for j in(0,1):i=~np.isnan(c[:,j]);c[:,j]=gf(np.interp(yy,yy[i],c[i,j]),1.2)
    return yy,c
for s in(1,-1):
    for g in('arm','rest'):
        m=(sp==s)&(arm if g=='arm' else ~arm);ma=(sa==s)&(arma if g=='arm' else ~arma);yy,c=zprof(P,m,.012);y2,d=zprof(A,ma,.012);z0,z1=[np.interp(P[m,1],yy,c[:,j]) for j in(0,1)];w0,w1=[np.interp(Y[m,1],y2,d[:,j]) for j in(0,1)];Y[m,2]=w0+(P[m,2]-z0)/np.maximum(.01,z1-z0)*(w1-w0)
# Auswahl der Stützpunkte: gleichmäßig verteilt
def wahl(Q,r):
    t=KD(Q);frei=np.ones(len(Q),bool);o=[]
    for i in np.random.default_rng(2).permutation(len(Q)):
        if frei[i]:o.append(i);frei[t.query_ball_point(Q[i],r)]=False
    return np.array(o)
schritt=(P[:,1]>.68)&(P[:,1]<.90)&(np.abs(P[:,0])<.075)&(P[:,2]>.0)
hose=~arm&(Y[:,1]>.725)&(Y[:,1]<.93)&(np.abs(Y[:,0])>.03) # Stoff der Hose ist nicht der Körper
brust=~arm&(Y[:,1]>1.10)&(Y[:,1]<1.31)&(np.abs(Y[:,0])<.125)&(Y[:,2]>.02) # weibliche Brust soll die Muskeln darunter nicht verformen
gut=np.flatnonzero(~schritt&~hose&~brust);ix=gut[wahl(P[gut],.022)];print('Stützpunkte',len(ix))
hn=arm&(P[:,1]<.90);fe=wahl(P[ix][hn[ix]],.03)
def normale(P,F):
    n=np.zeros_like(P);c=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for k in range(3):np.add.at(n,F[:,k],c)
    return n/np.maximum(1e-12,np.linalg.norm(n,axis=1))[:,None]
nP,nA=normale(P,F),normale(A,B)
vol=lambda P,F:(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])*P[F].mean(1)).sum()
nP*=np.sign(vol(P,F));nA*=np.sign(vol(A,B));zuA=arma[KD(A).query(A)[1]];S,Z=P[ix],Y[ix].copy();fest=hn[ix]|(P[ix,1]<.05)|(P[ix,1]>1.45)
glattm=lambda Z,s:RBF(S,Z,kernel='linear',smoothing=s,neighbors=None)
R=glattm(Z,.02);
for it in range(5):
    q=R(S);e=1e-3;n=R(S+nP[ix]*e)-q;n/=np.linalg.norm(n,axis=1)[:,None];i=np.zeros(len(q),int)
    for ist in(0,1):
        ja=np.flatnonzero(arma==ist);mm=arm[ix]==ist;i[mm]=ja[KD(A[ja]).query(q[mm])[1]]
    dv=A[i]-q;g=(np.linalg.norm(dv,axis=1)<.035)&(np.abs((n*nA[i]).sum(1))>.6)&~fest
    Z=np.where(g[:,None],q+dv,q*.5+Y[ix]*.5);R=glattm(Z,[.02,.015,.01,.006,.004][it]);print(it,'gleichgerichtet',(n*nA[i]).sum(1).mean().round(2),'Abstand mm',(np.linalg.norm(dv[~fest],axis=1)*1e3).mean().round(2),g.mean().round(2))
G0=np.array([-.38,-.06,-.18]);st=.02;D=np.array([39,93,24]);g=np.stack(np.meshgrid(*[np.arange(n) for n in D],indexing='ij'),-1).reshape(-1,3)*st+G0
nah=KD(P).query(g)[0]<.15;W=np.zeros_like(g);W[nah]=R(g[nah])-g[nah];w=np.round(W*1e4).clip(-32000,32000).astype('<i2').reshape(*D,3)
w.tofile('feld.bin');json.dump(dict(null=G0.tolist(),schritt=st,groesse=D.tolist()),open('feld.json','w'));print(w.nbytes)
F.astype(np.uint32).tofile('warp.idx')
q=R(P)
q.astype(np.float32).tofile('warp3.pos')
