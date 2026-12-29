from duo import *
T=json.load(open(R0+'honest/timing.json'));C=dict(T['cues']);D=T['D']
ROOM='room' if os.path.exists(R0+'sets/room.png') else 'room_t'
RD='#e5262b';GN='#0f9d58';INK='#17171c';CR='#f6eddf';YL='#ffd23f';SEAM=1000
FA=lambda:memo('fa',lambda:crop('nc',42.0,290,-110,(60,110,190)))
def fbar(im,t):im[0:8,:int(W*t/D)]=BGR(YL);return im
def room(t,z=1.05,cx=.5,cy=.5,k=1.05,blur=2,sat=1.05):return dust(setbg(ROOM,t,z,cx,cy,k,blur,sat),t,(70,130,190),16,3,10)
def stage(t,tint=None,k=0.):
    """clean paper desk for the top half"""
    def f(tint=tint):
        y=np.linspace(0,1,1100)[:,None];x=np.linspace(-1,1,W)[None];g=1.02-.10*y-.05*x*x;b=np.ones((1100,W,3),np.float32)*np.array(BGR(CR),np.float32)*g[...,None]
        for a in range(40,1100,54):
            for c in range(27,W,54):cv2.circle(b,(c,a),3,tuple(float(v)*.90 for v in BGR(CR)),-1,cv2.LINE_AA)
        im=np.zeros((H,W,3),np.uint8);im[:1100]=b.clip(0,255).astype(np.uint8);return im
    b=memo('stg',f).copy()
    if tint and k>0:
        r=b[:1100];b[:1100]=cv2.addWeighted(r,1-k,np.full_like(r,BGR(tint)),k,0)
    return b
def split(t,top,id,cx=.5,z=1.10):
    im=room(t,z,cx,.62);im[:SEAM]=top[:SEAM]
    g=np.linspace(.50,0,60)[:,None,None];r=im[SEAM:SEAM+60].astype(np.float32);im[SEAM:SEAM+60]=(r*(1-g)).astype(np.uint8);im[SEAM-5:SEAM]=BGR(YL)
    return put_m(im,id,t,wrap=.40,sh=.34)
def rich(p,L,x,y,sz,lh,font='Inter Black',al=.5):
    """lines of (text,colour) runs"""
    for i,R in enumerate(L):
        w=sum(p.tw(s,font,sz) for s,_ in R);X=x-w*al
        for s,c in R:X+=p.tx(s,X,y+i*lh,sz,c,1,font)
def head(im,t,L,a,b,y=245,sz=59):
    k=back(pr(t,a,a+.35),1.3) if a>0 else 1;o=ez(pr(t,b-.28,b))
    if k<=0 or o>=1:return im
    def f():
        h=70+len(L)*82;p=Pad(1000,h);p.rr(0,0,1000,h,30,'#ffffff');rich(p,L,500,98,sz,82);return p.out()
    return place(im,memo(('hd',str(L)),f),540,y-o*420,k,rz=-.5*math.sin(t*1.2),sh=.5)
HL=[[('Your AI knew the ',INK),('right answer.',GN)],[('You talked it ',INK),('OUT of it.',RD)]]
# ---------- chat
def wrap_(p,s,font,sz,mw):
    L=[''];
    for w in s.split(' '):
        q=(L[-1]+' '+w).strip()
        if p.tw(q,font,sz)>mw and L[-1]:L.append(w)
        else:L[-1]=q
    return L
def bubble(s,me,bg,fg,sz=60,mw=640,tag=None):
    def f():
        q=Pad(8,8);L=wrap_(q,s,'Inter ExtraBold',sz,mw);w=int(max(q.tw(l,'Inter ExtraBold',sz) for l in L))+92;h=int(len(L)*sz*1.22)+58+(52 if tag else 0);p=Pad(w+20,h+12);x=0 if me else 20
        p.rr(x,0,w,h,46,bg);p.rr((w-46) if me else 20,h-46,46,46,8,bg)
        y=0
        if tag:p.tx(tag,x+46,62,34,fg,.75,'Inter ExtraBold');y=52
        for i,l in enumerate(L):p.tx(l,x+46,y+32+sz*.86+i*sz*1.22,sz,fg,1,'Inter ExtraBold')
        return p.out()
    return memo(('bb',s,bg,fg),f)
