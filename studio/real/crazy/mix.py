import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/crazy');C=M.C;D=M.D;f=M.f
A=[[38,50,57,62,65],[34,53,58,62,65],[41,53,57,60,65],[36,52,55,60,64]]
L=C['lights'];FZ=C['freeze'];MV=C['k_move'];RN=C['k_rain'];TK=C['k_tok'];SP=C['k_spa'];L1=C['loud1'];L2=C['loud2'];ST=C['k_stop']
# music only exists while he allows it
groove(M,104,A,L+.14,FZ-.02,arp=.7,pad_=.8,perc=.5)
groove(M,104,A[2:],MV+.02,RN-.03,arp=.4,pad_=.7)
M.m(RN,strs([38,50,57,62],TK-RN,.6),.55)
groove(M,122,[[41,57,60,64,67],[43,59,62,66,69]],TK-.02,SP-.05,arp=1.2,pad_=.6,perc=.8,arpcut=4200)
M.m(SP,strs([33,52,57,64,69],L1-SP,.8),.75)
groove(M,140,[[38,50,57,62,65]],L1-.02,L2-.03,arp=.2,pad_=.3,drums=1.1,kick=(0,1,2,3))
groove(M,140,[[38,50,57,62,65],[41,53,57,60,65]],L2,ST-.04,arp=1.1,pad_=.9,drums=1.5,bass=1.5,kick=(0,1,2,3),perc=1)
groove(M,104,A,C['told'],C['want']-.05,arp=.7,pad_=.7,perc=.3)
groove(M,104,[A[0],A[2],A[1],A[3]],C['want'],D-.10,arp=.8,pad_=.9,perc=.6)
# hook
f(.02,sub(.9,50),.35);f(C['k_hear'],pop(520),.35);f(C['watch']+.35,rise(.50),.4)
f(L-.03,clunk(120),1.);f(L+.13,boom(1.5,34),1.1);f(L+.13,crash(1.4),.14);f(L+.15,zap(240),.3);f(L+.24,clunk(300),.5)
b=C['k_beh']-.06
f(b-.12,sw(.4),.5)
for i in range(6):f(b+.05*i+.17,thud(),.55,.6*(i/2.5-1));f(b+.05*i+.17,clunk(150+22*i),.4,.6*(i/2.5-1))
f(b+.4,sub(1.2,38),.7)
b=C['k_front']-.12;f(b-.25,rise(.5),.35);f(b,fwip(.4),.7)
for i in range(5):f(b+.035*i+.34,clunk(210+25*i),.7,.5*(i/2-1))
f(b+.36,boom(1.2,38),1.);f(b+.36,crash(1.),.09)
b=C['k_in']-.10
for i in range(6):f(b+.055*i+.74,thud(),1.1,.6*(i/2.5-1));f(b+.055*i+.74,clunk(110+12*i),.8,.6*(i/2.5-1));f(b+.055*i+1.0,thud(),.4)
f(b+.76,boom(1.2,34),.9);r0=C['k_room']-.04;f(r0,sw(.5),.55)
# blow up, freeze, ring
b=FZ-.36;f(b-.3,rise(.32),.4);f(b,boom(.36,30)[:int(.35*SR)],1.1);f(b+.02,glass(.36,60)[:int(.33*SR)],.9);f(b,crash(.35),.2)
f(FZ-.02,tape(.32,520,60),.40);f(FZ+.02,bell(96),.35);f(FZ+.05,shim(1.8),.35);f(FZ+.3,sub(2.2,32),.5)
for i,t in enumerate((FZ+.55,FZ+1.05,FZ+1.6,C['okay']+.05)):f(t,ding(3136+260*i,3),.10,[-.7,.6,-.3,.5][i])
f(MV-.42,rise(.45),.6);f(MV,boom(1.5,32),1.2);f(MV+.02,glass(1.1,80),.9);f(MV,crash(1.3),.16)
for i in range(6):f(MV+.32+.07*i,thud(),.6,.6*(i/2.5-1))
for i in range(16):f(MV+.35+.04*i,ding(rng.uniform(2200,5200),16),.08,rng.uniform(-.8,.8))
# rain
n=int((TK-RN)*SR);t=np.arange(n)/SR;rain=(bp(rng.normal(size=n),700,7500)*.34+lp(rng.normal(size=n),500)*.35)*np.minimum(1,t*12)*np.minimum(1,(t[-1]-t)*20)
f(RN-.03,rain,.55);th=lp(rng.normal(size=int(1.5*SR)),170,2)*np.exp(-np.arange(int(1.5*SR))/SR*2.1)*6;f(RN,th,.9);f(RN,crash(.5),.14);f(RN+.93,th[:int(.65*SR)]*np.linspace(1,0,int(.65*SR)),.6)
f(TK-.10,fwip(.25),.6);f(TK-.03,boom(.9,44),.7);f(TK,zap(1300),.3);f(TK+.10,zap(900),.2)
for i in range(4):f(TK+.05+.06*i,tick(),.4)
f(SP-.22,fwip(.35),.7);f(SP,sub(1.8,30),1.);f(SP+.05,shim(1.6),.35);f(SP+.5,sw(.9),.18)
# loud
f(L1-.35,rise(.36),.5);f(L1,boom(.8,40),.8);f(L2-.24,rise(.25),.7);f(L2,boom(1.4,30),1.3);f(L2,crash(1.4),.22);f(L2,brass([50,57,62,65],.9),.55)
f(ST-.05,tape(.07,500,50),.4);f(ST-.01,clunk(110),.5)
M.mus[int((ST-.03)*SR):int((C['told']-.02)*SR)]=0     # total silence after "stop"
i0=int((ST+.10)*SR);i1=int((C['noae']-.05)*SR);M.fx[i0:i1]=0
f(C['noae']+.36,fwip(.22),.5);f(C['noae']+.42,clunk(260),.4);f(C['noapp']+.36,fwip(.22),.5);f(C['noapp']+.42,clunk(230),.4)
T0=C['told'];f(T0+.05,sw(.8),.5)
for i in range(5):f(T0+.25+.10*i,clunk(260+45*i),.45,-.6+.3*i)
typing(M,C['k_cl']+.08,.87,22,.5);f(C['every']-.04,fwip(.3),.4)
for i in range(6):f(C['every']+.07*i,tick(),.6,.7*(-1)**i)
f(C['code']-.45,rise(.45),.45);f(C['code']-.12,zap(1500),.25);f(C['code'],sub(1.,42),.7);f(C['code']+.55,sw(.4),.4);f(C['code']+.95,bell(88),.25)
f(C['want']-.12,fwip(.3),.5);f(C['want']+.3,clunk(300),.4)
k=C['k_crazy'];f(k-.35,rise(.33),.5)
for i in range(5):f(k-.08+.045*i+.17,clunk(170+35*i),.7,.6*(i/2-1))
f(k+.12,boom(1.2,36),1.);f(k+.12,crash(1.),.10);typing(M,k-.05,.42,5,.6);f(k+.46,bell(91),.35)
p=C['k_pdf']-.15
for i in range(4):f(p+.06*i,fwip(.15),.35,.4)
f(C['follow']+.05,pop(600),.4);f(C['you'],thud(),1.);f(C['you'],sub(.8,44),.5);f(C['edits']-.2,rise(.2),.4);f(C['edits'],boom(1.,38),1.);f(C['edits'],bell(93),.35)
e0=C['edits']+.06
for i,q in enumerate((0,.20,.42,.64)):f(e0+q-.04,fwip(.14),.6,[-.5,.5,-.4,0][i]);f(e0+q,clunk([140,220,110,300][i]),.8);f(e0+q,sub(.35,46),.5)
f(D-.14,tap(),1.);f(D-.14,clunk(400),.9)
M.out(.115,.42)
