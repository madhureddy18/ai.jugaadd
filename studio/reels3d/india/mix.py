import sys;sys.path.insert(0,'/home/claude/r');from mus import *
M=Mix('india');C=M.C;D=M.D;f,m=M.f,M.m;B=60/104
# scale: A harmonic / phrygian-dominant colours, own melody
def dhol(lo=1):t=tt(.32 if lo else .12);fr=(62 if lo else 330);return np.sin(2*np.pi*(fr*t+(3 if lo else 1.2)*(1-np.exp(-28*t))))*np.exp(-t*(9 if lo else 26))+(.4 if lo else .9)*bp(ns(len(t)),1200,5200)*np.exp(-t*(60 if lo else 45))
def tab(fr):t=tt(.22);return np.sin(2*np.pi*fr*t*(1+.02*np.exp(-t*40)))*np.exp(-t*17)+.5*np.sin(2*np.pi*fr*2.02*t)*np.exp(-t*24)+.25*hp(ns(len(t)),3000)*np.exp(-t*200)
def sit(fr,d=.5):t=tt(d);x=sum(np.sin(2*np.pi*fr*k*t*(1+.0006*k))*np.exp(-t*(3+.8*k))/(k**.7)*(1+.5*np.sin(2*np.pi*(2.2+k*.3)*t)) for k in range(1,12));return x*np.minimum(1,t*400)*np.minimum(1,(d-t)*25)*.35
def shen(fr,d):t=tt(d);v=fr*(1+.012*np.sin(2*np.pi*5.6*t)*np.minimum(1,t*2.5)-.05*np.exp(-t*22));p=np.cumsum(v)/SR;return bp(2*(p%1)-1+.6*np.sign(np.sin(2*np.pi*p)),500,4200)*np.minimum(1,t*35)*np.minimum(1,(d-t)*14)
def bell():t=tt(.25);return hp(sum(np.sin(2*np.pi*q*t) for q in(5200,6700,8100)),3000)*np.exp(-t*24)*.4
RF=[(57,0),(58,.5),(61,1),(62,1.5),(64,2),(62,2.75),(61,3),(58,3.5),(57,4),(64,4.75),(65,5),(64,5.5),(62,6),(61,6.5),(58,7),(61,7.5)]
def groove(a,b,lv=2,mel=1,ph=0):
    k=0;n=int((b-a)/(B/4))+1
    for k in range(n):
        t=a+k*B/4
        if t>b-.03:break
        q=k%16
        if q in(0,3,6,8,11,14):m(t,dhol(1),.95 if q in(0,8) else .62,-.15)
        if q in(0,8):m(t,KD(46),.7);M.duck(t,.14,.2)
        if q in(2,4,5,7,10,12,13,15):m(t,dhol(0),.34 if q in(4,12) else .20,.3)
        if lv>1:
            if q in(4,12):m(t,CLP(),.5)
            m(t,bell(),.10 if q%2==0 else .05,.5*(-1)**k);m(t,tab([220,294,247,330][k%4]),.13,-.5)
            if q in(0,3,6,10,12):m(t,bassn(m2f(33 if (k//16)%2==0 else 34 if q>8 else 31),B*.4),.42)
        if q==0:m(t,pad([45,52,57],min(B*4,b-t+.02),700),.15)
    if mel:
        j=0
        while a+j*8*B<b:
            for p,s in RF:
                t=a+(j*8+s)*B
                if t<b-.05:m(t,sit(m2f(p+12),.55),.34,-.25);(mel>1) and m(t,shen(m2f(p+12),B*.46),.13,.25)
            j+=1
def rev(d,a=60,b=170):t=tt(d);fr=np.geomspace(a,b,len(t));p=np.cumsum(fr)/SR;return lp(np.sign(np.sin(2*np.pi*p))+saw(1,p) if False else np.sign(np.sin(2*np.pi*p))+2*((p*1.5)%1)-1,1500)*(1+.4*np.sin(2*np.pi*fr/3*t))*np.minimum(1,t*20)*np.minimum(1,(d-t)*8)
def skid(d):t=tt(d);return (np.sin(2*np.pi*np.cumsum(1150+140*np.sin(t*23)+ns(len(t))*60)/SR)*.6+bp(ns(len(t)),1500,3800)*.7)*np.minimum(1,t*20)*np.linspace(1,0,len(t))
def jet(d):t=tt(d);return (lp(ns(len(t)),1400)+.5*bp(ns(len(t)),2500,6000))*np.minimum(1,t*14)*np.minimum(1,(d-t)*3)
def horn(d,k=1):t=tt(d);return lp(np.sign(np.sin(2*np.pi*415*k*t))+np.sign(np.sin(2*np.pi*523*k*t)),3000)*np.minimum(1,t*80)*np.minimum(1,(d-t)*60)
f(0,skid(.8),.34,.4);f(0,rev(1.1,170,70),.22);f(0,boom(1.2),.9);groove(0,C['most']-.2,2,2)
for d in(1.02,1.2):f(d,horn(.12),.16)
F=C['freew'];f(F-.35,whoosh(.35),.6);f(F,boom(1.5),1.1);f(F,crash(),.35);f(F,firework(),.5,-.5);f(F+.2,firework(),.4,.5)
# whisper: drone + tabla only
W=C['most']-.15;m(W,pad([45,52,57,58],C['hop']-W,600),.35)
for i in range(6):m(W+.1+i*B/2,tab([220,294,220,330,247,294][i]),.4,.4*(-1)**i)
f(W-.05,tape(.35,700,120),.14)
H=C['hop'];f(H-.05,whoosh(.35),.6);f(H+.3,clunk(140),.9);f(H+.3,servo(.25,300,1200),.35);f(H+.12,servo(.25,200,900),.3)
f(H+.4,rev(.75,70,260),.32);f(H+.4,jet(1.6),.6);f(H+.44,boom(),1.0);f(H+.55,whoosh(.6),.9)
G=C['four']-.12;f(G,boom(),.8);groove(G,C['nocode']-.12,2,2);x=jet(C['andyou']-G);f(G,x,.10);f(G,rev(C['andyou']-G,130,150),.06)
f(C['four']+.4,ding(1175),.25);V=C['movies'];f(V-.25,whoosh(.5),.6)
for i in range(5):f(V+.1+i*.31,thud(),.8,.4*(-1)**i)
for i in range(14):f(V+i*.09,click(),.22,.5*(-1)**i)
for i,k in enumerate(('telugu','hindi','tamil')):f(C[k]-.3,whoosh(.3),.6);f(C[k]-.1,boom(.7),.7);f(C[k]-.08,ding([880,1109,1319][i],3),.42)
for i in range(11):t=C['eleven']+.05+i*.175-.08;f(t,ding(m2f([69,70,73,74,76,77,80,81,82,85,86][i]),5),.32,-.6+i*.12);f(t-.05,whoosh(.16),.35);f(t,thud(),.45)
for i,(k,d) in enumerate((('nocode',.42),('notest',.55),('nofees',.42))):
    t=C[k]+d;f(t-.35,riser(.35),.4);f(t,boom(1.3,34),1.25);f(t,glass(.9,70),.55);f(t,clunk(80),1.0);f(t,crash(1.2),.3);m(t,dhol(1),1.0)
    n=('notest','nofees','andyou')[i];groove(t+.0,C[n]-.12,2,1)
Y=C['andyou'];f(Y-.14,skid(.7),.32);f(Y-.1,rev(.7,160,70),.2);X=C['certw']-.22;f(X-.3,whoosh(.35),.7);f(X+.05,boom(),1.0);f(X+.05,crash(),.35);groove(X+.02,C['comment']-.14,2,2);f(X,crowd(1.6),.6)
for i in range(6):f(X+.1+i*.2,firework(),.45,(-.7,.6,-.3,.8,0,-.5)[i])
m(X+.02,brass([57,61,64,69],.9,3600),.7)
K=C['comment']-.14;groove(K,C['free']-.06,2,1);f(K,jet(C['follow']-K),.08)
for i in range(5):f(C['kw']-.05+i*.08,click(),.55)
f(C['kw']+.5,click(),.9);f(C['kw']+.52,ding(1760),.22);f(C['send'],pop(700),.5)
F=C['free'];f(F-.45,riser(.45),.45);f(F,boom(1.6),1.1);f(F,crash(),.4);f(F,crowd(1.6),.7);groove(F,C['follow']-.1,2,2)
for i in range(7):f(F+i*.12,firework(),.5,(-.7,.6,-.2,.8,-.8,.2,.5)[i])
O=C['follow']-.1;m(O,pad([45,52,57,61],D-O-.3,900),.3);groove(O,D-.5,1,1);f(C['follow']+.45,click(),.9);f(C['follow']+.5,ding(1319),.25)
for i in range(6):t=C['family']+.22+i*.22;f(t,pop(620+60*i),.55,.5*(-1)**i);f(t+.05,ding([1175,1319,1480,1568,1760,1976][i],9),.18,.5*(-1)**i)
f(D-.55,rev(.55,90,230),.25);f(D-.5,whoosh(.5),.6)
M.out(.082,.40)
