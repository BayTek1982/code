"""Berechnet das Gelaende (Rauschen + Wasser-Erosion). Aufruf: python terrain.py ziel.npz"""
import numpy as np, numba as nb, sys
from scipy.ndimage import zoom, gaussian_filter
N=1024; L=44.0
def noise(X,Y,seed):
    r=np.random.default_rng(seed); G=r.random((512,512))*2*np.pi
    xi=np.floor(X).astype(int); yi=np.floor(Y).astype(int); fx=X-xi; fy=Y-yi
    f=lambda t:t*t*t*(t*(t*6-15)+10)
    def g(a,b):
        t=G[(xi+a)%512,(yi+b)%512]; return np.cos(t)*(fx-a)+np.sin(t)*(fy-b)
    u,v=f(fx),f(fy)
    return ((g(0,0)*(1-u)+g(1,0)*u)*(1-v)+(g(0,1)*(1-u)+g(1,1)*u)*v)*1.5
@nb.njit(cache=False)
def erode(h,n,seed):
    np.random.seed(seed); S=h.shape[0]
    for _ in range(n):
        x=np.random.random()*(S-3)+1; y=np.random.random()*(S-3)+1
        dx=dy=0.0; sp=1.0; w=1.0; sed=0.0
        for _s in range(70):
            i=int(x); j=int(y); u=x-i; v=y-j
            a=h[j,i]; b=h[j,i+1]; c=h[j+1,i]; d=h[j+1,i+1]
            gx=(b-a)*(1-v)+(d-c)*v; gy=(c-a)*(1-u)+(d-b)*u
            h0=(a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v
            dx=dx*.08-gx*.92; dy=dy*.08-gy*.92
            l=(dx*dx+dy*dy)**.5
            if l<1e-9: break
            dx/=l; dy/=l; nx=x+dx; ny=y+dy
            if nx<1 or ny<1 or nx>=S-2 or ny>=S-2: break
            i2=int(nx); j2=int(ny); u2=nx-i2; v2=ny-j2
            h1=(h[j2,i2]*(1-u2)+h[j2,i2+1]*u2)*(1-v2)+(h[j2+1,i2]*(1-u2)+h[j2+1,i2+1]*u2)*v2
            dh=h1-h0; cap=max(-dh,.01)*sp*w*4
            if dh>0 or sed>cap:
                q=min(dh,sed) if dh>0 else (sed-cap)*.3
                sed-=q
                h[j,i]+=q*(1-u)*(1-v); h[j,i+1]+=q*u*(1-v); h[j+1,i]+=q*(1-u)*v; h[j+1,i+1]+=q*u*v
            else:
                q=min((cap-sed)*.3,-dh); sed+=q
                for oy in range(-2,3):
                    for ox in range(-2,3):
                        jj=j+oy; ii=i+ox
                        if 0<=jj<S and 0<=ii<S:
                            h[jj,ii]-=q*max(0.,2.6-(ox*ox+oy*oy)**.5)/20.6
            sp=(max(0.,sp*sp-dh*4))**.5; w*=.985; x=nx; y=ny
x=np.linspace(-L/2,L/2,N); X,Y=np.meshgrid(x,x)
wx=X+1.1*noise(X*.22,Y*.22,1); wy=Y+1.1*noise(X*.22,Y*.22,2)
h=np.zeros_like(X); a=1;f=.115;w=1
for o in range(8):
    n=(1-np.abs(noise(wx*f+o*17,wy*f+o*9,10+o)))**2
    h+=a*n*w; w=np.clip(n*1.2,0,1); a*=.44; f*=2.05
h=(h-np.percentile(h,1))/(np.percentile(h,99.8)-np.percentile(h,1)); h=np.clip(h,0,1.15)
cx=1.6*np.sin(Y*.16)
val=np.clip((np.abs(X-cx)-1.7)/9.5,0,1)**1.15
back=np.clip((Y-7)/10,0,1)**1.2
peak=np.exp(-(((X-.5)/6.5)**2+((Y-17)/5)**2))
m=np.maximum(val,back)
H=(.25+.75*h)*6.2*m + peak*4.6*(.12+.95*h) - .30 + .25*np.clip(m*6,0,1)*h
S=H/ (L/N); S=S.astype(np.float64)       # Hoehe in Gitterzellen
erode(S,900000,3)
H=S*(L/N); H=gaussian_filter(H,.9)
K=1.5; H=zoom(H,K,order=3); M=H.shape[0]
x=np.linspace(-L/2,L/2,M); X,Y=np.meshgrid(x,x)
gy,gx=np.gradient(H,L/M); sl=np.hypot(gx,gy)
for f_,a_ in ((4,.022),(9,.013),(23,.008)): H+=a_*noise(X*f_,Y*f_,int(f_))*np.clip(sl,0.1,1.2)
gy,gx=np.gradient(H,L/M); sl=np.hypot(gx,gy)
r=np.random.default_rng(5); n=2600000
i=r.integers(2,M-2,n); j=r.integers(2,M-2,n)
z=H[j,i]; dens=noise(X[j,i]*.9,Y[j,i]*.9,77)*.5+.55
ok=(z>.05)&(z<2.0+.9*noise(X[j,i]*.7,Y[j,i]*.7,78))&(sl[j,i]<1.15)&(r.random(n)<np.clip(dens,0.03,1)*.42)&(Y[j,i]<19)
T=np.stack([X[j,i],Y[j,i],z],-1)[ok]
np.savez(sys.argv[1],H=H.astype('f4'),L=L,T=T.astype('f4')); print(M,len(T),H.max())
