from kit import *
T,C,D=setup('game');EV=json.load(open(R0+'game/ev.json'));PU='#a06bff';EL='#8fe9ff';NV='#14123a'
A0,B0,C0=9.72,13.42,17.80;BOSS=17.85;G=lambda n,i:cv2.imread(f'{R0}game/g/{n}_{int(max(0,i)):04d}.jpg')
_g={}
def game(n,i,last):
    k=(n,int(cl(i,0,last)))
    if k not in _g:
        if len(_g)>6:_g.clear()
        _g[k]=G(*k)
    return _g[k].copy()
def spr(n):
    def f():q=cv2.imread(R0+f'game/{n}.png',-1);a=q[:,:,3:].astype(np.float32)/255;return np.dstack([(q[:,:,:3]*a).astype(np.uint8),q[:,:,3]])
    return memo(('spr',n),f)
FA=lambda:memo('fa',lambda:crop('a7',29.9,290,-110,(190,90,110)))
def bed(t,z=1.05,cy=.42,bl=0,k=1.05):
    b=memo(('bed',bl,k),lambda:(lambda q:cv2.GaussianBlur(q,(0,0),bl) if bl else q)(tint(bgi('night',1512,k),(70,26,40),.25)))
    return vign(dust(cam(b,z,.5,cy),t,(255,190,160),22,4,8),.30)
def mosq(im,t,x,y,s,rz=0,a=1.,bl=0):return place(im,spr('mos%d'%(int(t*30)%4)),x,y,s,rz=rz,a=a,sh=.25,blur=bl)
def swarm(im,t,n,sd,a0,x0=540,y0=560,rx=430,ry=330,front=False,t1=99):
    r=random.Random(sd)
    for i in range(n):
        p,q,u,v,w=(r.random() for _ in range(5));k=pr(t,a0+i*.06,a0+i*.06+.45)*(1-pr(t,t1,t1+.25))
        if k<=0:continue
        X=x0+rx*math.sin(t*(.9+1.1*p)+q*7)*(.45+.6*u)+30*math.sin(t*9+i);Y=y0+ry*math.cos(t*(.8+1.0*q)+p*7)*(.45+.6*v)+24*math.cos(t*11+i*2);im=mosq(im,t+i*.033,X,Y,(.26+.34*w)*(1.5 if front else 1)*back(k,1.5),16*math.sin(t*3+i))
    return im
def phone(n,i,last,w=470):
    return device(lambda p,W_,H_:p.img(game(n,i,last),0,(H_-W_*16/9)/2 if H_>W_*16/9 else 0,W_,W_*16/9),w,int(w*1.84))
def head(s1,s2,c2=RD):
    def f():p=Pad(940,210);p.rr(0,0,940,210,34,WH);V.rich(p,[[(s1,INK)],[(s2,c2)]],470,90,76,82);return p.out()
    return f
def P0(t):
    w=C['without'];im=bed(t,1.03+.06*pr(t,0,3.8));im=swarm(im,t,5,3,-1.,540,600,470,260)
    k=1-.06*pr(t,w-.1,w+.3);im=place(im,phone('A',20+t*30,124),540,600,.80*k,rz=-3+2*math.sin(t*1.5),ry=10*math.sin(t*1.2),rx=3,sh=.6,glow=(BGR(PU),.75),gr=60)
    if t>w:   # code that gets thrown away
        q=pp(t,w+.05,1.5);cr=pr(t,w+.85,w+1.15)
        def cod():
            p=Pad(700,330);p.rr(0,0,700,330,30,'#0f1222',.97);p.rr(0,0,700,330,30,None,1,PU,4,.8);[p.ci(44+i*40,44,12,c) for i,c in enumerate((RD,YL,GN))]
            for j,(x,ws) in enumerate(((50,(120,210,90)),(90,(200,150)),(90,(80,260,70)),(130,(170,120)),(50,(90,)))):
                for m,W_ in enumerate(ws):p.rr(x,92+j*46,W_,22,11,(PU,EL,'#ff7ad1','#ffcf5c')[(j+m)%4],.9);x+=W_+18
            return p.out()
        im=place(im,memo('cod',cod),540,640,q,rz=3,ry=(1-q)*50+6*math.sin(t*2),a=cl(q*2),sh=.6)
        if cr>0:b=Pad(760,400);b.ln([(40,60),(40+680*min(1,cr*2),60+280*min(1,cr*2))],40,RD);(b.ln([(720,60),(720-680*(cr*2-1),60+280*(cr*2-1))],40,RD) if cr>.5 else 0);im=place(im,b.out(),540,640,1,rz=3,sh=.4)
    im=put_m(im,'a0',t,wrap=.40,sh=.48);o=ez(pr(t,3.55,3.8))
    return place(im,memo('hd',head('Make a GAME','with ZERO code?')),540,150-o*380,1,rz=-.6*math.sin(t*1.3),sh=.5)
