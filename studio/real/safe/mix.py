import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/safe');M.C['send']=M.C['plan'];C=M.C;D=M.D;f=M.f
DK=[[38,53,57,62],[37,52,56,61]];WM=[[41,57,60,65,69],[48,55,60,64,67],[45,57,60,64,69],[43,55,59,62,67]]
def drone(a,b,g=.16):
    z=tt(b-a);x=lp(saw(55,z)*.6+saw(55.6,z)*.6+np.sin(2*np.pi*27.5*z),260)*env(z,b-a,.4,.25);f(a,x,g)
def beat(a,b,st=.62,g=.55):
    t=a
    while t<b-.1:f(t,KD(44),g);f(t+.17,KD(40),g*.6);t+=st
groove(M,96,WM,0,1.4,arp=.5,pad_=.8,drums=0,bass=.3)
f(0,sub(1.8,40),.8);f(0,bell(84),.15);t=C['andthis'];f(t-.1,zap(500),.5);f(t-.05,sw(.6),.6);f(t+.4,boom(1.4,34),.8);z=tt(1.9);f(t,bp(ns(len(z)),700,3000)*(np.sin(2*np.pi*17*z)>.1)*env(z,1.9,.02,.2),.07);drone(t,9.75,.15);f(C['notme'],thud(),.9);f(C['notme'],zap(260),.35)
cutw(M,3.35,.4,.4);beat(3.6,8.1,.66,.42);r0,r1=C['copy']+.2,C['few']+.8
for i in range(18):f(r0+(r1-r0)*i/18,np.sin(2*np.pi*(700+30*i)*tt(.04))*np.exp(-tt(.04)*60),.16)
f(r1,clunk(240),.8);f(r1,(saw(147,tt(.3))+saw(155,tt(.3)))*.4*np.exp(-tt(.3)*7),.3)
f(C['story'],fwip(.3),.5);f(C['story']+.05,pop(560),.4);f(C['note'],fwip(.3),.5);f(C['note']+.05,pop(660),.4);f(C['note']+.35,tape(.5,900,200),.18);f(C['note']+.85,boom(1.,36),.7)
cutw(M,8.1,.4,.5)
for j in range(3):
    for i,m in enumerate((75,79,82)):f(8.25+.48*j+.1*i,pluck(m2f(m),.22,4200),.24)
    z=tt(.34);f(8.25+.48*j,lp(np.sin(2*np.pi*150*z)*np.sign(np.sin(2*np.pi*31*z)),700)*env(z,.34,.02,.05),.12)
f(9.45,rise(.32),.4);cutw(M,9.75,.5,1.);drone(9.75,16.1,.24);beat(9.8,13.3,.48,.6);z=tt(3.5);f(9.8,bp(ns(len(z)),900,4000)*(np.sin(2*np.pi*13*z)>.4)*env(z,3.5,.02,.1),.05)
a=C['acc'];f(a,boom(1.4,32),1.);f(a,crash(1.),.10);f(C['money']+.12,sw(.35),.5);f(C['fast'],thud(),1.4);f(C['fast'],boom(1.2,34),.8)
for i in range(6):f(C['money']+.2+.17*i,(saw(660,tt(.07)))*.3*np.exp(-tt(.07)*25),.2)
cutw(M,13.3,.4,.3);beat(13.6,16.1,.72,.38);f(C['same1'],fwip(.3),.35);s=C['same2'];f(s-.05,sw(.4),.4);f(s+.3,clunk(260),.9);f(s+.3,bell(74),.3);b=C['believe']
for i in range(5):f(b+.25+.19*i,tick(),.55)
f(b+.2,rise(.85),.35)
t0=C['tonight']-.12;groove(M,96,WM,t0,19.45,arp=.7,pad_=.9,perc=.5,swing=.1);f(t0,shim(1.6),.5);f(t0,sub(1.4,41),.8);f(C['tonight']+.05,bell(84),.3);w=C['word'];f(w,fwip(.3),.45)
for i in range(7):f(C['sec']-.02+.095*i,tick(),.6)
f(C['sec']+.65,clunk(330),.9);f(C['sec']+.67,bell(88),.4)
for i in range(4):f(w+1.08+.09*i,pop(480+90*i),.4)
cutw(M,19.4,.4,.5);drone(19.5,22.5,.18);beat(19.6,21.6,.6,.45);f(C['any']+.1,zap(420),.35);f(C['any']+.15,pop(300),.5);k=C['ask'];f(k-.05,fwip(.25),.5);f(k,pop(720),.55);f(k+.08,bell(83),.3)
n=C['noword']
for i in range(3):f(n+.12*i,pop(240),.35)
c=C['cutc'];f(c-.03,pop(500),.4);f(c+.18,tap(),1.);f(c+.19,clunk(180),1.1);f(c+.2,tape(.5,800,50)*np.exp(-tt(.5)*2),.5);f(c+.2,glass(.8,40),.16);f(c+.2,boom(1.2,36),.8)
g=C['back'];groove(M,96,WM,g-.05,D-.02,arp=.7,pad_=.9,perc=.5,swing=.1)
for i,m in enumerate((72,76,79,84)):f(g+.05+.09*i,pluck(m2f(m),.35,5000),.28)
f(g+.15,shim(1.),.4);cutw(M,24.,.35,.3);f(C['fam'],fwip(.3),.45);f(C['fam']+.1,pop(620),.5)
for i in range(2):f(C['fam']+.5+.2*i,pop(760+120*i),.35)
ui(M,C,4);f(C['comment']-.05,thud(),.6);cutw(M,28.3,.4,.4);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(88),.35);coins(M,C['follow']+.65,.4,7);f(D-.5,rise(.5),.3)
M.out(.10,.36)
