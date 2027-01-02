import sys;sys.path.insert(0,'/home/claude/real');from mx import *
M=Mix('/home/claude/real/game');C=M.C;D=M.D;f=M.f;EV=json.load(open('/home/claude/real/game/ev.json'));A0,B0,C0=9.72,13.42,17.80
CH=[[45,57,60,64,69],[41,57,60,65,69],[43,55,59,62,67],[40,56,59,64,68]]
groove(M,118,CH,0,9.45,swing=.06,arp=.5,pad_=.5,perc=.4,hat=.45,arpcut=3200);groove(M,132,CH,9.75,17.6,swing=0,arp=.8,pad_=.4,perc=.5,hat=.6,arpcut=4200);groove(M,132,[[38,50,53,57,62],[37,49,53,56,61]],18.6,20.9,swing=0,arp=.9,pad_=.9,perc=.5,hat=.6,arpcut=3000);groove(M,118,CH,21.45,D,swing=.06,arp=.5,pad_=.5,perc=.4,hat=.45,arpcut=3200)
f(0,thud(),.7);f(0,buzzn(3.6),.05,-.4);w=C['without'];f(w+.05,pop(430),.5);f(w+.9,sw(.25),.5);f(w+1.05,sw(.25),.5);f(w+1.0,clunk(160),.8)
cutw(M,3.8,.4,.4);f(3.85,buzzn(1.6,520),.13,-.6);f(4.1,buzzn(1.3,440),.11,.6);f(C['mosq'],fwip(.2),.4);f(C['told']+.05,pop(480),.6);typing(M,C['told'],.5,9,.4)
for k,p in(('bat',-.4),('room',0),('lot',.4)):f(C[k],pop(420+80*(p+1)),.6,p);f(C[k]+.05,clunk(230),.5,p)
f(C['lot']+.35,buzzn(1.1,500),.12,.3);f(9.1,rise(.6),.3)
f(9.75,thud(),1.1);f(9.75,boom(1.6,38),.8);word(M,C['works']+.1);good(M,C['works']+.15)
def zaps(n,t0,a,b):
    for e in EV[n]:
        t=t0+e[0]
        if a<=t<b:f(t,zapn(),.75,np.sin(t*9)*.4);f(t,thud(),.45);f(t+.02,ding(784*2**(min(9,e[1]*2)/12),12),.12)
zaps('A',A0,9.8,13.4);zaps('B',B0,13.5,17.8);zaps('C',C0,17.9,21.4)
cutw(M,13.45,.35,.3);f(13.6,buzzn(4.0,540),.05,.3);word(M,C['faster']+.15);f(C['faster'],rise(.9),.2);word(M,C['boss']+.25);f(17.2,rise(.6),.4)
slam(M,17.85,1.1);f(17.85,boom(2.2,30),1.);f(17.9,buzzn(2.9,150),.30);f(C['no'],tape(.5,220,70),.3);slam(M,C['huge']+.02,.8);k=C0+3.2;f(k,boom(1.8,34),1.1);f(k,zapn(.5),.9);f(k+.05,shim(1.4),.25);good(M,k+.15)
cutw(M,21.45,.4,.35);[f(21.7+.05*i,tick(),.3) for i in range(int((C['zero']-21.75)/.05))];slam(M,C['zero'],.8);good(M,C['zero']+.05)
for j in range(3):f(C['opens']+.05+.13*j,pop(420+70*j),.5,(-.5,.5,0)[j])
word(M,C['down']);cutw(M,25.35,.35,.3);f(C['want']+.05,pop(430),.5);f(C['exact'],pop(520),.5);ctas(M,C);cutw(M,29.3,.3,.25);fol(M,C);slam(M,C['beat'],.8);good(M,C['beat']+.1)
M.out(mg=.11,fg=.36)
