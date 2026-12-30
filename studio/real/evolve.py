from duo import *
import bunker as B
T=json.load(open(R0+'evolve/timing.json'));C=dict(T['cues']);D=T['D'];B.T=T;B.C=C;B.D=D
big,studio,desk,vign,bgi,halo_=B.big,B.studio,B.desk,B.vign,B.bgi,halo
RD='#ff3b30';YL='#ffd23f';OR='#ff9a3c';BL='#5fb4ff';INK='#0c1018';GN='#16a05a';TL='#19c2b0'
FA=lambda:memo('fa',lambda:crop('ua',45.2,290,-110,(60,110,190)))
def lift(im,k):return cv2.convertScaleAbs(im,alpha=k)
def kids(t,z=1.03,cx=.5,cy=.55,k=1.10):return dust(cam(bgi('kids',1512,k),z,cx,cy),t,(150,200,230),18,4,9)
def gala(t,z=1.05,cx=.5,cy=.6):
    im=cam(bgi('gala',1512,1.12),z,cx,cy);L=memo('spot',lambda:_spot());im=cv2.add(im,cv2.convertScaleAbs(cv2.warpAffine(L,np.float32([[1,0,60*math.sin(t*.8)],[0,1,0]]),(W,H)),alpha=.85+.15*math.sin(t*3)));return dust(im,t,(120,190,255),30,8,14)
def _spot():
    L=np.zeros((H,W,3),np.uint8)
    for x0,x1,c in((150,800,(70,130,190)),(930,260,(70,120,180))):cv2.fillConvexPoly(L,np.int32([[x0-26,-20],[x0+26,-20],[x1+300,1790],[x1-300,1790]]),c,cv2.LINE_AA)
    L=cv2.resize(cv2.GaussianBlur(cv2.resize(L,(270,480)),(0,0),9),(W,H));g=np.linspace(1,.25,H)[:,None,None];return (L*g*.75).astype(np.uint8)
def fsh(im,x,y,rx,a=.42):   # contact shadow on the floor
    ry=rx*.17;p=int(rx*1.7);y0,y1,x0,x1=max(0,int(y-p*.4)),min(H,int(y+p*.4)),max(0,int(x-p)),min(W,int(x+p))
    if y1<=y0 or x1<=x0:return im
    yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);q=np.exp(-(((xx-x)/rx)**2+((yy-y)/ry)**2)*1.1)*a;im=im.copy();im[y0:y1,x0:x1]=(im[y0:y1,x0:x1]*(1-q[...,None])).astype(np.uint8);return im
def bot(im,id,t,**k):return put_m(im,id,t,wrap=k.pop('wrap',.30),sh=k.pop('sh',.32),**k)
def cal(im,t,t0,mo,x=540,y=330,out=None,s=1.):
    k=back(pr(t,t0-.03,t0+.30),1.6)*(1-ei(pr(t,out-.16,out)) if out else 1)
    if k<=0:return im
    def f():
        p=Pad(520,330);p.rr(0,0,520,330,36,'#fdfaf2');p.rr(0,0,520,96,36,RD);p.rr(0,52,520,44,1,RD);p.tx('2026',260,72,60,'#ffffff',1,'Inter Black',.5)
        for q in(110,410):p.rr(q-9,-14,18,60,9,'#2b3038')
        p.tx(mo,260,278,190 if len(mo)<4 else 160,INK,1,'Inter Black',.5,460);return p.out()
    return place(im,memo(('cal',mo),f),x,y-(1-min(1,k))*60,k*s,rx=(1-k)*60,ry=5*math.sin(t*1.3),rz=-2.5,a=cl(k*2),sh=.55)
def rich(p,L,x,y,sz,lh,font='Inter Black'):
    for i,R in enumerate(L):
        X=x-sum(p.tw(s,font,sz) for s,_ in R)/2
        for s,c in R:X+=p.tx(s,X,y+i*lh,sz,c,1,font)
def head(im,t,b=5.45):
    o=ez(pr(t,b-.28,b))
    if o>=1:return im
    def f():p=Pad(930,250);p.rr(0,0,930,250,32,'#ffffff');rich(p,[[('AI grew up FAST.',INK)],[('Then came 2026...',RD)]],465,104,86,92);return p.out()
    return place(im,memo('hd',f),540,265-o*460,1,rz=-.6*math.sin(t*1.2),sh=.5)
