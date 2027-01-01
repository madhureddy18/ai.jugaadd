import sys;sys.path.insert(0,'/home/claude/real');from groove import *
import numpy as np,json,subprocess,inspect,scipy.io.wavfile as wf
from scipy.signal import resample_poly
M=Mix('/home/claude/real/song');C=M.C;D=M.D;f=M.f;M1,M2,M3=9.42,16.10,23.02;TN=json.load(open('/home/claude/real/song/tunes.json'));EV=TN['ev'];q=TN['q']
def wav(n):
    r,x=wf.read(f'/home/claude/real/song/{n}.wav');x=x.astype(np.float32)/32768
    return x if r==SR else resample_poly(x,SR//100,r//100,axis=0)
S=np.zeros((M.N,2))
def song(n,t0,a,b,g,fade=.25,tail=.35):   # a..b = seconds of the file
    x=wav(n)[int(a*SR):int(b*SR)].copy();k=int(tail*SR);x[-k:]*=np.linspace(1,0,k)[:,None]**1.5;i=int(t0*SR);n_=min(len(x),M.N-i);S[i:i+n_]+=x[:n_]*g
song('m_first',M1,0,2.15,.80);song('m_mid',M2,0,2.75,.52);song('m_final',M3,0,D-M3-.05,1.,tail=.5)
CH=[[45,57,60,64,69],[41,57,60,65,69],[48,55,60,64,67],[43,55,59,62,67]]
groove(M,108,CH,0,M1-.45,swing=.10,arp=.44,pad_=.7,perc=.42,hat=.42,arpcut=2300)
groove(M,108,CH,13.62,M2-.35,swing=.10,arp=.44,pad_=.7,perc=.42,hat=.42,arpcut=2300);groove(M,108,CH,18.95,21.6,swing=.10,arp=.44,pad_=.6,perc=.36,hat=.36,arpcut=2000)
f(0,shim(1.0),.2);f(0,thud(),.6);m=C['music']
for i in range(9):f(m-.05+.09*i,ding(784*2**([0,2,4,7,9,12,14,16,19][i]/12),9),.16,np.sin(i)*.5)
f(C['tried'],thud(),.8);f(C['tried'],clunk(220),.5)
cutw(M,3.95,.4,.4);a=C['gave']
for i in range(14):f(a+.05+.085*i,fwip(.16),.20,(-.5,.5)[i%2])
f(C['n800'],thud(),.9);f(C['n800'],bell(81),.3);s=C['sound'];f(s,pop(420),.6);f(s+.28,clunk(150),.8);f(s+.28,thud(),.7);p=C['page'];f(p,sw(.45),.35)
for i in range(7):f(p+.05*i,tap(),.3,np.sin(i)*.3)
f(C['letters'],clunk(260),.5)
cutw(M,8.28,.4,.4);f(C['first']+.05,pop(460),.6)
for i in range(12):f(8.5+.07*i,tick(),.30)
cutw(M,11.42,.38,.35);f(11.5,tape(.55,300,90),.45);h=C['terr'];f(h,thud(),1.1);f(h,clunk(130),.9);f(h,boom(1.1,42),.7)
cutw(M,13.60,.4,.4);k=C['kept'];e=C['four']+.55
for i in range(26):x=k+(e-k)*i/26;f(x,tick(),.34,np.sin(i)*.3)
f(k,rise(e-k-.05),.30);f(e,thud(),.9);f(e,ding(1318,9),.24)
cutw(M,18.60,.38,.35);f(C['almost'],pop(560),.7);f(C['almost'],thud(),.7);typing(M,19.15,.7,14,.42)
cutw(M,20.74,.4,.4);a=C['three']
for i in range(24):f(a-.1+1.05*i/24,tick(),.36,np.sin(i)*.3)
f(a-.1,rise(1.0),.34);f(a+.95,boom(1.8,34),.9);f(a+.95,thud(),.9);f(21.9,tape(.8,140,50),.3)
f(M3-.02,thud(),1.1);f(M3-.02,boom(1.6,36),.8);f(M3,shim(1.6),.22);f(C['exist']+.75,thud(),.5);m=C['madeup'];f(m+.05,thud(),.8);f(m+.05,pop(480),.6)
sw_=lambda t:cutw(M,t,.28,.26)
sw_(29.74);sw_(33.30)
for a in(C['teacher'],C['fancy']):f(a,pop(380),.45);f(a+.18,clunk(170),.6)
l=C['lab'];f(l,pop(520),.5);f(l+.2,ding(1318,9),.3);f(l+.38,thud(),.7)
sw_(36.92);f(C['want']+.05,pop(460),.5);f(C['comment']-.05,sw(.3),.35);f(C['kw'],thud(),1.0);f(C['kw'],boom(1.2,38),.6)
for i in range(3):f(C['kw']-.1+.05*i,clunk(200+40*i),.4)
f(C['send'],pop(600),.5);f(C['send']+.12,fwip(.3),.3,.4);sw_(40.02);f(C['follow']+.62,tap(),.8);f(C['follow']+.64,bell(81),.3)
def out(s,mg=.11,fg=.34,solo=.155,under=.040):
    N=s.N;ir=rng.normal(size=(int(1.3*SR),2))*np.exp(-np.arange(int(1.3*SR))/SR*4.5)[:,None];ir=np.stack([bp(ir[:,c],250,6000) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));rev=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',s.d+'/voice.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);V=np.zeros(N);V[:min(N,len(v))]=v[:N];w=int(.03*SR);env=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'));env=np.clip(lp(env,5,1)/.09,0,1)
    mus=rev(s.mus*s.kick[:,None],.10);fx=rev(s.fx,.14);z=np.abs(s.mus).max(1)>1e-5;mus/=np.sqrt((mus[z]**2).mean());fx/=np.percentile(np.abs(fx),99.9);vr=rev(np.stack([V,V],1),.05)
    i=int(M3*SR);R=np.sqrt((S[i:i+int(6*SR)]**2).mean());T=np.arange(N)/SR;G=np.interp(T,[0,29.45,29.75,36.9,37.1,D],[solo,solo,under*1.5,under*1.5,under*1.35,under*1.35]);b2=S/R*G[:,None]*(1-.35*env*(T>29.5))[:,None]
    a=mus*mg*(1-.58*env)[:,None];b=fx*fg*(1-.45*env)[:,None];n=int(s.D*SR);mix=np.tanh((a+b+b2+vr*1.05)[:n]*1.0);e=int(.02*SR);mix[-e:]*=np.linspace(1,.3,e)[:,None]
    mix.astype(np.float32).tofile(s.d+'/mix.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',s.d+'/mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),s.d+'/mix.wav'],check=True)
    r=lambda x:round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)),1);g=lambda x,p,q_:r(x[int(p*SR):int(q_*SR)])
    print('voice',r(V[:n][env[:n]>.5]),'first',g(b2,M1,M1+2),'mid',g(b2,M2,M2+2.3),'final',g(b2,M3,M3+6.4),'fx there',g(b,M3+1,M3+6),'under',g(b2,30,40),'groove',g(a,1,8))
out(M)
