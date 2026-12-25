import sys;sys.path.insert(0,'/home/claude/r');from mus import *
M=Mix('harvard');C=M.C;D=M.D;f,m=M.f,M.m;B=60/152
R=[43,40,36,38];CH=[[67,71,74],[64,67,71],[64,67,72],[66,69,74]]
def pul(fr,d,w=.25,dc=5):t=tt(d);p=(np.cumsum(np.full(len(t),fr))/SR)%1;return lp(np.where(p<w,1.,-1.)*.5,7000)*np.exp(-t*dc)*np.minimum(1,t*500)*np.minimum(1,(d-t)*60)
def tri(fr,d):t=tt(d);p=(fr*t)%1;return (4*np.abs(p-.5)-1)*np.minimum(1,t*400)*np.minimum(1,(d-t)*60)
def nz(d=.05,dc=60):t=tt(d);return hp(np.repeat(ns(len(t)//4+1),4)[:len(t)],2000)*np.exp(-t*dc)
def coin(k=1):t=tt(.32);return np.sign(np.sin(2*np.pi*np.where(t<.06,988*k,1319*k)*t))*.35*np.exp(-t*8)
def jump(a=260,b=760):t=tt(.17);return np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR))*.3*np.sin(np.pi*t/.17)**.5
ML=[(79,0,.5),(83,.5,.5),(86,1,1),(83,2,.5),(81,2.5,.5),(79,3,1),(76,4,.5),(79,4.5,.5),(83,5,.75),(81,5.75,.25),(79,6,1),(74,7,.5),(76,7.5,.5),(76,8,.5),(79,8.5,.5),(84,9,1),(83,10,.5),(79,10.5,.5),(76,11,1),(78,12,.5),(81,12.5,.5),(86,13,1),(84,14,.5),(81,14.5,.5),(78,15,1)]
def game(a,b,lv=2,mel=1,ph=0):
    k=0
    while a+k*B/4<b-.03:
        t=a+k*B/4;q=k%16;bar=(k//16+ph)%4;r=R[bar]
        n=(CH[bar]+[CH[bar][0]+12])[k%4];m(t,pul(m2f(n),.09,.125,8),.17,.45*(-1)**k)
        if q%4==0:m(t,KD(48),1.0 if lv>1 else .55);M.duck(t,.16,.2)
        if lv>1 and q in(4,12):m(t,nz(.16,20),.5);m(t,CLP(),.4)
        if q%2==0:m(t,nz(.03,110),.16)
        if q%4!=3:m(t,tri(m2f(r+(12 if q%8 in(2,6) else 0)),B*.23),.62)
        if q==0:m(t,pad(CH[bar],min(B*4,b-t+.02),1600),.12)
        k+=1
    if mel:
        j=0
        while a+j*16*B<b:
            for p,s,d in ML:
                t=a+(j*16+s)*B
                if ph:p=p
                if t<b-.06:m(t,pul(m2f(p),min(d*B*.92,b-t),.25,2.2),.24,.1);m(t+B*.75,pul(m2f(p),min(d*B*.9,.3),.5,5),.06,-.6)
            j+=1
def rocket(d):t=tt(d);return (lp(ns(len(t)),700)*1.3+.5*bp(ns(len(t)),900,3000))*(1+.2*np.sin(t*60))*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)
f(0,boom(1.3),.9);game(0,C['y27']-.05,1,1)
for i,n in enumerate((67,71,74,79)):f(.02+i*.07,pul(m2f(n+12),.12,.5,9),.35)
f(.2,pop(700),.4);F=C['y27']+.10;f(F-.4,whoosh(.4),.6);f(F-.12,clunk(160),.8);f(F,boom(),1.1);f(F,crash(),.35);f(F,coin(),.5);game(F,C['costs']-.12,2,1)
for i in range(4):f(C['take']+.1+i*.22,jump(200+40*i,520+60*i),.35,.6*(-1)**i)
f(C['take']+.2,pop(800),.4)
K=C['costs']-.12;m(K,pad([38,45,50],C['zero']-K,600),.35);t=K
while t<C['zero']-.03:f(t,click(),.4,.4*np.sin(t*40));f(t,pul(500+250*np.sin(t*37),.035,.5,20),.16);t+=.045
f(K,riser(C['zero']-K+.1),.6)
Z=C['zero']+.16;f(Z,boom(1.7,30),1.3);f(Z,crash(),.4);f(Z,clunk(70),1.0);m(Z,brass([43,50,55,59,62],1.1,4200),1.0);f(Z,crowd(1.5),.5);game(Z,C['game']-.14,2,1);f(C['zero']+.44,jump(240,820),.7);f(C['zero']+1.0,coin(1.12),.6);f(C['zero']+.8,whoosh(.4),.6)
# level
G=C['game']-.14;game(G,C['web']-.14,2,1,0);f(G,whoosh(.35),.6)
for i in range(9):t=G+.1+i/4.7;f(t,jump(230+18*i,600+45*i),.42,.3*(-1)**i);f(t+.10,coin(1+.059*i),.32);f(t+.02,clunk(170+12*i),.35)
P=C['then1']-.1;f(P,whoosh(.45),.8);t=tt(1.2);f(P+.1,hp(ns(len(t)),4500)*np.sin(np.pi*t/1.2)*(1+.6*np.sin(t*44)),.20,.4);f(P+.2,servo(.7,120,420),.4);f(C['python'],boom(.8),.7)
Q=C['then2']-.1;f(Q,whoosh(.35),.5)
for i in range(14):f(Q+.1+i*.075,clunk(130+i*16),.5,.7*np.sin(i*2.1));f(Q+.12+i*.075,ding(m2f(67+[0,4,7,11,12,16,19][i%7]+(12 if i>6 else 0)),8),.10)
f(C['data'],boom(.8),.6)
W=C['web']-.12;game(W,C['then3']-.14,2,1,2)
for i,d in enumerate((.10,.62,1.14)):t=C['web']+d;f(t-.3,whoosh(.3),.6);f(t,boom(1.0,36),1.1);f(t,glass(.9,90),.65);f(t,crash(1.0),.22);f(t+.05,ding([1175,1319,1568][i]),.25)
# rocket
N=C['then3']-.12;L=C['any']-.06;f(N,riser(L-N),.7);f(N,rocket(C['eleven']-N+.1),.42)
for i in range(3):f(L-.54+i*.18,pul(880,.08,.5,10),.45)
f(L,boom(2.0,28),1.3);f(L,crash(),.4);game(L,C['eleven']-.12,2,1,0)
for i in range(5):f(C['any']+i*.34,pop(600+90*i),.55);f(C['any']+i*.34,coin(1+.12*i),.25)
for i in range(6):f(L+.25+i*.22,firework(),.35,(-.7,.6,-.2,.8,-.8,.2)[i])
S=C['eleven']-.1;E=C['noexp']+.75;game(S,C['cert']+.18,2,0,2)
for i in range(11):t=S+(i+.95)*(E-S)/11;f(t,pul(m2f([67,69,71,72,74,76,78,79,81,83,86][i]),.2,.25,7),.5,-.5+i*.1);f(t,clunk(150+20*i),.5);f(t-.09,jump(240+20*i,560+30*i),.22)
X=C['cert']+.22;f(X-.3,whoosh(.3),.7);f(X+.08,boom(),1.0);f(X+.08,crash(),.35);f(X,crowd(1.3),.55);game(X+.05,C['until']-.14,2,1)
for i,n in enumerate((67,71,74,79,83,86)):f(X+.05+i*.065,pul(m2f(n),.25,.5,5),.35)
U=C['until']-.14;m(U,pad([40,47,52],C['june']-U,800),.35);f(U+.2,thud(),.9)
for i in range(5):t=C['until']+.12+i*.135;x=bp(ns(int(.2*SR)),900,5000)*np.sin(np.pi*tt(.2)[:int(.2*SR)]/.2)**2;f(t,x,.6,.3*(-1)**i);f(t+.16,click(),.8)
J=C['june']+.02;f(J,boom(),1.1);f(J,clunk(90),.9);m(J,brass([43,50,55,59],.8,3400),.8);f(J,ding(1175),.3);game(J,C['comment']-.14,1,0)
game(C['comment']-.14,C['free']-.06,2,1,0)
for i in range(7):f(C['kw']-.05+i*.07,click(),.55)
f(C['kw']+.5,click(),.9);f(C['kw']+.52,ding(1760),.22);f(C['send'],pop(700),.5);f(C['plan']-.1,coin(1.2),.4)
F=C['free'];f(F-.45,riser(.45),.45);f(F,boom(1.6),1.1);f(F,crash(),.4);f(F,crowd(1.5),.5);game(F,C['follow']-.1,2,1)
for i in range(6):f(F+i*.13,firework(),.45,(-.7,.6,-.2,.8,-.8,.2)[i])
O=C['follow']-.1;game(O,D-.5,1,1);f(C['follow']+.45,click(),.9);f(C['follow']+.5,ding(1319),.25);Y=C['see27']+.24;f(Y,boom(.9),.8);f(Y,crash(),.25)
for i in range(4):f(Y+i*.2,firework(),.4,.6*(-1)**i)
f(D-.55,riser(.55),.6);f(D-.5,whoosh(.5),.6)
M.out(.075,.40)