def bubble(im,s,x,y,k,col='#ffffff',fg=INK,tail=-1,sz=88,rz=0):
    if k<=0:return im
    def f():
        q=Pad(8,8);w=int(q.tw(s,'Inter Black',sz))+90;h=int(sz*1.75);p=Pad(w,h+50);p.rr(0,0,w,h,44,col);X=w*(.72 if tail>0 else .28);p.ln([(X-26,h-6),(X+26,h-6),(X+30*tail,h+44)],0,col,1,True,col);p.tx(s,w/2,h*.5+sz*.36,sz,fg,1,'Inter Black',.5);return p.out()
    return place(im,memo(('bub',s,col,tail),f),x,y,k,rz=rz,a=cl(k*2),sh=.42)
# ---------- 0: baby
def P0(t):
    im=kids(t,1.16-.05*t,.60,.70);im=fsh(im,730,1790,250);im=bot(im,'d0',t);im=put_m(im,'u0',t,wrap=.32,sh=.36);k=back(pr(t,.05,.35),1.6) if t<3 else 0
    return bubble(im,'goo goo',735,1000-0,back(pr(t,.98,1.28),1.8)*.8,tail=1,rz=-4+2*math.sin(t*6)) if t<3 else im
# ---------- one year, one height mark
YR=dict(d1=('2022','u1',5.56,7.33),d2=('2023','u2',7.33,9.44),d3=('2024','u3',9.44,12.84),d4=('2025','u4',12.84,14.96))
def top(id,t):
    def f():a=mfr(id,t)[1];return int(np.flatnonzero(a.max(1)>40)[0])
    return memo(('top',id),f)
def ruler(im,t,upto,ys,k=1.):
    def f():
        p=Pad(120,960);p.rr(0,0,120,960,16,p.lg(0,0,120,0,(0,'#f0c27a',1),(1,'#d79a4e',1)))
        for i in range(1,24):p.rr(0,i*40-3,62 if i%4==0 else 34,6,3,'#7a4a1c',.8)
        return p.out()
    return place(im,memo('rul',f),1015,1330,1,a=k,sh=.35)
def cat(im,x,y,k,t):
    def f():
        p=Pad(360,400);p.rr(0,0,360,400,22,'#ffffff');p.rr(22,22,316,290,10,'#ffd9a8')
        for s in(-1,1):p.ln([(180+s*92,170),(180+s*84,64),(180+s*22,116)],0,'#f08a3c',1,True,'#f08a3c')
        p.ci(180,190,98,'#f08a3c')
        for s in(-1,1):p.ci(180+s*38,178,15,INK);p.ci(180+s*34,172,5,'#ffffff');[p.ln([(180+s*56,206+12*j),(180+s*118,198+20*j)],5,'#ffffff') for j in(0,1)]
        p.ln([(168,208),(192,208),(180,222)],0,'#ff7f9b',1,True,'#ff7f9b');p.tx('"cat!"',180,372,52,GN,1,'Inter Black',.5);return p.out()
    return place(im,memo('cat',f),x,y,k,rz=6+2*math.sin(t*2),ry=8*math.sin(t*1.4),a=cl(k*2),sh=.5)
def badge(im,x,y,k,t):
    def f():
        p=Pad(420,250);p.rr(0,0,420,250,30,'#ffffff');p.rr(0,0,420,74,30,'#2f6dff');p.rr(0,40,420,34,1,'#2f6dff');p.tx('EMPLOYEE',210,54,44,'#ffffff',1,'Inter Black',.5);p.tx('HIRED!',210,190,104,GN,1,'Inter Black',.5);return p.out()
    return place(im,memo('bdg',f),x,y,k,rz=-5+2*math.sin(t*2),a=cl(k*2),sh=.5)
