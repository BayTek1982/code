import numpy as np,wave
sr=44100;L=28;n=sr*L;o=np.zeros(n);r=np.random.default_rng(7);b=60/112;hz=lambda m:440*2**((m-69)/12)
def add(s,t,v):
    i=int(t*sr);k=min(len(s),n-i)
    if k>0:o[i:i+k]+=s[:k]*v
A=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]]
for bar in range(int(L/(4*b))+1):
    t0=bar*4*b;c=A[bar%4];t=np.arange(int(4*b*sr))/sr;env=np.minimum(1,t/.4)*np.minimum(1,(4*b-t)/.4)
    add(sum(np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m)*1.004*t) for m in c)*env,t0,.035)
    for q in(.5,1.5,2.75,3.5):
        t=np.arange(int(.35*sr))/sr;add(sum(np.sin(2*np.pi*hz(m+12)*t)+.3*np.sin(4*np.pi*hz(m+12)*t) for m in c)*np.exp(-t*11)*np.minimum(1,t/.004),t0+q*b,.05)
    for q in range(4):
        s=t0+q*b
        if s<3.2: continue
        t=np.arange(int(.3*sr))/sr;add(np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13),s,.4)
        t=np.arange(int(.05*sr))/sr;add(np.diff(r.normal(size=len(t)+1))*np.exp(-t*90),s+b/2,.05)
        if q%2: t=np.arange(int(.14*sr))/sr;add(np.diff(r.normal(size=len(t)+1))*np.exp(-t*32),s,.06)
        t=np.arange(int(.38*b*sr))/sr;add(np.sin(2*np.pi*hz(c[0]-12)*t)*np.minimum(1,t/.01)*np.exp(-t*3),s+b/2,.2)
t=np.arange(n)/sr;o*=np.minimum(1,t/.3)*np.clip((L-t)/2.5,0,1);o=np.tanh(o*1.2);o/=abs(o).max()*1.2
w=wave.open('m.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
