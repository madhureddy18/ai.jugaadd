import sys;sys.path.insert(0,'/home/claude/real');from groove import *
M=Mix('/home/claude/real/future');C=M.C;D=M.D;f=M.f
CH=[[45,57,60,64,67],[41,57,60,64,69],[48,55,60,64,71],[43,55,59,62,67]]
def ring(t,n=2):
    for j in range(n):
        for i,m in enumerate((76,80,83,88)):f(t+.09*i+.46*j,pluck(m2f(m),.25,5200),.26,.3*(-1)**i)
        z=tt(.36);f(t+.46*j,lp(np.sin(2*np.pi*150*z)*np.sign(np.sin(2*np.pi*31*z)),700)*env(z,.36,.02,.05),.10)
groove(M,100,CH,0,8.15,swing=.1,arp=.6,pad_=.8,off=[(0,3.1),(8.0,8.3)]);groove(M,100,CH,11.05,D-.02,swing=.1,arp=.75,pad_=.75,perc=.6,off=[(21.05,21.9)])
f(0,sub(2.2,36),1.);ring(.02);ring(1.05,1);f(1.45,rise(.45),.35);t=C['me']+.28;f(t,boom(1.3,38),.7);f(t,shim(1.2),.4);f(t,bell(88),.25)
cutw(M,3.1,.55,.8);f(3.15,tape(.8,200,1400)*tt(.8),.22);
for i in range(4):f(3.12+.05*i,pop(360+70*i),.35)
f(3.88,clunk(280),.8);f(3.95,bell(91),.4);f(4.0,shim(1.),.35)
for i in range(5):f(4.0+.27*i,tap(),.22)
cutw(M,5.45,.45,.4);f(C['promise']-.05,fwip(.3),.4)
for i in range(4):f(C['course']+.08+.1*i,pop(620+90*i),.4)
q=C['quit'];f(q-.02,tape(.5,420,60)*np.exp(-tt(.5)*2),.5)
for i in range(4):f(q+.05*i,zap(700-90*i),.18)
j=C['jan'];f(j+.10,thud(),1.3);f(j+.10,boom(.9,40),.6);f(j+.34,zap(520),.4);f(j+.48,zap(380),.4)
z=tt(1.0);f(j+.7,lp(saw(98,z)+saw(104,z),500)*env(z,1.,.02,.5),.12)
for i,q in enumerate((330,311,294)):f(C['ouch']+.02+.17*i,pluck(q,.35,1800),.25)
cutw(M,11.05,.5,.5);f(11.3,shim(1.4),.4);p=C['pr'];f(p,boom(1.2,40),.5);f(p,bell(88),.35);f(p+.02,glass(.8,30),.10)
cutw(M,13.05,.4,.3)
for i in range(7):f(C['seven']+.05+.203*i,fwip(.18),.32,.5*(-1)**i);f(C['seven']+.10+.203*i,pop(420+70*i),.32)
f(C['year'],sw(.5),.4)
for i in range(26):f(C['whole']-.1+.85*(i/26)**.9,pluck(m2f(60+[0,2,4,7,9][i%5]+12*(i//9)),.14,5000),.14,.6*np.sin(i))
f(C['whole']+.75,bell(86),.3);s=C['step']
for i in range(5):f(s+.15+.27*(i+1),pop(440+80*i),.45);f(s+.15+.27*(i+1),bell(72+[0,2,4,7,9][i]),.16)
cutw(M,18.3,.35,.3);f(C['asks'],pop(760),.5);f(C['asks']+.08,pop(980),.45);typing(M,C['did']-.08,.4,13,.25);f(C['did']+.46,tap(),.9);f(C['did']+.5,bell(88),.4);f(C['did']+.5,bell(84),.25)
cutw(M,21.05,.4,.6);f(21.2,rise(.6),.45);n=C['not'];f(n-.05,fwip(.35),.8);f(n+.18,boom(1.6,34),1.);f(n+.2,crash(1.6),.14);f(n+.2,brass([45,52,57,64],1.1,2600),.45);coins(M,n+.25,.6,10)
cutw(M,22.85,.4,.3);f(23.0,shim(.9),.3);ui(M,C,6);f(C['comment']-.05,thud(),.6);cutw(M,26.,.4,.4);f(C['follow']+.62,tap(),.9);f(C['follow']+.64,bell(88),.3);f(C['did2'],shim(1.1),.4);f(C['did2']+.35,bell(91),.3);f(D-.5,rise(.5),.3)
M.out(.105,.36)