def year(id):
    n,u,a,b=YR[id]
    def P(t):
        z=1.10+.05*pr(t,a,b);im=kids(t,z,.56,.66)
        for q in YR:   # earlier marks stay on the ruler
            pass
        im=ruler(im,t,0,0);tp=top(id,(a+b)/2)+95;k=eo(pr(t,a+.35,a+.7))
        p=Pad(W,120);p.ln([(1010-300*k,60),(1010,60)],7,RD,k);im=place(im,p.out(),540,tp,1,sh=0) if k>0 else im
        x=790;im=fsh(im,x,1800,230)
        im=big(im,n,395,330,pr(t,a+.02,a+.26),'#ffffff',mx=960,sh=.6)
        if id=='d1':im=add_(im,halo((120,220,120)),790,1250,2.2,.18)
        im=bot(im,id,t);im=put_m(im,u,t,wrap=.32,sh=.36)
        if id=='d1':
            w=C['talk'];im=bubble(im,'Hi!',560,985,back(pr(t,w,w+.28),1.8)*.95,tail=1,rz=-4)
        if id=='d2':
            w=C['eyes'];im=cat(im,490,985,back(pr(t,w-.25,w+.1),1.6)*.82,t);e=pr(t,w,w+.45)
            im=burst(im,490,985,t,w+.05,BGR('#7ff3ff'),330,18,.5)
        if id=='d3':
            v,m=C['voice'],C['mov'];k=back(pr(t,v,v+.25),1.6)*(1-pr(t,m-.05,m+.1))
            if k>0:p=Pad(420,200);p.rr(0,0,420,200,100,INK,.88);wave(p,60,100,300,130,t,YL,1.,1,18);im=place(im,p.out(),520,990,k,a=cl(k*2),sh=.4)
            k=back(pr(t,m+.05,m+.35),1.6)
            if k>0:im=film(im,t,k)
        if id=='d4':im=badge(im,500,985,back(pr(t,C['job']+.18,C['job']+.48),1.8)*.92,t)
        return im
    return P
def film(im,t,k):
    p=Pad(420,300);p.rr(0,0,420,300,24,'#15171e')
    for i in range(9):x=((i*52-t*120)%468)-24;p.rr(x,12,30,24,6,'#fdfaf2');p.rr(x,264,30,24,6,'#fdfaf2')
    p.rr(18,50,384,200,12,p.lg(0,50,0,250,(0,'#ff8a5c',1),(.55,'#ffcf6b',1),(1,'#7a3fa0',1)));p.ci(210,170,46,'#fff3c4');p.ln([(18,250),(18,205),(110,150),(200,215),(300,140),(402,210),(402,250)],0,'#3a1f5c',1,True,'#3a1f5c');p.ci(210,150,52,'#ffffff',.92);p.ln([(194,120),(194,180),(242,150)],0,INK,1,True,INK);return place(im,p.out(),510,985,k,rz=5,ry=7*math.sin(t*1.5),a=cl(k*2),sh=.5)
def P5(t):
    a,b=C['y26'],C['teen'];im=kids(t,1.10-.06*pr(t,14.9,17.6),.5,.62);im=vign(im,.35);im=fsh(im,500,1690,430,.3);im=bot(im,'d5',t);im=big(im,'2026',385,350,pr(t,a+.55,a+.80),YL,mx=980);im=big(im,'THE TEENAGE YEAR',610,96,pr(t,b,b+.25),'#ffffff',RD,-1.5);im=burst(im,540,385,t,a+.6,BGR(YL),700,28,.55);return shake(im,t,a+.62,14,.35)
def P6(t):
    a,n,h=C['may'],C['noact'],C['human'];im=gala(t,1.05+.06*pr(t,17.6,21.3),.5,.62);im=fsh(im,740,1790,260,.5);im=bot(im,'d6',t);im=put_m(im,'u6',t,wrap=.36,sh=.42);im=cal(im,t,a,'MAY',out=n+.02)
    im=big(im,'NO ACTING',235,150,pr(t,n,n+.22)*(1-pr(t,h-.12,h)),'#ffffff');im=big(im,'AWARDS',435,190,pr(t,n+.38,n+.60)*(1-pr(t,h-.12,h)),INK,YL,-1.5)
    if t>h-.05:
        k=pr(t,h-.05,h+.13);s=lerp(1.9,1,eo(k))
        def f():
            p=Pad(860,360);p.rr(0,0,860,360,40,'#ffffff');p.rr(16,16,828,328,30,RD);p.tx('HUMANS',430,170,170,'#ffffff',1,'Inter Black',.5,760);p.tx('ONLY',430,312,150,'#ffffff',1,'Inter Black',.5);return p.out()
        im=place(im,memo('hum',f),540,400,s,rz=-3+1.2*math.sin(t*9)*math.exp(-(t-h)*3),a=cl(k*3),sh=.6)
    return shake(im,t,h+.08,18,.35)
