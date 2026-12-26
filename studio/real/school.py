from mg import *
T=json.load(open(R0+'school/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.22
V=json.load(open('/home/claude/mad/school.json'))['env'];vol=lambda t:V[int(cl(t*30,0,len(V)-1))]
GOLD='#ffc234';RED='#e0242f';GR='#2fd07a';BLU='#4a8dff';VIO='#a06bff'
def bg(t,z=1.04,cx=.5,cy=.5,k=.80,blur=0,beam=1.):
    im=setbg('school',t,z,cx,cy,k,blur,1.08)
    if beam:   # projector beam breathes over the seats
        def f():
            yy,xx=np.mgrid[0:H//4,0:W//4].astype(np.float32);x=(xx-W/8)/(W/8);y=(yy-128)/(H/4-128);w=.05+.95*np.clip(y,0,1);d=np.clip(1-np.abs(x)/w,0,1)**.8*(y>0)*np.exp(-1.6*np.clip(y,0,1));r=np.random.default_rng(1);n=cv2.resize(r.random((1,60)).astype(np.float32),(W//4,1),interpolation=cv2.INTER_CUBIC);a=np.clip((xx-W/8)/(np.maximum(yy-128,1))*160+W/8,0,W/4-1).astype(int);s=.55+.45*n[0][a];return cv2.resize((d*s*150).clip(0,255).astype(np.uint8),(W,H))
        b=memo('beam',f);fl=beam*(.36+.05*math.sin(t*23)+.04*math.sin(t*37+1));im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(b,alpha=fl*.62),cv2.convertScaleAbs(b,alpha=fl*.85),cv2.convertScaleAbs(b,alpha=fl)]))
    return dust(im,t,(120,190,255),34,3,14)
