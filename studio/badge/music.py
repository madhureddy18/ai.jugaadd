import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;T=json.load(open('timing.json'));D=T['D'];C=T['cues'];ST={l['id']:l['t'] for l in T['lines']};N=int(D*SR)+SR;BPM=118;B=60/BPM;rng=np.random.default_rng(4)
mus=np.zeros((N,2));fx=np.zeros((N,2));kickenv=np.ones(N)
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
hp=lambda x,f,o=2:sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def add(buf,t,x,g=1,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:];i=0
    n=min(len(x),N-i)
    if n<=0:return
    buf[i:i+n,0]+=x[:n]*g*np.cos((pan+1)*np.pi/4)*1.414;buf[i:i+n,1]+=x[:n]*g*np.sin((pan+1)*np.pi/4)*1.414
tt=lambda d:np.arange(int(d*SR))/SR
def kick():t=tt(.32);return np.sin(2*np.pi*(46*t+ (120/38)*(1-np.exp(-38*t))))*np.exp(-t*9)+.25*hp(rng.normal(size=len(t)),3000)*np.exp(-t*300)
def clap():
    t=tt(.25);n=bp(rng.normal(size=len(t)),900,5200);e=sum(np.where(t>=d,np.exp(-(t-d)*60),0) for d in (0,.011,.022))*.5+np.where(t>.028,np.exp(-(t-.028)*18),0);return n*e
def hat(o=0):t=tt(.2 if o else .06);return hp(rng.normal(size=len(t)),7500)*np.exp(-t*(16 if o else 70))
def saw(f,t,det=0):p=(f*(1+det)*t)%1;return 2*p-1
def bass(f,d):t=tt(d);x=.6*saw(f,t)+.6*np.sign(np.sin(2*np.pi*f*t))*.5+np.sin(2*np.pi*f/1*t);x=lp(x,520);return np.tanh(x*1.3)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)*np.exp(-t*2)
def pluck(f,d=.5):t=tt(d);m=np.exp(-t*14);x=np.sin(2*np.pi*f*t+2.4*m*np.sin(2*np.pi*f*2*t))+.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*10);return x*np.exp(-t*7)*np.minimum(1,t*400)
def stab(fs,d=.22):t=tt(d);x=sum(saw(f,t,k*.004) for f in fs for k in(-1,0,1));x=lp(hp(x,250),3600);return x*np.exp(-t*9)*np.minimum(1,t*300)/len(fs)/2
m2f=lambda m:440*2**((m-69)/12)
K,CL,H,OH=kick(),clap(),hat(),hat(1)
# funk loop in F minor-ish major lift: Dbmaj7 Eb Fm Ab
CH=[(37,[61,65,68,72]),(39,[63,67,70,74]),(41,[60,65,68,72]),(44,[63,68,72,75])]
BL=[(0,1,0),(.75,.5,0),(1.5,.5,12),(2,.75,0),(2.75,.4,7),(3.25,.5,12)]
ARP=[0,2,1,3,2,1,3,0]
nb=int(D/B)+1;sil=(ST['stop']-.05,ST['google']-.02)   # beat drops out for the "stop paying" gag
endt=D-.9
for b in range(nb):
    t=b*B;bar=b//4;root,ch=CH[(bar//2)%4] if t<ST['total'] or t>=ST['monday'] else CH[bar%4]
    if sil[0]<=t<sil[1] or t>endt: continue
    intro=t<ST['stop'];big=t>=ST['google']
    add(mus,t,K,.95);i=int(t*SR);e=int(.24*SR);kickenv[i:i+e]=np.minimum(kickenv[i:i+e],np.linspace(.35,1,e)[:len(kickenv[i:i+e])])
    if b%2: add(mus,t,CL,.55)
    add(mus,t+B/2,OH,.16,.2)
    for q in range(4): add(mus,t+q*B/4+(.012 if q%2 else 0),H,(.12 if q%2 else .18),-.25)
    if b%4==0:
        for o,d,iv in BL:
            if t+o*B<endt: add(mus,t+o*B,bass(m2f(root+iv-0),d*B),.42)
        for o in(.5,1.5,1.75,3.5):
            if big and t+o*B<endt: add(mus,t+o*B,stab([m2f(x) for x in ch]),.28,.3 if o>1 else -.3)
    for q in range(2):
        if t+q*B/2<endt: add(mus,t+q*B/2,pluck(m2f(ch[ARP[(b*2+q)%8]]+12)),.13 if big else .10,.45*(-1)**(b+q))