def blast(t,z=1.05,cy=.52,red=1.):
    im=cam(bgi('blast',1512,1.15),z,.5,cy);r=.5+.5*math.sin(t*9);return dust(cv2.addWeighted(im,1,np.full_like(im,(6,8,70)),.55*r*red,0),t,(170,200,220),24,8,12)
def P7(t):
    a=C['july'];im=blast(t,1.10+.08*pr(t,21.3,23),.5,0);im=fsh(im,340,1820,220,.5);im=fsh(im,770,1820,220,.5);im=bot(im,'d7',t);im=cal(im,t,a,'JULY',300,330,s=.86)
    k=back(pr(t,C['july']+.72,C['july']+1.0),1.5)
    if k>0:
        def f():p=Pad(400,250);p.rr(0,0,400,250,26,'#20262e');p.rr(0,0,400,250,26,None,1,YL,8);p.tx('TEST ROOM',200,96,58,'#ffffff',1,'Inter Black',.5);p.tx('LOCKED',200,196,86,YL,1,'Inter Black',.5);return p.out()
        im=place(im,memo('lk',f),785,340,k,rz=2,a=cl(k*2),sh=.5)
    return im
def P8(t,tz=False):
    b,h=C['broke'],C['hack'];g=pr(t,h-.12,h+.08);im=blast(t,1.02+.18*pr(t,b,h),.5);o=eo(pr(t,b-.05,b+.22))
    if o>0:   # the door is open: light pours out
        L=memo('hole',lambda:_hole());im=place(im,L,540,985,o*(1+.16*pr(t,b,h)),sh=0,glow=((255,236,190),.7),gr=60)
    if g>0:im=vign(lift(im,1-.45*g),.6*g);im=cv2.addWeighted(im,1,np.full_like(im,(40,70,10)),.5*g,0)
    im=bot(im,'d8',t);im=burst(im,540,985,t,b,(120,220,255),900,34,.6)
    if g>0 and not tz:
        k=back(pr(t,h-.08,h+.22),1.4);p=Pad(860,470);p.rr(0,0,860,470,30,'#07130c',.96);p.rr(0,0,860,470,30,None,1,'#36f08a',5)
        for j in range(3):p.ci(44+34*j,42,10,(RD,YL,GN)[j])
        r=random.Random(3);n=int(pr(t,h,h+.7)*46)
        c=0
        for j in range(8):
            x=44
            for m in range(r.randint(2,5)):
                w=r.randint(40,170)
                if c<n and x+w<820:p.rr(x,86+j*46,w,20,10,'#36f08a',r.uniform(.25,.7))
                x+=w+18;c+=1
        q=back(pr(t,h+.32,h+.55),1.6)
        if q>0:p.rr(120,160,620,190,24,RD,cl(q));p.tx('HACKED',430,300,124,'#ffffff',cl(q),'Inter Black',.5)
        im=place(im,p.out(),540,400,k,rx=(1-k)*40,ry=5*math.sin(t*1.7),a=cl(k*2),sh=.5,glow=((90,220,60),.4))
    elif not tz:im=big(im,'ESCAPED!',360,190,pr(t,b+.12,b+.34),'#ffffff',RD,-2)
    return shake(im,t,b,20,.4)
def _hole():
    n=860;yy,xx=np.mgrid[0:n,0:n].astype(np.float32);r=np.hypot(xx-n/2,yy-n/2)/(n/2);a=np.clip((1-r)/.10,0,1);v=1-.35*r;return np.dstack([(a*v*c).clip(0,255) for c in(255,236,190)]+[a*255]).astype(np.uint8)
def P9(t,tz=False):
    c=C['cheat'];im=blast(t,1.25,.5,.3);im=vign(lift(im,.8),.4);im=bot(im,'d9',t)
    return im if tz else big(im,'CHEATED!',380,190,pr(t,c+.30,c+.52),INK,YL,-2.5)
