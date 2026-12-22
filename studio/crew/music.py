import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;T=json.load(open('timing.json'));D=T['D'];C=T['cues'];N=int((D+1.5)*SR);rng=np.random.default_rng(4);TS=C['stop']
mus=np.zeros((N,2));fx=np.zeros((N,2));eng=np.zeros((N,2));kick=np.ones(N)
sos=lambda x,b,f,o=2:sosfilt(butter(o,f,b,fs=SR,output='sos'),x)
bp=lambda x,lo,hi,o=2:sos(x,'band',[lo,hi],o);lp=lambda x,f,o=2:sos(x,'low',f,o);hp=lambda x,f,o=2:sos(x,'high',f,o)
def add(buf,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    n=min(len(x),N-i)
    if n<=0:return
    pan=np.asarray(pan)[:n] if np.ndim(pan) else pan
    buf[i:i+n,0]+=x[:n]*g*np.cos((pan+1)*np.pi/4)*1.414;buf[i:i+n,1]+=x[:n]*g*np.sin((pan+1)*np.pi/4)*1.414
tt=lambda d:np.arange(int(d*SR))/SR
ns=lambda n:rng.normal(size=n)
# ---- V6 hybrid engine: harmonics of firing order + turbo whine + exhaust noise
def engine(rpm,load,doppler=None):
    n=len(rpm);r=rpm*(doppler if doppler is not None else 1);ph=2*np.pi*np.cumsum(r/60)/SR;x=np.zeros(n)
    for h,a in((.5,.25),(1,.3),(1.5,.5),(3,1.0),(4.5,.45),(6,.7),(7.5,.25),(9,.4),(12,.22),(15,.12)):x+=a*np.sin(ph*h+h*1.3+.35*np.sin(ph*.5))
    x=np.tanh(x*(.6+1.5*load));nz=bp(ns(n),300,4200)*(.5+.5*np.sin(ph*3))*.5*load;wh=np.sin(ph*17.3)*.05*(r/11000)**2;return lp(hp((x*.6+nz+wh),90),7500)*(.35+.65*load)
def seg(pts,n):  # piecewise curve
    t=np.arange(n)/SR;return np.interp(t,[p[0] for p in pts],[p[1] for p in pts])
def arrive(d=.95):
    n=int(d*SR);r=seg([(0,9800),(.12,10600),(.121,8600),(.3,9400),(.301,7300),(.5,7900),(.501,6000),(.85,4300),(d,4200)],n);l=seg([(0,.55),(.7,.4),(.85,.2),(d,.15)],n);return engine(r,l)*seg([(0,.35),(.7,1),(d,.7)],n)
def launchx(d=1.6):
    n=int(d*SR);r=seg([(0,4500),(.1,9800),(.35,11600),(.36,9000),(.62,11700),(.63,9400),(.95,11800),(.96,9800),(d,11600)],n);g=seg([(0,.5),(.1,1),(.7,1.25),(.85,1.0),(d,.05)],n);dp=seg([(0,1.0),(.62,1.05),(.85,.86),(d,.82)],n);return engine(r,np.clip(seg([(0,.8),(.1,1)],n),0,1),dp)*g
def flyby(d=1.0,base=11200):
    t=tt(d);x=(t-d*.45)*62;dist=np.sqrt(x**2+16);dp=1/(1+(62*x/dist)/343);return engine(np.full(len(t),base),np.ones(len(t)),dp)*(4/dist)**1.1,np.clip(-x/14,-1,1)
def squeal(d):t=tt(d);f=1150+140*np.sin(t*23)+ns(len(t)).cumsum()*.02;x=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.51)/SR);return (x*.5+bp(ns(len(t)),1500,5000)*.5)*np.minimum(1,t*30)*np.minimum(1,(d-t)*14)
def gun(d,slow=1):
    t=tt(d);f=seg([(0,240),(.05,620),(d,680)],len(t))/slow;ph=np.cumsum(f)/SR;s=2*((ph)%1)-1;r=np.sin(2*np.pi*ph*.25)>0;return np.tanh((bp(s,300,4500)*1.3+bp(ns(len(t)),2000,9000)*.6)*(.55+.45*r)*1.5)*np.minimum(1,t*60)*np.minimum(1,(d-t)*60)
