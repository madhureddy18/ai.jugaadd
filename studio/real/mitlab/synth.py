import numpy as np,subprocess,glob,os,re,functools
SR=48000;NM=dict(C=0,Cs=1,D=2,Ds=3,E=4,F=5,Fs=6,G=7,Gs=8,A=9,As=10,B=11)
@functools.lru_cache(None)
def bank(i):
    o={}
    for f in glob.glob(f'/tmp/ft/node_modules/tonejs-instrument-{i}-mp3/*.mp3'):
        m=re.match(r'([A-G]s?)(\d)\.mp3',os.path.basename(f));
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);p=np.abs(x).max()
        if p<1e-4:continue
        k=np.argmax(np.abs(x)>p*.04);o[NM[m.group(1)]+12*(int(m.group(2))+1)]=x[max(0,k-200):]/p
    return o
def note(i,midi,dur,rel=.12,att=.004):
    b=bank(i);k=min(b,key=lambda q:abs(q-midi));r=2**((midi-k)/12);x=b[k];n=int((dur+rel)*SR);t=np.arange(n)*r;t=t[t<len(x)-1];y=np.interp(t,np.arange(len(x)),x).astype(np.float32);n=len(y);e=np.ones(n);a=int(att*SR);e[:a]=np.linspace(0,1,a);R=int(rel*SR);s=int(dur*SR)
    if s<n:e[s:]*=np.linspace(1,0,n-s)**1.5
    return y*e
def put(buf,t,y,g=1.,pan=0.):
    i=int(t*SR);n=min(len(y),buf.shape[1]-i)
    if n>0 and i>=0:buf[0,i:i+n]+=y[:n]*g*min(1,1-pan);buf[1,i:i+n]+=y[:n]*g*min(1,1+pan)
def verb(x,w=.18,T=1.3):
    r=np.random.default_rng(2);n=int(T*SR);h=r.normal(0,1,(2,n))*np.exp(-np.arange(n)/SR*5.2/T);h/=np.sqrt((h**2).sum(1,keepdims=True));L=x.shape[1]+n;f=np.fft.rfft(x,L);y=np.fft.irfft(f*np.fft.rfft(h,L),L)[:,:x.shape[1]];return x+w*y