mus*=kickenv[:,None]
# gag bed: lonely tuba steps
for k,n in enumerate((41,40,39,36)): 
    tk=sil[0]+.25+k*B*1.25
    if tk<sil[1]-.2: add(mus,tk,bass(m2f(n),.28),.55)
# final chord
for n in(37,49,61,65,68,72,77):add(mus,endt,pluck(m2f(n),.9)*1.0,.22)
add(mus,endt,K,1)
# reverb
ir=rng.normal(size=(int(.9*SR),2))*np.exp(-np.arange(int(.9*SR))/SR*6)[:,None];ir=np.stack([bp(ir[:,c],400,6500) for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x,g:x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:N] for c in(0,1)],1)
# fx
def whoosh(d=.42,up=True):
    t=tt(d);x=rng.normal(size=len(t));u=t/d;out=np.zeros(len(t));
    for f0,f1,a in((400,1100,0),(1100,2800,.33),(2800,7000,.66)): out+=bp(x,f0,f1)*np.exp(-((u-(.35+a*.6 if up else .9-a*.8))**2)/.045)
    return out*(u**1.6 if up else (1-u))
def slam():
    t=tt(.9);b=np.sin(2*np.pi*(44*t+(150/26)*(1-np.exp(-26*t))))*np.exp(-t*5.5);n=lp(rng.normal(size=len(t)),2600)*np.exp(-t*34)*.8;met=sum(a*np.sin(2*np.pi*f*t+p)*np.exp(-t*q) for f,a,q,p in((1240,.12,9,0),(2093,.10,11,1),(3322,.07,14,2),(4710,.05,18,3)));return np.tanh((b*1.2+n)*1.4)*.9+met
def pop(f=520):t=tt(.14);return np.sin(2*np.pi*(f*t+f*.9*t*t*6))*np.exp(-t*32)
def tick(f=2400):t=tt(.05);return np.sin(2*np.pi*f*t)*np.exp(-t*110)+.4*hp(rng.normal(size=len(t)),5000)*np.exp(-t*250)
def ding(f=1318):t=tt(1.1);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4)+.25*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*9))*np.exp(-t*4.2)
def riser(d):t=tt(d);u=t/d;return bp(rng.normal(size=len(t)),900,6000)*u**2.5*.7+np.sin(2*np.pi*(200*t+500*t*t/d))*u**2*.12
def rip():t=tt(.5);x=bp(rng.normal(size=len(t)),1200,7500);g=(np.sin(2*np.pi*(38*t+70*t*t))>-.2)*.8+.2;return x*g*np.minimum(1,t*60)*np.exp(-np.maximum(0,t-.25)*13)
def shut():t=tt(.12);n=hp(rng.normal(size=len(t)),2500);return n*(np.exp(-t*160)+.7*np.where(t>.05,np.exp(-(t-.05)*140),0))
def click():t=tt(.07);return hp(rng.normal(size=len(t)),1800)*np.exp(-t*220)+np.sin(2*np.pi*1500*t)*np.exp(-t*130)*.6
SL=slam();imp=json.load(open('impacts.json'))
sm=0
for t,k in imp:
    if k=='small': add(fx,t,pop(520*2**(sm*3/12)),.5);add(fx,t,ding(1046*2**([0,4,7,12][sm]/12)),.20,(-.3,.3)[sm%2]);sm+=1
    else: add(fx,t-.38,whoosh(.42),.55);add(fx,t,SL,.62)
