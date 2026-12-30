import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/year');C=M.C;D=M.D;f=M.f
CH=[[42,54,57,61,66],[38,54,57,62,66],[45,57,61,64,69],[40,56,59,64,68]]
groove(M,118,CH,2.85,D-.40,swing=.0,arp=.50,pad_=.85,perc=.44,hat=.46,arpcut=2400,off=[(10.6,11.55),(18.30,19.15)])
def firew(t,g=.8,p=0):f(t-.42,fwip(.42),.22*g,p);f(t,boom(1.1,46),.55*g,p);f(t+.02,crash(1.3),.10*g,p);[f(t+.10+.045*i,tick(),.18*g,p+np.sin(i*2)*.3) for i in range(9)]
f(0,boom(2.2,29),.9);f(0,shim(1.6),.16)
for i in range(6):f(.15+.45*i,pop(620-40*(i%3)),.42,(-.4,.4)[i%2])
f(2.35,rise(.5),.35);cutw(M,2.85,.42,.45);f(C['ask']+.3,clunk(260),.7);f(C['ask']+.3,thud(),.7);m=C['mid']
for i in range(6):f(m-.05+.05*i,clunk(330),.28,(i-2.5)*.15)
for i in range(6):f(m+.2+.385*i,tick(),.75);f(m+.2+.385*i,tap(),.35)
d=C['dec'];f(d,thud(),1.0);f(d,boom(1.5,36),.8);f(d+.05,crash(1.2),.10);[firew(d+.15+.35*i,.7,(-.4,.4,0)[i]) for i in range(3)]
cutw(M,6.54,.4,.4)
for i,q in enumerate(('q1','q2','q3')):a=C[q];f(a-.1,fwip(.25),.35,(-.4,.4,0)[i]);f(a+.05,thud(),.9);f(a+.05,pop(460-60*i),.6);f(a+.4,ding((880,784,659)[i],7),.22)
f(C['q3']+.7,tape(.5,420,200),.25);cutw(M,10.66,.4,.35);g=C['guess'];f(g,pop(420),.6);f(g+.36,sw(.25),.5);f(g+.55,clunk(200),.7);l=C['looks'];f(l-.05,fwip(.25),.35)
for i in range(16):f(l+.08+.075*i,tick(),.24,np.sin(i)*.4)
for i in range(3):f(l+.45+.4*i,ding(1175+150*i,9),.18)
cutw(M,13.38,.42,.42);h=C['thr']
for i in range(3):f(h-.05+.13*i,thud(),.75,(i-1)*.4);f(h-.05+.13*i,bell(78+4*i),.32,(i-1)*.4)
n=C['n27'];f(n-.4,rise(.4),.3);f(n,boom(1.6,34),.9);[firew(n+.12+.3*i,.7,(-.4,.4,0)[i]) for i in range(3)]
cutw(M,15.80,.4,.38);f(C['mine'],pop(640),.6);f(C['stop']+.05,pop(420),.8);f(C['stop']+.1,thud(),.7);f(C['post']+.05,pop(520),.8);f(C['post']+.1,thud(),.8);o=C['ouch'];f(o,thud(),1.3);f(o,clunk(120),1.0);f(o,boom(1.0,44),.8);f(o+.05,tape(.6,500,140),.3)
cutw(M,19.18,.42,.42);w=C['want'];f(w+.05,pop(460),.6);typing(M,w+.2,.7,14,.42);k=C['comment'];f(k-.05,sw(.3),.4);f(C['kw'],thud(),1.0);f(C['kw'],boom(1.3,38),.7)
for i in range(4):f(C['kw']-.1+.05*i,clunk(200+40*i),.45)
f(C['kw']+.1,shim(1.1),.25);f(C['send'],pop(600),.6);f(C['send']+.12,fwip(.3),.35,.4)
cutw(M,22.40,.4,.35);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(86),.35);[firew(22.85+.26*i,.6,(-.4,.4,0)[i%3]) for i in range(6)];f(D-.3,sw(.35),.3);M.out(.12,.36)
