import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/proof');C=M.C;D=M.D;f=M.f
CH=[[45,57,60,64,71],[41,57,60,65,69],[48,55,60,64,67],[43,55,59,62,69]]
e=C['expert'];c=C['check'];s=C['start']
groove(M,100,CH,0,D-.02,swing=.1,arp=.6,pad_=.75,perc=.5,off=[(0,2.45),(c-.25,c+.05),(24.4,s-.05)])
f(0,sub(1.6,40),.8);f(0,crash(1.2),.08);typing(M,e-.05,.66,9,.5);f(e+.75,fwip(.3),.45);f(e+.80,bell(84),.2);f(e+1.05,pop(300),.6);f(e+1.08,zap(420),.25);f(e+1.1,tape(.4,700,180),.18)
cutw(M,2.5,.45,.6);q=C['certs']-.30
for i in range(4):f(q+.13*i,fwip(.24),.4,.5*np.sin(i*2));f(q+.13*i+.28,clunk(250+50*i),.6,.5*np.sin(i*2))
f(c-.55,rise(.55),.35);f(c+.02,boom(1.4,36),.8)
for i in range(4):f(c+.14+.11*i,tick(),.6);f(c+.15+.11*i,ding([1568,1760,2093,2637][i],10),.20,.5*np.sin(i*2))
def intro(a,b,n,ch):
    f(a-.02,fwip(.25),.4);f(a+.10,thud(),.9);f(b-.12,sw(.45),.5);f(b+.18,clunk(230),.95);f(b+.18,boom(1.1,38),.6);f(b+.20,bell(ch),.35);f(b+.22,shim(1.),.25);f(n-.02,fwip(.3),.4);f(n+.40,pop(560),.35);f(n+.50,ding(2093,12),.2)
intro(C['one'],C['google'],C['gname'],84);intro(C['two'],C['amazon'],C['aname'],86);intro(C['three'],C['nvidia'],C['nvidia']+.62,88);intro(C['fourth'],C['ms'],C['ms']+.40,91)
cutw(M,5.6,.4,.4);cutw(M,9.95,.4,.4);cutw(M,14.5,.4,.4);cutw(M,20.,.4,.4)
n=C['notech']
for i,p in enumerate((260,240,900)):f(n+.14+.28*i,pop(p),.5);(f(n+.38+.28*i,sw(.22),.3) if i<2 else f(n+.16+.28*i,bell(88),.35))
n=C['talk']
for i in range(3):f(n+.05+.55*i,pop([420,640,520][i]),.6,[-.4,.4,-.3][i]);f(n+.07+.55*i,fwip(.2),.25)
h=C['hour']
for i in range(12):f(h+.07*i,tick(),.5)
f(h+.87,ding(2637,8),.3);f(h+.87,clunk(330),.5);w=C['inside'];f(w,fwip(.3),.4)
for i in range(22):f(w+.35+.075*i,pluck(m2f([64,67,71,74,76,79,83][i%7]+12*(i//11)),.16,4800),.15,.7*np.sin(i*1.7))
f(C['works']-.3,rise(.35),.3);f(C['works']+.05,shim(1.1),.4);f(C['works']+.05,sub(1.1,44),.5)
c0,g=C['coders'],C['agents'];f(c0,fwip(.3),.4);typing(M,c0+.05,1.0,22,.42);f(g-.05,sw(.35),.45)
for i in range(3):f(g+.06+.14*i,pop(500+130*i),.55,.5*np.sin(i*2+1));f(g+.34+.15*i,zap(900+200*i),.14)
f(g+.8,shim(.8),.3)
cutw(M,24.4,.45,.4)
for i in range(4):f(24.55+.06*i,pop(380+60*i),.3)
f(s-.4,rise(.42),.35);f(s+.02,sw(.45),.45);f(s+.38,thud(),1.);f(s+.40,bell(91),.4);f(s+.4,crash(1.2),.10);coins(M,s+.4,.5,9);f(s+.45,pop(700),.4)
cutw(M,26.85,.4,.4)
for i in range(4):f(27.17+.09*i,pop(560+70*i),.35)
p=C['plan'];f(p-.08,sw(.4),.4)
for i in range(4):f(p+.12+.16*i,clunk(280+40*i),.45);f(p+.14+.16*i,tick(),.4)
ui(M,C,5);f(C['comment']-.05,thud(),.6);cutw(M,31.5,.4,.4);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(88),.35);coins(M,C['follow']+.65,.4,7);f(D-.55,rise(.55),.33)
M.out(.10,.36)