def clunk(f=180):t=tt(.18);return np.sin(2*np.pi*f*t)*np.exp(-t*28)+.7*bp(ns(len(t)),900,4200)*np.exp(-t*70)+.35*np.sin(2*np.pi*2210*t)*np.exp(-t*45)
def boom():t=tt(1.4);return np.tanh((np.sin(2*np.pi*(34*t+(120/16)*(1-np.exp(-16*t))))*np.exp(-t*3.2)+lp(ns(len(t)),1800)*np.exp(-t*20)*.6)*1.5)
def whoosh(d=.45,up=1):
    t=tt(d);x=ns(len(t));u=t/d;o=np.zeros(len(t))
    for a,b,k in((300,900,0),(900,2600,.33),(2600,7500,.66)):o+=bp(x,a,b)*np.exp(-((u-(.35+k*.6 if up else .9-k*.8))**2)/.045)
    return o*(u**1.5 if up else 1-u)
def heart():t=tt(.7);b=lambda t0,a:a*np.where(t>=t0,np.sin(2*np.pi*(48*(t-t0)+1.6*(1-np.exp(-30*np.maximum(0,t-t0)))))*np.exp(-np.maximum(0,t-t0)*13),0);return b(0,1)+b(.21,.75)
def ding(f):t=tt(1.2);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4)+.2*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*9))*np.exp(-t*4)
def pop(f):t=tt(.14);return np.sin(2*np.pi*(f*t+f*5*t*t))*np.exp(-t*32)
def click():t=tt(.06);return hp(ns(len(t)),1800)*np.exp(-t*230)+.6*np.sin(2*np.pi*1500*t)*np.exp(-t*130)
def riser(d):t=tt(d);u=t/d;return bp(ns(len(t)),700,6500)*u**2.6*.8+np.sin(2*np.pi*(160*t+420*t*t/d))*u**2*.15
def saw(f,t,k=0):return 2*((f*(1+k)*t)%1)-1
K_=lambda:(lambda t:np.sin(2*np.pi*(46*t+(130/40)*(1-np.exp(-40*t))))*np.exp(-t*8)+.25*hp(ns(len(t)),3000)*np.exp(-t*300))(tt(.34))
def snare():t=tt(.26);return bp(ns(len(t)),700,6500)*np.exp(-t*20)+.5*np.sin(2*np.pi*190*t)*np.exp(-t*30)
def hat(o=0):t=tt(.16 if o else .05);return hp(ns(len(t)),7800)*np.exp(-t*(20 if o else 80))
# ---- SFX to picture
add(eng,0,arrive(),.62);add(fx,.38,squeal(.5),.10);add(fx,TS-.02,clunk(120),.6)
for g0,d in((.03,.24),(.98,.36)):
    for i,p in enumerate((-.7,.7,-.4,.4)):add(fx,TS+g0+i*.012,gun(d),.26,p)
