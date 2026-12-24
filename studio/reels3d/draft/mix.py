import sys;sys.path.insert(0,'/home/claude/r');from mus import *
M=Mix('draft');C=M.C;D=M.D;f,m=M.f,M.m;B=60/128
R=[45,41,48,43];CH=[[69,72,76],[65,69,72],[67,72,76],[67,71,74]]
def house(a,b,lv=2,ph=0,arp=1,ld=0):
    k=0
    while a+k*B/4<b-.03:
        t=a+k*B/4;q=k%16;bar=(k//16+ph)%4;r=R[bar]
        if q%4==0:m(t,KD(46),1.0 if lv>0 else .6);M.duck(t,.22,.25)
        if lv>0:
            if q in(4,12):m(t,CLP(),.6)
            if q%4==2:m(t,HH(1),.22)
            m(t,HH(),.07,.3*(-1)**k)
            if q%4!=0:m(t,bassn(m2f(r-12),B/4*.95),.5)
        if lv>1 and q in(0,3,6,10,13):m(t,sum(lp(saw(m2f(n),tt(.32),d),5200) for n in CH[bar] for d in(-.006,0,.006))*np.exp(-tt(.32)*6)/6,.62)
        if arp:n=(CH[bar]+[CH[bar][0]+12])[[0,1,2,3,2,1,3,2][k%8]];m(t,pluck(m2f(n+12),.3),.16,.5*np.sin(k*.9))
        k+=1
    if ld:
        for i,(n,s,d) in enumerate([(81,0,1.5),(79,1.5,.5),(76,2,1),(72,3,1),(74,4,1.5),(76,5.5,.5),(79,6,2)]):
            if a+s*B<b:m(a+s*B,lead(m2f(n),min(d*B*.95,b-a-s*B)),.20)
# bullet time
f(0,boom(1.6,30),1.1);f(0,whoosh(.3,0),.6);m(0,pad([33,45,52],2.4,450),.5);tP=1.72
for i in range(7):f(.35+i*.19,thud()*np.linspace(1,.2,int(.35*SR)),.35)
x=hp(ns(int(1.3*SR)),4000)*seg([(0,0),(.3,1),(1.0,1),(1.3,0)],int(1.3*SR));f(.25,x,.05);f(.2,tape(1.2,400,120),.05);f(tP-.55,riser(.55),.6);f(tP,boom(),1.2);f(tP,glass(1.2,110),.7);f(tP,crash(),.3)
# idea
m(C['watch'],pad([57,64,69],C['city']-C['watch']+.2,900),.3)
for i,n in enumerate((76,81,84,88)):f(C['idea']-.2+i*.09,ding(m2f(n),3),.16)
f(C['city']+.1,tape(1.0,1400,180)*np.linspace(.2,1,int(1.0*SR)),.13);G=C['d1']-.1;f(G,boom(),.7)
# draft one: a tired little tuba
for i in range(18):f(G+.08+i*.045,thud(),.45,-.7+i*.08)
for i,(n,d) in enumerate([(41,.3),(48,.3),(41,.3),(48,.3)]):m(G+.35+i*.37,tuba(m2f(n),d),.8)
for i,n in enumerate((53,52,51,50)):t=tt(.32 if i<3 else .8);m(C['boring']+.38+i*.13,lp(saw(m2f(n),t)*(1+.2*np.sin(t*38)),1100)*np.minimum(1,(t[-1]-t)*9),.26)
f(C['boring']+.34,thud(),1.0)
# one sentence
E=C['d2']-.1
for i in range(16):f(C['add']+.1+i*.078,click(),.5,.3*np.sin(i*2.1))
house(C['add']-.1,E-.1,0,0,1);f(E-.6,riser(.6),.6);f(E-.05,click(),1.0)
f(E,boom(),1.0);f(E,crash(),.25)
for i in range(14):f(E+.1+i*.06,pop(420+60*i),.35,-.6+i*.09)
house(E,C['again']-.13,1,0,1)
for i,n in enumerate((72,76,79,84)):f(E+.05+i*.08,ding(m2f(n+12),4),.14)
# build
A=C['again']-.12;N=C['d3']-.1;f(A,riser(N-A),.95)
k=0;t=A
while t<N-.06:m(t,SN(),.25+.35*(t-A)/(N-A));t+=B/2 if t<A+.4 else B/4 if t<A+.8 else B/8
for i in range(9):f(A+.1+i*.08,click(),.5)
# DROP
f(N,boom(2.0,28),1.3);f(N,crash(2.6),.45);house(N,C['trick']-.13,2,0,1,1)
for i in range(12):f(N+.12+i*.07,whoosh(.2),.18,-.8+i*.14)
t8b=C['d3']+1.05;t8c=C['d3']+2.62
for i,dt in enumerate((.1,.4,.66,.9,1.12,1.32)):f(t8b+dt-.2,whoosh(.42),.5,.9*(-1)**i);f(t8b+dt,tape(.35,520,300)*np.sin(np.pi*tt(.35)/.35),.10,.9*(-1)**i)
f(t8c-.4,whoosh(.45),.7);f(t8c,boom(),.7)
for i,d in enumerate((.02,.16,.3,.48,.62,.8)):f(t8c+d,firework(),.55,-.7+i*.28)
# trick
m(C['trick']-.12,pad([45,52,57,60],C['worst']-C['trick'],700),.4);f(C['trick']-.1,tape(.4,900,90),.12)
t=C['trick']
while t<C['worst']-.2:m(t,KD(44),.45);t+=B*2
for i in range(9):f(C['judge']+.1+i*.17,np.sin(2*np.pi*(1100+80*(i%3))*tt(.07))*np.exp(-tt(.07)*30),.14,.6*np.sin(i*1.3))
f(C['judge'],servo(.5,200,520),.16)
for i in range(4):f(C['picky']+.08+i*.13,np.sign(np.sin(2*np.pi*(330-20*i)*tt(.09)))*.5,.28);f(C['picky']+.08+i*.13,pop(300),.4)
X=C['fix']+.16;f(C['worst']-.3,whoosh(.35),.5)
for i in range(4):f(C['worst']+.1+i*.22,np.sin(2*np.pi*660*tt(.1))*np.exp(-tt(.1)*18),.2)
f(X-.12,servo(.28,300,1500),.4);f(X-.05,whoosh(.3),.6);f(X+.3,boom(),.8);f(X+.3,clunk(130),.7);f(X+.34,ding(1319),.3);f(X+.42,ding(1760),.25)
S=(C['team']-C['go'])/3
for i in range(3):f(C['go']-.1+i*S,boom(.6),.6);f(C['go']-.1+i*S,whoosh(.33),.55);f(C['go']+i*S,ding([784,988,1175][i]),.22)
house(C['go']-.1,C['team']-.15,1,0,1);house(C['team']-.14,C['use']-.14,1,2,1)
f(C['team']+.35,pop(660),.4);f(C['team']+.45,ding(1319),.2);f(C['team']+.6,servo(.2,700,1100),.12)
house(C['use']-.14,C['comment']-.15,1,0,1)
for i,k in enumerate(('resume','web','plan')):f(C[k]-.28,whoosh(.3),.55);f(C[k]+.16,boom(.8),.6);f(C[k]+.16,ding([1047,1319,1568][i]),.28);f(C[k]+.1,zap(1100),.3)
house(C['comment']-.14,C['free']-.08,2,0,1);x=bp(ns(int((C['follow']-C['comment'])*SR)),250,1800);f(C['comment']-.1,x*np.minimum(1,tt(len(x)/SR)[:len(x)]*4),.05)
for i in range(5):f(C['kw']-.05+i*.08,click(),.55)
f(C['kw']+.5,click(),.9);f(C['kw']+.52,ding(1760),.22);f(C['send'],pop(700),.5)
F=C['free'];f(F-.5,riser(.5),.45);f(F,boom(1.6),1.1);f(F,crash(),.4);house(F,C['follow']-.12,2,0,1,1)
for i,d in enumerate((0,.12,.26,.4,.55,.72,.9)):f(F+d,firework(),.5,(-.7,.6,-.2,.8,-.8,.2,.5)[i])
f(F,crowd(1.4),.35)
house(C['follow']-.12,D-.5,0,0,1);m(C['follow']-.12,pad([45,57,64,69],D-C['follow']-.3,1100),.3);f(C['follow']+.45,click(),.9);f(C['follow']+.5,ding(1319),.25)
f(C['never']+1.05,whoosh(.4),.6);f(C['never']+1.12,tape(.6,300,900)*np.linspace(1,0,int(.6*SR)),.12);f(C['never']+1.85,thud(),.6)
f(D-.55,riser(.55),.6);f(D-.5,whoosh(.5),.5)
M.out(.085,.40)
