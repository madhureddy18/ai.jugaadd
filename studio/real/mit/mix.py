import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/mit');C=M.C;D=M.D;f=M.f
CH=[[50,62,66,69,74],[47,59,62,66,71],[43,59,62,67,71],[45,57,61,64,69]]
groove(M,112,CH,0,D-.40,swing=.14,arp=.44,pad_=.7,perc=.46,hat=.46,arpcut=2600,off=[(4.9,5.3),(15.6,17.1)])
def chalk_(t,n,g=.5):
    r=np.random.default_rng(int(t*100))
    for i in range(n):f(t+i*.075+r.random()*.02,tap(),g*r.uniform(.5,1),r.uniform(-.3,.3))
f(0,shim(1.0),.22);f(0,thud(),.6);chalk_(.05,4);chalk_(.35,9);j=C['jan'];chalk_(j-.05,8);f(j+.42,sw(.35),.35);f(j+.8,ding(1568,9),.22)
cutw(M,3.60,.42,.42);f(3.8,pop(480),.6);f(C['home'],pop(640),.6,-.3);r_=C['fr'];f(r_-.5,rise(.45),.35);f(r_+.05,boom(1.6,36),.9);f(r_+.05,thud(),1.0);f(r_+.05,crash(1.2),.13);f(r_+.08,shim(1.3),.3)
cutw(M,6.12,.4,.4);a=C['teach'];chalk_(a,11,.45)
for i in range(10):f(a+.35+.13*i,ding((659,784,988,1175)[i%4],10),.10,(-.4,0,.4)[i%3])
f(a+.8,pop(700),.5,.4);b=C['face'];f(b,sw(.25),.4);f(b,zap(1300),.10);f(b+.35,ding(1318,9),.25);c=C['img']-.32;f(c,sw(.3),.4)
for i in range(16):f(c+.25+.06*i,tick(),.22,np.sin(i)*.5)
f(c+1.25,bell(86),.32);f(c+1.25,pop(560),.7);f(c+1.27,shim(1.0),.22)
cutw(M,10.70,.42,.4);l=C['last']
for i in range(9):f(l+.10+.12*i,pop(330+38*i),.42,(-.4,0,.4)[i%3])
for i in range(9):f(C['allit']+.03+.03*i,ding(1046*2**(i/12),11),.12,(-.4,0,.4)[i%3])
f(C['allit']+.05,thud(),.7);f(l+1.08,clunk(280),.5)
cutw(M,13.50,.42,.42);SC=[60,64,67,72,76,72,67,79,76,72,67,64,72,76,79,84];ev=[C['lab']+.35+.27*i for i in range(9)]+[C['music']-.05+.135*i for i in range(8)]
for i,q in enumerate(ev):n=SC[i%16];f(q,bell(n+12),.34 if i<9 else .42,(n-72)/18);f(q,tap(),.3)
m=C['music'];f(m,boom(1.4,37),.75);f(m,crash(1.2),.10);f(C['lab']+.58,clunk(230),.6)
cutw(M,17.23,.4,.4);chalk_(C['new']+.05,9,.45);f(C['beg']-.0,pop(520),.5);chalk_(C['beg']+.2,5,.45);chalk_(C['beg']+.7,5,.45);s=C['there'];f(s,pop(440),.7);f(s+.15,thud(),.7);f(s+.2,ding(1318,9),.24)
cutw(M,20.90,.42,.42);w=C['want'];f(w+.12,pop(460),.6,-.3);f(w+.40,pop(580),.6,.3);f(w+1.2,clunk(250),.6);k=C['comment'];f(k-.05,sw(.3),.4);f(C['kw'],thud(),1.0);f(C['kw'],boom(1.3,38),.7)
for i in range(3):f(C['kw']-.1+.05*i,clunk(200+40*i),.45)
f(C['kw']+.1,shim(1.1),.25);f(C['send'],pop(600),.6);f(C['send']+.12,fwip(.3),.35,.4)
cutw(M,25.12,.4,.35);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(86),.35);f(C['follow']+.7,shim(1.0),.2);f(D-.3,sw(.35),.3);M.out(.12,.36)
