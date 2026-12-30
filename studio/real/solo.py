from kit import *
T,C,D=setup('solo')
FA=lambda:memo('fa',lambda:crop('x7',24.9,290,-110,(120,70,80)))
JOB=[('IDEAS','bulb',YL,'j1'),('BUILD','build',BL,'j2'),('WRITE','write',PK,'j3'),('ANSWER','chat',GN,'j4'),('MONEY','money',OR,'j5')]
def off(t,z=1.05,cx=.5,cy=.5,k=1.2,on=1.):
    im=cam(bgi('office',1512,k),z,cx,cy);im=lift(im,on) if on!=1 else im;return dust(im,t,(120,160,255),22,5,10)
def P0(t):
    z,m,y=C['zero'],C['two'],C['money'];im=off(t,1.02+.12*ez(pr(t,0,4.8)),.5,.52);im=vign(im,.45)
    a=1-pr(t,z-.12,z);im=big(im,'ONE MAN.',430,200,(pr(t,-.3,.05))*a,WH)
    g=pp(t,z)*(1-pr(t,m-.12,m))
    if g>0:im=word3d(im,'0','gold',540,430,340,None,cl(g*2),glow=((60,170,255),.6),ry=14*math.sin(t*2.4)+(1-g)*90,sw=((t-z-.4)%1.6)/.8);im=big(im,'EMPLOYEES',745,130,pr(t,z+.28,z+.48)*(1-pr(t,m-.12,m)),WH,RD,-1.5)
    if t>m-.05:
        k=eo(pr(t,m-.05,m+1.0));v=2000000*k;s=f'${int(v):,}' if k<.999 else '$2,000,000';e=pp(t,m);im=place(im,memo('dk2',lambda:cd(1010,220,lambda p:p.rr(0,0,1010,220,44,None,1,YL,6),'#140f22',44)),540,470,e,a=cl(e*2),sh=.5,glow=(BGR(YL),.45));q=Pad(1000,210);q.tx(s,500,162,176,YL,1,'Inter Black',.5,940);im=place(im,q.out(),540,470,e*(1+.08*math.sin(math.pi*pr(t,m+1.0,m+1.25))),a=cl(e*2),sh=.3,ry=4*math.sin(t*1.8))
        im=big(im,'EVERY YEAR',690,120,pr(t,C['year']-.1,C['year']+.12),INK,YL,-1.5);im=big(im,'MORE THAN',285,84,pr(t,m,m+.2),WH);im=burst(im,540,470,t,m+1.0,BGR(YL),760,28,.5);im=confetti(im,t,m+1.0,[BGR(YL),(255,255,255),(90,190,255)],70,4,540,600)
    im=put_m(im,'x0',t,wrap=.42,sh=.45);return shake(im,t,m+1.0,16,.35)
def P1(t):
    im=vign(off(t,1.10,.5,.5,1.0),.5)
    for i,(s,n,c,q) in enumerate((('OFFICE','office','#4b6bff','office'),('BOSS','boss','#3a3f55','boss'),('TEAM','team','#19a58c','team'))):
        a=C[q];k=pp(t,a,1.7,.26);x=195+345*i
        if k<=0:continue
        im=place(im,memo(('no',i),lambda:cd(318,400,lambda p:(ic(p,n,159,165,100,c),p.tx(s,159,355,68,INK,1,'Inter Black',.5,280)))),x,560,k,ry=(1-k)*80+5*math.sin(t*1.7+i),rz=(-3,1.5,3)[i],a=cl(k*2),sh=.55);h=a+.30;j=pr(t,h,h+.16)
        if j>0:p=Pad(360,360);p.ln([(40,40),(40+280*min(1,j*2),40+280*min(1,j*2))],44,RD);p.ln([(320,40),(320-280*cl(j*2-1),40+280*cl(j*2-1))],44,RD) if j>.5 else None;im=place(im,p.out(),x,540,1.0,rz=(-3,1.5,3)[i],sh=.45);im=shake(im,t,h+.1,9,.22)
    return put_m(im,'x1',t,wrap=.42,sh=.45)
