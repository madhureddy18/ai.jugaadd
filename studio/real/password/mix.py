import sys;sys.path.insert(0,'/home/claude/real');from mx import *
M=Mix('/home/claude/real/password');C=M.C;D=M.D;f=M.f
CH=[[38,50,57,62,65],[34,50,58,62,65],[41,53,57,60,65],[36,52,55,60,64]]
groove(M,98,CH,0,5.95,swing=.08,arp=.45,pad_=.8,perc=.3,hat=.4,arpcut=2200);groove(M,98,CH,8.3,C['hours']-.4,swing=.08,arp=.45,pad_=.8,perc=.3,hat=.4,arpcut=2200);groove(M,98,CH,18.35,C['cent']-.5,swing=.08,arp=.45,pad_=.8,perc=.3,hat=.4,arpcut=2200);groove(M,98,[[41,53,57,60,65],[36,52,55,60,64],[38,50,57,62,65],[34,50,58,62,65]],C['cent'],D,swing=.08,arp=.55,pad_=.9,perc=.35,hat=.45,arpcut=3000)
f(0,thud(),.7);typing(M,0,.75,8,.5);f(.02,clunk(120),.7);f(1.24,pop(430),.3)
cutw(M,2.93,.35,.35)
for i,k in enumerate(('cap','sym','num')):f(C[k]+.12,pop(430+90*i),.6,(-.4,0,.4)[i]);f(C[k]+.18,ding(988*2**(i*2/12),10),.22)
word(M,C['num']+.55);cutw(M,6.05,.3,.2);l=C['less'];[f(6.15+.1*i,tick(),.35) for i in range(6)];f(6.1,rise(.62),.35);slam(M,l,1.);f(l,tape(.5,300,70),.35);slam(M,l+.25,.9);f(l+.3,clunk(90),.7)
cutw(M,8.35,.35,.35);word(M,C['trick']+.55,.8)
for k,d in(('aat',.05),('ozero',.05)):f(C[k]+d,pop(470),.5);f(C[k]+d+(.3 if k=='aat' else .5),clunk(300),.6);f(C[k]+d+(.3 if k=='aat' else .5),ding(1175,11),.18)
a=C['first'];f(a,sw(.3),.3);[f(a+.1+1.15*(i/18)**1.1,tick(),.42) for i in range(18)];good(M,a+1.27,1.2)
cutw(M,14.6,.35,.35);f(C['name'],pop(430),.5);typing(M,C['onetwo']-.02,.3,4,.5);o=C['onetwo']+.5;h=C['hours'];[f(o+.085*i,tick(),.45,np.sin(i)*.3) for i in range(int((h-o-.05)/.085))];f(o,rise(h-o-.04),.3);slam(M,h)
cutw(M,18.35,.35,.35);f(C['look']+.3,pop(500),.4);[(f(C['four']+.05+.3*i,pop(420+60*i),.6,(-.4,.4,-.4,.4)[i]),f(C['four']+.08+.3*i,ding(880*2**([0,4,7,12][i]/12),9),.2)) for i in range(4)]
c=C['cent'];f(c-.6,rise(.58),.4);f(c,boom(1.8,36),.9);f(c,thud(),1.);f(c,shim(1.6),.28);[f(c+.06*i,ding(1046*2**([0,4,7,12,16][i]/12),8),.2,np.sin(i*2)*.5) for i in range(5)]
e=C['easier'];f(e,pop(380),.6);f(e,sw(.35),.25);word(M,e+.3,.8)
cutw(M,24.4,.35,.35);word(M,C['change']);f(C['email'],pop(440),.6);f(C['email'],thud(),.6);w=C['whoever'];[f(w+.12*i,fwip(.2),.3,(-.5,.5,-.5,.5)[i]) for i in range(4)];[f(w+.2+.12*i,pop(400+50*i),.4,(-.5,.5,-.5,.5)[i]) for i in range(4)];r=C['resetall'];[(f(r+.14*i,clunk(170-20*i),.8,(-.5,.5,-.5,.5)[i]),f(r+.14*i,thud(),.6)) for i in range(4)];f(r,tape(.6,260,70),.3)
cutw(M,30.75,.35,.3);word(M,C['sendto']+.1,.7);f(C['sendto']+.05,pop(520),.5,.4);f(C['sendto']+.9,pop(430),.6,-.4);f(C['sendto']+.9,ding(1318,10),.2);cutw(M,33.6,.3,.25);fol(M,C)
M.out(mg=.11,fg=.36)