for t,f in((.12,150),(.32,210),(.52,170),(.80,230),(.92,190),(1.45,140),(1.55,110)):add(fx,TS+t,clunk(f),.5,.3*(-1)**int(f/10))
add(fx,TS+1.66,ding(1760),.22);add(eng,TS+1.78,launchx(),.85,seg([(0,0),(.6,0),(.8,.7),(1.6,.9)],int(1.6*SR)));add(fx,TS+1.8,squeal(.45),.10);add(fx,TS+1.8,boom(),.6);add(fx,TS+2.35,whoosh(.4),.5)
# rewind: reversed launch, tape wobble
rv=launchx(1.05)[::-1];add(eng,C['again']-.02,rv*(.6+.4*np.sin(tt(1.05)*70)),.35);add(fx,C['again'],bp(ns(int(1.05*SR)),1800,6000)*(np.sin(tt(1.05)*150)>0),.10);add(fx,C['slowly']-.05,boom(),.8);add(fx,C['slowly']-.3,whoosh(.32,0),.4)
# bullet time: heartbeat, stretched gun, glassy rain
t=C['slowly']+.15
while t<C['allsame']-.2:add(fx,t,heart(),.85);t+=.86
L=C['allsame']-C['slowly'];g=lp(gun(L,5),900);add(fx,C['slowly'],g*seg([(0,1),(1.2,.5),(L,0)],len(g)),.16);rn=hp(ns(int(L*SR)),5000);add(fx,C['slowly'],rn*seg([(0,.2),(.4,1),(L-.4,1),(L,0)],len(rn)),.03)
for i in range(14):add(fx,C['more']+.1+i*.06,click(),.22)
for i,f in enumerate((523,587,659,784,880,1047)):add(fx,C['onejob']+i*.13,pop(f),.5);add(fx,C['onejob']+i*.13,ding(f),.10)
add(fx,C['allsame']-.95,riser(.95),.5);add(fx,C['allsame']-.05,boom(),.7)
sE=C['here']-.5
for i,p in enumerate((-.7,.7,-.4,.4)):add(fx,C['allsame']+.45+i*.012,gun(.5),.22,p)
add(fx,sE-.55,clunk(130),.5);add(eng,sE-.12,launchx(1.0),.75)
# alone in the rain
A,B_=C['here']-.2,C['give']+.75;x=hp(ns(int((B_-A)*SR)),1500)*.6+bp(ns(int((B_-A)*SR)),300,900)*.3;add(fx,A,x*np.minimum(1,tt(B_-A)[:len(x)]*6),.05)
for a,b in((C['here']+.1,10800),(C['using']-.05,11500),(C['next']+.1,11100),(C['wait2']+.02,10900),(C['wait2']+.24,11600)):f,p=flyby(1.0,b);add(eng,a,f,.62,p)
add(fx,C['onechat'],gun(.5),.3,.3);add(fx,C['onetask'],clunk(240),.8);add(fx,C['onetask']+.05,pop(260),.4)
for w,e in((C['wait1'],C['next']),(C['wait2'],C['give'])):
    k=w
    while k<e-.15:add(fx,k,click(),.35);k+=.25
for i in range(8):add(fx,C['next']+i*.105,clunk(95),.22,.2)
add(fx,C['wait2']-.05,clunk(80),.5)
# robots land
add(fx,C['crew']-1.05,riser(.75),.55);add(fx,C['crew']-.42,boom(),.6);add(fx,C['crew']-.42,clunk(300),.5)
for i in range(5):td=C['crew']-.34+[2,1,0,1,2][i]*.09+(.04 if i>2 else 0);add(fx,td-.25,whoosh(.26),.35,(i-2)*.35);add(fx,td,boom(),.38,(i-2)*.35);add(fx,td,clunk(140+i*30),.5,(i-2)*.35);add(fx,td+.2,ding([523,659,784,988,1175][i]),.2,(i-2)*.35)
for i,k in enumerate(('r','w','d','ch','fx')):add(fx,C[k]-.3,whoosh(.32),.45);add(fx,C[k],boom(),.3);add(fx,C[k]+.02,pop([523,587,698,784,880][i]),.4)
tq=tt(.9);add(fx,C['r'],np.sin(2*np.pi*(700*tq+500*tq*tq))*np.sin(tq*90)*np.exp(-tq*1.5)*.5,.16)
for i in range(14):add(fx,C['w']+.05+i*.055,click(),.3,.3)
add(fx,C['d'],bp(ns(int(.85*SR)),2500,9000)*np.sin(np.pi*tt(.85)/.85),.3)
for i in range(3):add(fx,C['ch']+.08+i*.22,np.sign(np.sin(2*np.pi*880*tt(.09)))*.4,.22)
add(fx,C['fx']-.03,gun(.58),.42,.2);add(fx,C['fx']+.55,clunk(200),.5);add(fx,C['fx']+.55,ding(1568),.35)
add(fx,C['say'],boom(),.25);add(fx,C['say']+.8,click(),.8)
# robots' stop
TB=C['together']-.32;kS=max(1.0,C['comment']-.32-TB)/1.8;S=lambda s:TB+s*kS
add(fx,TB-.5,riser(.5),.4)
for a,b in((.03,.28),(.98,1.36)):
    for i,p in enumerate((-.7,.7,-.4,.4)):add(fx,S(a)+i*.01,gun((b-a)*kS),.24,p)
