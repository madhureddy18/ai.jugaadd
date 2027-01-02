import sys;sys.path.insert(0,'/home/claude/real');from mx import *
M=Mix('/home/claude/real/guess');C=M.C;D=M.D;f=M.f
CH=[[41,53,57,60,65],[38,53,57,60,65],[43,55,58,62,65],[36,52,58,60,64]]
G=lambda a,b,**k:groove(M,120,CH,a,b,**{**dict(swing=.20,arp=.55,pad_=.5,perc=.55,hat=.5,arpcut=3200),**k})
st,nx,ni,r2=C['star'],C['friend'],C['noidea'],C['rahul2']
G(0,2.5);G(st,nx+1.5);G(ni,C['again']+.6);G(r2,D)
def think(a,b):   # clock while the viewer guesses
    n=int((b-a-.05)/.25);[f(a+.25*i,clunk((520,410)[i%2]),.34+.03*i) for i in range(n)];f(max(a,b-.75),rise(.7),.30)
think(2.55,st);think(nx+1.62,ni);think(C['again']+.72,r2)
win=lambda t,g=1.:([f(t+.055*i,ding(1046*2**([0,4,7,12,16,19][i]/12),8),.22*g,np.sin(i*2)*.5) for i in range(6)],f(t,thud(),1.*g),f(t,boom(1.5,38),.75*g),f(t,shim(1.4),.26*g))
f(0,thud(),.8);f(0,clunk(200),.5);[f(C['twinkle']+d,ding(h,7),.20) for d,h in((.02,1568),(.5,1568),(1.05,2349))];win(st);f(C['before']+.3,pop(430),.4)
cutw(M,5.25,.35,.3);f(5.9,pop(460),.4);cutw(M,6.95,.3,.25)
for k,d,h in(('next1',.55,440),('next2',.28,520),('next3',.22,620)):f(C[k]+d,pop(h),.8);f(C[k]+d,thud(),.7)
cutw(M,9.35,.35,.3);f(C['test']+.1,pop(430),.4);typing(M,C['starq'],.4,6,.4);p=C['pct91'];[f(C['starq']+.05*i,tick(),.25) for i in range(12)];win(p,.7);word(M,p,.7)
cutw(M,12.95,.35,.35);f(C['butnow']+.1,tape(.4,120,260),.25);f(nx,pop(430),.5);f(nx+.4,pop(480),.4)
n=C['noidea'];f(n,tape(.8,240,70),.45);slam(M,n+.15,.9);[f(n+.2+.09*i,clunk(260-25*i),.4) for i in range(4)];j=C['john'];slam(M,j,1.);f(j+.05,clunk(95),.7);f(j+.4,tape(.5,200,90),.25)
cutw(M,20.05,.35,.3);word(M,C['reason']+.15,.7);q=C['rather'];f(q+.15,pop(520),.6,-.5);f(q+.95,pop(380),.5,.5);f(q+1.15,sw(.2),.4,.5)
cutw(M,23.75,.35,.35);f(C['tell']+.1,pop(500),.5);typing(M,C['rahul1'],1.05,16,.5);f(C['again'],fwip(.25),.35);win(r2,1.1);p=C['pct35'];word(M,p,.8);[f(p+.05*i,tick(),.25) for i in range(8)];o=C['oneline'];good(M,o,1.);word(M,o,.7)
cutw(M,30.15,.35,.3);word(M,C['things3']-.25,.5)
for i,k in enumerate(('who','what','example')):f(C[k],pop(430+80*i),.7,(-.3,0,.3)[i]);f(C[k],thud(),.7);f(C[k]+.05,ding(988*2**([0,4,7][i]/12),9),.25)
cutw(M,34.65,.35,.3);s=C['sendto'];word(M,s+.1,.6);f(s+.95,pop(430),.6,-.4);f(s+1.75,pop(520),.6,.4);f(C['follow']+.42,tap(),.9);f(C['follow']+.44,bell(81),.35);f(C['okay'],tape(.35,260,110),.3);f(C['more'],clunk(200),.6)
M.out(mg=.11,fg=.36)