def film(n,off,w=2300,h=230):
    def f():
        p=Pad(w,h);p.rr(0,0,w,h,10,'#0a0a0d')
        for i in range(w//46+1):
            for y in(10,h-34):p.rr(i*46+8,y,28,24,6,'#d9c7a8',.55)
        for i in range(w//290+1):p.img(cv2.resize(still(n+i),(262,150),interpolation=cv2.INTER_AREA),i*290+12,40,r=10)
        return p.out()
    return memo(('film',n,w,h),f)
def software(t,P=0,name=True,clips=None,head=None,h=560,w=940,big=0,extra=None,acc=GOLD):
    """a generic editing window drawn fresh each frame"""
    p=Pad(w,h);card(p,0,0,w,h,34,acc,'#111118',.96)
    for i,c in enumerate(('#ff5f57','#febc2e','#28c840')):p.ci(38+i*30,38,9,c)
    if name:p.img(blurtext(330,56,'Video Studio',34),w/2-165,10)
    vh=h-250;vw=int(vh*16/9);x=(w-vw)//2;i=int(t*1.6)%27;p.img(cv2.resize(still(i),(vw,vh),interpolation=cv2.INTER_AREA),x,66,r=14)
    for k in range(3):
        p.rr(24,70+k*74,x-48,60,12,'#ffffff',.07);p.img(cv2.resize(still(9+k),(78,44)),32,78+k*74,r=7);p.rr(x+vw+24,70+k*74,x-48,60,12,'#ffffff',.07);p.rr(x+vw+38,94+k*74,(x-76)*(.35+.3*k),8,4,('#ffc234','#4a8dff','#2fd07a')[k])
    y0=h-168;p.rr(18,y0-10,w-36,164,18,'#000000',.45);cl_=clips or [(0,.16,0),(.165,.30,1),(.305,.47,2),(.475,.62,3),(.625,.80,4),(.805,1,5)]
    for a,b,i in cl_:
        X=34+a*(w-68);WW=(b-a)*(w-68)-4
        if i<0:p.rr(X,y0,WW,128,8,'#ff3040',.38,'#ff5a66',2);continue
        p.rr(X,y0,WW,62,9,('#3d6fe0','#7c4fe0','#2a9d8f','#d9822b','#c0417a','#3d6fe0')[i%6])
        if WW>60:p.img(cv2.resize(still(i+3),(84,50)),X+6,y0+6,r=5)
        p.rr(X,y0+70,WW,56,9,'#1c7c54')
        for j in range(int(WW//9)):q=(.25+.75*abs(math.sin((X+j*9)*.13)*math.sin((X+j*9)*.041+2)));p.rr(X+5+j*9,y0+98-22*q,4,44*q,2,'#8ff0bf',.9)
    hx=34+(w-68)*(head if head is not None else (t*.11)%1);p.ln([(hx,y0-8),(hx,y0+134)],4,'#ffffff');p.ln([(hx-11,y0-12),(hx+11,y0-12),(hx,y0+4)],0,'#fff',1,True,'#ffffff')
    if extra:extra(p,w,h)
    return p.out()
FREE=lambda s=96:pill('FREE','#04240f','#37e07f',s,54,'Inter Black')
def stamp(im,t,t0,x,y,s=1.,sz=96,rot=-7):
    if t<t0:return im
    k=pr(t,t0,t0+.22);im=burst(im,x,y,t,t0+.08,(127,224,55),380,18,.5);return place(im,sweep(FREE(sz),(t-t0-.4)/.6,.6,60),x,y,s*lerp(2.3,1,eo(k))*(1+.03*math.sin(t*6)*(k>=1)),rz=rot,a=cl(k*3),glow=(BGR('#37e07f'),.8),gr=40)
def money_notes(im,t,t0,n=26,back=True):
    def f():
        p=Pad(170,84);p.rr(0,0,170,84,8,'#2f9e5b');p.rr(6,6,158,72,5,None,1,'#c9f7d8',3,.8);p.ci(85,42,25,'#c9f7d8',.9);p.tx('$',85,58,44,'#1c6b3b',1,'Inter Black',.5);p.rr(14,34,26,14,4,'#c9f7d8',.6);p.rr(130,34,26,14,4,'#c9f7d8',.6);return p.out()
    r=random.Random(8);sp=memo('note',f)
    for i in range(n):
        x,z,v,ph,d=(r.random() for _ in range(5))
        if (z>.6)==back:continue
        if not back:x=x*.12-.07 if x<.5 else .95+(x-.5)*.12
        u=t-t0-d*1.6
        if u<0:continue
        y=-120+(420+520*z)*u;
        if y>H+100:continue
        place(im,sp,40+x*1000+50*math.sin(u*3+ph*6),y,.55+.75*z,55*math.sin(u*3.4+ph*7),50*math.cos(u*2.7+ph*5),40*math.sin(u*2+ph*9),sh=.25,blur=2.2 if z>.88 else 0)
    return im
# ------------------------------------------------ shots
def A0(t):
    im=bg(t,1.04+.012*t,.5,.52,.72)
    k=ez(pr(t,1.95,2.6));s0=lerp(1.22,1,eo(pr(t,0,.5)));g=1-k
    if g>.01:
        for q,(y,rz,sp,n,ry) in enumerate(((600,-9,-150,0,14),(905,7,130,12,-14))):
            off=((t+.6)*sp)%290;place(im,film(n,0),540+off-(290 if sp<0 else 0)*0-145,y,1.0,0,ry,rz,a=g*pr(t,-.2,.05),sh=.5,sho=30)
        im=cv2.convertScaleAbs(im,alpha=1);word3d(im,'27','gold',lerp(540,540,k),715,390*s0*lerp(1,.3,k),None,cl(g*1.6),glow=((40,150,255),.55),ry=-10+7*math.sin(t*1.7),sw=((t-.25)%1.9)/1.0)
        a=seg(t,.75,2.1);place(im,pill('Oscar-nominated films','#241400','#ffc234',46,38,'Inter ExtraBold'),540,985+(1-a)*30,.8+.2*a,a=a,glow=(BGR(GOLD),.5))
    if k>.01:
        o=pr(t,3.9,5.9);pv=back(pr(t,2.02,2.62),1.3);place(im,software(t),540,740,lerp(.4,.98,pv)+.02*o,rx=lerp(50,7,pv),ry=lerp(-30,9*math.cos((t-2)*1.1),pv),a=cl(k*2),glow=(BGR(GOLD),.42),gr=44)
        for i in range(14):   # the film stills fly into the window
            u=pr(t,1.95+i*.05,2.55+i*.05)
            if 0<u<1:an=i*2.4;e=ei(u);place(im,cv2.cvtColor(still(i,320,180),cv2.COLOR_BGR2BGRA),540+math.cos(an)*620*(1-e),720+math.sin(an)*560*(1-e),.7*(1-.8*e),ry=60*math.cos(an)*(1-e),rz=30*math.sin(an),a=1-e*.6,sh=.2)
    im=stamp(im,t,4.90,800,520,1.,92,8);return put_m(im,'s0',t,wrap=.35,sh=.35)
def lesson(i):
    def f():
        p=Pad(300,200);card(p,0,0,300,200,24,GOLD,'#15151d',.97);p.img(cv2.resize(still(i),(276,118),interpolation=cv2.INTER_AREA),12,12,r=16);p.ci(150,71,27,'#ffffff',.94);p.ln([(142,57),(142,85),(166,71)],0,'#fff',1,True,'#15151d');p.ci(38,165,20,GOLD);p.tx(str(i+1),38,173,22,'#1a1000',1,'Inter Black',.5);p.rr(70,152,170,11,5,'#ffffff',.6);p.rr(70,172,110,9,4,'#ffffff',.25);return p.out()
    return memo(('ls',i),f)
def A1(t):
    im=bg(t,1.16+.02*(t-5.8),.5,.36,.55,7);u=t-5.95
    for i in sorted(range(20),key=lambda i:(i*7)%20):
        k=back(pr(t,5.95+.028*i,6.55+.028*i),1.1);c,r=i%4,i//4;x=540+(c-1.5)*262;y=478+r*176;r_=random.Random(i);sp=1+.0*u;fl=6*math.sin(t*1.6+i);d=1-pr(t,7.05,7.3)*.45
        if k>0:place(im,lesson(i),lerp(540,x,k),lerp(1300,y+fl,k),.80*k,rx=(1-k)*80,ry=(1-k)*r_.uniform(-160,160)+(x-540)*-.028,rz=(1-k)*r_.uniform(-90,90),a=cl(k*2)*(1 if r<4 else .7),sh=.5,sho=16)
    if t>7.05:im=cv2.convertScaleAbs(im,alpha=1-.42*pr(t,7.05,7.3))
    im=confetti(im,t,7.48,[BGR(GOLD),(127,224,55),(255,255,255),(60,60,235)],80,3,540,760);im=stamp(im,t,7.42,540,715,1.,230,-7);return put_m(im,'s1',t,wrap=.35,sh=.4)
def A2(t):
    im=bg(t,1.10,.42+.02*(t-8),.5,.70);m=C['money']
    a=seg(t,8.3,m-.05,.4,.25);k=back(pr(t,8.35,8.95),1.5)
    if a>0:place(im,obj('clapper')[0],540,715-14*math.sin(t*2),.92*k*(1+.05*math.sin(math.pi*pr(t,8.9,9.1))),0,(1-k)*160+14*math.sin(t*2),-6,a=a,glow=(BGR(GOLD),.35))
    im=money_notes(im,t,m-.1,30,True)
    if t>m-.12:
        k=eo(pr(t,m-.1,m+.75));v=int(75000*k) if k<1 else 75000;s=f'${v:,}';e=back(pr(t,m-.12,m+.3),1.8);word3d(im,s,'gold',540,700,192*e*(1+.05*math.exp(-6*max(0,t-m-.75))*(t>m+.75)),None,cl(e*2),glow=((40,150,255),.6),ry=7*math.sin(t*1.6),sw=((t-m-.8)%1.5)/.9);im=burst(im,540,700,t,m+.72,(60,190,255),560,26,.6)
        a=seg(t,m+.75,12.2);place(im,pill('a year, in America','#241400',GOLD,48,40,'Inter ExtraBold'),540,888+(1-a)*24,1,a=a);place(im,label('US median pay, film and video editors (BLS, May 2025)',30,'#ffffff',.85,'Inter Medium'),540,968,1,a=a*.85,sh=0)
    im=put_m(im,'s2',t,wrap=.35,sh=.35);return money_notes(im,t,m-.1,30,False)
def A3(t):
    im=bg(t,1.06+.015*(t-12),.56,.5,.68);l,h=C['lessons'],C['hours'];im=cv2.convertScaleAbs(im)
    place(im,obj('reel')[0],180,520,.72,0,0,t*70%360,a=.95*seg(t,12.2,17,.5),blur=1.2);place(im,obj('reel')[0],930,1010,.5,0,0,-t*95%360,a=.9*seg(t,12.4,17,.5),blur=2.5)
    k=back(pr(t,12.2,12.8),1.3);m=ez(pr(t,l-.15,l+.4))
    if k>0:
        def ex():
            p=Pad(920,560);card(p,0,0,920,560,44,GOLD,'#12121a',.95);a=1-m
            if a>.01:
                p.rr(60,60,150,150,38,p.lg(60,60,210,210,(0,'#ffd76a',1),(1,'#e08a12',1)),a);p.ln([(118,102),(118,168),(172,135)],0,'#fff',1,True,'#1a1000',a);p.img(blurtext(520,90,'The Company',74,'#ffffff',12),240,54,a=a);p.tx('makes the software',262,186,40,'#ffffff',.65*a,'Inter Medium')
                q=eo(pr(t,12.75,13.15));p.rr(60,260,800,240,30,'#ffffff',.06*a);p.tx('Official training',110,352,64,'#ffffff',a*q,'Inter Bold');p.tx('taught by its own makers',110,418,38,GOLD,a*q,'Inter SemiBold');p.ci(778,380,56,GR,a*q)
                if q>.3:tick(p,778,380,62,q*a,'#ffffff',12)
            if m>.01:
                for i in range(20):
                    c,r=i%10,i//10;q=back(pr(t,l+.05+i*.055,l+.3+i*.055),2);on=q>0;X,Y=52+c*82.5,392+r*78
                    p.rr(X,Y,72,64,14,'#ffffff',.08*m)
                    if on:s=q;p.rr(X+36-36*s,Y+32-32*s,72*s,64*s,14*s,p.lg(0,Y,0,Y+64,(0,'#ffd76a',1),(1,'#f0980f',1)));p.tx(str(i+1),X+36,Y+43,30,'#1a1000',cl(q),'Inter Black',.5)
                p.tx('official lessons',255,344,36,'#ffffff',.8*m,'Inter SemiBold',.5);q=pr(t,h-.05,h+.9);p.arc(690,190,132,0,6.2831,20,'#ffffff',.10*m);p.arc(690,190,132,-math.pi/2,-math.pi/2+6.283*ez(q),20,GOLD,1 if q>0 else 0)
                if q>0:p.tx('hours',690,264,38,'#ffffff',.8,'Inter SemiBold',.5)
            return p.out()
        fy=-6+5*math.sin(t*1.2);place(im,ex(),540,725,.98*k,rx=(1-k)*60+5,ry=fy,a=cl(k*2),glow=(BGR(GOLD),.4),gr=44)
        if m>.3:
            n=min(20,int(cl((t-l-.05)/1.15)*20)+1) if t>l else 0
            if n:word3d(im,str(n),'gold',339,612,172,None,cl((m-.3)*2),glow=((40,150,255),.5),ry=fy,sw=(t-l-1.3)/.8)
            if t>h-.05:n=int(17*ez(pr(t,h-.05,h+.9)));word3d(im,str(max(1,n)),'gold',765,612,104,None,1,glow=((40,150,255),.4),ry=fy,sw=(t-h-1.)/.8)
    im=stamp(im,t,l+1.35,905,470,.8,64,10);return put_m(im,'s3',t,wrap=.35,sh=.35)
def tools(im,t):   # four chips, one after another
    TS=[('CUT',C['cut']+.45,'#ff4d5e'),('COLOR',C['color']+.1,'#ffb020'),('SOUND',C['sound']+.1,'#2fd07a'),('EFFECTS',C['vfx']+.1,'#8a6bff')]
    for i,(n,a,c) in enumerate(TS):
        nx=TS[i+1][1] if i<3 else 99;on=a-.05<=t<nx;done=t>=nx;k=eo(pr(t,16.9+.05*i,17.25+.05*i));e=back(pr(t,a-.05,a+.25),2) if on else 1
        sp=pill(n,'#ffffff' if on else '#ffffff',c if on else '#20202a',34,26,'Inter Black',74,None if on else ('#ffffff' if not done else c));place(im,sp,(152,395,655,905)[i],488-(1-k)*60,(1.0+.14*(e if on else 0)),a=k*(1 if on else .72),glow=(BGR(c),.8) if on else None)
    return im
def A4(t):
    base=bg(t,1.08,.5,.55,.85);ct=17.50
    # one: a cut
    j=0 if t<ct else 1 if t<ct+.22 else 2
    z=(1,1.22,1.0)[j]
    if t<18.1:
        k=seg(t,16.95,18.05,.35,.2);sn=pr(t,ct-.14,ct);place(base,obj('clapper')[0],540,760,.86*k*(1+.12*math.sin(math.pi*pr(t,ct-.02,ct+.16))),0,10*math.sin(t*3),-4-6*math.sin(math.pi*sn),a=k,glow=(BGR('#ff4d5e'),.4))
    im=put_m(base,'s4',t,wrap=.35,sh=.35)
    if j==1:im=cam(im,1.32,.5,.72)
    u=pr(t,ct-.02,ct+.42)
    if 0<u<1:   # the picture itself is sliced
        d=int(210*math.sin(math.pi*min(1,u*1.15))*(1-u)**.6);o=np.zeros_like(im)
        for b in range(4):
            m=np.zeros((H,W),np.uint8);y=lambda v,x:v-(x-540)*.22;a_,b_=(-300,560,960,1380,2300)[b:b+2];cv2.fillConvexPoly(m,np.int32([[0,y(a_,0)],[W,y(a_,W)],[W,y(b_,W)],[0,y(b_,0)]]),255);dx=d*(1 if b%2 else -1);s=cv2.warpAffine(im,np.float32([[1,0,dx],[0,1,0]]),(W,H),borderMode=cv2.BORDER_REFLECT);o=cv2.add(o,cv2.bitwise_and(s,s,mask=m))
        im=o
        for v in(560,960,1380):cv2.line(im,(0,int(v+540*.22)),(W,int(v-540*.22)),(255,255,255),max(1,int(7*(1-u))),cv2.LINE_AA)
    # two: color
    c0=C['color']
    if c0-.02<t<C['sound']+.05:
        g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);flat=cv2.cvtColor(cv2.LUT(g,curve(.30,1.1,.62,-.2)),cv2.COLOR_GRAY2BGR);flat=cv2.addWeighted(flat,.86,im,.14,8);gd=grade(im,con=.35,sat=1.55,gam=1.12,warm=.05);w=ez(pr(t,c0+.22,c0+.66));x=int(W*w);im=gd.copy();im[:,x:]=flat[:,x:]
        if 0<w<1:cv2.line(im,(x,0),(x,H),(255,255,255),5);im=add_(im,halo((60,190,255)),x,960,2.4,.8)
        k=seg(t,c0+.02,C['sound']+.02,.25,.15)
        def wh(h_):
            yy,xx=np.mgrid[-120:120,-120:120].astype(np.float32);r=np.hypot(xx,yy);hs=np.dstack([((np.degrees(np.arctan2(yy,xx))+360)%360/2),np.clip(r/112,0,1)*255,np.full_like(r,235)]).astype(np.uint8);b=cv2.cvtColor(hs,cv2.COLOR_HSV2BGR);a=np.clip(113-r,0,1);return np.dstack([(b*a[...,None]).astype(np.uint8),(a*255).astype(np.uint8)])
        for i in range(3):
            X=540+(i-1)*290;place(im,memo('wheel',lambda:wh(0)),X,765,1.05*back(pr(t,c0+.02+.05*i,c0+.32+.05*i)),a=k,sh=.5);q=ez(pr(t,c0+.2,c0+.65));cv2.circle(im,(int(X+(46-10*i)*q*math.cos(i*2+.6)),int(765+(46)*q*math.sin(i*2+.6))),15,(255,255,255),5,cv2.LINE_AA) if k>.6 else None
    # three: sound
    s0=C['sound']
    if s0-.02<t:
        k=seg(t,s0-.02,C['vfx']+.05,.2,.15);e=vol(t);L=np.zeros((H//2,W//2,3),np.uint8)
        for i in range(54):
            x=20+i*10*1.0;q=abs(math.sin(i*.9+t*16)*math.sin(i*.33-t*9));hh=(10+150*q*(.35+e))*(1-abs(i-26.5)/30);c=BGR('#2fd07a') if i%3 else BGR('#b6ffd8');cv2.line(L,(int(x),int(382-hh/2)),(int(x),int(382+hh/2)),tuple(v*k for v in c),5,cv2.LINE_AA)
        L=cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),9),alpha=1.1));im=cv2.add(im,cv2.resize(L,(W,H)));m=meta('s4',t)
        for j in range(3):
            u=((t-s0)*1.5+j/3)%1;hx,hy=m['hd'];cv2.ellipse(im,(int(hx),int(hy-60)),(int(260+300*u),int(280+300*u)),0,0,360,tuple(int(v*(1-u)*k) for v in (190,255,160)),max(1,int(7*(1-u))),cv2.LINE_AA) if k>.2 else None
        sk=int(7*e*math.sin(t*90)*k);im=np.roll(im,sk,1) if sk else im
    return tools(im,t)
def A5(t):
    v=C['vfx'];sw_=C['vfx']+.46
    if t<sw_:
        im=np.full((H,W,3),(72,196,46),np.uint8);im=cv2.multiply(im,VIG,scale=1/255.)
        for y in range(520,1900,300):
            for x in range(120,1080,280):cv2.line(im,(x-20,y),(x+20,y),(40,120,24),7,cv2.LINE_AA);cv2.line(im,(x,y-20),(x,y+20),(40,120,24),7,cv2.LINE_AA)
        im=put_m(im,'s5',t,wrap=.15,sh=.15)
    else:
        u=t-sw_;im=grade(cam(clip('limb').at(1.5+u),1.42+.06*u,.5,.80),con=.45,sat=1.3,gam=.95);im=orbit(im,540,1180,420,120,t,False,6,1.6,(255,170,110))
        for i in range(8):
            an=i*.785+t*.9;x,y,z=540+430*math.cos(an),900+260*math.sin(an*1.0+i),math.sin(an)
            if z<0:place(im,cv2.cvtColor(still(i,320,180),cv2.COLOR_BGR2BGRA),x,y,.55+.2*z,20*math.sin(t+i),50*math.cos(an),15*math.sin(i+t),sh=0,glow=((255,150,90),.4),gr=20,blur=1.5)
        im=put_m(im,'s5',t,wrap=.6,sh=0);im=orbit(im,540,1480,420,110,t,True,6,1.6,(255,170,110))
        for i in range(8):
            an=i*.785+t*.9;x,y,z=540+470*math.cos(an),940+300*math.sin(an*1.0+i),math.sin(an)
            if z>=0 and abs(x-540)>230:place(im,cv2.cvtColor(still(i,320,180),cv2.COLOR_BGR2BGRA),x,y,.7+.35*z,20*math.sin(t+i),50*math.cos(an),15*math.sin(i+t),sh=.2,glow=((255,150,90),.4),gr=20)
        k=1-pr(t,sw_,sw_+.3);im=cv2.convertScaleAbs(im,alpha=1+1.2*k,beta=90*k) if k>0 else im
    return tools(im,t)
def A6(t):
    im=bg(t,1.08,.45+.02*(t-21),.5,.66);c0=C['cert'];fl=ez(pr(t,c0-.05,c0+.55));k=back(pr(t,21.0,21.6),1.3);ry=180*fl+5*math.sin(t*1.3)
    if fl<.5:
        p=Pad(900,580);card(p,0,0,900,580,44,GOLD,'#14141c',.96);p.tx('OFFICIAL EXAM',56,92,52,'#ffffff',1,'Inter Black');p.tx('50 questions, online',56,142,34,'#ffffff',.6,'Inter Medium');q=pr(t,21.2,23.4);p.arc(810,96,46,0,6.283,10,'#ffffff',.14);p.arc(810,96,46,-1.571,-1.571+6.283*q,10,GOLD)
        for i in range(4):
            y=184+i*94;a=pr(t,21.62+i*.26,21.92+i*.26);p.rr(40,y,820,80,22,'#ffffff',.06+.05*a);p.ci(88,y+40,24,GR if a>0 else None,a,'#ffffff',3,.5);tick(p,88,y+40,30,a);p.rr(134,y+22,(430,520,380,470)[i],14,7,'#ffffff',.55);p.rr(134,y+48,(300,260,420,240)[i],11,5,'#ffffff',.22)
        sp=p.out()
    else:
        def f():
            p=Pad(900,580);p.rr(0,0,900,580,26,p.lg(0,0,900,580,(0,'#fff9e8',1),(1,'#f1dfb4',1)));p.rr(22,22,856,536,16,None,1,'#c9962d',5);p.rr(36,36,828,508,10,None,1,'#c9962d',2,.6);p.tx('CERTIFICATE',450,140,78,'#3a2606',1,'Inter Black',.5);p.tx('of completion',450,192,40,'#8a6415',1,'Inter SemiBold',.5);p.tx('awarded to',450,262,30,'#3a2606',.6,'Inter Medium',.5);p.tx('You',450,372,116,'#b0301f',1,'Instrument Serif',.5);p.ln([(260,392),(640,392)],3,'#3a2606',.4);p.img(blurtext(420,60,'Certified Editor',40,'#3a2606',8),240,418)
            return p.out()
        sp=sweep(memo('cert',f),(t-c0-.7)/.8,.22,120);ry-=180
    s=(1+.10*math.sin(math.pi*fl));place(im,sp,540,730,.98*k*s,rx=(1-k)*60+3,ry=ry,a=cl(k*2),glow=(BGR(GOLD),.45+.35*fl),gr=46)
    if fl>=.6:e=back(pr(t,c0+.42,c0+.85),2.2);place(im,obj('medal')[0],865,1000,.62*e,0,14*math.sin(t*2),-8,a=cl(e*2),glow=(BGR(GOLD),.5))
    if fl<.5:im=stamp(im,t,C['free2']+.12,770,470,1.,92,8)
    im=confetti(im,t,c0+.6,[BGR(GOLD),(255,255,255),(47,36,224),(127,224,55)],90,7,540,800);return put_m(im,'s6',t,wrap=.35,sh=.35)
def chip(n,col):
    def f():
        q=Pad(8,8);w=int(q.tw(n,'Inter Bold',46))+130;p=Pad(w,96);p.rr(0,0,w,96,48,'#14141c',.97);p.rr(0,0,w,96,48,None,1,col,4);p.ci(52,48,18,col);p.ci(52,48,8,'#ffffff');p.tx(n,86,64,46,'#ffffff',1,'Inter Bold');return p.out()
    return memo(('chip',n),f)
CL0=[(0,.13,0),(.135,.205,-1),(.21,.36,1),(.365,.425,-1),(.43,.60,2),(.605,.69,-1),(.695,.83,3),(.835,.895,-1),(.90,1,4)]
def A7(t):
    im=bg(t,1.05,.55,.5,.66);k=back(pr(t,24.95,25.5),1.2);c1,c2,ty,mv=C['claude'],C['gpt'],C['type'],C['moves']+.12
    m=eo(pr(t,mv,mv+.5));cl_=[];x=0
    if t<ty+.1:cl_=[(a,b,i if i>=0 else 5) for a,b,i in CL0]
    else:
        for a,b,i in CL0:
            w=(b-a)*(1 if i>=0 else 1-m);
            if w>.004:cl_.append((x,x+w,i))
            x+=w+.005*(1 if i>=0 or m<.98 else 0)
    typ='remove every silence';n=int(cl((t-ty-.02)/.62)*len(typ))
    def ex(p,w,h):
        q=eo(pr(t,ty-.12,ty+.12))
        if q>0:
            y=h-290-(q-1)*40;p.rr(120,y,w-240,92,46,'#0a0a10',.97*q);p.rr(120,y,w-240,92,46,None,1,GOLD,4,q);p.tx(typ[:n],168,y+61,46,'#ffffff',q,'Inter SemiBold');x=172+p.tw(typ[:n],'Inter SemiBold',46)
            if t*2.4%1<.6:p.rr(x,y+22,4,48,2,GOLD)
            on=pr(t,mv-.16,mv);p.ci(w-168,y+46,32,GOLD if on else '#3a3a48',q);p.ln([(w-168,y+62),(w-168,y+32)],6,'#111118');p.ln([(w-181,y+44),(w-168,y+31),(w-155,y+44)],6,'#111118')
    fy=6*math.sin((t-25)*1.1);place(im,software(t,clips=cl_,extra=ex,h=580,head=.12+.6*pr(t,25,30.5)),540,770,.98*k,rx=(1-k)*60+5,ry=fy,a=cl(k*2),glow=(BGR(GOLD),.4+.5*math.exp(-5*max(0,t-mv))*(t>mv)),gr=46)
    for n_,col,a,x0,x1 in(('Claude','#ff8a4c',c1,-260,262),('ChatGPT','#4fd1a5',c2,1340,806)):
        if t>a-.2:
            e=back(pr(t,a-.2,a+.22),1.4);X=lerp(x0,x1,e);Y=446;g=pr(t,a+.1,a+.35)
            if g>0:
                L=[(int(X+(540+(x1-540)*.45-X)*u*1.0),int(Y+48+u*52+16*math.sin(u*6.28))) for u in np.linspace(0,g,16)];cv2.polylines(im,[np.int32(L)],False,BGR(col),9,cv2.LINE_AA);cv2.polylines(im,[np.int32(L)],False,(255,255,255),3,cv2.LINE_AA);u=(t*1.8)%1;P=L[int(u*(len(L)-1))];im=spark(im,P[0],P[1],22,BGR(col),.9)
            place(im,chip(n_,col),X,Y,1+.06*math.sin(math.pi*pr(t,a+.15,a+.4)),a=1,glow=(BGR(col),.7));im=burst(im,X,Y,t,a+.18,BGR(col),240,14,.4,5)
    if t>mv:
        im=burst(im,540,985,t,mv+.3,BGR(GOLD),640,30,.6);a=seg(t,mv+.35,30.5);sp=pill('done in seconds','#04240f','#37e07f',44,34,'Inter Black');place(im,sp,540,1088,.6+.4*back(a),a=0*a)
    a=seg(t,c1+.2,30.4);place(im,label('works in the Studio edition',30,'#ffffff',.9,'Inter Medium'),540,1082,1,a=a*.85,sh=0);return put_m(im,'s7',t,wrap=.35,sh=.4)
def A8(t):
    im=bg(t,1.06+.02*(t-30),.5,.5,.62);a=seg(t,30.4,C['comment']-.02,.3,.2)
    if a>0:
        P=[];
        for i in range(20):r,c=i//5,i%5;c=c if r%2==0 else 4-c;P.append((172+c*184,500+r*148))
        n=cl((t-30.45)/1.35)*19;L=np.zeros((H//2,W//2,3),np.uint8)
        for i in range(19):
            k=cl(n-i)
            if k>0:(x0,y0),(x1,y1)=P[i],P[i+1];cv2.line(L,(int(x0/2),int(y0/2)),(int(lerp(x0,x1,k)/2),int(lerp(y0,y1,k)/2)),tuple(v*a for v in BGR(GOLD)),7,cv2.LINE_AA)
        L=cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),8),alpha=1.2));im=cv2.add(im,cv2.resize(L,(W,H)))
        for i,(x,y) in enumerate(P):
            k=back(pr(n,i-.6,i+.4),2.4);
            def f(i=i,on=k>0):p=Pad(112,112);p.ci(56,56,52,GOLD if on else '#1b1b24',1,'#ffffff',4,.9 if on else .25);p.tx(str(i+1),56,74,50,'#1a1000' if on else '#777788',1,'Inter Black',.5);return p.out()
            place(im,memo(('dot',i,k>0),f),x,y,.9*(k if k>0 else .9),a=a,glow=(BGR(GOLD),.6) if k>0 else None,sho=12)
    im=cta(im,t,C,'SCHOOL','gold','#c4141f');return put_m(im,'s8',t,wrap=.35,sh=.35)
