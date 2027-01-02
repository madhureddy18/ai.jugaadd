import sys;sys.path.insert(0,'/home/claude/real');from mx import *
M=Mix('/home/claude/real/google');C=M.C;D=M.D;f=M.f
CH=[[41,57,60,65,69],[36,55,60,64,67],[38,57,62,65,69],[34,58,62,65,70]]
groove(M,122,CH,0,4.85,swing=.05,arp=.7,pad_=.6,perc=.4,hat=.5,arpcut=3600);groove(M,122,[[38,57,62,65,69],[36,55,60,64,67]],5.0,9.8,swing=.05,arp=.3,pad_=.8,perc=.2,hat=.3,arpcut=1800,kick=(0,));groove(M,122,CH,9.9,C['ready']-.35,swing=.05,arp=.7,pad_=.6,perc=.4,hat=.5,arpcut=3600);groove(M,122,CH,C['ready'],D,swing=.05,arp=.75,pad_=.7,perc=.45,hat=.5,arpcut=4200)
f(0,thud(),.7);f(.02,pop(430),.4);f(C['free'],ding(1318,9),.25);j=C['jan'];f(j,sw(.3),.3);f(j+.1,clunk(190),.7)
st=lambda a,d:[(f(a+d*i,pop(400+70*i),.45,-.6+.3*i),f(a+.06+d*i,ding(784*2**([0,2,4,7,9][i]/12),8),.24,-.6+.3*i)) for i in range(5)]
st(C['five_']-.21,.13);word(M,C['five_']+.12,.8)
cutw(M,5.0,.35,.35);f(C['catch']+.25,tape(.5,260,90),.3);word(M,C['catch']+.25,.9);slam(M,C['notfor'],.9);a=C['agents'];f(a+.25,pop(420),.6);f(a+.3,clunk(260),.4)
cutw(M,9.9,.35,.35);word(M,C['trick']+.3);f(C['trick']+.32,shim(1.),.18);b=C['beginner'];f(b+.1,pop(450),.6);f(b+.15,ding(1175,9),.2);st(C['also']+.05,.10);d=C['dothat'];good(M,d,1.1);word(M,d+.02,.6);f(d+.45,pop(500),.5)
cutw(M,15.4,.35,.35);w=C['weeks'];f(w,pop(430),.6);[f(w+.3+.8*i/16,tick(),.35) for i in range(16)];f(w+1.1,ding(1568,9),.25);k=C['walk'];[f(k+.25*i,thud(),.55,-.5+.15*i) for i in range(1,7)];f(k+.3,rise(C['ready']-k-.35),.42);r=C['ready'];f(r,boom(1.8,36),.9);f(r,thud(),1.);f(r,shim(1.6),.3);good(M,r+.05)
cutw(M,19.25,.35,.3);m=C['million'];[f(m-.05+.022*i*2,pop(380+12*i),.20,np.sin(i*2.1)*.7) for i in range(22)];[f(m+.35+.05*i,clunk(190+20*i),.35,-.5+.12*i) for i in range(9)];slam(M,m+.8,.6);word(M,m+1.1,.7)
cutw(M,21.85,.35,.3);f(C['want']+.05,pop(430),.5);f(C['want']+.35,pop(500),.5);f(C['plan'],sw(.3),.3);f(C['plan']+.05,pop(460),.5);ctas(M,C);cutw(M,26.05,.3,.25);word(M,C['see'],.7);fol(M,C)
M.out(mg=.11,fg=.34)
