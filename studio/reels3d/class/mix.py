import sys;sys.path.insert(0,'/home/claude/r');from mus import *
M=Mix('class');C=M.C;D=M.D;f,m=M.f,M.m;B=60/140
R=[38,34,41,36];CH=[[62,65,69],[58,62,65],[60,65,69],[60,64,67]]
def beat(a,b,lv=2,ph=0):
    k=0
    while a+k*B/4<b-.03:
        t=a+k*B/4;q=k%16;bar=(k//16+ph)%4;r=R[bar]
        if lv>1:
            if q in(0,6,10):m(t,KD(44),1.0);M.duck(t)
            if q in(4,12):m(t,CLP(),.55);m(t,SN(),.25)
            m(t,HH(q==14),.12 if q%2==0 else .07,.3*(-1)**k)
            if q in(0,3,6,8,11,14):m(t,bassn(m2f(r),B/4*1.6),.42)
        elif q%8==0:m(t,timp(m2f(r+12)),.6)
        n=[0,7,12,7,15,12,7,12][k%8];m(t,strg(m2f(r+24+n)),.20 if lv>1 else .14,-.35+.7*(k%2))
        if lv>1 and q in(0,6,12):m(t,brass([c for c in CH[bar]]+[r+12],.4),.6)
        if q==0:m(t,choir(CH[bar],min(B*4,b-t)),.35 if lv>1 else .22)
        k+=1
# hook: slot machine in a cathedral
beat(0,C['year']-.05,1)
t=0
while t<C['thou']+.42:f(t,click(),.32,.4*np.sin(t*40));f(t,pop(900+300*np.sin(t*31)),.07);t+=.05
for i,t in enumerate([C['sixty']-.06,C['sixty']+.3,C['thou']-.02,C['thou']+.08,C['thou']+.24,C['thou']+.4]):f(t,clunk(130+i*14),.7,-.5+i*.2);f(t,ding([523,587,659,698,784,1047][i]),.16);f(t,thud(),.6)
f(C['year']-.3,whoosh(.3),.5);f(C['year'],boom(),.95);m(C['year'],brass([50,53,56,62],1.0),1.0);m(C['year'],timp(55),1.0)
m(C['but']-.1,pad([38,45,50],C['zero']-C['but'],500),.4);f(C['but'],riser(C['zero']-C['but']),.65)
for i in range(16):f(C['but']+.5+i*i*.0042,clunk(400+i*20),.12,.5*(-1)**i)
Z=C['zero'];f(Z,boom(1.8,30),1.2);f(Z,glass(1.5,120),.6);f(Z,crash(),.35);m(Z,brass([50,57,62,66,69],1.2,4200),1.2);f(Z+.02,ding(1760,2.5),.2);f(C['online']-.55,whoosh(.55),.7)
beat(Z+.0,C['online']-.12,2)
m(C['online']-.12,choir([50,57,62,66,69,74],C['think']-C['online']+.05),.9);m(C['online']-.12,pad([38,50,57,62],C['think']-C['online'],1500),.35);f(C['online']-.1,boom(),.7);f(C['online'],tape(.9,60,95),.25);m(C['online']+.02,timp(73),.8);f(C['everyone']-.05,crowd(1.1),.35)
for i in range(18):f(C['everyone']+i*.045,ding([1047,1319,1568,2093][i%4],7),.07,-.8+i*.09)
# five skills
beat(C['think']-.1,C['wrong']+.30,2,1)
for k in('think','prompts','agents','apps','catch'):f(C[k]-.36,whoosh(.34),.5);f(C[k]-.08,boom(.8),.4)
for i in range(16):f(C['think']+i*.12,zap(700+90*(i%7)),.13,.7*np.sin(i))
tR=C['prompts']+.56;f(C['prompts']-.05,tape(.45,140,330)*np.linspace(0,1,int(.45*SR)),.16);f(tR,zap(1500),.6);f(tR,whoosh(.46),.7);f(C['prompts']+1.02,thud(),1.2);f(C['prompts']+1.02,boom(.9),.7);f(C['prompts']+1.03,ding(1175),.3)
tS=C['agents']+.42;f(C['agents'],servo(.38,300,900),.25);f(tS,clunk(220),.9);f(tS+.05,ding(880),.3)
for j in range(1,5):f(tS+.22+j*.09,clunk(200+j*40),.5,-.6+j*.3);f(tS+.27+j*.09,ding([988,1175,1319,1568][j-1]),.16)
for i in range(5):t=C['apps']+.5+i*.24;f(t-.2,whoosh(.2),.25);f(t,pop([523,587,659,784,880][i]),.6);f(t,click(),.5)
f(C['catch']-.75,ding(1047),.3);f(C['catch']-.7,ding(1568),.25)
for i in range(6):f(C['catch']+.2+i*.17,pop(700+60*i),.10)
tW=C['wrong']+.33;f(tW-.2,whoosh(.2),.6);f(tW,boom(),1.0)
for i in range(2):t=tt(.28);f(tW+.02+i*.30,np.sign(np.sin(2*np.pi*(150-30*i)*t))*np.minimum(1,(.28-t)*20)*.5,.45)
m(tW,pad([38,44,50],C['nine']-tW-.1,700),.3)
# nine
beat(C['nine']-.12,C['nocode']-.15,2,0)
for i in range(9):f(C['nine']-.02+i*.07,clunk(160+i*22),.5,-.5+(i%3)*.5);f(C['nine']-.02+i*.07,ding([523,587,659,698,784,880,988,1047,1175][i],7),.12)
for i in range(12):f(C['hour']+i*.075,click(),.35)
f(C['hour']+.95,ding(1319),.25)
for k,h in(('nocode',.52),('noexam',.60)):
    t0=C[k]+h;f(C[k]+.02,thud(),.8);f(t0-.24,whoosh(.24),.8);f(t0,boom(),1.1);f(t0,glass(1.0,80),.55);f(t0,clunk(90),.9);m(t0,brass([50,57,62,69],.7,3800),.9);m(C[k]-.1,timp(73),.8)
# cta
beat(C['comment']-.12,C['hw']-.12,2,2)
for i in range(5):f(C['kw']-.05+i*.08,click(),.55)
f(C['kw']+.5,click(),.9);f(C['kw']+.52,ding(1760),.22);f(C['send'],pop(700),.5)
for i in range(9):f(C['all9']+.1+i*.07,whoosh(.35),.3,.8*(-1)**i)
for i in range(4):t=C['hw']+.08+i*.13;f(t,thud(),1.1);f(t,clunk(110),.5)
m(C['hw'],timp(65),.5)
F=C['free'];f(F-.5,riser(.5),.4);f(F,boom(1.6),1.1);f(F,crash(),.4);f(F,crowd(1.7),.8);m(F,brass([50,57,62,66,69,74],.9,4600),1.1);beat(F,C['follow']-.1,2,2)
for i in range(6):f(F+.05+i*.06,ding([1047,1319,1568,2093,2637,3136][i],5),.12)
m(C['follow']-.12,choir([50,57,62,65,69],D-C['follow']-.4),.7);m(C['follow']-.12,timp(73),.7);f(C['follow']+.45,click(),.9);f(C['follow']+.5,ding(1319),.25);m(C['tonight'],timp(55),.6)
f(D-.7,whoosh(.55),.6);t=D-.45
while t<D:f(t,click(),.32);t+=.05
M.out(.080,.40)