def P1(t):
    a,b,r,l=C['told'],C['bat'],C['room'],C['lot'];im=bed(t,1.06+.05*pr(t,3.8,9.7));im=swarm(im,t,6,8,3.5,540,700,500,430,t1=5.2)
    if t>a-.1:
        k=pp(t,a+.05,1.5)
        def chat():p=Pad(900,150);p.rr(0,0,900,150,46,'#ffffff');p.ln([(770,140),(850,186),(840,120)],0,'#fff',1,True,'#ffffff');p.tx('My prompt:',50,100,74,INK,1,'Inter Black');p.rr(560,40,290,70,35,PU);p.tx('NO CODE',705,90,46,WH,1,'Inter Black',.5);return p.out()
        im=place(im,memo('chat',chat),540,190,k,rz=-1,a=cl(k*2),sh=.5)
    def tile(im,x,y,k,draw,lab,rz):
        if k<=0:return im
        def f():p=Pad(400,500);p.rr(0,0,400,500,44,'#221c5c',.97);p.rr(0,0,400,500,44,None,1,EL,6,.9);draw(p);p.rr(0,400,400,100,40,EL);p.rr(0,400,400,50,0,EL);p.tx(lab,200,470,56,INK,1,'Inter Black',.5,370);return p.out()
        return place(im,memo(('tl',lab),f),x,y,.80*k,rz=rz+1.5*math.sin(t*2+x),ry=(1-k)*70,a=cl(k*2),sh=.5,glow=(BGR(EL),.35))
    def dr(p):
        R_=cv2.resize(cv2.imread(R0+'game/room.png')[0:1400],(400,519))[0:400];p.img(R_,0,0,400,400,44)
    im=tile(im,196,590,pp(t,b),lambda p:p.img(cv2.resize(spr('bat'),(290,380)),55,8),'1 BAT',-3);im=tile(im,540,590,pp(t,r),dr,'1 DARK ROOM',0)
    im=tile(im,884,590,pp(t,l),lambda p:[p.img(cv2.resize(spr('mos0'),(s,s)),x,y) for x,y,s in((10,10,190),(200,40,180),(90,190,210))],'A LOT',3)
    im=swarm(im,t,10,12,l+.35,540,560,520,420);return put_m(im,'a1',t,wrap=.40,sh=.48)
def flashin(im,t,t0,d=.22,a=.6):return cv2.addWeighted(im,1,np.full_like(im,255),a*(1-pr(t,t0,t0+d)),0) if t0<=t<t0+d else im
def cap_scrim(im,a=.55):   # quiet band behind the caption
    g=np.exp(-((np.arange(H)-965)/80.)**2)[:,None,None]*a;return (im*(1-g)).astype(np.uint8)
def P2(t):
    i=(t-A0)*30;im=cam(game('A',i,124),1.0+.03*pr(t,9.7,13.45),.5,.3);im=cap_scrim(im,.35);im=put_m(im,'a2',t,wrap=.42,sh=.42);w=C['works'];im=big(im,'IT WORKS!',330,190,pr(t,w+.1,w+.3)*(1-pr(t,12.4,12.55)),INK,YL,-3);return flashin(im,t,9.75)
def P3(t):
    i=(t-B0)*30;im=cam(game('B',i,144),1.02+.03*pr(t,13.4,17.9),.5,.3);im=cap_scrim(im,.35);f,b=C['faster'],C['boss'];im=put_m(im,'a3',t,wrap=.42,sh=.42)
    for s,a,c,y in(('+ FASTER',f+.15,EL,300),('+ BOSS',b+.25,'#ff5d6e',455)):im=big(im,s,y,118,pr(t,a,a+.2),INK,c,-3)
    return im
def P4(t):
    i=(t-C0)*30;im=cam(game('C',i,129),1.06-.05*pr(t,17.8,19.0),.5,.3);h=C['huge'];d=BOSS+3.15
    im=put_m(im,'a4',t,wrap=.42,sh=.42);im=shake(im,t,17.9,26,.9);im=shake(im,t,C0+3.2,34,.6);im=big(im,"HE'S HUGE!",765,132,pr(t,h,h+.2)*(1-pr(t,19.35,19.5)),WH,RD,-3)
    if t>C0+3.2:im=flashin(im,t,C0+3.2,.25,.7);im=confetti(im,t,C0+3.2,[BGR(YL),BGR(EL),BGR('#ff7ad1'),(255,255,255)],80,4,540,620)
    return im
