import numpy as np,json,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000
class Mix:
    def __init__(s,d,seed=4):
        s.d=d;s.T=json.load(open(d+'/timing.json'));s.D=s.T['D'];s.C=s.T['cues'];s.N=int((s.D+2)*SR);s.mus=np.zeros((s.N,2));s.fx=np.zeros((s.N,2));s.kick=np.ones(s.N)
    def add(s,buf,t,x,g=1,pan=0):
        i=int(t*SR)
        if i<0:x=x[-i:];i=0
        n=min(len(x),s.N-i)
        if n<=0:return
        pan=np.asarray(pan)[:n] if np.ndim(pan) else pan
        buf[i:i+n,0]+=x[:n]*g*np.cos((pan+1)*np.pi/4)*1.414;buf[i:i+n,1]+=x[:n]*g*np.sin((pan+1)*np.pi/4)*1.414
    def f(s,t,x,g=1,pan=0):s.add(s.fx,t,x,g,pan)
    def m(s,t,x,g=1,pan=0):s.add(s.mus,t,x,g,pan)
    def duck(s,t,d=.2,to=.3):
        i=int(t*SR);e=int(d*SR)
        if i>=0:s.kick[i:i+e]=np.minimum(s.kick[i:i+e],np.linspace(to,1,len(s.kick[i:i+e])))
    def out(s,mg=.085,fg=.40):
        ir=rng.normal(size=(int(1.3*SR),2))*np.exp(-np.arange(int(1.3*SR))/SR*4.5)[:,None];ir=np.stack([bp(ir[:,c],250,6000) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));N=s.N
        rev=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
        v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',s.d+'/voice.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);V=np.zeros(N);V[:min(N,len(v))]=v[:N]
        w=int(.03*SR);env=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'));env=np.clip(lp(env,5,1)/.09,0,1)
        mus=rev(s.mus*s.kick[:,None],.10);fx=rev(s.fx,.14);mus/=np.sqrt((mus**2).mean());fx/=np.percentile(np.abs(fx),99.9);vr=rev(np.stack([V,V],1),.05)
        a=mus*mg*(1-.58*env)[:,None];b=fx*fg*(1-.45*env)[:,None];n=int(s.D*SR);mix=np.tanh((a+b+vr*1.05)[:n]*1.05);e=int(.02*SR);mix[-e:]*=np.linspace(1,.3,e)[:,None]
        mix.astype(np.float32).tofile(s.d+'/mix.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',s.d+'/mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),s.d+'/mix.wav'],check=True)
        r=lambda x:round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)),1);sp=env[:n]>.5;print('voice',r(V[:n][sp]),'music',r(a[:n][sp]),'fx',r(b[:n][sp]),'| no voice: music',r(a[:n][~sp]),'fx',r(b[:n][~sp]))
rng=np.random.default_rng(4)
sos=lambda x,b,f,o=2:sosfilt(butter(o,f,b,fs=SR,output='sos'),x)
bp=lambda x,lo,hi,o=2:sos(x,'band',[lo,hi],o);lp=lambda x,f,o=2:sos(x,'low',f,o);hp=lambda x,f,o=2:sos(x,'high',f,o)
tt=lambda d:np.arange(int(d*SR))/SR
ns=lambda n:rng.normal(size=n)
m2f=lambda m:440*2**((m-69)/12)
def seg(p,n):return np.interp(np.arange(n)/SR,[a for a,_ in p],[b for _,b in p])
saw=lambda f,t,k=0:2*((f*(1+k)*t)%1)-1
def boom(d=1.4,f=34):t=tt(d);return np.tanh((np.sin(2*np.pi*(f*t+(120/16)*(1-np.exp(-16*t))))*np.exp(-t*3.2)+lp(ns(len(t)),1800)*np.exp(-t*20)*.6)*1.5)
def whoosh(d=.45,up=1):
    t=tt(d);x=ns(len(t));u=t/d;o=np.zeros(len(t))
    for a,b,k in((300,900,0),(900,2600,.33),(2600,7500,.66)):o+=bp(x,a,b)*np.exp(-((u-(.35+k*.6 if up else .9-k*.8))**2)/.045)
    return o*(u**1.5 if up else 1-u)
def ding(f,dc=4):t=tt(1.2);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4)+.2*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*9))*np.exp(-t*dc)
def pop(f):t=tt(.14);return np.sin(2*np.pi*(f*t+f*5*t*t))*np.exp(-t*32)
def click():t=tt(.06);return hp(ns(len(t)),1800)*np.exp(-t*230)+.6*np.sin(2*np.pi*1500*t)*np.exp(-t*130)
def clunk(f=180):t=tt(.2);return np.sin(2*np.pi*f*t)*np.exp(-t*28)+.7*bp(ns(len(t)),900,4200)*np.exp(-t*70)+.35*np.sin(2*np.pi*2210*t)*np.exp(-t*45)
def thud():t=tt(.35);return np.sin(2*np.pi*(70*t+3*(1-np.exp(-30*t))))*np.exp(-t*14)+.5*lp(ns(len(t)),500)*np.exp(-t*25)
def riser(d):t=tt(d);u=t/d;return bp(ns(len(t)),700,6500)*u**2.6*.8+np.sin(2*np.pi*(160*t+420*t*t/d))*u**2*.15
def glass(d=1.1,n=60):
    o=np.zeros(int(d*SR));t=tt(.25)
    for _ in range(n):
        f=rng.uniform(1800,7500);s0=int(abs(rng.normal(0,.16))*SR);g=np.sin(2*np.pi*f*t)*np.exp(-t*rng.uniform(18,50))*rng.uniform(.2,1);e=min(len(o)-s0,len(g))
        if e>0:o[s0:s0+e]+=g[:e]
    x=hp(ns(len(o)),2500)*np.exp(-tt(d)*14);return o/4+x*.8