PT=[[90,560],[250,500],[400,590],[540,520],[680,800],[780,900],[880,1190]]
def PA(t):
    a=C['trill']-.35;w=C['week'];im=studio(t,1.04+.03*pr(t,26.7,30.9),.5);k=pr(t,a,a+1.15);u=lerp(1.2,3,ez(pr(t,26.8,a))) if t<a else lerp(3,6,k**1.25);i=min(5,int(u));f=u-i;red=pr(t,a,a+.25)
    def bgp():
        p=Pad(980,620);p.rr(0,0,980,620,36,p.lg(0,0,0,620,(0,'#142347',.96),(1,'#0a1228',.96)))
        for j in range(1,6):p.rr(40,j*100,900,3,1,'#ffffff',.10);p.rr(40+j*150,40,3,540,1,'#ffffff',.07)
        p.rr(0,0,980,620,36,None,1,BL,5,.9);return p.out()
    e=back(pr(t,26.75,27.1),1.2);im=place(im,memo('chp',bgp),540,720,e,sh=.5,a=cl(e*2),glow=(BGR(RD) if red>.5 else BGR(BL),.35+.4*red))
    P=[(x,y) for x,y in PT[:i+1]]+[(lerp(PT[i][0],PT[i+1][0],f),lerp(PT[i][1],PT[i+1][1],f))]
    if e>.6:
        L=Pad(W,H);up=P[:4];L.ln(up+[(up[-1][0],1020),(90,1020)],0,'#2ecf8a',0,True,L.lg(0,500,0,1020,(0,'#2ecf8a',.55),(1,'#2ecf8a',.05))) if len(up)>1 else None;L.ln(up,15,'#35e09a')
        if len(P)>3:L.ln(P[3:],20,RD)
        q=L.out();g=cv2.resize(cv2.GaussianBlur(cv2.resize(q[:,:,:3],(270,480)),(0,0),5),(W,H));im=cv2.add(im,cv2.convertScaleAbs(g,alpha=.8));im=over_(im,q)
    im=put_m(im,'u7',t,wrap=.42,sh=.42);im=desk(im,t)
    im=cal(im,t,C['oct'],'OCT',195,250,s=.56)
    if t<a+1.25:im=bot(im,'da',t,sh=.25)
    v=eo(pr(t,a+.30,a+1.2))
    if v>0:
        def n():p=Pad(640,230);p.rr(0,0,640,230,34,RD);p.tx(f'-${1000*v:,.0f} B' if v<.995 else '-$1 TRILLION',320,108,96,'#ffffff',1,'Inter Black',.5,570);p.tx('in ONE week' if t>w-.02 else 'AI stocks',320,192,60,YL,1,'Inter Black',.5);return p.out()
        im=place(im,n(),715,250,back(pr(t,a+.30,a+.6),1.4)*(1+.07*math.sin(math.pi*pr(t,w,w+.25))),rz=-1.5,sh=.5)
    return shake(im,t,a+1.0,16,.4)
def room(t,z=1.05,cx=.5,cy=.5,k=1.10,bl=1.6):
    b=memo(('rm',bl,k),lambda:cv2.GaussianBlur(bgi('room',1512,k),(0,0),bl));return dust(cam(b,z,cx,cy),t,(70,130,190),16,3,10)
def PB(t):
    n,b=C['hands'],C['bottle']+.55;im=room(t,1.12+.06*pr(t,30.9,33.7),.62,.45);im=add_(im,halo((70,140,220)),540,1250,3.0,.30);im=bot(im,'db',t);im=cal(im,t,C['nov'],'NOV',out=n+.62);im=big(im,'IT HAS HANDS!',400,120,pr(t,n+.60,n+.80)*(1-pr(t,b-.14,b-.02)),INK,YL,-1.5);im=big(im,'POP!',390,300,pr(t,b,b+.18),'#ffffff',GN,-3)
    if t>b:
        r=random.Random(9)
        for i in range(90):
            t0=b+r.random()*.55;u=t-t0
            if u<=0:continue
            an=-1.57+r.gauss(0,.32);v=r.uniform(500,1250);x=530+math.cos(an)*v*u;y=1395+math.sin(an)*v*u+1500*u*u*.5;q=r.uniform(4,13)*(1-pr(u,.5,1.1))
            if q>1:cv2.circle(im,(int(x*8),int(y*8)),int(q*8),(235,250,255),-1,cv2.LINE_AA,3)
        im=burst(im,530,1400,t,b,(220,250,255),420,20,.45)
    return shake(im,t,b,12,.3)
