import sys;sys.path.insert(0,'/home/claude/real');from mx import *
M=Mix('/home/claude/real/upi');C=M.C;D=M.D;f=M.f
CH=[[43,55,59,62,67],[40,55,59,64,67],[36,55,60,64,67],[38,54,57,62,66]]
groove(M,112,CH,0,C['ting']-.5,swing=.16,arp=.5,pad_=.6,perc=.6,hat=.45,arpcut=3000);groove(M,112,CH,5.7,18.2,swing=.16,arp=.5,pad_=.6,perc=.6,hat=.45,arpcut=2600);groove(M,112,CH,18.3,D,swing=.16,arp=.5,pad_=.6,perc=.6,hat=.45,arpcut=3000)
f(0,thud(),.7);f(.05,ding(1568,7),.25);f(.15,ding(2093,7),.22);f(C['what']+1.1,fwip(.2),.3)
cutw(M,2.1,.35,.3);f(C['pay']+.05,pop(430),.5);good(M,C['pay']+1.0,.8);f(C['few']-.05,pop(380),.5,.4);g=C['ting'];[f(g+d,ding(h,5),v,.3) for d,h,v in((0,1976,.5),(.11,2637,.5))];word(M,g,.8);f(g,shim(1.),.15)
cutw(M,5.7,.35,.35);word(M,C['secret'],.8);n=C['nomoney'];f(n-.1,sw(.35),.3);f(n+.3,clunk(140),.9);f(n+.36,clunk(120),.8);slam(M,n+.1,.7)
cutw(M,9.2,.3,.3);o=C['only'];[f(o+.02+.14*j,fwip(.22),.35,np.sin(j*2)*.6) for j in range(7)];word(M,o+.1,.7);s=C['says'];f(s,fwip(.5),.4,-.5);f(s+1.0,ding(1318,9),.3);f(s+1.0,pop(520),.5)
cutw(M,12.85,.3,.2);a=C['asks'];f(a+.15,fwip(.5),.4,-.3);f(a+.95,pop(400),.5,-.5);f(C['pin'],pop(450),.5,-.5);f(C['pin']+.45,ding(1318,10),.25,-.5);f(C['bal'],pop(480),.5,-.5);f(C['bal']+.42,ding(1480,10),.25,-.5);y=C['yes'];good(M,y,.9);f(y+.05,fwip(.3),.4);t=C['tells'];f(t+.05,fwip(.5),.4,.3);f(t+.85,pop(400),.5,.5);f(C['add'],pop(520),.6,.5);coins(M,C['add'],.4,7,.14);d=C['done'];slam(M,d,.7);[f(d+.18+e,ding(h,5),.4,.4) for e,h in((0,1976),(.11,2637))]
cutw(M,18.3,.35,.35);m=C['money2'];word(M,m,.7);f(m,sw(.6),.3);tg=C['together'];coins(M,m,tg+.5-m,18,.10);f(tg+.58,thud(),1.);f(tg+.58,clunk(200),.7);coins(M,tg+.58,.5,10,.16);n=C['ten'];word(M,n,.7);[f(n+.15+.07*i,ding(1175*2**(i/12),12),.16,-.6+.13*i) for i in range(10)]
cutw(M,22.05,.35,.35);n9=C['n9'];f(C['nine'],rise(1.0),.35);[f(C['nine']+.1+.055*i,tick(),.25+.01*i,np.sin(i*1.7)*.6) for i in range(44)];f(n9-.1,thud(),1.);f(n9-.1,boom(1.5,38),.7);e=C['every'];slam(M,e,.9);f(e,shim(1.2),.2)
cutw(M,25.9,.35,.3);f(C['sendto']+.1,pop(520),.5,.4);word(M,C['sendto']+.12,.6);f(C['sendto']+.95,pop(430),.6,-.3);f(C['come'],pop(460),.6,-.3);cutw(M,28.4,.3,.25);fol(M,C)
M.out(mg=.11,fg=.34)