for s,f in((.12,150),(.32,210),(.52,170),(.80,230),(.92,190),(1.45,140)):add(fx,S(s),clunk(f),.5)
add(fx,S(1.64),ding(1760),.3);add(eng,S(1.78),launchx(1.2),.8);add(fx,S(1.8),boom(),.6)
# flat out
A=C['comment']-.05;n=int((D-A)*SR);t=np.arange(n)/SR;r=9600+1900*((t*.62)%1)+60*np.sin(t*40);vol=seg([(0,0),(.12,1),(C['follow']-A,1),(C['before']-A,.7),(D-A-.05,.45),(D-A,.4)],n);add(eng,A,engine(r,np.full(n,.9))*vol,.34);wn=bp(ns(n),250,2200);add(fx,A,wn*vol,.10)
for a,p in((C['comment']+.35,-1),(C['comment']+.55,1),(C['send']+.6,-1)):f,q=flyby(.7,10300);add(eng,a,f,.4,q*p)
for i in range(3):add(fx,(C['comment'],C['send'],C['whole'])[i]-.25,whoosh(.35),.4)
for i in range(4):add(fx,C['crewkw']-.05+i*.09,click(),.5)
add(fx,C['crewkw']+.45,click(),.9);add(fx,C['crewkw']+.5,ding(1760),.25);add(fx,C['send'],pop(700),.45)
add(fx,C['free']-.7,riser(.7),.5);add(fx,C['free'],boom(),.8);add(fx,C['free']+.02,ding(1047),.3);add(fx,C['free']+.02,ding(1568),.3)
for i in range(7):
    b=C['free']-.28+i*.17;tq=tt(.9);add(fx,b,lp(ns(len(tq)),2500)*np.exp(-tq*7)+.35*bp(ns(len(tq)),3000,9000)*(rng.random(len(tq))>.985)*np.exp(-tq*2.2)*4,.35,(-.7,.6,-.2,.8,-.8,.2,.5)[i])
cr=bp(ns(int(1.9*SR)),500,2600)*np.sin(np.pi*tt(1.9)/1.9);add(fx,C['free']-.1,cr,.22)
add(fx,C['follow']+.45,click(),.9);add(fx,C['follow']+.5,ding(1318),.25);add(fx,C['before']-.3,whoosh(.4),.5);add(fx,D-.55,squeal(.55)*seg([(0,0),(.4,1)],int(.55*SR)),.06)
# ---- score: 150 bpm drive, drops out for slow-mo and the lonely part
BPM=150;B=60/BPM;m2f=lambda m:440*2**((m-69)/12);roots=[38,38,41,36]
def bassn(f,d):t=tt(d);x=np.tanh((saw(f,t)+saw(f,t,.006)+np.sin(2*np.pi*f/2*t))*1.2);return lp(x,900)*np.minimum(1,t*300)*np.minimum(1,(d-t)*80)
def stab(ch,d=.3):t=tt(d);x=sum(saw(m2f(n),t,k*.005) for n in ch for k in(-1,0,1));return lp(hp(x,220),4200)*np.exp(-t*7)/len(ch)/2
def groove(a,b,full=1):
    a0=a;k=0
    while a0+k*B/4<b-.02:
        t=a0+k*B/4;q=k%16;bar=k//16;rt=roots[bar%4]
        if q%4==0:add(mus,t,K_(),.9);i=int(t*SR);e=int(.2*SR);kick[i:i+e]=np.minimum(kick[i:i+e],np.linspace(.3,1,len(kick[i:i+e])))
        if q in(4,12) and full:add(mus,t,snare(),.5)
        add(mus,t,hat(q%4==2),.15 if q%2==0 else .09,.25*(-1)**k)
        if q%4!=0:add(mus,t,bassn(m2f(rt),B/4*.92),.34)
        if full and q in(0,3,6,11):add(mus,t,stab([rt+24,rt+31,rt+36,rt+39]),.42,.35*(-1)**q)
        k+=1