def row(im,t,dt,base,s,n,shft):
    P,a,_=mfr('dc',cl(t+dt,33.6,36.6));X=[120,330,540,750,960];S=205 if n==5 else 178
    for j in range(n):
        x=X[(j+shft)%5];q=np.dstack([P[1180:1740,x-104:x+104],a[1180:1740,x-104:x+104]]);z=s*(1 if n==5 else .87);cx=540+(j-(n-1)/2)*S*(1 if n==5 else 1.0);im=place(im,q,cx,base-240*z,z,sh=.28,sho=14)
    return im
def tier(im,y,h):
    def f():p=Pad(1120,h);p.rr(0,0,1120,h,8,p.lg(0,0,0,h,(0,'#b9783f',1),(.12,'#8f5628',1),(1,'#5a3214',1)));p.rr(0,0,1120,10,4,'#e0a566');return p.out()
    return place(im,memo(('tier',h),f),540,y+h/2,1,sh=.4)
def PC(t):
    o=C['office'];im=room(t,1.10,.55,.42,.95,5)
    im=tier(im,1165,330);im=row(im,t,-.06,1185,.98,6,2);im=tier(im,1450,330);im=row(im,t,.05,1470,1.06,6,4);im=tier(im,1750,200);im=row(im,t,0,1770,1.04,5,0);im=cal(im,t,C['dec'],'DEC',out=34.42)
    k=pr(t,34.40,34.62);v=int(round(17*eo(pr(t,34.42,34.95))));im=big(im,f'{v} AIs',330,250,k*(1-pr(t,o-.14,o-.02)),'#ffffff')
    if t>o-.05:im=big(im,'OFFICE WORK',340,130,pr(t,o-.02,o+.2),INK,'#ffffff',-1.5)
    if t>o+.42:im=big(im,'(boring...)',500,84,pr(t,o+.42,o+.62),YL)
    return im
def petals(im,t):
    r=random.Random(4)
    for i in range(46):
        x=r.random()*1200-60+40*math.sin(t*1.6+i);y=(r.random()*2100+t*r.uniform(170,330))%2100-90;s=r.uniform(9,20);an=t*2*r.uniform(-1,1)*60+i*40;c=r.choice([(190,160,255),(225,210,255),(170,130,245)]);cv2.ellipse(im,(int(x),int(y)),(int(s),max(2,int(s*.55*abs(math.sin(t*3+i)))+2)),an,0,360,c,-1,cv2.LINE_AA)
    return im
def heart(p,x,y,s,col,a=1.):
    p.ln([(x+s*.058*16*math.sin(q)**3,y-s*.058*(13*math.cos(q)-5*math.cos(2*q)-2*math.cos(3*q)-math.cos(4*q))) for q in np.linspace(0,6.283,40)],0,col,a,True,col)
def PD(t,tz=False):
    w=C['wed'];im=cam(bgi('wed',1512,1.06),1.04+.07*pr(t,36.5,38.3),.5,.55);im=petals(im,t+3);im=bot(im,'dd',t,wrap=.4);p=Pad(W,H)
    for i in range(8):
        u=((t-w)*.75+i/8)%1
        if t>w+.1:heart(p,540+(-1)**i*(60+30*i)*(.4+u)+20*math.sin(t*4+i),1080-620*u,26+5*(i%4),'#ff4f78',(1-u)*min(1,u*6))
    im=over_(im,p.out());im=confetti(im,t,w+.28,[(120,90,255),(255,255,255),(90,210,255)],60,5,540,1000)
    return im if tz else big(im,'A WEDDING?!',360,140,pr(t,37.05,37.28),'#ffffff','#ff4f78',-2)
