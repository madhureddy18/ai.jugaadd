from kit2 import *
T,C,D=setup('upi');GR='#3df08a';BU='#4d8dff';OG='#ff8a3c';CY='#57e0ff'
FA=lambda:memo('fa',lambda:crop('i8',29.4,290,-110,(70,110,190)))
A=json.load(open(R0+'sets/hub.json'))
def stall(t,z=1.05,cy=.40,k=1.05):return vign(dust(cam(steam(setbg('chai',k),t),z,.5,cy),t,(150,200,255),16,4,10),.26)
def steam(im,t):
    L=np.zeros((480,270,3),np.uint8);r=random.Random(3)
    for i in range(16):u=(t*.35+i/16)%1;x=52+14*math.sin(u*7+i)*u+r.uniform(-4,4);cv2.circle(L,(int(x),int(195-120*u)),int(5+17*u),(1*int(52*(1-u)*min(1,u*6)),)*3,-1,cv2.LINE_AA)
    return cv2.add(im,cv2.resize(cv2.GaussianBlur(L,(0,0),6),(W,H)))
def hubp(t,ga=0.,aa=0.,bb=0.):
    im=setbg('hub',1.04);im=add_(im,halo(BGR(GR)),*A['hub'],2.4,.35+.10*math.sin(t*4)+.5*ga)
    if aa>0:im=add_(im,halo(BGR(BU)),205,860,2.8,.75*aa)
    if bb>0:im=add_(im,halo(BGR(OG)),875,860,2.8,.75*bb)
    return im
def labels(im,t):
    for s,x,y,c in(('YOUR BANK',233,660,BU),('HIS BANK',847,660,OG)):im=place(im,chip(s,WH if c==BU else INK,c,46,28),x,y,1,sh=.5)
    return place(im,chip('UPI',INK,GR,64,46),540,345,1,sh=.5,glow=(BGR(GR),.5))
def qp(a,b,u,h):x=lerp(a[0],b[0],u);y=lerp(a[1],b[1],u)-h*4*u*(1-u);return x,y
def msg(im,t,t0,t1,a,b,s=None,col=GR,h=120,keep=.12):   # one message flies, with a trail of light
    u=pr(t,t0,t1)
    if t<t0 or t>t1+keep:return im
    L=np.zeros((H//2,W//2,3),np.uint8);N=26;e=ez(u)
    for i in range(N):
        v=e-i*.018
        if v<0:break
        x,y=qp(a,b,v,h);cv2.circle(L,(int(x*4),int(y*4)),int((11-10*i/N)*8),tuple(int(q*(1-i/N)) for q in BGR(col)),-1,cv2.LINE_AA,3)
    im=cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),7),alpha=1.5)),(W,H)));x,y=qp(a,b,e,h)
    def env():p=Pad(150,110);p.rr(0,0,150,110,18,WH);p.ln([(8,12),(75,64),(142,12)],9,col);p.rr(0,0,150,110,18,None,1,col,7);return p.out()
    return place(im,memo(('env',col),env),x,y,.9*min(1,.4+u*4),rz=10*math.sin(t*9),sh=.4,glow=(BGR(col),.7)) if not s else place(im,chip(s,INK,WH,48,28),x,y,min(1,.4+u*4),sh=.4,glow=(BGR(col),.8))
def hand(t,title,amt,col,paid=True):   # a phone screen
    return memo(('hn',title,amt,paid),lambda:device(lambda p,w,h:(p.rr(0,0,w,h,0,'#f3f6ff'),p.rr(0,0,w,250,0,col),p.tx(title,w/2,150,50,WH,1,'Inter Black',.5,w-50),p.tx(amt,w/2,430,150,INK,1,'Inter Black',.5,w-50),(p.ci(w/2,600,84,GN),tick(p,w/2,600,100,1,WH,16)) if paid else (p.rr(50,540,w-100,110,50,col),p.tx('PAY',w/2,617,62,WH,1,'Inter Black',.5)))))
def P0(t):
    im=stall(t,1.03+.06*pr(t,0,2.1));im=place(im,hand(0,'Chai shop','₹10','#5b3df5'),540,590,.72*(1+.03*math.sin(t*6)),rz=-3+2*math.sin(t*2),ry=10*math.sin(t*1.6),sh=.6,glow=(BGR(GR),.6),gr=50)
    for j in range(3):u=(t*1.3+j/3)%1;im=burst(im,540,590,t,t-u*.9,BGR(GR),600,0,.9,4)
    im=put_m(im,'i0',t,wrap=.38,sh=.48);return hd(im,t,'h0',head('Why is UPI','so FAST?','#0f9d58'),2.10)