def face():
    P,a,q=mfr('s9',35.6);x,y=q['hd'];x,y=int(x),int(y)-110;s=300;p=P[y-s:y+s,x-s:x+s].astype(np.float32);al=a[y-s:y+s,x-s:x+s,None].astype(np.float32)/255;return (p+np.array([110,60,40])*(1-al)).clip(0,255).astype(np.uint8)
def A9(t):
    im=bg(t,1.05+.02*(t-34),.5,.5,.68);im=follow2(im,t,C,D,'#ff3b4a','Free courses, tools and AI tips',face=memo('face',face));im=put_m(im,'s9',t,wrap=.35,sh=.35);k=pr(t,D-.34,D-.02);return tr_zoom(im,A0(max(0,t-D)),k) if k>0 else im
a_=[0,5.85,8.2,12.1,16.8,19.72,21.0,24.9,30.3,34.3]
SH=[shot(A0,0),shot(A1,a_[1],tr_zoom,.40),shot(A2,a_[2],tr_whip,.34),shot(A3,a_[3],tr_zoom,.40),shot(A4,a_[4],tr_whip,.34),shot(A5,a_[5]),shot(A6,a_[6],tr_zoom,.42),shot(A7,a_[7],lambda A,B,k:tr_whip(A,B,k,-1),.34),shot(A8,a_[8],tr_zoom,.40),shot(A9,a_[9],tr_whip,.34)]
def over(im,t):return bar(caps2(im,t,T,acc=GOLD),t,D,GOLD)
if __name__=='__main__':run('school',D,SH,over)
