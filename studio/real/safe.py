from duo import *
T=json.load(open(R0+'safe/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.22;C['send']=C['plan']
V=json.load(open('/home/claude/mad/safe.json'))['env'];vol=lambda t:V[int(cl(t*30,0,len(V)-1))]
GR='#2fe08a';RD='#ff2f45';AM='#ffc04a';INK='#0f1512'
FA=lambda:memo('fa',lambda:crop('h0',.62,300,-110,(70,120,190)))
FR=lambda:memo('fr',lambda:(lambda b:cv2.merge([cv2.convertScaleAbs(b[:,:,0],alpha=.45),cv2.convertScaleAbs(b[:,:,1],alpha=.45),cv2.convertScaleAbs(b[:,:,2],alpha=1.15)]))(FA()))
def home(t,z=1.05,cx=.5,cy=.5,k=.78,blur=0):return dust(setbg('home',t,z,cx,cy,k,blur,1.05),t,(110,190,255),22,3,12)
def den(t,z=1.05,cx=.5,cy=.5,k=.85,blur=0):return dust(setbg('scam',t,z+.006*math.sin(t*6),cx,cy,k*(.94+.06*math.sin(t*21)),0 if not blur else blur,1.1) if 0 else cv2.convertScaleAbs(setbg('scam',t,z,cx,cy,k,blur,1.1),alpha=.95+.05*math.sin(t*23)),t,(60,60,255),26,5,20)
def A0(t):
    s0,s1=C['andthis']-.06,C['andthis']+.5;k=ez(pr(t,s0,s1));im=home(t,1.05+.012*t,.5,.52);e=vol(t)
    a=1;p=Pad(900,300)
    A=im
    def wv(im,x,w,col,txt,a,en):
        p=Pad(w,260);card(p,0,0,w,260,38,col,'#0c1412',.90);wave(p,34,120,w-68,130,t,col,en,1.3,int(w/17));p.tx(txt,w/2,232,38,'#ffffff',.95,'Inter Bold',.5);return place(im,p.out(),x,690,1,rx=4,ry=5*math.sin(t*1.6),a=a,glow=(BGR(col),.5))
    A=wv(A,lerp(540,285,k),int(lerp(860,480,k)),GR,'my real voice',pr(t,-.2,.1),e if t<C['andthis'] else .08)
    A=put_m(A,'h0',t,wrap=.4,sh=.36)
    if k>0:
        B=den(t,1.08,.5,.5);B=wv(B,795,480,RD,'AI copy',pr(t,s0+.2,s1),e);B=ghost(B,'k0',t,'glitch',1);x=lerp(1500,540,k);M=np.zeros((H,W),np.uint8);sl=70;cv2.fillConvexPoly(M,np.int32([[x+sl,0],[W+800,0],[W+800,H],[x-sl,H]]),255,cv2.LINE_AA);A=cv2.add(cv2.bitwise_and(A,A,mask=255-M),cv2.bitwise_and(B,B,mask=M));jt=6*math.sin(t*60)
        L=np.zeros((H//4,W//4,3),np.uint8);cv2.line(L,(int((x+sl+jt)/4),0),(int((x-sl-jt)/4),H//4),(90,90,255),3,cv2.LINE_AA);L=cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),6),alpha=1.5));A=cv2.add(A,cv2.resize(L,(W,H)));cv2.line(A,(int(x+sl+jt),0),(int(x-sl-jt),H),(235,235,255),4,cv2.LINE_AA)
    return shake(A,t,C['notme'],12,.35)
def A1(t):
    c,few,st,nt=C['copy'],C['few'],C['story'],C['note'];im=home(t,1.22,.5,.44,.50,6);r=pr(t,c+.2,few+.8);im=cv2.addWeighted(im,1,den(t,1.2,.5,.5,.5,6),.55*r,0)
    a=seg(t,3.4,st+.0,.3,.25)
    if a>0:
        k=back(pr(t,3.42,3.95),1.3);p=Pad(900,520);card(p,0,0,900,520,46,RD,'#170b0e',.95);p.ci(66,70,15,RD,1 if (t*2)%1<.6 else .3);p.tx('listening...' if r<1 else 'voice copied',100,86,46,'#ffffff',1,'Inter Bold')
        n=52;ww=820/n
        for i in range(n):q=.12+.88*abs(math.sin(i*.83)*math.sin(i*.29+1))*(.5+.5*abs(math.sin(i*.11)));on=i/n<r;p.rr(40+i*ww,230-150*q/2*(1.2 if on else .55),ww*.58,150*q*(1.2 if on else .55),5,RD if on else '#ffffff',1 if on else .28)
        sec=3*r;p.rr(40,372,820,30,15,'#ffffff',.12);p.rr(40,372,max(30,820*r),30,15,p.lg(40,0,860,0,(0,AM,1),(1,RD,1)));p.tx(f'0:0{int(sec)}',40,466,54,'#ffffff',1,'Inter Black');p.tx('a few seconds is enough',860,464,40,'#ffffff',.85*pr(t,few,few+.3),'Inter SemiBold',1.)
        place(im,p.out(),540,745,k,rx=(1-k)*60+4,ry=6*math.sin(t*1.4),a=a*cl(k*2),glow=(BGR(RD),.4+.3*r),gr=46);im=burst(im,540,745,t,few+.8,BGR(RD),640,26,.5)
    a=seg(t,st,8.4,.3,.2)
    if a>0:
        orb=540,760;im=add_(im,halo((40,40,255)),*orb,1.7+.12*math.sin(t*11),.75*a);im=orbit(im,540,760,300,70,t,False,6,2.2,(90,90,255))
        def story(p=None):p=Pad(330,520);p.img(cv2.resize(FA(),(520,520)),-95,0,r=0);p.rr(0,0,330,520,0,p.lg(0,0,0,520,(0,'#000000',.45),(.3,'#000000',0),(.8,'#000000',.0),(1,'#000000',.55)));p.rr(14,16,302,7,3,'#ffffff',.4);p.rr(14,16,190,7,3,'#ffffff');p.tx('your story',22,64,32,'#ffffff',1,'Inter Bold');return p.out()
        def rnd(sp,r=36):h,w=sp.shape[:2];q=Pad(w,h);q.rr(0,0,w,h,r,'#ffffff');return cv2.multiply(sp,cv2.merge([q.out()[:,:,3]]*4),scale=1/255.)
        k=back(pr(t,st,st+.4),1.6);e=ei(pr(t,nt+.35,nt+.85));place(im,memo('sto',lambda:rnd(story())),lerp(270,540,e),lerp(730,760,e),.98*k*(1-.93*e),ry=14+5*math.sin(t*2)+200*e,rz=-5,a=a*cl(k*2),glow=(BGR(AM),.4))
        k=back(pr(t,nt,nt+.4),1.6);e=ei(pr(t,nt+.45,nt+.95))
        if k>0:
            def f():p=Pad(480,150);p.rr(0,0,480,150,50,'#1f8f5c');p.rr(0,0,480,150,50,p.lg(0,0,0,150,(0,'#ffffff',.22),(.6,'#ffffff',0)));p.ln([(48,46),(48,104),(94,75)],0,'#fff',1,True,'#ffffff');wave(p,118,66,300,70,0,'#ffffff',.9,2,24);p.tx('0:04',420,130,28,'#ffffff',.85,'Inter SemiBold',.5);return p.out()
            place(im,memo('vn',f),lerp(790,540,e),lerp(730,760,e),1.0*k*(1-.93*e),ry=-12+5*math.sin(t*2)-200*e,rz=4,a=a*cl(k*2),glow=(BGR(GR),.4))
        im=burst(im,*orb,t,nt+.85,BGR(RD),520,24,.5);im=orbit(im,540,760,300,70,t,True,6,2.2,(90,90,255))
    return put_m(im,'h1',t,wrap=.42,sh=.38)
def A2(t):
    im=home(t,1.10+.05*(t-8),.5,.46,.55,3);r=pr(t,8.4,9.6);im=cv2.addWeighted(im,1,np.full_like(im,(18,8,70)),.55*r,0);im=add_(im,halo((50,50,255)),540,800,2.6,.45*r);k=back(pr(t,C['then']+.02,C['then']+.5),1.3);m=C['mother']
    for j in range(3):
        u=(t*1.6+j/3)%1;ripple(im,(540,800),(int(230+320*u),int(320+280*u)),(90,90,255),(1-u)*.7)
    w=(math.sin(t*5)>-.2);place(im,device(ringing(FA(),'My son','calling mother',t),wall=('#2a0f1c','#5a1830')),540+6*math.sin(t*70)*w,800,.84*k,rx=(1-k)*60+4,ry=7*math.sin(t*1.8),rz=2*math.sin(t*62)*w,a=cl(k*2),glow=(BGR(RD),.6*r+.2),gr=50);return put_m(im,'h2',t,wrap=.42,sh=.42)
def AK(t):
    ac,mo,fa=C['acc'],C['money'],C['fast'];im=den(t,1.06+.05*(t-9.75),.5,.52,1.0);e=vol(t);im=ghost(im,'k1',t,'glitch',1,seed=3)
    p=Pad(900,190);card(p,0,0,900,190,46,RD,'#1a0b0e',.95);head_(p,100,95,62,'#e0a77c','#2a1a14','#c2456b','mom');p.tx('Mother',190,86,50,'#ffffff',1,'Inter Bold');p.tx(f'on call  0:{int(4+(t-9.75)*1.0):02d}',190,140,36,'#ffffff',.7,'Inter Medium');wave(p,500,95,350,110,t,RD,.2+e,2,24);k=back(pr(t,9.8,10.2),1.4);place(im,p.out(),540,520,k,rx=4,ry=4*math.sin(t*1.7),a=cl(k*2),glow=(BGR(RD),.5))
    if t>ac-.05:
        a=seg(t,ac-.05,mo+.1,.2,.2);q=back(pr(t,ac-.05,ac+.2),2);place(im,pill('ACCIDENT!','#ffffff',RD,84,46,'Inter Black'),540,760,q*(1+.03*math.sin(t*20)),rz=-4,a=a,glow=(BGR(RD),.9),gr=50) if a>0 else None
    if t>mo+.1:
        q=back(pr(t,mo+.12,mo+.5),1.6);b=1+.05*math.sin(t*(16 if t<fa else 26))
        def f():p=Pad(720,250);p.rr(0,0,720,250,54,p.lg(0,0,0,250,(0,'#ff4a5c',1),(1,'#b80f26',1)));p.rr(0,0,720,250,54,None,1,'#ffffff',5,.7);p.tx('SEND NOW',360,96,56,'#ffffff',.92,'Inter Black',.5);p.tx('\u20b950,000',360,204,110,'#ffffff',1,'Inter Black',.5);return p.out()
        place(im,memo('amt',f),540,775,q*b,rx=(1-q)*50,ry=6*math.sin(t*3),a=cl(q*2),glow=(BGR(RD),.9),gr=52)
    im=shake(im,t,ac,20,.4);im=shake(im,t,fa,24,.45)
    if (ac<t<ac+.10) or (fa<t<fa+.10):im=cv2.add(im,np.full_like(im,(20,10,90)))
    return im
def A3(t):
    s,s2,b=C['same1'],C['same2'],C['believe'];im=home(t,1.16,.5,.46,.45,5);im=cv2.addWeighted(im,1,np.full_like(im,(12,6,50)),.6,0);a=seg(t,13.35,b+.0,.3,.2)
    if a>0:
        k=back(pr(t,13.38,13.8),1.3);m=ez(pr(t,s2-.05,s2+.35))
        for i,(txt,col,y0) in enumerate((('me',GR,620),('the copy',RD,880))):
            y=lerp(y0,750,m)
            def f(i=i,txt=txt,col=col):p=Pad(900,220);card(p,0,0,900,220,44,col,'#0f1012',.92 if i==0 else .55);p.tx(txt,44,62,38,col,1,'Inter Black');wave(p,44,140,812,110,0,col,1,1.3,50);return p.out()
            place(im,memo(('sm',i),f),540,y,k,rx=4,ry=5*math.sin(t*1.5),a=a*cl(k*2)*(1 if i==0 else .92),glow=(BGR(col),.45))
        if m>.6:q=back(pr(t,s2+.2,s2+.5),2);place(im,pill('100% SAME','#1a0d00',AM,60,38,'Inter Black'),540,905,q,rz=-4,a=a*cl(q*2),glow=(BGR(AM),.7));im=burst(im,540,750,t,s2+.3,BGR(AM),560,24,.5)
    a=seg(t,b,16.5,.3,.2)
    if a>0:
        k=back(pr(t,b,b+.4),1.3);cu=1-math.exp(-3.2*max(0,t-b-.1));nr=pr(t,b+.3,b+1.0)
        def f():p=Pad(760,500);p.rr(0,0,760,500,50,p.lg(0,0,0,500,(0,'#fffaf2',1),(1,'#efe3d2',1)));avatar(p,FA(),380,110,66,'#d9c3a4');p.tx('To: my son',380,232,44,'#3a2a1c',.85,'Inter SemiBold',.5);p.tx('\u20b950,000',380,336,96,'#1b120a',1,'Inter Black',.5);p.rr(120,374,520,98,49,'#1fa862');p.tx('Send money',380,440,48,'#ffffff',1,'Inter Bold',.5);return p.out()
        place(im,memo('pay',f),540,745,k,rx=(1-k)*60+4,ry=5*math.sin(t*1.5),a=a*cl(k*2),glow=(BGR(RD),.5*nr),gr=46);im=add_(im,halo((90,220,120)),540,925,.9,.35*nr*(.6+.4*math.sin(t*12)));place(im,obj('cursor')[0],lerp(1000,650,cu),lerp(1180,990,cu)+5*math.sin(t*31)*nr,.46,a=a)
    return put_m(im,'h3',t,wrap=.42,sh=.4)
def head_(p,x,y,s,skin,hair,shirt,kind):   # little round family portraits
    c=p.c;c.save();p.ci(x,y,s,'#fff1dc');c.new_path();c.arc(x,y,s,0,7);c.clip();p.rr(x-s*.75,y+s*.42,s*1.5,s,s*.5,shirt)
    if kind=='mom':p.rr(x-s*.56,y-s*.62,s*1.12,s*1.25,s*.5,hair)
    p.ci(x,y-s*.02,s*.42,skin);p.ln([(x-s*.42,y-s*.06),(x-s*.36,y-s*.38),(x,y-s*.52),(x+s*.36,y-s*.38),(x+s*.42,y-s*.06),(x+s*.18,y-s*.24),(x-s*.1,y-s*.26)],0,'#fff',1,True,hair)
    for d in(-.15,.15):p.ci(x+s*d,y+s*.02,s*.05,'#1a1210')
    p.arc(x,y+s*.10,s*.14,.4,2.7,s*.045,'#7a3324')
    if kind=='dad':p.rr(x-s*.15,y+s*.09,s*.30,s*.06,s*.03,hair)
    c.restore();p.ci(x,y,s,None,1,AM,6)
def A4(t):
    tn,wd,sec=C['tonight'],C['word'],C['sec'];im=home(t,1.08+.01*(t-16),.5,.5,.80,1);k0=1-pr(t,16.2,16.6);im=cv2.convertScaleAbs(im,alpha=1+.8*k0,beta=50*k0) if k0>0 else im;a=seg(t,tn,wd+.05,.3,.2)
    if a>0:
        k=back(pr(t,tn,tn+.4),1.5)
        def f():
            p=Pad(760,330);p.rr(0,0,760,330,60,p.lg(0,0,760,330,(0,'#1c2a63',1),(1,'#3a2a72',1)));p.rr(0,0,760,330,60,None,1,AM,5);p.ci(150,165,74,'#ffe9b0');p.ci(182,142,66,'#24306a')
            for x,y in((250,70),(300,240),(690,60),(620,280),(70,60)):p.ci(x,y,5,'#ffffff',.9)
            p.tx('tonight',490,150,74,'#ffffff',1,'Inter Black',.5);p.tx('takes one minute',490,220,42,'#ffffff',.8,'Inter SemiBold',.5);return p.out()
        place(im,memo('tn',f),540,730,k,rx=(1-k)*60+4,ry=7*math.sin(t*1.6),a=a*cl(k*2),glow=(BGR(AM),.5),gr=44)
    a=seg(t,wd,19.7,.3,.2)
    if a>0:
        k=back(pr(t,wd,wd+.45),1.4);F=C['word']+1.05;p=Pad(1000,640)
        for i,(x,y,arg) in enumerate(((130,130,('#e0a77c','#2a1a14','#c2456b','mom')),(870,130,('#c98f63','#3a3a3f','#3b6fc4','dad')),(130,510,('#dca070','#1c1410','#e08a2a','sis')),(870,510,None))):
            q=back(pr(t,F+.09*i,F+.35+.09*i),2)
            if q>0:
                u=(t*1.4+i*.25)%1;p.ln([(500,320),(lerp(500,x,q),lerp(320,y,q))],7,AM,.75);p.ci(lerp(500,x,u),lerp(320,y,u),11,'#ffffff')
                if arg:head_(p,x,y,96*q,*arg)
                else:avatar(p,FA(),x,y,96*max(.05,q),AM)
        place(im,p.out(),540,745,.98,rx=3,ry=4*math.sin(t*1.4),a=a,sh=.25)
        def f():p=Pad(560,230);p.rr(0,0,560,230,56,'#0f1f18',.97);p.rr(0,0,560,230,56,None,1,GR,6);p.tx('our secret word',300,82,38,'#ffffff',.85,'Inter SemiBold',.5);return p.out()
        place(im,memo('sw',f),540,755,k,rx=(1-k)*60+3,ry=4*math.sin(t*1.4),a=a*cl(k*2),glow=(BGR(GR),.7),gr=46);n=int(7*pr(t,sec-.05,sec+.6))
        for i in range(n):cv2.circle(im,(int((410+i*44)*16),int(805*16)),14*16,BGR(GR),-1,cv2.LINE_AA,4)
        q=back(pr(t,sec-.1,sec+.35),1.8);place(im,obj('lock')[0],540,556,.34*q,0,20*math.sin(t*2),-6,a=a*cl(q*2),glow=(BGR(AM),.5)) if q>0 else None
    return put_m(im,'h4',t,wrap=.42,sh=.36)
def bub(s,bg,fg,sz=58):
    def f():q=Pad(8,8);w=int(q.tw(s,'Inter Bold',sz))+100;p=Pad(w,136);p.rr(0,0,w,136,60,bg);p.rr(0,0,w,136,60,p.lg(0,0,0,136,(0,'#ffffff',.25),(.6,'#ffffff',0)));p.tx(s,50,68+sz*.36,sz,fg,1,'Inter Bold');return p.out()
    return memo(('bub',s),f)
def talk(im,t,gone=0):
    a1,a2=C['any'],C['ask'];q=back(pr(t,a1+.1,a1+.5),1.7);o=1-gone
    if q>0 and o>0:place(im,bub('Mom! Send money, fast!',RD,'#ffffff',52),610,520,q,rz=(1-q)*14+1.5*math.sin(t*9),a=cl(q*2)*o,glow=(BGR(RD),.6))
    q=back(pr(t,a2-.05,a2+.32),1.7)
    if q>0 and o>0:place(im,bub("What's our word?",GR,'#04130e'),400,1010,q,rz=(1-q)*-14,a=cl(q*2)*o,glow=(BGR(GR),.7))
    return im
def A5(t):
    im=home(t,1.12,.5,.48,.58,3);r=pr(t,19.5,20)*(1-.6*pr(t,C['ask'],C['ask']+.4));im=cv2.addWeighted(im,1,den(t,1.1,.5,.5,.6,4),.55*r,0);im=add_(im,halo((40,40,255)),540,800,1.8,.5);im=ghost(im,'k2',t,'glitch',pr(t,19.55,19.8),seed=9);im=talk(im,t);return put_m(im,'h5',t,wrap=.42,sh=.4)
def A6(t):
    nw,cu,bk=C['noword'],C['cutc'],C['back'];im=home(t,1.12,.5,.48,.66,3);g=pr(t,cu+.18,cu+.62)
    if g<1:im=add_(im,halo((40,40,255)),540,800,1.8,.5*(1-g));im=ghost(im,'k2',t,'glitch',1-ei(g),cut=eo(g),seed=9);im=talk(im,t,pr(t,21.7,21.95))
    q=back(pr(t,nw,nw+.3),2)*(1-pr(t,cu-.05,cu+.1));place(im,bub('...',RD,'#ffffff',90),760,560,q,rz=3*math.sin(t*20),a=cl(q)) if q>.02 else None
    if cu-.05<t<bk+.1:
        k=back(pr(t,cu-.05,cu+.2),1.6);ps=math.sin(math.pi*pr(t,cu+.10,cu+.28));o=1-pr(t,bk-.15,bk+.08);p=Pad(300,300);p.ci(150,150,140,RD);p.ci(150,150,140,p.lg(0,0,0,300,(0,'#ffffff',.3),(.5,'#ffffff',0),(1,'#000000',.2)));handset(p,150,150,100,'#ffffff',True);place(im,p.out(),540,800,k*(1-.14*ps),a=cl(k*2)*o,glow=(BGR(RD),.9),gr=54);im=burst(im,540,800,t,cu+.2,BGR(RD),620,28,.5,9)
    if t>bk-.08:
        k=back(pr(t,bk-.05,bk+.35),1.4)
        def d(p,w,h):
            p.tx('calling back',w/2,130,34,'#ffffff',.8,'Inter Medium',.5);u=(t*1.6)%1
            for j in range(3):v=(u+j/3)%1;p.ci(w/2,310,125+90*v,None,1,GR,5,.6*(1-v))
            avatar(p,FA(),w/2,310,122,GR,8);p.tx('My son',w/2,530,76,'#ffffff',1,'Inter Bold',.5);p.rr(w/2-150,575,300,64,32,GR);p.tx('the real one',w/2,619,36,'#04130e',1,'Inter Bold',.5);p.ci(w/2,750,58,GR);handset(p,w/2,750,46)
        place(im,device(d,wall=('#0c2a20','#14533c')),540,805,.84*k,rx=(1-k)*60+4,ry=8*math.sin(t*1.8),a=cl(k*2),glow=(BGR(GR),.7),gr=50);im=burst(im,540,760,t,bk+.15,BGR(GR),560,24,.5)
    return put_m(im,'h6',t,wrap=.42,sh=.4)
def A7(t):
    im=home(t,1.08,.5,.5,.72,2);a=seg(t,24.05,C['comment']-.02,.3,.2)
    if a>0:
        k=back(pr(t,24.08,24.5),1.4);sn=pr(t,C['fam']-.05,C['fam']+.3)
        def th():p=Pad(300,400);p.img(cv2.resize(FA(),(400,400)),-50,0);p.rr(0,0,300,400,0,p.lg(0,0,0,400,(0,'#000000',.4),(.4,'#000000',0),(.7,'#000000',.1),(1,'#000000',.6)));p.ci(150,200,48,'#ffffff',.92);p.ln([(136,174),(136,226),(178,200)],0,'#fff',1,True,'#16161c');p.tx('this reel',22,376,32,'#ffffff',1,'Inter Bold');return p.out()
        p=Pad(860,600);card(p,0,0,860,600,50,GR,'#0f1f18',.96)
        for i,arg in enumerate((('#e0a77c','#2a1a14','#c2456b','mom'),('#c98f63','#3a3a3f','#3b6fc4','dad'),('#dca070','#1c1410','#e08a2a','sis'))):head_(p,84+i*74,78,46,*arg)
        p.tx('Family group',330,96,50,'#ffffff',1,'Inter Bold');e=back(sn,1.6)
        if e>0:p.rr(860-40-330*e,150,330*e,426*e,30,'#1f8f5c');p.img(memo('th',th),860-25-330*e+0*15,165,int(300*e),int(396*e),20)
        for i,(s,y) in enumerate((('Thank you!',250),('Word chosen',350))):
            q=back(pr(t,C['fam']+.45+.2*i,C['fam']+.75+.2*i),1.8)
            if q>0:w=p.tw(s,'Inter SemiBold',40)+70;p.rr(36,y,w*min(1,q),76,34,'#ffffff',.16);p.tx(s,70,y+51,40,'#ffffff',cl(q),'Inter SemiBold')
        place(im,p.out(),540,745,k,rx=(1-k)*60+4,ry=5*math.sin(t*1.5),a=a*cl(k*2),glow=(BGR(GR),.5),gr=46)
    im=cta(im,t,C,'SAFE','em','#1f9f62',btn='#0d2a1e',p2='the one-page family plan');return put_m(im,'h7',t,wrap=.42,sh=.36)
def A8(t):
    im=home(t,1.06,.5,.5,.72,2);im=follow2(im,t,C,D,'#1f9f62','AI tricks that help and protect you',face=FA());im=put_m(im,'h8',t,wrap=.42,sh=.36);k=pr(t,D-.34,D-.02);return tr_zoom(im,A0(max(0,t-D)),k) if k>0 else im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(A0,0),shot(A1,3.35,tr_zoom,.38),shot(A2,8.1,tr_whip,.30),shot(AK,9.75,tr_zoom,.34),shot(A3,13.3,wl,.30),shot(A4,16.2,tr_zoom,.40),shot(A5,19.4,tr_whip,.30),shot(A6,21.7),shot(A7,24.0,tr_zoom,.38),shot(A8,28.3,wl,.32)]
def over(im,t):return bar(caps2(im,t,T,acc='#ff6b78' if (C['andthis']-.05<t<C['copy']-.1 or C['mom']-.05<t<C['same1']-.1) else AM),t,D,AM)
if __name__=='__main__':run('safe',D,SH,over)