def crash(d=2.2):t=tt(d);return hp(ns(len(t)),3500)*np.exp(-t*2.6)
def crowd(d):t=tt(d);x=ns(len(t));return (bp(x,450,1100)+.7*bp(ns(len(t)),1400,2800)*(1+.3*np.sin(t*31)))*np.minimum(1,t*6)*np.minimum(1,(d-t)*3)
def firework():t=tt(1.0);return lp(ns(len(t)),2500)*np.exp(-t*7)+.35*bp(ns(len(t)),3000,9000)*(rng.random(len(t))>.985)*np.exp(-t*2.2)*4
def zap(f=900):t=tt(.3);return np.sin(2*np.pi*np.cumsum(f*np.exp(-t*9)+120)/SR)*np.exp(-t*9)
def servo(d=.3,a=500,b=1300):t=tt(d);return np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR))*.3*np.sin(np.pi*t/d)
def tape(d,a,b):t=tt(d);return np.sin(2*np.pi*np.cumsum(np.geomspace(a,b,len(t)))/SR)
def KD(f=46):t=tt(.34);return np.sin(2*np.pi*(f*t+(130/40)*(1-np.exp(-40*t))))*np.exp(-t*8)+.25*hp(ns(len(t)),3000)*np.exp(-t*300)
def SN():t=tt(.26);return bp(ns(len(t)),700,6500)*np.exp(-t*20)+.5*np.sin(2*np.pi*190*t)*np.exp(-t*30)
def CLP():t=tt(.25);e=sum(np.where(t>=q,np.exp(-(t-q)*90),0) for q in(0,.011,.022))+.7*np.where(t>=.03,np.exp(-(t-.03)*22),0);return bp(ns(len(t)),900,3800)*e
def HH(o=0):t=tt(.16 if o else .05);return hp(ns(len(t)),7800)*np.exp(-t*(20 if o else 80))
def timp(f=65):t=tt(1.3);return np.sin(2*np.pi*(f*t+1.4*(1-np.exp(-22*t))))*np.exp(-t*3.4)+.4*np.sin(2*np.pi*f*1.5*t)*np.exp(-t*5)+.3*lp(ns(len(t)),900)*np.exp(-t*30)
def brass(ch,d=.45,cut=2600):
    t=tt(d);x=sum(saw(m2f(n),t,k*.004) for n in ch for k in(-1,0,1))/len(ch)/2;e=np.minimum(1,t*35)*np.exp(-t*2.2)*np.minimum(1,(d-t)*20);return lp(x,cut)*e
def pad(ch,d,cut=1200):t=tt(d);x=sum(saw(m2f(c),t,k*.004) for c in ch for k in(-1,1))/len(ch);return lp(x,cut)*np.minimum(1,t*3)*np.minimum(1,(d-t)*4)
def choir(ch,d):
    t=tt(d);x=sum(saw(m2f(c)*(1+.004*np.sin(2*np.pi*5.2*t+c)),t,k*.003) for c in ch for k in(-1,1))/len(ch);y=bp(x,500,900)+.8*bp(x,1000,1400)+.35*bp(x,2400,3100);return y*np.minimum(1,t*4)*np.minimum(1,(d-t)*4)*2
def strg(f,d=.14):t=tt(d);return lp(saw(f,t)+saw(f,t,.005)+saw(f,t,-.006),3200)*np.minimum(1,t*90)*np.exp(-t*7)
def bassn(f,d):t=tt(d);x=np.tanh((saw(f,t)+saw(f,t,.006)+np.sin(2*np.pi*f/2*t))*1.2);return lp(x,900)*np.minimum(1,t*300)*np.minimum(1,(d-t)*80)
def pluck(f,d=.4,cut=3500):t=tt(d);return lp(saw(f,t)+saw(f,t,.004),cut)*np.exp(-t*9)*np.minimum(1,t*300)
def tuba(f,d=.3):t=tt(d);return lp(saw(f,t)+np.sin(2*np.pi*f*t)*1.5,420)*np.minimum(1,t*30)*np.minimum(1,(d-t)*14)
def lead(f,d):t=tt(d);v=f*(1+.005*np.sin(2*np.pi*5.5*t)*np.minimum(1,t*3));return lp(2*((np.cumsum(v)/SR)%1)-1+.7*(2*((np.cumsum(v*1.006)/SR)%1)-1),3600)*np.minimum(1,t*60)*np.minimum(1,(d-t)*12)
