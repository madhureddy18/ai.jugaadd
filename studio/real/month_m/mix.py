import sys;sys.path.insert(0,'/home/claude/r');sys.path.insert(0,'/home/claude/real');from mus import *;from cine import *
M=Mix('/home/claude/real/month_m');C=M.C;D=M.D;f,m=M.f,M.m;st=.36;B=st*8
prog(M,0,D,[(B,[50,57,62,66,69]),(B,[47,54,62,66,71]),(B,[43,50,59,62,66]),(B,[45,52,57,61,64])],bright=[(0,.3),(C['pillars'],.55),(C['saturn'],.75),(C['every'],1),(C['comment'],.7),(D,.5)])
piano(M,.02,D-.3,[[78],[74],[81],[74],[78,86],[74],[81],[85],[78],[71],[83],[71],[78,86],[74],[83],[85],[78],[71],[79],[71],[78,83],[74],[79],[81],[76],[69],[81],[69],[76,85],[73],[81],[83]],st,.44)
pulse(M,C['every']-.24,C['pick']-.1,st*2,1.1);pulse(M,C['comment']-.2,C['follow']-.1,st*2,.8)
S=[0,.42,.76,1.04,1.28,1.48]
for i,t in enumerate(S):f(t,tick(),.55);f(t,bell([74,78,81,85,86,90][i]),.14,.5*(-1)**i)
sn=C['bday']+1.70;f(sn-.35,sw(.35),.3);f(sn-.02,shutter(),1.0);f(sn,sub(2.0,38),.8);f(sn+.05,shim(1.4),.25)
for k in('pillars','rose','butter','saturn'):f(C[k]-.62,sw(.7),.42,.15);f(C[k]-.22,sub(1.8,40),.62);f(C[k]+.02,bell({'pillars':78,'rose':81,'butter':83,'saturn':86}[k]),.24)
f(C['rosew'],shim(1.6),.28,.3);f(C['dying'],shim(1.4),.24,-.3);f(C['sat']-.02,bell(81),.26);f(C['sat'],sub(2.0,36),.7)
E=C['every']-.24;f(E-.2,sw(.6),.5);f(E+.1,rise(1.4),.35)
for i in range(26):f(E+.1+1.5*(i/26)**1.5,tick(),.12+.1*(i%3==0),.8*np.sin(i*2.1))
f(C['whats']-.05,sub(1.8,38),.7);P=C['pick']-.08;f(P-.1,sw(.4),.3)
n=16
for i in range(n):f(P+.05+(C['nasa']-.4-P)*(1-(1-i/n)**.5),tick(),.32)
f(C['nasa']-.12,shutter(),.75);f(C['nasa']-.05,bell(86),.24);f(C['nasa'],shim(1.3),.25);f(C['free'],bell(90),.22)
ui(M,C,7);f(C['follow']-.45,sw(.6),.4);f(C['follow']+.55,tick(),.7);f(C['space'],shim(1.5),.28);f(D-.7,sw(.7),.3)
for t in S:f(t,fwip(.2),.26,.3)
f(3.95,fwip(.4),.2,-.4);f(6.95,mum(74,1.2),.09,.3);f(8.40,rise(.5),.22);f(8.92,sub(1.5,42),.55);f(8.92,shim(1.1),.26)
for i in range(4):f(12.40+i*.70,fwip(.42),.30,.5*(-1)**i)
z=tt(2.5);f(C['saturn']-.15,bp(ns(len(z)),300,1500)*(.5+.5*np.sin(2*np.pi*2.6*z))*env(z,2.5,.3,.4),.10,.35)
f(C['saturn']+.05,mum(69,2.2),.08,.35);f(16.85,fwip(.55),.3);f(17.95,fwip(.25),.25);f(18.75,fwip(.4),.3,-.6);f(20.9,fwip(.22),.22,-.5)
M.out(.10,.34)
