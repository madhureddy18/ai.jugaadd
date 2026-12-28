# phone / copied-voice treatment on some lines (after voice.py)
import soundfile as sf,numpy as np,json,sys
from scipy.signal import butter,sosfilt
def bp(x,a,b,sr,n=4):return sosfilt(butter(n,[a,b],'band',fs=sr,output='sos'),x)
def go(k,ph=(),gl=()):
    x,sr=sf.read(f'{k}/voice.wav');mono=x.ndim==1;x=x[:,None] if mono else x;T=json.load(open(f'{k}/timing.json'));o=x.copy()
    for (a,b),kind in [(s,0) for s in ph]+[(s,1) for s in gl]:
        i,j=int((a-.05)*sr),int((b+.10)*sr);w=np.ones(j-i);f=int(.03*sr);w[:f]=np.linspace(0,1,f);w[-f:]=np.linspace(1,0,f)
        for c in range(x.shape[1]):
            s=x[i:j,c];p=np.tanh(bp(s,380,3300,sr)*2.6)*.62;e=np.zeros_like(p);d=int(.09*sr);e[d:]=p[:-d]*.22;p=p+e
            if kind:t=np.arange(len(p))/sr;p=p*.72+.38*p*np.sin(2*np.pi*58*t)+.20*np.round(p*9)/9
            r0=np.sqrt((s**2).mean());p*=r0/max(1e-6,np.sqrt((p**2).mean()))*1.05;o[i:j,c]=s*(1-w)+p*w
    sf.write(f'{k}/voice.wav',o[:,0] if mono else o,sr)
f=json.load(open('future/timing.json'))['cues'];s=json.load(open('safe/timing.json'))['cues']
go('future',[(f['hey'],f['course']-.24),(f['quit'],f['ouch']-.26)]);go('safe',[(s['mom'],s['same1']-.42)],[(s['andthis'],s['copy']-.36)])