def P5(t):
    l,z,o,dn=C['lines'],C['zero'],C['phone'],C['down'];im=bed(t,1.08+.05*pr(t,21.4,25.4),.42,9,.85)
    if t<C['opens']-.1:
        k=pp(t,21.5,1.4)
        def f():return cd(860,520,lambda p:(p.rr(0,0,860,520,50,None,1,PU,8),p.tx('LINES OF CODE',430,110,78,INK,1,'Inter Black',.5,780),p.tx('I WROTE',430,190,64,'#7a7f92',1,'Inter Black',.5)),r=50)
        im=place(im,memo('loc',f),540,520,k,ry=(1-k)*60+4*math.sin(t*1.5),a=cl(k*2),sh=.5,glow=(BGR(PU),.6))
        if t<z:n=random.Random(int(t*20)).randrange(100,999);im=place(im,memo(('n',n),lambda:(lambda p:(p.tx(str(n),300,210,230,'#c9ccd8',1,'Inter Black',.5),p.out())[1])(Pad(600,260))),540,655,1,sh=0)
        else:im=word3d(im,'0','gold',540,655,250,drop(t,z-.05,.04,420,.4),sw=((t-z-.3)%1.4)/.9,glow=(BGR(YL),.4));im=burst(im,540,655,t,z+.12,BGR(YL),460,22,.5)
    else:
        for j,(x,y,s,rz) in enumerate(((215,600,.60,-7),(865,600,.60,7),(540,560,.80,0))):
            k=pp(t,C['opens']+.05+.13*j,1.5)
            if k>0:im=place(im,phone(('B','C','A')[j],(t-23)*30+30,(144,129,124)[j]),x,y+(1-k)*500,s,rz=rz,ry=-rz*2+5*math.sin(t*1.6+j),a=cl(k*2),sh=.6,glow=(BGR((EL,'#ff5d6e',PU)[j]),.6),gr=46)
        im=big(im,'NO DOWNLOAD',170,120,pr(t,dn,dn+.2),INK,YL,-2)
    return put_m(im,'a5',t,wrap=.38,sh=.45)
def P6(t):
    im=bed(t,1.10+.04*pr(t,25.3,29.3),.42,11,.8);w,e=C['want'],C['exact'];o=1-pr(t,C['comment']-.2,C['comment']-.05)
    k=pp(t,w+.05)*o
    if k>0:im=place(im,phone('A',(t-25)*30+40,124),300,560,.72*k,rz=-5,ry=8,a=cl(k*2),sh=.6,glow=(BGR(PU),.6))
    k=pp(t,e+.02)*o
    if k>0:im=place(im,memo('ew',lambda:cd(430,560,lambda p:(p.rr(0,0,430,110,36,PU),p.rr(0,60,430,50,0,PU),p.tx('MY PROMPT',215,76,56,WH,1,'Inter Black',.5,380),[p.rr(44,160+j*58,(340,300,330,240,320,180)[j],26,13,'#d5d8e4') for j in range(6)]))),800,560,k,rz=5,a=cl(k*2),sh=.5)
    im=cta(im,t,C,'GAME','gold','#7a3cff',btn='#2c1466',y=570,hh=215);im=swarm(im,t,3,21,C['kw']-.3,540,235,560,95,t1=C['follow']-.5);return put_m(im,'a6',t,wrap=.38,sh=.42)
def P7(t):
    im=bed(t,1.10+.04*pr(t,29.3,31.9),.42,11,.8);b=C['beat'];im=follow2(im,t,C,D,'#7a3cff','Useful AI, made simple',y=600,face=FA()) if t<b else im
    if t>b-.05:
        k=pp(t,b,1.5)
        def f():return cd(820,520,lambda p:(p.rr(0,0,820,520,50,None,1,YL,10),p.tx('MY SCORE',410,110,76,'#7a7f92',1,'Inter Black',.5),p.tx('126',410,330,250,INK,1,'Inter Black',.5),p.rr(110,390,600,92,46,RD),p.tx('BEAT THIS',410,458,62,WH,1,'Inter Black',.5)),r=50)
        im=place(im,memo('sc',f),540,580,k,rz=-2+1.5*math.sin(t*3),ry=(1-k)*60,a=cl(k*2),sh=.55,glow=(BGR(YL),.6));im=burst(im,540,580,t,b+.1,BGR(YL),560,24,.5);im=confetti(im,t,b+.1,[BGR(YL),BGR(EL),BGR(PU)],60,7,540,560)
    im=put_m(im,'a7',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:972 if t<25.35 else 1068
def over(im,t):return bar(B.caps(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
SH=[shot(P0,0),shot(P1,3.80,tr_whip,.28),shot(P2,9.75,tr_zoom,.16),shot(P3,13.45,tr_whip,.24),shot(P4,17.85,tr_zoom,.14),shot(P5,21.45,wl,.28),shot(P6,25.35,tr_whip,.26),shot(P7,29.30,wl,.26)]
if __name__=='__main__':run('game',D,SH,over)