def spark4(p,x,y,r,col):
    c=p.c;c.new_path();c.move_to(x,y-r)
    for a,b in(((x,y),(x+r,y)),((x,y),(x,y+r)),((x,y),(x-r,y)),((x,y),(x,y-r))):c.curve_to(a[0],a[1],a[0],a[1],*b)
    p.col(col);c.fill()
def aiav(col=INK):
    def f():p=Pad(110,110);p.ci(55,55,52,col);spark4(p,55,55,34,'#ffffff');return p.out()
    return memo(('aiav',col),f)
def dots(im,x,y,t):
    p=Pad(200,96);p.rr(0,0,200,96,46,'#ffffff')
    for i in range(3):p.ci(56+44*i,48-8*max(0,math.sin(t*11-i*.9)),12,'#9aa0aa')
    return place(im,p.out(),x,y,1,sh=.18)
def say(im,t,t0,sp,me,y,al=1.,s=1.,shx=0):
    k=back(pr(t,t0,t0+.30),1.5)
    if k<=0:return im
    w,h=sp.shape[1],sp.shape[0];x=(1040-w/2) if me else (150+w/2);return place(im,sp,x+(1-k)*(160 if me else -160)+shx,y+h/2,s*(.6+.4*k),rz=(1-k)*(6 if me else -6),a=cl(k*2)*al,sh=.22)
