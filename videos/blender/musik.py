"""Ruhige, selbst erzeugte Musik (Flaechen + weiches Klavier + Wind). python musik.py ziel.wav sekunden"""
import numpy as np, sys, wave
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; D=float(sys.argv[2]); n=int(SR*D); t=np.arange(n)/SR; r=np.random.default_rng(4); L=np.zeros((2,n))
hz=lambda m:440*2**((m-69)/12)
bar=D/4; ch=[(50,57,62,66,69),(47,54,62,66,71),(43,55,59,62,69),(45,57,61,64,69)]     # D  Hm  Gmaj9  A
ch[3]=(50,57,62,66,69); ch.insert(3,None); seq=[ch[0],ch[1],ch[2],ch[4]]
for b,c in enumerate(seq):
    s=b*bar; env=np.clip((t-s+.8)/1.6,0,1)*np.clip((s+bar+.8-t)/1.6,0,1); env=env*env*(3-2*env)
    for m in c:
        for c_ in (0,1):
            for det in (-.06,.05): 
                f=hz(m+det*(1 if c_ else -1)); ph=r.random()*6.28
                L[c_]+=env*.022*(np.sin(2*np.pi*f*t+ph)+.28*np.sin(4*np.pi*f*t+ph)+.08*np.sin(6*np.pi*f*t))
notes=[(0,74,.5),(1,78,.4),(2,81,.45),(3,78,.35),(4,71,.5),(5,74,.4),(6,78,.45),(7,76,.35),(8,74,.5),(9,71,.4),(10,67,.4),(11,69,.4),(12,74,.5),(13,69,.35),(14,66,.35)]
for k,m,v in notes:
    s=int((k*bar/4+.35)*SR); 
    if s>=n: continue
    q=np.arange(n-s)/SR; f=hz(m); y=sum(a*np.sin(2*np.pi*f*h*q)*np.exp(-q*(.9+h*.9)) for h,a in ((1,1),(2,.35),(3,.12),(4,.05)))*np.clip(q/.012,0,1)
    p=.5+.25*np.sin(k*1.7); L[0,s:]+=y*v*.17*(1-p); L[1,s:]+=y*v*.17*p
ir=r.normal(size=(2,int(SR*2.8)))*np.exp(-np.arange(int(SR*2.8))/SR*2.1); ir=sosfilt(butter(2,3500,fs=SR,output='sos'),ir); ir/=np.sqrt((ir**2).sum(1,keepdims=True))
L=L+.45*np.stack([fftconvolve(L[c],ir[c])[:n] for c in (0,1)])
w=sosfilt(butter(2,[180,700],'band',fs=SR,output='sos'),r.normal(size=(2,n)))*(.6+.4*np.sin(2*np.pi*t/6.5)); L+=.012*w/w.std()
L*=np.clip(t/1.2,0,1)*np.clip((D-t)/1.8,0,1); L*=.7/np.abs(L).max()
with wave.open(sys.argv[1],'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((L.T*32767).astype('<i2').tobytes())