def P1(t):
    f,g=C['few'],C['ting'];im=stall(t,1.08+.05*pr(t,2.1,5.7),.38);k=pp(t,C['pay']+.05,1.5);pd=t>C['pay']+1.0;im=place(im,hand(0,'Chai shop','₹10','#5b3df5',pd),300,540,.80*k*(1+.05*(1-pr(t,C['pay']+1.0,C['pay']+1.25))*pd),rz=-5+1.5*math.sin(t*2),ry=8,a=cl(k*2),sh=.6,glow=(BGR('#8a74ff'),.5))
    k=pp(t,f-.05,1.5)
    if k>0:   # the little speaker in the shop
        on=t>g;sh_=math.sin(t*60)*6*(1-pr(t,g,g+.5)) if on else 0
        def spk():
            p=Pad(440,500);p.rr(0,60,440,440,80,'#1b2550');p.rr(0,60,440,440,80,None,1,CY,7);p.ci(220,330,130,'#0c1230')
            for a in range(5):
                for b in range(5):p.ci(140+a*40,250+b*40,11,'#43549a')
            p.rr(70,100,300,90,24,GR if on else '#33406f');p.tx('₹10 received' if on else 'waiting…',220,162,44,INK if on else '#aab4dc',1,'Inter Black',.5,280);return p.out()
        im=place(im,memo(('spk',on),spk),790+sh_,590,.92*k,rz=4,a=cl(k*2),sh=.55,glow=(BGR(GR if on else CY),.7 if on else .3))
        if on:
            for j in range(3):im=burst(im,790,600,t,g+.13*j,BGR(GR),420+80*j,0,.7,6)
    im=put_m(im,'i1',t,wrap=.38,sh=.48);return big(im,'TING!',165,170,pr(t,g,g+.16),INK,GR,-4)
def coin(r=70):
    return memo(('coin',r),lambda:(lambda p:(p.ci(r,r,r,'#c98a12'),p.ci(r,r-4,r-4,'#ffc93c'),p.ci(r,r-4,r*.76,None,1,'#e09a1a',r*.08),p.tx('₹',r,r+r*.40,r*1.25,'#8a5600',1,'Inter Black',.5),p.out())[4])(Pad(2*r,2*r)))
def pile(im,x,y,n,sd=1,a=1.,s=1.):
    r=random.Random(sd)
    for i in range(n):row=i//5;im=place(im,coin(46),x+(-2+i%5)*62*s+r.uniform(-6,6)+(row%2)*24,y-row*40*s+r.uniform(-4,4),s,rx=52,a=a,sh=.25,sho=10)
    return im
def P2(t):
    b,n=C['between'],C['nomoney'];im=labels(hubp(t,0,.5,.3),t);im=pile(im,205,1010,15)
    if t>n-.1:
        q=pr(t,n-.1,n+.25);L=Pad(W,H);L.ln([(360,930),(lerp(360,720,q),930)],22,WH,.9);(L.ln([(680,890),(724,930),(680,970)],22,WH,.9) if q>=1 else 0);im=over_(im,L.out())
        if t>n+.3:k=pr(t,n+.3,n+.5);L=Pad(W,H);L.ln([(470,860),(470+140*k,860+140*k)],30,RD);L.ln([(610,860),(610-140*k,860+140*k)],30,RD);im=over_(im,L.out())
    im=vign(dust(cam(im,1.04+.06*ez(pr(t,5.7,9.2)),.5,.40),t,(255,170,120),18,5,10),.24);im=put_m(im,'i2',t,wrap=.38,sh=.50)
    im=big(im,'THE SECRET',170,120,pr(t,C['secret'],C['secret']+.2)*(1-pr(t,n-.15,n)),INK,YL,-2);return big(im,'NO MONEY MOVED',180,120,pr(t,n+.1,n+.3),WH,RD,-2)
PH_,SP_=(150,405),(935,405)
def minis(im,t,pd=False,kk=1.):
    im=place(im,hand(0,'You','₹10','#5b3df5'),PH_[0],PH_[1],.42*kk,rz=-4,sh=.5,glow=(BGR('#8a74ff'),.5));return place(im,hand(0,'Chai shop','+₹10','#e0662a') if pd else memo('mw',lambda:device(lambda p,w,h:(p.rr(0,0,w,h,0,'#f3f6ff'),p.rr(0,0,w,250,0,'#e0662a'),p.tx('Chai shop',w/2,150,50,WH,1,'Inter Black',.5,w-50),p.tx('…',w/2,430,150,'#9aa3b8',1,'Inter Black',.5)))),SP_[0],SP_[1],.42*kk,rz=4,sh=.5,glow=(BGR(OG),.5))