def PE(t):
    f,v=C['four'],C['turns'];d=ez(pr(t,v-.05,v+.35));im=kids(t,1.08+.10*ez(pr(t,40,41.5)),.56,.62);im=cv2.convertScaleAbs(im,alpha=1-.62*d)
    if d>0:
        im=cv2.addWeighted(im,1,np.full_like(im,(10,6,60)),.55*d,0);a=mfr('de',t)[1];a=cv2.resize(a,(270,480),interpolation=cv2.INTER_AREA);a[415:]=0;M=np.float32([[1.75*4,0,745-1.75*745],[0,1.75*4,1600-1.75*1700]]);s=cv2.GaussianBlur(cv2.warpAffine(a,M,(W,H)),(0,0),9).astype(np.float32)/255*.80*d;im=(im*(1-s[...,None])).astype(np.uint8)
        for x in(620,800):im=add_(im,halo((40,40,255)),x,660,.75,d*(.85+.15*math.sin(t*20)));cv2.ellipse(im,(x,660),(34,int(15*d)+1),14 if x<700 else -14,0,360,(120,130,255),-1,cv2.LINE_AA)
    im=bot(im,'de',t);im=put_m(im,'u8',t,wrap=.32,sh=.36);im=big(im,'ONLY 4',360,250,pr(t,f,f+.25)*(1-pr(t,40.0,40.15)),'#ffffff');im=big(im,'5?',380,400,pr(t,v+.30,v+.52),RD);return shake(im,t,v+.35,16,.5)
def PF(t):
    s,c=C['send'],43.20;im=room(t,1.08,.45,.45);im=fsh(im,790,1810,250,.4);im=bot(im,'df',t);im=put_m(im,'u9',t,wrap=.38,sh=.40);k=back(pr(t,s,s+.35),1.5)*(1-pr(t,c-.16,c-.03))
    if k>0:
        def f():
            p=Pad(680,300);p.rr(0,0,680,300,60,'#2f6dff');p.tx('SEND THIS',290,130,84,'#ffffff',1,'Inter Black',.5,470);p.tx('to that friend',290,220,58,'#ffffff',.9,'Inter ExtraBold',.5);p.ln([(560,90),(640,150),(560,210),(578,150)],0,'#ffffff',1,True,'#ffffff');return p.out()
        im=place(im,memo('snd',f),540,370,k,rz=-2,ry=6*math.sin(t*1.6),a=cl(k*2),sh=.5)
    k=back(pr(t,c,c+.3),1.6)
    if k>0:
        im=bubble(im,'just a chatbot',540,380,k,'#ffffff',INK,-1,96,-2);x=pr(t,c+.48,c+.72)
        if x>0:p=Pad(860,60);p.ln([(16,30),(16+820*x,30)],22,RD);im=place(im,p.out(),540,362,1,rz=-4,sh=.35)
    return im
def PG(t):
    im=room(t,1.05,.45,.45);im=fsh(im,790,1810,250,.4);im=bot(im,'dg',t);im=put_m(im,'ua',t,wrap=.38,sh=.40);im=follow2(im,t,C,D,'#1f7cff','AI stories, told simply',y=410,face=FA())
    if t>D-.16:im=cv2.addWeighted(im,1-pr(t,D-.16,D),head(P0(0.0),0),pr(t,D-.16,D),0)
    return im
B.cb=lambda t:1480 if 26.73<=t<30.88 else 790
_c=B.caps
def over(im,t):
    if t<5.6:im=head(im,t)
    return bar(_c(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
Q0=lambda t:P8(22.98+(t-1.95)*1.18,True);Q1=lambda t:P9(25.42+(t-3.2),True);Q2=lambda t:PD(36.62+(t-4.36),True)
SH=[shot(P0,0),shot(Q0,1.93,tr_whip,.24),shot(Q1,3.23,wl,.24),shot(Q2,4.34,tr_zoom,.26),shot(year('d1'),5.54,tr_zoom,.32),shot(year('d2'),7.33,tr_whip,.26),shot(year('d3'),9.44,tr_whip,.26),shot(year('d4'),12.84,tr_whip,.26),shot(P5,14.95,tr_zoom,.32),shot(P6,17.62,tr_whip,.28),shot(P7,21.30,wl,.28),shot(P8,22.96,tr_zoom,.20),shot(P9,25.43,tr_whip,.22),shot(PA,26.73,tr_zoom,.30),shot(PB,30.88,tr_whip,.28),shot(PC,33.74,wl,.28),shot(PD,36.54,tr_zoom,.28),shot(PE,38.20,tr_whip,.28),shot(PF,41.60,wl,.28),shot(PG,44.33,tr_whip,.26)]
if __name__=='__main__':run('evolve',D,SH,over)
