from mg import *
T=json.load(open(R0+'motion/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.22
V=json.load(open('/home/claude/mad/motion.json'))['env'];vol=lambda t:V[int(cl(t*30,0,len(V)-1))]
OR='#ff6a2b';VI='#8b5cff';PK='#ff3d7f';YE='#ffc02e';CY='#28b8ff';GR='#37e07f'
MC=[OR,VI,PK,YE,CY,OR];GO=(BGR(OR),.55)
def bg(t,z=1.04,cx=.5,cy=.5,k=.86,blur=0,sat=1.08):return dust(setbg('motion',t,z+.006*math.sin(t*.9),cx+.006*math.sin(t*.5),cy,k,blur,sat),t,(255,150,190),30,5,18)
def shape(kind,col,sz=200):
    def f():
        p=Pad(sz,sz);c=sz/2;g=p.lg(0,0,sz,sz,(0,'#ffffff',.55),(.5,'#ffffff',.05),(1,'#000000',.18))
        for fl in(col,g):
            if kind=='ci':p.ci(c,c,c-4,fl)
            elif kind=='sq':p.rr(4,4,sz-8,sz-8,sz*.18,fl)
            elif kind=='tr':p.ln([(c,sz*.1),(sz*.93,sz*.85),(sz*.07,sz*.85)],sz*.08,fl,1,True,fl)
            elif kind=='ring':p.ci(c,c,c-sz*.14,None,1,fl,sz*.2)
            else:
                P=[]
                for i in range(10):r=(c-6)*(1 if i%2==0 else .5);P.append((c+r*math.sin(i*math.pi/5),c-r*math.cos(i*math.pi/5)))
                p.ln(P,sz*.05,fl,1,True,fl)
        return p.out()
    return memo(('shape',kind,col,sz),f)
KD=['ci','sq','tr','ring','st']
def fly(im,t,t0,front,n=16,sd=3,cx=540,cy=700,R=620):   # shapes explode out and hang in the air
    r=random.Random(sd)
    for i in range(n):
        an,z,q,w_=r.random()*6.283,r.random(),r.random(),r.random()
        if (z>.72)!=front:continue
        k=eo((t-t0)/.8)
        if k<=0:continue
        rr_=R*(.45+.65*q)*k+18*(t-t0);X=cx+math.cos(an)*rr_;Y=cy+math.sin(an)*rr_*1.05+12*math.sin(t*1.6+i)
        if front and 390<Y and abs(X-540)<450:X=540+(500 if X>540 else -500)
        place(im,shape(KD[i%5],MC[i%5]),X,Y,(.20+.32*z)*(1.7 if front else 1)*back(cl((t-t0)*2.4)),35*math.sin(t*1.3+i),50*math.sin(t*1.1+i*2),t*50*(q-.5)*2+i*40,sh=.35,blur=2.6 if front else 0,sho=16)
    return im
def B0(t):
    im=bg(t,1.08+.012*t);im=fly(im,t+.5,0,False,18);k=ez(pr(t,3.45,3.95));s0=lerp(1.12,1,eo(pr(t,0,.5)))
    def an(i):
        u=t-.10-.05*i;b=abs(math.sin(cl(u/.9)*math.pi*2))*math.exp(-3.2*max(u,0))*70 if u>0 else 0;w_=8*math.sin(t*2.4+i*.8);return dict(dy=-b+w_,rz=3.5*math.sin(t*2+i*1.2),ry=16*math.sin(t*1.5+i*.5))
    word3d(im,'$100,000','or_',540,lerp(690,520,k),lerp(196,96,k)*s0,an,1,glow=GO,sw=((t-.7)%1.8)/1.0)
    a=seg(t,1.5,3.6);place(im,pill('a year, in America','#ffffff','#5b2fe0',48,40,'Inter ExtraBold'),540,895+(1-a)*24,1,a=a,glow=(BGR(VI),.6));place(im,label('US median, animators and motion artists (BLS 2025)',30,'#ffffff',.85,'Inter Medium'),540,975,1,a=a*.85,sh=0)
    if k>0:
        q=eo(pr(t,3.95,4.75));p=Pad(860,330);card(p,0,0,860,330,46,OR,'#15101f',.95);p.ci(90,96,46,OR);c=p.c
        for i in range(8):an_=i*math.pi/4+t*.6;p.ln([(90+12*math.cos(an_),96+12*math.sin(an_)),(90+30*math.cos(an_),96+30*math.sin(an_))],7,'#ffffff')
        p.tx('Claude',162,116,62,'#ffffff',1,'Inter Bold');p.tx('learning motion design' if q<1 else 'learned it',50,206,42,'#ffffff',.8,'Inter SemiBold');p.tx(f'{int(100*q)}%',810,206,46,'#ffffff',1,'Inter Black',1.);p.rr(50,240,760,38,19,'#ffffff',.12);p.rr(50,240,max(38,760*q),38,19,p.lg(50,0,810,0,(0,OR,1),(.5,PK,1),(1,VI,1)))
        place(im,sweep(p.out(),(t-4.75)/.6,.5,80),540,770,lerp(.5,1,back(k)),rx=(1-k)*70,ry=6*math.sin(t*1.4),a=k,glow=(BGR(OR),.55),gr=44)
        if t>4.75:im=burst(im,900,650,t,4.75,BGR(GR),300,16,.5);place(im,memo('ok',okb),910,640,.9*back(pr(t,4.72,5.0),2.4),rz=-8,glow=(BGR(GR),.7))
    im=put_m(im,'m0',t,wrap=.4,sh=.32);return fly(im,t+.5,0,True,18)
def okb():p=Pad(150,150);p.ci(75,75,70,GR);p.ci(75,75,70,p.lg(0,0,0,150,(0,'#ffffff',.4),(.6,'#ffffff',0)));tick(p,75,75,80,1,'#ffffff',16);return p.out()
def B1(t):
    im=bg(t,1.16+.03*(t-5.2),.5,.48);im=fly(im,t,5.55,False,20,7);m=C['design']+.30
    def an(b):
        def f(i):
            u=pr(t,m-.05+b+.035*i,m+.42+b+.035*i);e=back(u,2.6);hop=-46*max(0,math.sin((t-m-.7)*8-i*.55))*(t>m+.7)*math.exp(-1.6*max(0,t-m-.7));return dict(dy=(1-e)*(-300 if i%2 else 300)+hop,s=max(.01,e),a=cl(u*4),rz=(1-e)*120*(1 if i%2 else -1))
        return f
    word3d(im,'MOTION',[*'or_ vi pk ye cy or_'.split()],540,590,176,an(0),1,glow=(BGR(PK),.35),ry=6*math.sin(t*2));word3d(im,'DESIGN','cr',540,830,176,an(.28),1,glow=(BGR(VI),.55),ry=-6*math.sin(t*2));im=put_m(im,'m1',t,wrap=.4,sh=.32);return fly(im,t,5.55,True,20,7)
def tile(inner,w=940,h=560,acc=OR,tag=None):
    p=Pad(w,h);p.rr(0,0,w,h,44,'#0f0a1c',1);inner(p,w,h)
    # keep inside of the rounded card
    b=p.out();m=memo(('msk',w,h),lambda:(lambda q:(q.rr(0,0,w,h,44,'#ffffff'),q.out()[:,:,3])[1])(Pad(w,h)));b=cv2.multiply(b,cv2.merge([m]*4),scale=1/255.);q=Pad(w,h);q.rr(0,0,w,h,44,None,1,q.lg(0,0,w,h,(0,acc,1),(.5,'#ffffff',.3),(1,acc,.9)),4)
    if tag:q.rr(28,h-74,q.tw(tag,'Inter Black',30)+44,50,25,acc);q.tx(tag,50,h-38,30,'#ffffff',1,'Inter Black')
    o=q.out();return over_4(b,o)
def over_4(b,o):a=o[:,:,3];return cv2.add(cv2.multiply(b,cv2.merge([255-a]*4),scale=1/255.),o)
def in_text(t0):
    def f(p,w,h):
        t=T_[0];p.rr(0,0,w,h,0,p.lg(0,0,w,h,(0,'#ff5a1f',1),(1,'#ff2f74',1)))
        for i,(s,y) in enumerate((('MAKE',215),('IT MOVE',400))):
            tot=p.tw(s,'Inter Black',170);x=(w-tot)/2
            for j,ch in enumerate(s):
                k=back(pr(t,t0+.05+.04*j+.12*i,t0+.38+.04*j+.12*i),2.);l=p.tw(ch,'Inter Black',170);c=p.c;c.save();c.rectangle(0,y-150,w,172);c.clip();wob=10*math.sin((t-t0)*7-j*.7)*(k>=1);p.tx(ch,x,y+(1-k)*190+wob,170,'#ffffff' if i==0 else '#ffe14a',1,'Inter Black');c.restore();x+=l
        q=ez(pr(t,t0+.45,t0+.8));p.rr(110,440,(w-220)*q,16,8,'#ffffff')
    return f
T_=[0]
def in_logo(t0):
    def f(p,w,h):
        t=T_[0];p.rr(0,0,w,h,0,p.lg(0,0,w,h,(0,'#1b0e4d',1),(1,'#5b2fe0',1)));u=t-t0;c=p.c;cx,cy=w/2,h/2-30
        k=back(pr(t,t0,t0+.4),2);
        for i in range(3):r=130*k*(1+.0*i);a=u*3.2*(1-ez(pr(t,t0+.35,t0+.75)))+i*2.094;d=95*(1-ez(pr(t,t0+.32,t0+.72)))+34;p.ci(cx+d*math.cos(a-1.57),cy+d*math.sin(a-1.57),92*k,(OR,PK,YE)[i],.93)
        q=ez(pr(t,t0+.5,t0+.9));p.ci(cx,cy,46*q,'#ffffff');
        for i in range(12):
            a=i*.5236;e=eo(pr(t,t0+.42,t0+.95));p.ln([(cx+(150+90*e)*math.cos(a),cy+(150+90*e)*math.sin(a)),(cx+(150+140*e)*math.cos(a),cy+(150+140*e)*math.sin(a))],8*(1-e)+.1,'#ffffff',1-e)
        p.tx('your logo',cx,h-58,64,'#ffffff',q,'Inter Black',.5)
    return f
def in_intro(t0):
    def f(p,w,h):
        t=T_[0];u=t-t0;z=1.12+.12*u;b=cv2.warpAffine(still(4,w,h),np.float32([[z,0,w/2*(1-z)],[0,z,h/2*(1-z)]]),(w,h));p.img(b,0,0);p.rr(0,0,w,h,0,'#05050c',.35);s='THE STORY';k=eo(pr(t,t0+.12,t0+.8));sp=34-26*k;ws=[p.tw(c_,'Inter Display Black',112) for c_ in s];tot=sum(ws)+sp*(len(s)-1);x=w/2-tot/2
        for c_,l in zip(s,ws):p.tx(c_,x,h/2+40,112,'#ffffff',k,'Inter Display Black');x+=l+sp
        q=ez(pr(t,t0+.35,t0+.9));p.rr(w/2-330*q,h/2-86,660*q,5,2,'#ffffff');p.rr(w/2-330*q,h/2+82,660*q,5,2,'#ffffff');bh=70*ez(pr(t,t0-.05,t0+.35));p.rr(0,0,w,bh,0,'#000000');p.rr(0,h-bh,w,bh,0,'#000000')
    return f
def B2(t):
    im=bg(t,1.05,.5,.52);T_[0]=t;a,b,c,d=6.98,C['logo']-.06,C['intro']-.06,C['this']-.28;S=[('TEXT',a+.15,in_text,PK),('LOGO',b,in_logo,VI),('INTRO',c,in_intro,CY)];g=ez(pr(t,d,d+.45))
    for i,(n,t0,fn,col) in enumerate(S):
        if t<t0-.05:continue
        nx=[b,c,99][i];o=ez(pr(t,nx-.04,nx+.30)) if g==0 else 1;k=back(pr(t,t0-.05,t0+.36),1.3)
        if g==0:
            if o>=1:continue
            sp=tile(fn(t0),tag=n,acc=col);place(im,sp,540-o*1100+(1-k)*1100*(i>0),700-(1-k)*300*(i==0),1-.15*o,rx=0 if i else (1-k)*70,ry=-40*o+(1-k)*45+4*math.sin(t*1.5),glow=(BGR(col),.55),gr=44)
        else:
            sp=tile(fn(t0),tag=n,acc=col);X,Y,R=((285,585,-7),(795,585,7),(540,812,-2))[i];fx=540 if i==2 else (-300 if i==0 else 540);place(im,sp,lerp(540 if i==2 else -560,X,g),lerp(700,Y,g),lerp(1,.54,g),ry=lerp(0,(18,-18,0)[i],g),rz=R*g,glow=(BGR(col),.55))
    if g>0:im=burst(im,540,710,t,d+.35,BGR(YE),600,24,.6)
    im=put_m(im,'m2',t,wrap=.4,sh=.35)
    return im
def dark_ui(p,w,h,t):   # a frightening old-school timeline
    p.rr(0,0,w,h,40,'#17171c',.98);r=random.Random(4)
    for i in range(9):
        y=20+i*57;p.rr(16,y,230,48,8,'#ffffff',.06);p.rr(62,y+16,60+r.random()*110,12,6,'#ffffff',.35);p.rr(28,y+14,18,18,4,('#c94f7c','#4f7cc9','#c9a24f')[i%3])
        for j in range(3):x=262+r.random()*430;p.rr(x,y+4,90+r.random()*170,40,6,('#5b3f8f','#3f6d8f','#8f5b3f','#3f8f5b')[(i+j)%4],.75)
        for j in range(7):x=270+r.random()*600;p.ln([(x,y+14),(x+10,y+24),(x,y+34),(x-10,y+24)],0,'#ffffff',1,True,'#e8d36a',.9)
def B3(t):
    im=bg(t,1.10,.5,.5);ms=C['msg']+.05;na=C['noae'];txt='make a launch video for my app';n=int(cl((t-11.75)/1.05)*len(txt));go=ms+.12
    if t<go+.3:
        k=back(pr(t,11.25,11.75),1.3);o=ei(pr(t,go,go+.3));p=Pad(960,330);card(p,0,0,960,330,60,OR,'#17102a',.96);p.ci(86,86,40,OR)
        for i in range(8):an_=i*math.pi/4+t*.8;p.ln([(86+10*math.cos(an_),86+10*math.sin(an_)),(86+26*math.cos(an_),86+26*math.sin(an_))],6,'#ffffff')
        p.tx('one message',146,104,44,'#ffffff',.75,'Inter SemiBold');p.rr(40,160,880,124,62,'#ffffff',.09);p.tx(txt[:n],84,238,47,'#ffffff',1,'Inter SemiBold');x=88+p.tw(txt[:n],'Inter SemiBold',47)
        if t*2.4%1<.6:p.rr(x,196,4,52,2,OR)
        pr_=math.sin(math.pi*pr(t,go-.14,go+.04));p.ci(862,222,44*(1-.16*pr_),OR);p.ln([(862,242),(862,204)],8,'#ffffff');p.ln([(845,220),(862,203),(879,220)],8,'#ffffff')
        place(im,p.out(),540,700,k*(1+1.2*o),rx=(1-k)*60,ry=5*math.sin(t*1.3),a=cl(k*2)*(1-o),glow=(BGR(OR),.55),gr=46)
    if t>go-.02:
        im=burst(im,540,700,t,go,BGR(OR),760,28,.6,10);im=fly(im,t,go+.02,False,22,11,540,700,600);T_[0]=t;k=back(pr(t,go+.06,go+.55),1.5);sh_=ez(pr(t,na-.1,na+.25));T0=go+.15
        def f(p,w,h):
            p.rr(0,0,w,h,0,p.lg(0,0,w,h,(0,'#ff7a2b',1),(.5,'#ff2f74',1),(1,'#6a2fe8',1)));q=back(pr(t,T0,T0+.5),1.6);p.c.save();p.c.translate(w*.74,h*.52+(1-q)*400);p.c.rotate(.12+.05*math.sin(t*2));p.rr(-105,-200,210,420,34,'#0d0d14');p.rr(-92,-186,184,392,24,p.lg(0,-186,0,206,(0,'#ffe9d2',1),(1,'#ffc2dd',1)))
            for i in range(4):e=back(pr(t,T0+.25+.08*i,T0+.55+.08*i),2);p.rr(-76,-150+84*i,152*max(0,e),66,16,(OR,VI,PK,CY)[i])
            p.c.restore();
            for i,s in enumerate(('Your app,','out now')):e=eo(pr(t,T0+.18+.12*i,T0+.5+.12*i));p.tx(s,60-(1-e)*120,230+i*112,100,'#ffffff',e,'Inter Black')
            p.rr(60,400,260*eo(pr(t,T0+.45,T0+.8)),70,35,'#ffffff');p.tx('Download',190,447,36,'#ff2f74',eo(pr(t,T0+.6,T0+.85)),'Inter Black',.5)
        place(im,tile(f,acc=OR),540,lerp(730,590,sh_),k*lerp(1,.70,sh_),rx=(1-k)*-50,ry=8*math.sin(t*1.6),glow=(BGR(PK),.6),gr=48)
        if sh_>0:
            def g():p=Pad(900,540);dark_ui(p,900,540,0);return p.out()
            e=back(pr(t,na-.05,na+.35),1.4);fa=ei(pr(t,na+.85,na+1.15));place(im,memo('ae',g),540,905+fa*300,.62*e,rx=20,rz=-4+20*fa,a=cl(e*2)*(1-fa*.6))
            for i,(A,B) in enumerate((((330,770),(750,1040)),((750,770),(330,1040)))):
                q=eo(pr(t,na+.30+.13*i,na+.45+.13*i))
                if q>0 and fa<.9:cv2.line(im,(int(A[0]),int(A[1]+fa*300)),(int(lerp(A[0],B[0],q)),int(lerp(A[1],B[1],q)+fa*300)),(60,50,255),30,cv2.LINE_AA)
    return put_m(im,'m3',t,wrap=.4,sh=.35)
def B4(t):
    bo=C['boring'];col=1-ez(pr(t,16.55,16.9));im=bg(t,1.05,.5,.5,.8);u=C['cool'];txt='make me a cool video';n=int(cl((t-u)/.75)*len(txt));o=ez(pr(t,16.5,16.85))
    p=Pad(900,140);p.rr(0,0,900,140,70,'#17102a',.97);p.rr(0,0,900,140,70,None,1,OR,4);p.tx(txt[:n],60,88,52,'#ffffff',1,'Inter SemiBold');x=64+p.tw(txt[:n],'Inter SemiBold',52)
    if t*2.4%1<.6:p.rr(x,42,4,56,2,OR)
    k=back(pr(t,14.8,15.3),1.3);place(im,p.out(),540,lerp(720,520,o),k*lerp(1,.86,o),a=cl(k*2),glow=(BGR(OR),.5*(1-o)))
    if o>0:
        def f():
            p=Pad(880,500);p.rr(0,0,880,500,4,'#e9e9e9');p.tx('COOL VIDEO',440,215,92,'#222222',1,'DejaVu Serif',.5);p.tx('Welcome to my video',440,290,40,'#555555',1,'DejaVu Serif',.5)
            for i in range(3):p.ci(330+i*110,390,34,'#bbbbbb')
            p.rr(0,0,880,500,4,None,1,'#999999',6);return p.out()
        fall=pr(t,16.7,17.05);b=(1-abs(1-2*pr(t,17.05,17.25)))*14;place(im,memo('bor',f),540,lerp(200,835,ei(fall))-b,.94,rz=-2.5*pr(t,17.3,17.5),a=cl(fall*4))
        g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);g=cv2.cvtColor(cv2.convertScaleAbs(g,alpha=.86,beta=6),cv2.COLOR_GRAY2BGR);im=cv2.addWeighted(g,o,im,1-o,0)
        for i in range(3):
            q=(t-17.35-.28*i)
            if q>0:place(im,label('z',[56,76,100][i],'#ffffff',.9,'Inter Black'),800+44*i+8*math.sin(q*4),1150-80*q-60*i,1,rz=12,a=cl(q*4)*(1-pr(t,18.1,18.3)),sh=0)
    return put_m(im,'m4',t,wrap=.25*col,sh=.3)
def rail(im,t,act):   # five step markers
    k=eo(pr(t,18.6,19.1)) if act<=2 else 1
    if t>31.45:k*=1-pr(t,31.45,31.6)
    L=im.copy() if 0 else im;x0=160;dx=190;cv2.line(im,(x0,478),(int(lerp(x0,x0+4*dx,k)),478),(70,50,60),10,cv2.LINE_AA);p_=cl(act-1,0,4);cv2.line(im,(x0,478),(int(x0+dx*p_*k),478),BGR(OR),10,cv2.LINE_AA)
    for i in range(5):
        on=act>=i+1-.001;cur=abs(act-i-1)<.5;q=back(pr(t,18.65+.09*i,18.95+.09*i),2.2) if act<=.5 else 1
        def f(i=i,on=on):p=Pad(110,110);p.ci(55,55,50,OR if on else '#241a3a',1,'#ffffff',5,1 if on else .35);p.tx(str(i+1),55,75,54,'#ffffff',1 if on else .6,'Inter Black',.5);return p.out()
        place(im,memo(('rl',i,on),f),x0+dx*i,478,q*(1.12 if cur else .84),glow=(BGR(OR),.7) if on else None,sho=10)
    return im
def B5(t):
    im=bg(t,1.07,.48+.01*(t-18),.5);o,w2=C['one'],C['two'];act=0 if t<o-.05 else 1 if t<w2-.05 else 2
    a=seg(t,18.3,o-.02,.3,.2)
    if a>0:
        e=back(pr(t,18.55,18.95),1.9);word3d(im,'5','or_',540,740,330*max(.01,e),None,a,glow=GO,ry=14*math.sin(t*3),sw=(t-18.95)/.7);im=burst(im,540,740,t,18.75,BGR(OR),620,26,.6);place(im,label('steps the pros use',60,'#ffffff',1,'Inter ExtraBold'),540,985,1,a=a*pr(t,18.9,19.1),sh=0)
    a=seg(t,o+.02,w2-.02,.3,.2)
    if a>0:   # the free skill: name stays hidden
        k=back(pr(t,o+.05,o+.55),1.4)
        def f():
            p=Pad(640,480);p.ln([(20,60),(20,440),(620,440),(620,100),(300,100),(260,60)],36,'#ff7a2b',1,True,'#ff7a2b');p.rr(2,120,636,350,40,p.lg(0,120,0,470,(0,'#ffa35c',1),(1,'#ff5a1f',1)));p.rr(2,120,636,350,40,None,1,'#ffffff',3,.5);p.tx('SKILL',60,215,56,'#ffffff',1,'Inter Black');p.img(blurtext(520,110,'motion-skill',72,'#ffffff',13),60,250);p.rr(470,160,120,50,25,'#ffffff');p.tx('FREE',530,197,32,'#ff5a1f',1,'Inter Black',.5);p.tx('one line to install',60,420,38,'#ffffff',.9,'Inter SemiBold');return p.out()
        place(im,sweep(memo('skill',f),(t-o-.6)/.7,.5,90),540,780+10*math.sin(t*2.4),1.05*k,rx=(1-k)*-60,ry=(1-k)*200+12*math.sin(t*1.7),a=a,glow=(BGR(OR),.65),gr=48);im=fly(im,t,o+.3,False,12,15,540,780,520)
    a=seg(t,w2+.02,24,.3,.2)
    if a>0:   # style board
        for i in range(4):
            k=back(pr(t,w2+.06+.09*i,w2+.5+.09*i),1.4);X,Y=((300,690),(780,690),(300,925),(780,925))[i];pk=(i==1)*ez(pr(t,C['style']+.55,C['style']+.85))
            def f(i=i):
                p=Pad(460,270);
                if i==0:p.rr(0,0,460,270,28,'#f3efe6');p.tx('Clean',34,165,96,'#16161c',1,'Inter Black');p.rr(34,195,200,14,7,'#e0242f')
                if i==1:p.rr(0,0,460,270,28,p.lg(0,0,460,270,(0,'#16062e',1),(1,'#4a0f7a',1)));q=Pad(460,270);q.tx('Neon',230,170,120,'#ff4fd8',1,'Inter Black',.5);g=cv2.GaussianBlur(q.out(),(0,0),12);p.img(cv2.convertScaleAbs(g,alpha=1.8),0,0);p.tx('Neon',230,170,120,'#ffe3fa',1,'Inter Black',.5)
                if i==2:
                    p.img(still(3,460,270),0,0,r=28);p.tx('Cinema',230,165,92,'#ffffff',1,'Instrument Serif',.5)
                if i==3:
                    p.rr(0,0,460,270,28,'#ffd23f')
                    for j,(x,y,c_) in enumerate(((70,60,OR),(390,210,VI),(400,60,PK))):p.ci(x,y,54,c_)
                    p.tx('Pop',230,185,140,'#16161c',1,'Inter Black',.5)
                p.rr(0,0,460,270,28,None,1,'#ffffff',4,.55);return p.out()
            place(im,memo(('sty',i),f),X,Y,(1.0+.10*pk)*k*(1-.07*(i!=1)*ez(pr(t,C['style']+.55,C['style']+.85))),rx=(1-k)*70,ry=(1-k)*60+5*math.sin(t*1.3+i),rz=(-3,3,2,-2)[i],a=a*cl(k*2),glow=(BGR(PK),.9*pk) if pk>0 else None)
            if pk>0:place(im,memo('heart',heart),975,585,.9*back(pk,2.5)*(1+.08*math.sin(t*9)),rz=10,a=a,glow=(BGR(PK),.6))
    im=rail(im,t,act);return put_m(im,'m5',t,wrap=.4,sh=.35)
def heart():
    p=Pad(130,130);c=p.c;c.move_to(65,112);c.curve_to(-20,60,14,4,65,40);c.curve_to(116,4,150,60,65,112);c.close_path();p.col(PK);c.fill();return p.out()
def scene(i,w,h,k):   # one story, three moments; k = how alive it is (seconds, 0 = still)
    p=Pad(w,h);p.rr(0,0,w,h,0,p.lg(0,0,0,h,(0,'#23104f',1),(.7,'#ff4d7a',1),(1,'#ffb26b',1)));x=w*(.24+.26*i)+k*46;s=h*.34
    p.ci(w*.72-k*6,h*.36,h*.17,'#ffe9b8');
    for j in range(5):X=(j*w*.27-k*30)%(w*1.3)-w*.15;p.ln([(X-w*.18,h),(X,h*(.52+.06*(j%2))),(X+w*.18,h)],0,'#fff',1,True,'#4a1766',.9)
    for j in range(7):X=(j*w*.2-k*95)%(w*1.3)-w*.12;p.ln([(X-w*.09,h),(X,h*.72),(X+w*.09,h)],0,'#fff',1,True,'#2a0d45')
    y=h*.80-abs(math.sin(k*7))*h*.05;p.rr(x-s*.42,y-s*.34,s*.84,s*.30,s*.12,OR);p.rr(x-s*.22,y-s*.54,s*.44,s*.26,s*.1,'#ffd9b8')
    for d in(-.24,.24):p.ci(x+s*d,y-s*.02,s*.11,'#120820');p.ci(x+s*d,y-s*.02,s*.05,'#ffffff')
    return p
def B6(t):
    im=bg(t,1.09,.52,.5);a3,a4=C['three'],C['four'];act=3 if t<a4-.05 else 4;st_,mv=C['stills'],C['move'];g=ez(pr(t,mv+.1,mv+.5));live=max(0,t-mv-.05)
    for i in range(3):
        k=back(pr(t,st_+.05+.16*i,st_+.45+.16*i),1.4)
        if k<=0:continue
        p=scene(i,470,270,live*1.6);p.rr(0,0,470,270,0,None,1,'#ffffff',10)
        if live==0:p.rr(376,20,30,44,6,'#ffffff',.0);p.rr(396,22,13,40,4,'#ffffff');p.rr(420,22,13,40,4,'#ffffff')
        X,Y=((290,700),(790,700),(540,930))[i];z=lerp(1,(.0 if i!=2 else 1.95),g) if t>mv else 1
        fl=1-pr(t,st_+.12+.16*i,st_+.32+.16*i);sp=p.out()
        if fl>0 and k>.2:sp=cv2.add(sp,cv2.merge([np.full(sp.shape[:2],int(200*fl),np.uint8)]*3+[np.zeros(sp.shape[:2],np.uint8)]))
        place(im,sp,lerp(X,540,g),lerp(Y,790,g),(1.0 if i!=2 else 1.0)*k*z,rx=(1-k)*60,ry=(1-g)*(6,-6,0)[i],rz=(1-g)*(-4,3,-1)[i],a=cl(k*2)*(1 if i==2 else 1-g),glow=(BGR(CY),.55+.3*g),gr=40)
    if g>.2:e=back(pr(t,mv+.2,mv+.6),2);place(im,obj('play_or')[0],880,1010,.42*e,0,20*math.sin(t*3),glow=GO);im=burst(im,540,790,t,mv+.12,BGR(CY),700,26,.6)
    if t<mv:a=seg(t,st_+.5,a4,.25,.15);place(im,pill('still pictures','#ffffff',VI,42,34,'Inter ExtraBold'),540,1085,1,a=0*a)
    return put_m(rail(im,t,act),'m6',t,wrap=.4,sh=.35)
def B7(t):
    s=C['secret'];sl=C['self'];fx=C['fix'];im=bg(t,1.2+.02*(t-27),.5,.5,.55,5);a=seg(t,27.35,sl-.02,.3,.2)
    if a>0:
        k=back(pr(t,s-.05,s+.35),1.6)
        def f():p=Pad(660,330);p.rr(0,0,660,330,52,p.lg(0,0,660,330,(0,'#5b2fe0',1),(1,'#ff2f74',1)));p.rr(0,0,660,330,52,None,1,'#ffffff',5,.7);p.tx('the secret',330,140,66,'#ffffff',.9,'Inter SemiBold',.5);p.tx('STEP',330,255,120,'#ffffff',1,'Inter Black',.5);return p.out()
        def lock():
            p=Pad(660,330);p.rr(0,0,660,330,52,'#1c1236');p.rr(0,0,660,330,52,None,1,VI,5);p.rr(260,140,140,120,24,YE);p.arc(330,142,48,math.pi,2*math.pi,20,YE);p.ci(330,190,15,'#1c1236');p.rr(324,190,12,38,6,'#1c1236');return p.out()
        fl=180*ez(pr(t,s-.05,s+.42));e=back(pr(t,27.35,27.75),1.5);place(im,memo('lock',lock) if fl<90 else sweep(memo('sec',f),(t-s-.45)/.5,.5,90),540,760,1.12*e,rx=6*math.sin(t*2),ry=fl if fl<90 else fl-180,a=a,glow=(BGR(VI),.8),gr=50);im=fly(im,t,s+.2,False,16,21,540,760,560)
    a=seg(t,sl,31.7,.3,.2)
    if a>0:
        k=back(pr(t,sl,sl+.5),1.3);ok=ez(pr(t,fx+.18,fx+.5));p=scene(1,940,540,(t-sl)*.8)
        # a caption that runs off the frame, then gets repaired
        x=lerp(560,150,ok);p.tx('NEW SHOES',x,300,lerp(120,112,ok),'#ffffff',1,'Inter Black');sc=pr(t,sl+.45,fx-.05);yy=540*(.5-.5*math.cos(sc*math.pi*3))
        if sc<1:p.rr(0,yy-70,940,70,0,p.lg(0,yy-70,0,yy,(0,CY,0),(1,CY,.5)));p.rr(0,yy-4,940,7,3,'#c8f0ff')
        er=pr(t,sl+.95,sl+1.1)*(1-ok)
        if er>0:p.rr(550,185,384,140,16,'#ff2038',.18*er,'#ff3b4e',8,er);p.rr(550,128,250,50,12,'#ff2038',er);p.tx('cut off',572,164,34,'#ffffff',er,'Inter Black')
        if ok>0:p.rr(126,185,p.tw('NEW SHOES','Inter Black',112)+48,140,16,GR,.10*ok*(1-pr(t,fx+1.0,fx+1.2)),GR,8,ok*(1-pr(t,fx+1.0,fx+1.2)))
        p.rr(0,0,940,540,0,None,1,'#ffffff',10);place(im,p.out(),540,818,.96*k,rx=(1-k)*60,ry=6*math.sin(t*1.3),a=a,glow=(BGR(GR if ok>.5 else CY),.7),gr=48)
        if sc<1:place(im,obj('mag')[0],540+300*math.cos(sc*9),818+140*math.sin(sc*7),.72,0,12*math.sin(t*3),a=a*pr(t,sl+.3,sl+.5)*(1-pr(t,fx-.1,fx+.1)))
        if ok>0:e=back(pr(t,fx+.4,fx+.75),2.4);im=burst(im,930,640,t,fx+.42,BGR(GR),380,18,.5);place(im,memo('ok',okb),930,640,1.0*e,rz=-8,glow=(BGR(GR),.8))
    return put_m(rail(im,t,5),'m7',t,wrap=.4,sh=.35)
def B8(t):
    im=bg(t,1.06,.5,.5,.74);a=seg(t,31.7,C['comment']-.02,.3,.2);im=fly(im,t,31.7,False,18,31)
    if a>0:
        k=back(pr(t,31.75,32.2),1.4);sk=memo('skill',lambda:np.zeros((8,8,4),np.uint8));q=ez(pr(t,32.45,32.8));place(im,sk,540,lerp(740,560,q),lerp(1.05,.62,q)*k,ry=10*math.sin(t*2),a=a,glow=GO)
        for i in range(5):
            e=back(pr(t,32.5+.08*i,32.9+.08*i),1.6)
            def f(i=i):p=Pad(300,380);card(p,0,0,300,380,34,MC[i],'#17102a',.98);p.ci(56,58,34,MC[i]);p.tx(str(i+1),56,74,44,'#ffffff',1,'Inter Black',.5);p.tx('PROMPT',104,72,34,'#ffffff',.9,'Inter Black');b=blurtext(260,230,'',10);[p.rr(34,120+j*42,(230,200,215,160,190)[(i+j)%5],18,9,'#ffffff',.38) for j in range(5)];return p.out()
            if e>0:place(im,memo(('pr',i),f),540+(i-2)*185*min(1,e),880+abs(i-2)*26,.80*e,rx=(1-e)*60,ry=(i-2)*-9,rz=(i-2)*7*min(1,e),a=a*cl(e*2),glow=(BGR(MC[i]),.4))
    im=cta(im,t,C,'MOTION',[*'or_ vi pk ye cy or_'.split()],'#5b2fe0',btn='#1c1042');im=put_m(im,'m8',t,wrap=.4,sh=.35);return fly(im,t,31.7,True,18,31)
def face():
    P,a,q=mfr('m9',37.2);x,y=q['hd'];x,y=int(x),int(y)-110;s=300;p=P[y-s:y+s,x-s:x+s].astype(np.float32);al=a[y-s:y+s,x-s:x+s,None].astype(np.float32)/255;return (p+np.array([140,60,90])*(1-al)).clip(0,255).astype(np.uint8)
def B9(t):
    im=bg(t,1.05,.5,.5,.8);im=fly(im,t,35.8,False,18,41);im=follow2(im,t,C,D,VI,'Free AI skills, courses and tips',face=memo('face',face));im=put_m(im,'m9',t,wrap=.4,sh=.35);k=pr(t,D-.34,D-.02);return tr_zoom(im,B0(max(0,t-D)),k) if k>0 else im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(B0,0),shot(B1,5.2,tr_zoom,.40),shot(B2,6.95,tr_whip,.32),shot(B3,11.2,tr_zoom,.40),shot(B4,14.75,wl,.34),shot(B5,18.25,tr_zoom,.40),shot(B6,23.45,tr_whip,.34),shot(B7,27.25,tr_zoom,.42),shot(B8,31.6,wl,.34),shot(B9,35.75,tr_zoom,.40)]
def over(im,t):return bar(caps2(im,t,T,acc=YE),t,D,OR)
if __name__=='__main__':run('motion',D,SH,over)