def P3(t):
    o,p_,s=C['only'],C['phone'],C['says'];im=hubp(t,.8*pr(t,s+.9,s+1.1)*(1-pr(t,12.5,12.9)),.1,.1);im=labels(im,t);im=minis(im,t)
    if t<p_:
        for j in range(7):im=msg(im,t,o+.02+.14*j,o+.55+.14*j,((205,800),(875,800),PH_,(540,470))[j%4],((875,800),(540,470),(540,470),SP_)[j%4],None,(CY,GR,YL)[j%3],90)
    im=msg(im,t,s+.02,s+1.0,(190,450),(540,470),'pay ₹10',YL,60,.05);im=burst(im,540,470,t,s+1.0,BGR(GR),260,14,.45)
    im=vign(cam(im,1.03+.03*pr(t,9.2,12.9),.5,.35),.22);im=put_m(im,'i3',t,wrap=.38,sh=.48)
    if t>o+.1 and t<p_:im=big(im,'ONLY MESSAGES',130,104,pr(t,o+.1,o+.3),INK,GR,-2)
    return im
def say(im,t,s,x,y,t0,t1,bg=WH,fg=INK,sz=54,tail=-1):
    k=pp(t,t0,1.7,.26)*(1-pr(t,t1,t1+.12));return bubble(im,s,x,y,k,bg,fg,tail,sz) if k>0 else im
def P4(t):
    a,p_,b,y,te,ad,dn=C['asks'],C['pin'],C['bal'],C['yes'],C['tells'],C['add'],C['done'];im=hubp(t,.7*(1-pr(t,te,te+.5)),.9*pr(t,p_,p_+.2)*(1-pr(t,te,te+.4)),.9*pr(t,ad,ad+.2));im=labels(im,t);im=minis(im,t,t>dn)
    hu,ba,bb=(540,500),(205,850),(875,850);im=msg(im,t,a+.15,a+.95,hu,ba,None,CY,70);im=msg(im,t,y+.05,y+.5,ba,hu,'YES',GR,70);im=msg(im,t,te+.05,te+.85,hu,bb,None,CY,70);im=msg(im,t,dn-.15,dn+.22,(875,760),(935,420),'+₹10',GR,20)
    def q(im,s,ok,y_,t0):
        k=pp(t,t0,1.7,.26)*(1-pr(t,te+.1,te+.3))
        if k<=0:return im
        def f():p=Pad(360,110);p.rr(0,0,360,110,34,WH);p.tx(s,40,76,56,INK,1,'Inter Black');(tick(p,300,54,62,1,GN,13) if ok else p.ci(300,55,18,'#c5cad8'));return p.out()
        return place(im,memo(('q',s,ok),f),205,y_,k,rz=-1,sh=.5,glow=(BGR(BU),.5))
    im=q(im,'PIN?',t>p_+.45,800,p_);im=q(im,'₹10?',t>b+.42,925,b)
    k=pp(t,ad+.02,1.7,.26)
    if k>0:im=place(im,memo('ad',lambda:(lambda p:(p.rr(0,0,330,140,40,GR),p.tx('+₹10',165,102,96,INK,1,'Inter Black',.5,290),p.out())[2])(Pad(330,140))),875,850,k,rz=2,sh=.5,glow=(BGR(GR),.8))
    im=burst(im,205,850,t,y,BGR(GR),340,18,.45);im=burst(im,875,850,t,ad+.05,BGR(GR),340,18,.45)
    im=vign(cam(im,1.03+.03*pr(t,12.8,18.3),.5,.35),.22);im=put_m(im,'i4',t,wrap=.38,sh=.48)
    if t>dn:im=burst(im,935,405,t,dn+.2,BGR(GR),420,20,.5);im=big(im,'DONE!',640,190,pr(t,dn,dn+.16),INK,GR,-3)
    return im
def P5(t):
    s,m,g,n=C['settle'],C['money2'],C['together'],C['ten'];im=labels(hubp(t,0,.4,.4+.5*pr(t,g+.5,g+.8)),t)
    u=ez(pr(t,m-.05,g+.55));im=pile(im,205,1010,15,1,1-pr(t,m,m+.35))
    if 0<u<1:
        x,y=qp((205,960),(875,960),u,170);im=add_(im,halo((60,190,255)),x,y,1.6,.8)
        im=pile(im,x,y+50,15,1,1,.9)
    elif u>=1:im=pile(im,875,1010,15);im=burst(im,875,960,t,g+.58,BGR(YL),420,22,.5)
    im=vign(dust(cam(im,1.04+.05*ez(pr(t,18.3,22)),.5,.40),t,(255,170,120),18,5,10),.24);im=put_m(im,'i5',t,wrap=.38,sh=.50)
    im=big(im,'REAL MONEY: LATER',180,104,pr(t,m,m+.2)*(1-pr(t,n-.12,n)),INK,YL,-2)
    if t>n-.05:
        k=pp(t,n,1.5);im=big(im,'10 × A DAY',170,130,pr(t,n+.02,n+.22),INK,YL,-2)
        for i in range(10):j=pr(t,n+.15+.07*i,n+.35+.07*i);im=place(im,coin(46),136+i*90,915-25*math.sin(math.pi*j),.86*back(j,1.8),ry=(1-j)*180,sh=.4,sho=12) if j>0 else im
    return im