def pad(a,b,ch,g,cut=1200):
    n=int((b-a)*SR);t=np.arange(n)/SR;x=sum(saw(m2f(c),t,k*.004) for c in ch for k in(-1,1))/len(ch);x=lp(x,cut)*np.minimum(1,t*2)*np.minimum(1,(b-a-t)*3);add(mus,a,x,g)
groove(0,TS+2.0,0);groove(TS+1.8,C['again']-.05)
pad(C['slowly'],C['allsame'],[26,38,45,53,60],.34,700)
groove(C['allsame'],C['here']-.3)
pad(C['here'],C['give']+.5,[45,52,57,60],.09,500)
for i,n_ in enumerate([64,60,57,55,52]):tq=tt(1.2);add(mus,C['here']+.35+i*1.25,np.sin(2*np.pi*m2f(n_)*tq)*np.exp(-tq*3.2),.13)
groove(C['crew']-.42,C['say']-.12);pad(C['say']-.12,C['together']-.3,[38,45,53,57],.2,900)
groove(C['together']-.3,D+.2)
for i,n_ in enumerate((62,65,69,74)):
    for b0 in np.arange(C['comment'],C['before'],B*4):tq=tt(B*3.5);add(mus,b0+0*i,lp(saw(m2f(n_),tq,.003)+saw(m2f(n_),tq,-.003),2600)*np.minimum(1,tq*20)*np.exp(-tq*1.4),.045,(i-1.5)*.4)
mus*=kick[:,None]
ir=ns((int(1.1*SR)*2)).reshape(-1,2)*np.exp(-np.arange(int(1.1*SR))/SR*5)[:,None];ir=np.stack([bp(ir[:,c],300,6000) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);V=np.zeros(N);V[:min(N,len(v))]=v[:N]
w=int(.03*SR);env=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'));env=np.clip(lp(env,5,1)/.09,0,1)
mus=rev(mus,.08);fx=rev(fx,.13);eng=rev(eng,.12);mus/=np.sqrt((mus**2).mean());fx/=np.percentile(np.abs(fx),99.9);eng/=np.percentile(np.abs(eng),99.9)
vv=V.copy();vr=np.stack([V,V],1);vr=rev(vr,.05)
mix=mus*.085*(1-.60*env)[:,None]+fx*.42*(1-.45*env)[:,None]+eng*.42*(1-.62*env)[:,None]+vr*1.05
n=int(D*SR);mix=np.tanh(mix[:n]*1.05);f=int(.03*SR);mix[-f:]*=np.linspace(1,.2,f)[:,None]
mix.astype(np.float32).tofile('mix.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),'mix.wav'],check=True)
r=lambda x:round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)),1);sp=env[:n]>.5
print('voice',r(V[:n][sp]),'music',r((mus*.085*(1-.6*env)[:,None])[:n][sp]),'fx',r((fx*.42*(1-.45*env)[:,None])[:n][sp]),'eng',r((eng*.42*(1-.62*env)[:,None])[:n][sp]))