SITE=[('#5fb4ff',0),('#ffd23f',1),('#ff5fa2',2),('#22b573',1),('#9b7bff',0),('#ff9a3c',2)]
def site(i):
    c,l=SITE[i];p=Pad(380,280);p.rr(0,0,380,280,24,WH);p.rr(0,0,380,48,24,'#e7eaf2');p.rr(0,26,380,22,1,'#e7eaf2');[p.ci(28+26*j,24,8,(RD,YL,GN)[j]) for j in range(3)];p.rr(120,13,220,22,11,WH)
    if l==0:p.rr(20,64,340,96,12,c);p.rr(40,90,180,18,9,WH);p.rr(40,120,110,14,7,WH,.7);[p.rr(20+118*j,174,104,88,12,c,.30) for j in range(3)]
    if l==1:[p.rr(20+118*(j%3),64+102*(j//3),104,90,12,c,(.95,.5,.7,.4,.85,.55)[j]) for j in range(6)]
    if l==2:p.rr(20,64,150,198,12,c);[p.rr(186,(70,104,130,156)[j],(170,150,164,120)[j],16,8,'#c9cfdd') for j in range(4)];p.rr(186,204,130,48,14,c)
    return p.out()
def P2(t):
    s,a=C['sites'],C['alone'];d=ez(pr(t,a-.12,a+.30));im=vign(off(t,1.05+.08*pr(t,7.4,9.9),.5,.5,1.15,1-.72*d),.4+.4*d)
    for i in range(6):
        k=pp(t,s+.08+.15*i,1.6)*(1-ei(pr(t,a-.2+.03*i,a+.12+.03*i)))
        if k>0:an=t*.55+i*math.pi/3;x=540+345*math.cos(an);y=580+230*math.sin(an);z=.80+.16*math.sin(an);im=place(im,memo(('si',i),lambda i=i:site(i)),x,y,z*k,ry=14*math.cos(an),rx=6,rz=4*math.cos(an+i),a=cl(k*2),sh=.5,glow=(BGR(SITE[i][0]),.35))
    if d>0:
        L=memo('sp1',lambda:cv2.resize(cv2.GaussianBlur(cv2.fillConvexPoly(np.zeros((480,270,3),np.uint8),np.int32([[122,-5],[148,-5],[235,480],[35,480]]),(120,150,190),cv2.LINE_AA),(0,0),8),(W,H)));im=cv2.addWeighted(im,1,L,.55*d,0);im=big(im,'ALONE.',480,240,pr(t,a,a+.22),WH)
    return put_m(im,'x2',t,wrap=.42,sh=.45,gain=1-.12*d)
def chip(p,x,y,s,c,lab='AI'):
    for i in range(4):
        q=(-.6+.4*i)*s
        for sg in(-1,1):p.ln([(x+q,y+sg*.8*s),(x+q,y+sg*1.12*s)],.10*s,c);p.ln([(x+sg*.8*s,y+q),(x+sg*1.12*s,y+q)],.10*s,c)
    p.rr(x-.85*s,y-.85*s,1.7*s,1.7*s,.26*s,'#101a33');p.rr(x-.85*s,y-.85*s,1.7*s,1.7*s,.26*s,None,1,c,.10*s);p.tx(lab,x,y+.36*s,1.0*s,WH,1,'Inter Black',.5)
def P3(t):
    d,a=C['today'],C['ai'];k0=.45+.55*eo(pr(t,a,a+.5));im=vign(off(t,1.08,.5,.5,1.2,k0),.4);im=big(im,'TODAY',270,150,pr(t,d,d+.22),INK,YL,-1.5)
    for i in range(5):
        k=pp(t,a+.05+.13*i,1.7);x=540+(i-2)*198;y=640+(-60,-10,30,-10,-60)[i]*-1
        if k>0:c=JOB[i][2];im=place(im,memo(('ch',i),lambda c=c:(lambda p:(chip(p,120,120,84,c),p.out())[1])(Pad(240,240))),x,y+9*math.sin(t*3+i),k*.86,ry=(1-k)*90+8*math.sin(t*2+i),a=cl(k*2),glow=(BGR(c),.8),sh=.5);im=burst(im,x,y,t,a+.08+.13*i,BGR(c),170,10,.3,4)
    return put_m(im,'x3',t,wrap=.42,sh=.45)
def P4(t):
    im=vign(lift(cam(memo('ofb',lambda:cv2.GaussianBlur(bgi('office',1512,1.05),(0,0),7)),1.06+.05*pr(t,12.1,17.2),.5,.5),1),.35);n=max(i for i in range(5) if t>=C[JOB[i][3]]-.08 or i==0);a=C[JOB[n][3]];im=add_(im,halo(BGR(JOB[n][2])),540,640,3.4,.45);im=dust(im,t,BGR(JOB[n][2]),26,5,12)
    for i in range(5):
        s,q,c,j=JOB[i];t0=C[j]-.06;t1=C[JOB[i+1][3]]-.10 if i<4 else 99;k=pp(t,t0,1.5,.34);m=ez(pr(t,t1,t1+.34))
        if k<=0:continue
        def f(s=s,q=q,c=c):p=Pad(620,620);p.rr(0,0,620,620,56,WH);p.rr(0,0,620,620,56,p.lg(0,0,0,620,(0,c,.05),(1,c,.42)));ic(p,q,310,250,150,c if q!='bulb' else '#f5b400',t);p.tx(s,310,555,120,INK,1,'Inter Black',.5,540);return p.out()
        sp=f() if m<1 else memo(('jb',i),f);x=lerp(540,540+(i-2)*196,m);y=lerp(660,268,m);z=lerp(1.0,.28,m);im=place(im,sp,x,y+(1-m)*6*math.sin(t*2.4),z*k,ry=(1-k)*-110+(1-m)*6*math.sin(t*1.9),rz=(1-k)*-12,a=cl(k*2),sh=.55,glow=(BGR(c),.5*(1-m)))
        if m>=1 or i==4 and t>a+.9:pass
    return put_m(im,'x4',t,wrap=.45,sh=.42)
def P5(t):
    o,d=C['job'],C['decide'];im=vign(off(t,1.08+.08*pr(t,17.1,19.9),.5,.5,1.2),.4);u=eo(pr(t,o+.2,o+.8));f=1-pr(t,d-.18,d-.04)
    if f>0:
        p=Pad(W,H)
        for i in range(5):an=math.pi+math.pi*(i+.5)/5;x,y=540+400*math.cos(an),760+400*math.sin(an);p.ln([(540,700),(lerp(540,x,u),lerp(700,y,u))],8,JOB[i][2],.85*f)
        im=over_(im,p.out())
        for i in range(5):
            an=math.pi+math.pi*(i+.5)/5;k=pp(t,o+.1+.07*i)*f
            if k>0:im=place(im,memo(('jn',i),lambda i=i:cd(190,190,lambda p:ic(p,JOB[i][1],95,98,54,JOB[i][2],1.))),540+400*math.cos(an),760+400*math.sin(an),k,rz=4*math.sin(t*2+i),sh=.5)
        k=pp(t,o+.55,1.8)*f
        if k>0:im=place(im,memo('you',lambda:(lambda p:(p.ci(170,190,140,INK),p.ci(170,190,140,None,1,YL,12),ic(p,'crown',170,52,58,YL),p.tx('YOU',170,226,104,WH,1,'Inter Black',.5),p.out())[-1])(Pad(340,340))),540,725,k,glow=(BGR(YL),.6),sh=.5)
    if t>d-.1:
        g=pr(t,d+.18,d+.30);k=pp(t,d-.06,1.6)
        for x,s,c in((300,'NO','#7b8296'),(780,'YES',GN)):y_=s=='YES';im=place(im,memo(('yn',s),lambda s=s,c=c:cd(420,210,lambda p:p.tx(s,210,146,120,WH,1,'Inter Black',.5),c,60)),x,680,k*(1-.10*math.sin(math.pi*g)*y_)*(1+.05*(y_ and g>=1)),a=cl(k*2)*(1 if y_ or g<1 else .35),sh=.5,glow=(BGR(c),.8*(g if y_ else 0)))
        q=ez(pr(t,d-.05,d+.22));im=place(im,obj('cursor')[0],lerp(1000,850,q),lerp(1080,770,q),.42,sh=.4);im=big(im,'YOU DECIDE',360,160,pr(t,d,d+.2),INK,YL,-1.5);im=burst(im,780,680,t,d+.26,BGR(GN),420,22,.45)
    return put_m(im,'x5',t,wrap=.42,sh=.45)
def P6(t):
    im=vign(lift(memo('ofb2',lambda:cv2.GaussianBlur(cam(bgi('office',1512,.95),1.08,.5,.5),(0,0),7)),1),.35);im=dust(im,t,(120,160,255),22,5,10);w=C['want'];o=1-pr(t,C['comment']-.2,C['comment']-.05)
    for i in range(5):
        k=pp(t,w+.05+.10*i)*o;an=(i-2)*13
        if k>0:im=place(im,memo(('jc',i),lambda i=i:cd(270,350,lambda p:(ic(p,JOB[i][1],135,130,74,JOB[i][2] if i else '#f5b400',1.),p.tx(JOB[i][0],135,265,50,INK,1,'Inter Black',.5,230),p.rr(35,292,200,40,20,JOB[i][2]),p.tx('COPY',135,324,32,INK,1,'Inter Black',.5)))),540+(i-2)*178,590+abs(i-2)**2*18,k,rz=an*.7,ry=(1-k)*70,a=cl(k*2),sh=.5)
    im=cta(im,t,C,'SOLO','gold','#ff8a2b',btn='#241338',y=570,hh=200);return put_m(im,'x6',t,wrap=.42,sh=.42)
def P7(t):
    im=dust(vign(memo('ofb2',lambda:cv2.GaussianBlur(cam(bgi('office',1512,.95),1.08,.5,.5),(0,0),7)),.35),t,(120,160,255),22,5,10);im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=put_m(im,'x7',t,wrap=.42,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:1068
over=lambda im,t:bar(B.caps(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
SH=[shot(P0,0),shot(P1,4.83,tr_whip,.26),shot(P2,7.45,wl,.28),shot(P3,9.90,tr_zoom,.28),shot(P4,12.10,tr_zoom,.28),shot(P5,17.15,tr_whip,.28),shot(P6,19.90,tr_zoom,.28),shot(P7,23.38,tr_whip,.26)]
if __name__=='__main__':run('solo',D,SH,over)
