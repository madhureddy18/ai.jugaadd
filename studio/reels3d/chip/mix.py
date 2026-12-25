import sys;sys.path.insert(0,'/home/claude/r');from mus import *
M=Mix('chip');C=M.C;D=M.D;f,m=M.f,M.m;B=60/150
R=[33,33,36,31];CH=[[64,67,71],[64,69,72],[67,71,76],[62,67,71]]
def sub(fr,d):t=tt(d);return np.tanh(np.sin(2*np.pi*fr*t+1.2*np.sin(2*np.pi*fr*2*t)*np.exp(-t*6))*1.6)*np.minimum(1,t*200)*np.minimum(1,(d-t)*20)
def beat(a,b,lv=2,ph=0,mel=0):
    k=0
    while a+k*B/4<b-.03:
        t=a+k*B/4;q=k%32;bar=(k//32+ph)%4;r=R[bar]
        n=(CH[bar]+[CH[bar][1]+12])[[0,2,1,3,2,1,3,0][k%8]];m(t,pluck(m2f(n+12),.22,4200),.17 if lv else .13,.6*np.sin(k*.7))
        if lv:
            if q in(0,6,20,22):m(t,KD(42),1.05);M.duck(t,.2,.25)
            if q==16:m(t,CLP(),.8);m(t,SN(),.5)
            if q in(0,12,20):m(t,sub(m2f(r),B*(1.6 if q else 2.4)),.62)
            if lv>1:m(t,HH(q==28),.13 if q%2==0 else .06,.35*(-1)**k)
            if lv>1 and q in(26,27,30,31):m(t+B/8,HH(),.10)
        if q==0:m(t,pad(CH[bar],min(B*8,b-t+.05),1500),.20)
        if mel and q in(0,6,12,18,24):m(t,lead(m2f([76,79,83,81,79][(0,6,12,18,24).index(q)]),B*.9),.15)
        k+=1
def hum(d,fr=50):t=tt(d);return lp(saw(fr,t)+saw(fr*2.01,t),900)*(1+.5*np.sin(t*70))*np.minimum(1,t*9)*np.minimum(1,(d-t)*6)
f(0,boom(1.6,30),1.1);f(0,hum(C['make']-.1),.22)
for i in range(16):f(.12+i*.155,zap(1400+500*np.sin(i*3)),.22,.8*np.sin(i*2.3))
beat(0,C['make']-.12,1)
# teardown
T=C['make']-.1;f(T,whoosh(.45),.7)
for i in range(6):f(T+.12+i*.16,servo(.18,300+90*i,700+140*i),.3,-.5+.2*i);f(T+.26+i*.16,clunk(150+i*35),.6,-.5+i*.2)
beat(T,C['free1']-.12,1,1);f(C['free1']-.6,riser(.6),.55)
F=C['free1'];f(F,boom(1.6),1.2);f(F,crash(),.4);f(F,glass(1.0,60),.3);m(F,brass([45,52,57,64],1.0,3800),.9);beat(F,C['inside']-.1,2,2,1)
# dive
I=C['inside'];f(I-.1,tape(1.5,1600,110)*np.linspace(.3,1,int(1.5*SR)),.20);f(I+.1,whoosh(1.2,0),.9);f(I+.4,riser(1.0),.45);W=C['what']-.1;f(W,boom(1.5,28),1.1)
beat(W,C['three']-.15,2,0)
for i in range(22):f(W+.08+i*.045,pop(500+45*i),.14,.8*np.sin(i))
L=C['learn'];f(L-.1,whoosh(.3),.5)
for i,d in enumerate((.42,.95)):f(L+d-.2,clunk(120),.8,.4);f(L+d-.45,whoosh(.25),.35)
f(L+1.35,ding(1568,3),.4);f(L+1.38,pop(900),.5);f(C['see']-.1,whoosh(.3),.5)
for i in range(20):f(C['see']+i*.03,click(),.35,-.8+i*.08)
f(C['see']+.62,ding(1319),.25);f(C['talk']-.1,whoosh(.3),.5)
for i in range(7):t=tt(.11);f(C['talk']+.1+i*.13,np.sin(2*np.pi*(320+130*np.sin(i*2.7))*t+3*np.sin(2*np.pi*90*t))*np.sin(np.pi*t/.11),.22,.6*(-1)**i)
Q=C['create'];f(Q-.5,riser(.5),.5);f(Q+.05,boom(1.8,30),1.1);f(Q+.05,crash(),.35)
def whale(a,b,d):t=tt(d);fr=np.interp(t/d,[0,.4,.7,1],[a,b,b*.8,a*1.1]);x=2*np.pi*np.cumsum(fr*(1+.012*np.sin(t*30)))/SR;return (np.sin(x)+.4*np.sin(2*x)+.15*np.sin(3*x))*np.sin(np.pi*t/d)**.7
f(Q+.5,whale(210,460,1.3),.42,-.3);f(Q+1.35,whale(330,240,.95),.32,.4);m(Q,choir([57,64,69,71],C['three']-Q-.1),.7)
# clock
H=C['three']-.1;beat(H,C['quiz']-.12,2,2)
for i in range(18):f(H+i*.05,click(),.45)
f(H+.95,boom(.8),.8);f(H+.95,ding(1319),.35);f(C['noexp']-.05,whoosh(.3),.5);f(C['noexp']+.1,pop(700),.4)
beat(C['quiz']-.12,C['cert']-.1,1,0);f(C['quiz']+.55,ding(1568,3),.45);f(C['quiz']+.47,ding(1047,3),.35);f(C['quiz']+.5,pop(600),.5)
X=C['cert']+.35;f(X-.3,whoosh(.3),.7);f(X,boom(),1.0);f(X,crash(),.3);m(X,brass([57,61,64,69,73],1.2,4200),.9);beat(X,C['comment']-.15,2,2,1);f(X+.05,crowd(1.2),.35)
for i in range(5):f(X+i*.18,firework(),.4,(-.7,.6,-.3,.8,0)[i])
beat(C['comment']-.14,C['free']-.06,2,0);x=bp(ns(int((C['follow']-C['comment'])*SR)),250,1700);f(C['comment']-.1,x*np.minimum(1,tt(len(x)/SR)[:len(x)]*4),.045)
for i in range(4):f(C['kw']-.05+i*.08,click(),.55)
f(C['kw']+.42,click(),.9);f(C['kw']+.44,ding(1760),.22);f(C['send'],pop(700),.5)
F=C['free'];f(F-.45,riser(.45),.45);f(F,boom(1.6),1.1);f(F,crash(),.4);f(F,crowd(1.3),.4);beat(F,C['follow']-.1,2,2,1)
for i in range(6):f(F+i*.13,firework(),.5,(-.7,.6,-.2,.8,-.8,.2)[i])
beat(C['follow']-.1,D-.5,0);f(C['follow']+.45,click(),.9);f(C['follow']+.5,ding(1319),.25);f(C['deeper']-.05,tape(.9,1500,90),.22);f(C['deeper'],whoosh(.7,0),.8);f(D-.45,riser(.45),.6);f(D-.45,whoosh(.45),.5)
M.out(.085,.40)
