import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/solo');C=M.C;D=M.D;f=M.f
CH=[[45,57,60,64,69],[41,53,57,60,65],[48,55,60,64,67],[43,55,59,62,67]]
groove(M,96,CH,0,D-.40,swing=.06,arp=.40,pad_=1.0,perc=.42,hat=.36,arpcut=1900,off=[(0,.85),(8.95,10.45),(18.85,19.3)])
f(0,boom(2.0,31),.95);f(0,thud(),.9);f(.2,shim(1.4),.15);z=C['zero'];f(z,boom(1.4,36),.85);f(z,clunk(150),.8);f(z+.28,clunk(260),.6);m=C['two'];f(m-.4,rise(.45),.3)
for i in range(18):f(m+.02+.055*i,tick(),.34,np.sin(i)*.4)
coins(M,m+.5,1.0,20,.16);f(m+1.0,boom(1.9,33),1.);f(m+1.0,crash(1.5),.15);f(m+1.0,bell(88),.35);f(m+1.0,thud(),1.);f(C['year'],clunk(280),.55)
cutw(M,4.83,.42,.42)
for k,n in(('office',0),('boss',1),('team',2)):
    a=C[k];f(a,pop(380+60*n),.7,(-.4,0,.4)[n]);f(a+.30,zap(300),.10);f(a+.31,thud(),1.0,(-.3,0,.3)[n]);f(a+.32,clunk(170),.7)
cutw(M,7.45,.4,.4);s=C['sites']
for i in range(6):f(s+.08+.15*i,pop(420+55*i),.55,(-.5,.5)[i%2])
a=C['alone'];f(a-.25,sw(.35),.35);f(a+.05,boom(2.2,29),.9);f(a+.05,clunk(110),.5)
cutw(M,9.90,.4,.35);f(C['today'],pop(440),.6);a=C['ai'];f(a-.35,rise(.4),.35);f(a+.02,boom(1.3,38),.7)
for i in range(5):f(a+.05+.13*i,zap(900+160*i),.08,(i-2)*.2);f(a+.06+.13*i,ding((659,784,988,1175,1318)[i],9),.24,(i-2)*.2)
cutw(M,12.10,.42,.42)
for i in range(5):
    a=C['j%d'%(i+1)];f(a-.12,fwip(.22),.35,(-.3,.3)[i%2]);f(a+.02,thud(),.85);f(a+.02,pop(400+60*i),.6);f(a+.3,ding((784,880,988,1175,1318)[i],8),.2)
f(C['j1']+.15,bell(88),.25);[f(C['j2']+.2+.1*i,clunk(320+30*i),.35) for i in range(3)];typing(M,C['j3']+.15,.45,9,.45);[f(C['j4']+.3+.2*i,pop(700-120*i),.45) for i in range(2)];coins(M,C['j5']+.3,.6,12,.15)
cutw(M,17.15,.4,.4);o=C['job']
for i in range(5):f(o+.1+.07*i,pop(360+50*i),.4,(i-2)*.2)
f(o+.55,thud(),.9);f(o+.57,bell(81),.3);d=C['decide'];f(d-.06,pop(420),.6);f(d+.24,tap(),1.2);f(d+.26,boom(1.6,34),.95);f(d+.26,clunk(190),.7);f(d+.30,bell(88),.4)
cutw(M,19.90,.42,.42);w=C['want']
for i in range(5):f(w+.05+.10*i,pop(420+45*i),.5,(i-2)*.2)
k=C['comment'];f(k-.05,sw(.3),.4);f(C['kw'],thud(),1.0);f(C['kw'],boom(1.3,38),.7)
for i in range(4):f(C['kw']-.1+.05*i,clunk(200+40*i),.45)
f(C['kw']+.1,shim(1.1),.25);f(C['send'],pop(600),.6);f(C['send']+.12,fwip(.3),.35,.4)
cutw(M,23.38,.4,.35);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(86),.35);f(C['follow']+.7,shim(1.0),.2);f(D-.3,sw(.35),.3);M.out(.12,.36)