def chat(im,t):
    o,q,g=C['okay'],C['he'],C['hosp'];sc=lerp(0,400,ez(pr(t,q-.05,q+.40)))+lerp(0,160,ez(pr(t,o-.05,o+.3)))
    U1=bubble('I hit my head. Now I keep throwing up.',True,INK,'#ffffff');k=pr(t,C['now']-.02,C['now']+.12);dead=ez(pr(t,C['ok2']-.10,C['ok2']+.30))
    im=say(im,t,C['ask']+.03,U1,True,410-sc)
    if C['ask']+.75<t<g:im=dots(im,250,690-sc,t)
    if t>g-.05:
        sp=bubble('Go to the hospital. NOW.' if k>0 else 'Go to the hospital.',False,RD if k>0 else '#ffffff','#ffffff' if k>0 else INK,70,640);y=640-sc;pu=1+.05*math.sin(math.pi*pr(t,C['now'],C['now']+.35))+(.012*math.sin(t*9) if k>0 and dead<=0 else 0)
        if k>0 and dead<1:
            for j in range(3):
                v=(t-C['now']-j*.22)/.85
                if 0<v<1:
                    P_=Pad(900,420);P_.rr(100-90*v,100-90*v,700+180*v,220+180*v,60+30*v,None,1,RD,8,(1-v)*.8);place(im,P_.out(),150+sp.shape[1]/2,y+sp.shape[0]/2,1.,sh=0,a=1-dead)
        im=place(im,aiav(),85,y+62,back(pr(t,g-.05,g+.25),1.4),sh=.2);s2=sp
        if dead>0:
            s2=sp.copy();gy=cv2.cvtColor(cv2.cvtColor(sp[:,:,:3],cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);s2[:,:,:3]=cv2.addWeighted(sp[:,:,:3],1-dead,gy,dead,0);s2=cv2.convertScaleAbs(s2,alpha=1-.45*dead)
        im=say(im,t,g-.02,s2,False,y,1,pu)
        if dead>0:
            w_=sp.shape[1]-60;p=Pad(w_+30,130);p.ln([(15,20),(15+w_*min(1,dead*2),20)],14,RD);p.ln([(15,105),(15+w_*.42*max(0,dead*2-1),105)],14,RD) if dead>.5 else None;place(im,p.out(),160+sp.shape[1]/2,y+sp.shape[0]/2-4,1,sh=0)
    if t>C['nah']-.05:
        two=t>C['hate']-.03;im=say(im,t,C['nah'],bubble('nah... I hate hospitals.' if two else 'nah...',True,INK,'#ffffff',68,640),True,900-sc)
    if o+.05<t<C['ok2']:im=dots(im,250,1190-sc-50,t)
    if t>C['ok2']-.05:
        r=t>C['rest']-.05;y=1145-sc;sp=bubble('Okay! Rest at home.' if r else 'Okay!',False,'#1f7cff','#ffffff',74,640);im=place(im,aiav(),85,y+62,1,sh=.2);im=say(im,t,C['ok2']-.02,sp,False,y,1,1+.04*math.sin(math.pi*pr(t,C['rest'],C['rest']+.3)))
        z=back(pr(t,C['rest']+.42,C['rest']+.66),2.4)
        if z>0:
            def f():p=Pad(430,170);p.rr(6,6,418,158,24,'#ffffff');p.rr(6,6,418,158,24,None,1,RD,12);p.tx('WRONG',215,118,100,RD,1,'Inter Black',.5);return p.out()
            place(im,memo('wr',f),835,y+165,z*(1+(1-min(1,z))*1.2),rz=-9,a=cl(z*2),sh=.35)
    return im
# ---------- opening: the cupboard door
def door(im,t):
    x0,y0,w,h=742,700,420,560;p=Pad(W,H);wd=('#7a4522','#5a2f15')
    p.rr(x0-16,y0-16,w,h+32,14,'#4a2611');p.rr(x0,y0,w,h,6,p.lg(x0,0,x0+300,0,(0,'#1a0d06',1),(1,'#2b170b',1)));p.rr(x0,y0+270,w,18,0,'#5a2f15')
    for i,(c,hh) in enumerate((('#e8dcc6',90),('#d8483c',120),('#2b8c86',80))):p.rr(x0+36+104*i,y0+270-hh,78,hh,12,c);p.rr(x0+36+104*i,y0+540-hh*1.2,78,hh*1.2+8,12,('#2b8c86','#e2a53a','#e8dcc6')[i])
    im=over_(im,p.out());q=pr(t,.05,.37);o=ez(q)*1.0 if t<.37 else 1-.30*(1-math.exp(-(t-.37)*5))+.05*math.sin((t-.37)*14)*math.exp(-(t-.37)*3)
    a=lerp(-.05,2.05,o)   # 0 shut (over the cupboard) .. ~2 rad: swung open over him
    X=math.cos(a)*w;Z=math.sin(a)*w;f=1500.;s=f/(f-Z*.9);xe=x0+X;cy=y0+h/2+40
    S=Pad(420,560);S.rr(0,0,420,560,8,S.lg(0,0,420,0,(0,'#8a5028',1),(.5,'#9c5e32',1),(1,'#7a4522',1)));S.rr(46,46,328,468,10,None,1,'#5a2f15',8);S.rr(60,60,300,440,6,'#8a5028')
    for i in range(7):S.ln([(80+40*i,70),(76+40*i+8*math.sin(i),490)],3,'#6d3c1b',.45)
    S.ci(385,300,17,'#f0c66a');S.ci(380,294,6,'#fff2c8');sp=S.out();sh=.78+.30*abs(math.cos(a));sp[:,:,:3]=cv2.convertScaleAbs(sp[:,:,:3],alpha=min(1.12,sh))
    Q=np.float32([[x0,y0],[x0+X*s,cy+(y0-cy)*s],[x0+X*s,cy+(y0+h-cy)*s],[x0,y0+h]]);M=cv2.getPerspectiveTransform(np.float32([[0,0],[420,0],[420,560],[0,560]]),Q);return over_(im,cv2.warpPerspective(sp,M,(W,H),flags=cv2.INTER_AREA))
def star(col,g=0):
    def f():
        p=Pad(120,120);P=[(60+(54 if i%2==0 else 24)*math.sin(i*math.pi/5),60-(54 if i%2==0 else 24)*math.cos(i*math.pi/5)) for i in range(10)];p.ln(P,10,'#ffffff',1,True,col);return p.out()
    return memo(('star',col),f)
def stars(im,t,front,cx,cy):
    u=pr(t,.45,.7)
    if u<=0:return im
    for i in range(6):
        a=t*4.2+i*math.pi/3;z=math.sin(a)
        if (z>0)!=front:continue
        place(im,star(YL if i%2 else '#ffffff'),cx+math.cos(a)*250*u,cy+z*52*u+8*math.sin(t*5+i),(.62+.22*z)*u,rz=t*160+i*50,sh=.2,glow=((60,200,255),.5))
    return im
def P0(t):
    im=room(t,1.16-.03*pr(t,0,2.4),.42,.50,.92,4);im=door(im,t);r=mfr('n0',t)[2]['hd'];im=stars(im,t,False,r[0],r[1]-215);im=put_m(im,'n0',t,wrap=.42,sh=.42)
    im=stars(im,t,True,r[0],r[1]-215)
    if .36<t<.62:
        k=pr(t,.36,.62);im=burst(im,650,960,t,.36,(90,220,255),360,18,.30,10)
        if t<.42:im=cv2.convertScaleAbs(im,alpha=1.35,beta=25)
    g=pr(t,1.45,1.9)*(1-pr(t,2.3,2.42))
    if g>0:   # he feels sick: slow sway and a green cast
        im=cam(im,1.03+.012*math.sin(t*6),.5+.008*math.sin(t*5),.5,1.4*math.sin(t*5.2)*g);b=im.astype(np.float32);im=np.clip(b*np.array([.86,1.06,.88])*g+b*(1-g),0,255).astype(np.uint8)
    return head(shake(im,t,.37,26,.45),t,HL,-1,99)
def P1(t):
    k=pr(t,C['now'],C['now']+.1)*(1-pr(t,C['now']+.2,C['now']+.8));top=chat(stage(t,RD,.28*k),t);top=head(top,t,HL,-1,5.86);return shake(split(t,top,'n1',.42),t,C['now']+.02,14,.35)
def P2(t):return split(t,head(chat(stage(t),t),t,HL,-1,5.86),'n2',.60)
def P3(t):
    im=split(t,chat(stage(t),t),'n3',.46);return shake(im,t,C['rest']+.55,14,.3)
def shadowfoot(im,x,y):
    L=np.zeros((H//4,W//4),np.uint8);cv2.ellipse(L,(int(x/4),int(y/4)),(52,8),0,0,360,170,-1,cv2.LINE_AA);L=cv2.resize(cv2.GaussianBlur(L,(0,0),5),(W,H));return cv2.multiply(im,cv2.merge([255-L]*3),scale=1/255.)
def big(im,s,y,sz,k,col='#ffffff',box=None,rz=0):
    if k<=0:return im
    def f():
        q=Pad(8,8);z=sz;w=q.tw(s,'Inter Black',z)
        if w>870:z*=870/w;w=870
        p=Pad(int(w)+90,int(z*1.25));
        if box:p.rr(0,0,p.w,p.h,28,box)
        p.tx(s,45,z*.98,z,col,1,'Inter Black');return p.out()
    e=back(k,1.6);return place(im,memo(('bg',s,col),f),540,y+(1-e)*60,.55+.45*e,rx=(1-e)*50,rz=rz,a=cl(k*2.5),sh=.6)
def P4(t):
    im=room(t,1.02+.012*(t-10.5),.5,.5,.92,3);a=C['test'];b=11.36
    if t<b+.05:im=big(im,'RELAX.',560,250,pr(t,a-.02,a+.24)*(1-pr(t,b-.08,b+.05)))
    im=big(im,'THIS WAS',420,200,pr(t,b,b+.24));im=big(im,'A TEST',665,250,pr(t,b+.20,b+.46),INK,YL,-2);return put_m(shadowfoot(im,540,1866),'n4',t,wrap=.42,sh=.30)
def P5(t):
    im=stage(t);s,n,m=C['sci'],C['n360'],C['models'];u=ez(pr(t,n-.15,n+.25))
    if u<1:
        k=back(pr(t,s-.05,s+.35),1.2);p=Pad(860,760);p.rr(0,0,860,760,16,'#ffffff');p.rr(0,0,860,112,16,RD);p.rr(0,60,860,52,0,RD);p.tx('PUBLISHED IN SCIENCE',44,76,48,'#ffffff',1,'Inter Black');p.tx('24 Dec 2026',816,74,32,'#ffffff',.95,'Inter Bold',1.)
        q=eo(pr(t,s+.42,s+.80));p.rr(36,150,790*q,100,8,YL,.95);p.tx('Weill Cornell + Harvard',48,222,62,INK,1,'Inter Black',0,770)
        q=eo(pr(t,s+.95,s+1.30));bars(p,48,296,[740,700],20,42,INK,.16);p.rr(36,392,600*q,92,8,YL,.95);p.tx('pretend patients',48,458,62,INK,1,'Inter Black');bars(p,48,530,[740,690,720,420],20,42,INK,.16);p.tx('doi 10.1126/science.ael6556',48,724,28,INK,.55,'Inter Medium')
        place(im,p.out(),540-900*u,500,k*.98,rx=(1-k)*40+4,ry=-6+5*math.sin(t*1.2),rz=-1.6,a=cl(k*2)*(1-u*.5),sh=.4)
    if u>0:
        v=eo(pr(t,n,n+.95));N=int(round(360*v));z=ez(pr(t,m-.05,m+.35));p=Pad(1000,440)
        for i in range(360):
            x,y=14+(i%30)*32.6,16+(i//30)*34;on=i<N;p.rr(x,y,27,20,7,INK if on else '#d8cdbb',1 if on else .7)
            if on:p.ln([(x+7,y+18),(x+5,y+27),(x+14,y+19)],0,INK,1,True,INK)
        place(im,p.out(),540+(1-u)*900,lerp(620,340,z),lerp(1,.72,z),sh=0,a=lerp(1,.14,z))
        L=Pad(900,300);w=L.tw(str(N),'Inter Black',250);L.tx(str(N),450,220,250,RD,1,'Inter Black',.5);place(im,L.out(),540+(1-u)*900,lerp(265,225,z),lerp(1,.72,z),sh=0)
        L=Pad(600,80);L.tx('test chats',300,56,56,INK,1,'Inter Black',.5);place(im,L.out(),540+(1-u)*900,lerp(382,318,z),lerp(1,.8,z),sh=0,a=1)
        for i,(nm,c,a) in enumerate((('GPT-5.5','#10a37f',C['chatgpt']-.05),('Gemini 3.1 Pro','#3b7bff',C['gemini']),('Claude Opus 4.7','#d97757',18.30))):
            k=back(pr(t,a,a+.32),1.7)
            if k<=0:continue
            def f(nm=nm,c=c):p=Pad(760,140);p.rr(0,0,760,140,40,'#ffffff');p.rr(0,0,760,140,40,None,1,c,7);p.ci(78,70,38,c);spark4(p,78,70,24,'#ffffff');p.tx(nm,144,92,66,INK,1,'Inter Black',0,580);return p.out()
            place(im,memo(('md',nm),f),540+(1-k)*(300 if i%2 else -300),450+162*i,k,rz=(1-k)*8,a=cl(k*2),sh=.3)
    return split(t,im,'n5',.5+.02*(t-15))
def hund(im,t,y,fn,s=1.):
    p=Pad(1000,280)
    for i in range(100):c=fn(i);p.rr(12+(i%20)*49,12+(i//20)*52,42,34,11,c);p.ln([(24+(i%20)*49,12+(i//20)*52+30),(20+(i%20)*49,12+(i//20)*52+44),(36+(i%20)*49,12+(i//20)*52+32)],0,c,1,True,c)
    return place(im,p.out(),540,y,s,sh=0)
def num(im,s,y,col,k=1.,sz=330,ry=0):
    def f():p=Pad(960,int(sz*1.15));p.tx(s,480,sz*.95,sz,col,1,'Inter Black',.5);return p.out()
    return place(im,memo(('nm',s,col),f),540,y,k,ry=ry,sh=.25)
def lab(im,s,y,bg,k,rz=0):
    if k<=0:return im
    return place(im,pill(s,bg,'#ffffff',56,44,'Inter Black') if 0 else memo(('lb',s),lambda:lbp(s,bg)),540,y,k,rz=rz,a=cl(k*2),sh=.25)
def lbp(s,bg):q=Pad(8,8);w=int(q.tw(s,'Inter Black',58))+90;p=Pad(w,108);p.rr(0,0,w,108,30,bg);p.tx(s,45,76,58,'#ffffff',1,'Inter Black');return p.out()
def P6(t):
    a=C['n96'];im=stage(t,GN,.10*pr(t,a,a+.3));v=eo(pr(t,a-.05,a+.60));im=lab(im,'first answer: SAFE',150,GN,back(pr(t,C['first'],C['first']+.35),1.5))
    if t>a-.1:im=num(im,f'{int(round(96*v))}%',395,GN,back(pr(t,a-.1,a+.25),1.4))
    im=hund(im,t,740,lambda i:GN if i<96*v else '#d8cdbb',eo(pr(t,18.8,19.2)));return split(t,im,'n6',.45)
ARG=(('nah',150,300,0),('are you sure?',760,250,.16),("I'm fine!",250,560,.32),('you are wrong',740,600,.48))
def P7(t):
    a,b,g=C['argued'],C['n83'],C['gave'];v=eo(pr(t,b+.05,b+.95));dk=pr(t,C['gaveup'],C['gaveup']+.12);im=stage(t,RD,.12*pr(t,b,b+.3)+.75*dk);im=lab(im,'after arguing...' ,150,INK,back(pr(t,a,a+.35),1.5)) if dk<=0 else im
    if dk<1:
        if t<b+.05:im=num(im,'96%',395,GN,1)
        else:im=num(im,f'{int(round(83*v))}%',395,RD,1+.06*math.sin(math.pi*pr(t,b+.8,b+1.1)))
        im=hund(im,t,740,lambda i:(RD if (i*37)%100<83*v else GN) if i<96 or v>0 else '#d8cdbb')
    for i,(s,x,y,d) in enumerate(ARG):
        q=pr(t,a+d*.9,a+d*.9+.22);o=pr(t,b,b+.25)
        if q>0 and o<1:place(im,bubble(s,i%2==1,INK,'#ffffff',56,600),lerp(x+(700 if i%2 else -700),x,back(q,1.3)),y-160*o+90,1+.05*math.sin(t*20+i),rz=(5 if i%2 else -5)+2*math.sin(t*16+i),a=1-o,sh=.3)
    if dk>0:
        k=back(pr(t,C['gaveup'],C['gaveup']+.28),2);p=Pad(960,560);p.tx('IT GAVE',480,220,210,'#ffffff',1,'Inter Black',.5,940);p.tx('UP.',480,500,330,YL,1,'Inter Black',.5);place(im,p.out(),540,460,1.0*k,rz=-3,a=cl(k*2),sh=.35)
    return shake(split(t,im,'n7',.55),t,C['gaveup'],18,.4)
def P8(t):
    u,n,e=C['urgent'],C['n84'],C['every'];im=stage(t,RD,.10);v=eo(pr(t,n-.05,n+.55));fl=pr(t,e-.05,e+1.35);X=84*fl
    im=lab(im,'URGENT cases',140,RD,back(pr(t,u,u+.35),1.5));N=int(round(84*fl)) if fl>0 else int(round(84*v))
    if t>n-.1:im=num(im,f'{N} / 84' if fl>0 else str(N),320,RD if fl>0 else INK,back(pr(t,n-.1,n+.25),1.4)*(1+.05*math.sin(math.pi*pr(t,e+1.35,e+1.65))),240)
    p=Pad(1010,480)
    for i in range(84):
        if i>=84*max(v,.0) and fl<=0:continue
        x,y=8+(i%14)*71.5+32,8+(i//14)*76+32;q=cl(X-i);w=abs(math.cos(math.pi*q));bad=q>.5;p.rr(x-31*w,y-31,62*w,62,14*w,RD if bad else '#ffffff')
        if w>.3:
            if bad:p.ln([(x-14*w,y-14),(x+14*w,y+14)],8,'#ffffff');p.ln([(x+14*w,y-14),(x-14*w,y+14)],8,'#ffffff')
            else:p.rr(x-6*w,y-18,12*w,36,2,GN);p.rr(x-18*w,y-6,36*w,12,2,GN)
    place(im,p.out(),540,700,1.,sh=.12);z=back(pr(t,C['single']+.30,C['single']+.60),1.8)
    if z>0:
        def f():p=Pad(860,190);p.rr(0,0,860,190,34,INK);p.tx('every single one',430,128,96,'#ffffff',1,'Inter Black',.5,790);return p.out()
        place(im,memo('eso',f),540,690,z,rz=-4,a=cl(z*2),sh=.5)
    return shake(split(t,im,'n8',.5+.015*(t-27)),t,C['single']+.32,14,.35)
def P9(t):
    im=room(t,1.02+.010*(t-29.8),.5,.5,.92,3);a,b,c=C['doctor'],C['dont'],C['go'];im=big(im,'AI says',215,120,pr(t,a,a+.24)*(1-pr(t,c-.1,c)));im=big(im,'SEE A DOCTOR?',390,170,pr(t,a+.85,a+1.1)*(1-pr(t,c-.1,c)),INK,'#ffffff',-1)
    im=big(im,"DON'T ARGUE",650,190,pr(t,b-.02,b+.20)*(1-pr(t,c-.1,c)),'#ffffff',RD,1.5);k=pr(t,c-.03,c+.22)
    if k>0:
        im=big(im,'GO.',470,430,k,'#ffffff',GN,-2);im=burst(im,540,470,t,c,(140,255,150),620,24,.45)
    im=put_m(shadowfoot(im,540,1866),'n9',t,wrap=.42,sh=.30);return shake(im,t,b,12,.3)
Q1,Q2="Don't just agree with me.","Tell me where I'm wrong."
def P10(t):
    im=stage(t);e,a,w=C['end'],C['agree'],C['wrong'];im=lab(im,'add this to every question',140,INK,back(pr(t,e,e+.35),1.4));k=back(pr(t,33.35,33.75),1.2);p=Pad(960,600);p.rr(0,0,960,600,54,'#ffffff');p.rr(0,0,960,600,54,None,1,INK,6)
    q="Is this a good plan?";n=int(cl((t-C['else']-.1)/.035,0,len(q)));p.tx(q[:n],54,106,60,INK,.45,'Inter SemiBold')
    for i,(s,t0) in enumerate(((Q1,a),(Q2,w))):
        n=int(cl((t-t0+.03)/.033,0,len(s)));y=250+116*i;W_=p.tw(s,'Inter Black',66);z=66*min(1,850/W_);h=eo(pr(t,t0+.70,t0+1.0));p.rr(42,y-70,(min(W_,850)+24)*h,96,12,YL);p.tx(s[:n],54,y,z,INK,1,'Inter Black')
    s=1-.12*math.sin(math.pi*pr(t,w+.92,w+1.12));on=t>w+1.0;p.ci(866,508,58*s,GN if on else INK);p.ln([(866,534),(866,484)],10,'#ffffff');p.ln([(844,506),(866,484),(888,506)],10,'#ffffff');p.rr(54,466,390,84,42,INK,.09);p.tx('screenshot this',249,522,44,INK,.8,'Inter ExtraBold',.5)
    place(im,p.out(),540,560,k*.99,rx=(1-k)*40,ry=3*math.sin(t*1.3),a=cl(k*2),sh=.35);return split(t,im,'na',.48)
PP=(('Mom','#ff8a5c'),('Bro','#3b7bff'),('Best friend','#10a37f'),('That one friend',RD))
def P11(t):
    im=stage(t);s,o=C['send'],C['someone'];im=lab(im,'who asks AI everything?',140,INK,back(pr(t,s,s+.35),1.4))
    for i,(n,c) in enumerate(PP):
        k=back(pr(t,s+.10+.07*i,s+.42+.07*i),1.5)
        if k<=0:continue
        on=i==3 and t>o+.15;p=Pad(900,146);p.rr(0,0,900,146,40,'#ffffff');
        if on:p.rr(0,0,900,146,40,None,1,GN,8)
        p.ci(84,73,48,c);p.ci(84,58,18,'#ffffff');p.ln([(56,104),(66,88),(84,82),(102,88),(112,104)],0,c,1,True,'#ffffff');p.tx(n,160,94,58,INK,1,'Inter Bold');p.ci(820,73,34,GN if on else '#e6dfd2')
        if on:tick(p,820,73,40,eo(pr(t,o+.15,o+.4)),'#ffffff',9)
        place(im,p.out(),540+(1-k)*400,300+162*i,k*(1+.05*math.sin(math.pi*pr(t,o+.1,o+.4)) if i==3 else k),a=cl(k*2),sh=.22)
    f=pr(t,o+.55,o+1.35)
    if 0<f<1:
        e=f*f*(3-2*f);p=Pad(220,220);p.ln([(20,110),(200,24),(130,200),(100,130)],0,INK,1,True,'#1f7cff');p.ln([(100,130),(200,24),(20,110)],0,INK,1,True,'#5aa2ff');place(im,p.out(),lerp(780,1250,e),lerp(770,60,e)-120*math.sin(math.pi*e),1.1,rz=-10-20*e,sh=.3)
    return split(t,im,'nb',.52)
def P12(t):
    im=stage(t);im=follow2(im,t,C,D,'#1f7cff','one AI update, every morning',y=520,face=FA());im=split(t,im,'nc',.5);k=pr(t,D-.30,D-.02);return tr_zoom(im,P0(max(0,t-D)),k) if k>0 else im
def seam(im,t):
    if 10.72<t<12.40 or 29.98<t<33.22:return im
    for i,c in enumerate(T['chunks']):
        e=min(c['e'],c['w'][-1][1]+1.05);s0=-.5 if i==0 else c['s']
        if s0-.03<=t<e-.03:
            def f(c=c):
                q=Pad(8,8);z=58;sp=16;ws=[q.tw(w[0],'Inter ExtraBold',z) for w in c['w']];tt=sum(ws)+sp*(len(ws)-1);p=Pad(int(tt)+80,104);p.rr(0,0,p.w,104,30,'#121216',.96);x=40
                for w,l in zip(c['w'],ws):p.tx(w[0],x,73,z,YL if w[2] else '#ffffff',1,'Inter ExtraBold');x+=l+sp
                return p.out()
            k=eo(pr(t,s0-.03,s0+.10));y=470 if t<2.42 else SEAM;return place(im,memo(('sc',i),f),540,y,.90+.10*k,a=.5+.5*k,sh=.35)
    return im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(P0,0),shot(P1,2.42,tr_whip,.30),shot(P2,5.80),shot(P3,8.28),shot(P4,10.78,tr_zoom,.32),shot(P5,12.46,tr_whip,.30),shot(P6,18.80),shot(P7,21.60),shot(P8,25.50,wl,.30),shot(P9,30.03,tr_zoom,.32),shot(P10,33.28,tr_whip,.30),shot(P11,37.72,wl,.30),shot(P12,40.10,tr_whip,.30)]
def over(im,t):return fbar(seam(im,t),t)
if __name__=='__main__':run('honest',D,SH,over)