def P6(t):
    n,n9,e=C['nine'],C['n9'],C['every'];a=pr(t,n,n+.5);im=hubp(t,1.0*a,.6,.6);im=labels(im,t);r=random.Random(5);L=np.zeros((H//2,W//2,3),np.uint8)
    for i in range(150):   # payments arriving from everywhere
        p,q,z,c=(r.random() for _ in range(4));u=(t*(1.1+.9*z)+p)%1;an=q*6.283;R=1150;x0=540+R*math.cos(an);y0=480+R*math.sin(an)*1.25;f=lambda v:(540+(x0-540)*(1-v),480+(y0-480)*(1-v));v=ez(u)*.97;A_,B_2=f(v),f(max(0,v-.07));k=a*min(1,u*5);cv2.line(L,(int(A_[0]*4),int(A_[1]*4)),(int(B_2[0]*4),int(B_2[1]*4)),tuple(int(w*k) for w in BGR((GR,CY,YL,'#ff7ad1')[int(c*4)])),3,cv2.LINE_AA,3)
    im=cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),6),alpha=1.4)),(W,H)));im=vign(cam(im,1.04+.09*ez(pr(t,22.0,25.9)),.5,.33),.24);im=band(im,880,.35,150)
    k=pp(t,n9-.15,1.4)
    if k>0:v=int(9000*eo(pr(t,n9-.15,n9+.55)))+int(600*pr(t,n9+.55,e+.6));im=place(im,(lambda p:(p.rr(0,0,860,270,50,'#0a0f22',.90),p.rr(0,0,860,270,50,None,1,GR,7),p.tx(f'{v:,}+',430,160,180,YL,1,'Inter Black',.5,780),p.tx('payments',430,236,62,WH,1,'Inter Black',.5),p.out())[4])(Pad(860,270)),540,800,k,ry=4*math.sin(t*1.4),a=cl(k*2),sh=.5,glow=(BGR(GR),.6))
    im=put_m(im,'i6',t,wrap=.38,sh=.50);im=big(im,'EVERY SECOND!',180,124,pr(t,e,e+.18),INK,GR,-3);return shake(im,t,e,14,.4)
def P7(t):
    im=blurbg('chai',t,25.9,28.4,.85,(150,200,255));im=place(im,memo('sf',lambda:(lambda p:(p.rr(0,0,760,170,60,'#23c06a'),p.tx('₹10 sent',60,112,84,WH,1,'Inter Black'),tick(p,660,84,80,1,WH,14),p.out())[3])(Pad(760,170))),600,380,pp(t,C['sendto']+.1,1.5),rz=1,sh=.5)
    for j,(s,y) in enumerate((('did it come?',590),('did it come??',770))):
        a=C['sendto']+.95 if j==0 else C['come'];k=pp(t,a,1.7)
        if k>0:im=place(im,memo(('dc',j),lambda s=s:(lambda p:(p.rr(0,0,760,160,60,WH),p.tx(s,50,108,84,INK,1,'Inter Black',0,660),p.out())[2])(Pad(760,160))),470,y,k,rz=-2+1.5*math.sin(t*3+j),a=cl(k*2),sh=.5)
    im=put_m(im,'i7',t,wrap=.38,sh=.48);return big(im,'SEND THIS TO HIM',180,100,pr(t,C['sendto']+.1,C['sendto']+.3),INK,YL,-2)
def P8(t):
    im=blurbg('chai',t,28.4,30.2,.75,(150,200,255));im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=put_m(im,'i8',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
HB=lambda t:5.7<=t<25.9
B.cb=lambda t:1150 if HB(t) else 1068 if t>28.4 else 972
def over(im,t):return bar(B.caps(im,t),t,D,YL)
SH=[shot(P0,0),shot(P1,2.10,tr_whip,.26),shot(P2,5.70,tr_zoom,.24),shot(P3,9.20,wl,.26),shot(P4,12.85,tr_zoom,.20),shot(P5,18.30,tr_whip,.28),shot(P6,22.05,tr_zoom,.24),shot(P7,25.90,wl,.28),shot(P8,28.40,tr_whip,.26)]
if __name__=='__main__':run('upi',D,SH,over)