add(fx,C['free'],ding(1568),.28);add(fx,C['free']-.02,pop(700),.4);add(fx,C['free']+.0,whoosh(.5,False),.25)
for j in(0,1):add(fx,C['weekend']+j*.13+.1,pop(420+j*140),.5)
add(fx,ST['stop']-.25,whoosh(.45,False),.4);add(fx,ST['stop']+.4,pop(300),.4);add(fx,C['stopw']+.17,rip(),1.0);add(fx,C['stopw']+.36,SL,.35)
for a,b in(('fortyfive',500),('seventy',500),('twoandhalf',500),('ten',500)):add(fx,C[a]+.05,pop(b),.45);add(fx,C[a]+.05,K,.5)
add(fx,C['lunch']+.05,pop(640),.5);add(fx,C['lunch']-.1,whoosh(.3),.25)
for j in range(20):add(fx,C['twenty']+j*.022,tick(1500+j*70),.20,(j%5-2)*.2)
for j in range(16):add(fx,C['score']+.16+j*.03,tick(2200+j*110),.26,(j%5-2)*.2)
add(fx,C['eighty']+.35,ding(1318),.30);add(fx,C['zero']-.05,whoosh(.55,False),.6);add(fx,C['zero']+.02,SL,.4)
add(fx,C['recruiters'],whoosh(.6),.2);add(fx,C['click'],click(),.9);add(fx,C['click']+.06,ding(1568),.36);add(fx,C['click']+.15,ding(2093),.24)
for w in('openai','claude','ibm','total'):add(fx,ST[w]-.36,whoosh(.4),.35);add(fx,ST[w]+.03,pop(880),.25)
for j in range(4):add(fx,ST['total']+.5+j*.12,pop(500+j*90),.35)
for j in range(15):add(fx,ST['total']+.45+(C['fifteen']-ST['total']-.35)*(1-(1-(j+1)/15)**(1/3)),tick(1300+j*90),.22)
add(fx,C['fifteen']+.1,SL,.4)
for j in(0,1):add(fx,C['oneweekend']+j*.13+.1,SL,.28)
add(fx,ST['monday']-.1,whoosh(.45),.4);add(fx,C['looks']-1.2,riser(1.2),.35);add(fx,C['this']+.12,ding(2093),.26)
for p in(-.5,.5):add(fx,C['this']+.15,whoosh(.5,False),.5,p)
add(fx,C['save'],shut(),.6);add(fx,C['save'],pop(600),.4);add(fx,C['comment']-.35,whoosh(.35),.35)
for j in range(5):add(fx,C['badge']-.05+j*.08,tick(1700),.35)
add(fx,C['badge']+.52,click(),.7);add(fx,C['badge']+.6,ding(1760),.25);add(fx,C['send'],pop(700),.4)
for j in range(4):add(fx,C['links']+.05+j*.08,pop(520*2**([0,4,7,12][j]/12)),.4)
add(fx,C['followw']+.57,click(),.9);add(fx,C['followw']+.65,ding(1318),.28);add(fx,C['followw']+.73,ding(1976),.24)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);V=np.zeros(N);V[:min(N,len(v))]=v[:N]
w=int(.03*SR);env=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'));env=lp(env,5,1);duck=1-.62*np.clip(env/.09,0,1)
mus=rev(mus,.10);fx=rev(fx,.14)
mus/=np.sqrt((mus**2).mean());fx/=np.abs(fx).max()
mix=mus*.082*duck[:,None]+fx*.50*(1-.25*np.clip(env/.09,0,1))[:,None]+V[:,None]*1.0
mix=np.tanh(mix*1.05)/1.0;n=int(D*SR);mix=mix[:n];mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
mix.astype(np.float32).tofile('mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','mix.f32','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(SR),'mix.wav'],check=True)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp=env[:n]>.05
print('voice',r(V[:n][sp]),'music under voice',r((mus*.082*duck[:,None])[:n][sp]),'fx',r((fx*.5)[:n]))
