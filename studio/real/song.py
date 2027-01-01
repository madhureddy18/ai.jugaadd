from kit import *
T,C,D=setup('song');TN=json.load(open(R0+'song/tunes.json'));EV=TN['ev'];LOSS=json.load(open('/home/claude/lab/loss.json'))
M1,M2,M3=9.42,16.10,23.02;PH='#7dffb0';PD_='#1f6b47';AM='#ffb84a';CY='#57e0ff'
SCR=(145,312,790,570)   # x,y,w,h of the glass in the set picture
FA=lambda:memo('fa',lambda:crop('tb',41.3,290,-110,(70,110,190)))
MO_='JetBrains Mono'
def room(t,screen,z=1.03,cx=.5,cy=.40,k=1.06,dim=0.,glow=.5,keys=None,col=(140,230,120)):
    im=cam(bgi('music',1512,k),1.0,.5,.5).copy()
    if dim:im=lift(im,1-dim)
    x,y,w,h=SCR;im=add_(im,halo(col),540,600,4.2,.16*glow)
    if keys:im=keysoff(im,keys)
    s=crt(screen,t);R=im[y:y+h,x:x+w].astype(np.float32);M=memo('scm',_scm);im[y:y+h,x:x+w]=np.clip(R*(1-.86*M)+s.astype(np.float32)*M,0,255).astype(np.uint8)
    im=cam(im,z,cx,cy);return vign(im,.28)
def _scm():
    w,h=SCR[2:];m=np.zeros((h,w),np.uint8);cv2.rectangle(m,(44,6),(w-44,h-6),255,-1);cv2.rectangle(m,(6,44),(w-6,h-44),255,-1)
    for a in(44,w-44):
        for b in(44,h-44):cv2.circle(m,(a,b),38,255,-1,cv2.LINE_AA)
    return (cv2.GaussianBlur(m,(0,0),2).astype(np.float32)/255)[...,None]
def crt(p,t):   # old monitor: glow, scan lines, soft edges
    q=p.out()[:,:,:3] if isinstance(p,Pad) else p;q=cv2.resize(q,SCR[2:]);g=cv2.resize(cv2.GaussianBlur(cv2.resize(q,(200,144)),(0,0),4),SCR[2:]);q=cv2.addWeighted(q,1,g,.75,0)
    def ms():w,h=SCR[2:];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);v=1-.38*(((xx/w-.5)*2)**4+((yy/h-.5)*2)**4);return (v*(.86+.14*(np.sin(yy*math.pi/2)>0)))[...,None]
    b=int((t*190)%(570+200))-100;o=q.astype(np.float32)*memo('ms',ms);o[max(0,b):max(0,b+90)]*=1.10;return np.clip(o,0,255).astype(np.uint8)
def scr(bg='#04140d'):p=Pad(790,570);p.rr(0,0,790,570,0,bg);return p
WK=[0,2,4,5,7,9,11]
def keypos(m):   # the keyboard under the monitor: 36 white keys from C3
    o,n=divmod(m-48,12);w=sum(1 for x in WK if x<n) if n not in WK else WK.index(n);i=o*7+w;return 117+i*23.6+(0 if n in WK else -11.8)
def keysoff(im,keys):
    p=Pad(W,H)
    for m,a,c in keys:x=keypos(m);p.rr(x-10,1074,20,32,5,c,a)
    im=over_(im,p.out())
    for m,a,c in keys:im=add_(im,halo(BGR(c)),keypos(m),1075,.55,.9*a)
    return im
def hits(ev,t,t0,cols,d=.30):return [(e[2],cl(1-(t-t0-e[0])/max(d,e[1]+.1)),cols[e[2]%len(cols)]) for e in ev if 0<=t-t0-e[0]<max(d,e[1]+.1)]
RB=['#ff5d5d','#ffb84a','#ffe45c','#7dffb0','#57e0ff','#8f9bff','#ff7ad1']
def typed(p,s,x,y,sz,n,hl={},w=30,lines=8,lh=1.32,col=PH,cur=True,t=0):
    L=[];i=0
    for l in s.split('\n'):
        o=0
        while True:
            L.append((i+o,l[o:o+w]));o+=w
            if o>=len(l):break
        i+=len(l)+1
    V=[q for q in L if q[0]<=n];V=V[-lines:];cw=sz*.60
    for j,(k,l) in enumerate(V):
        Y=y+j*sz*lh
        for a,ch in enumerate(l):
            if k+a>=n:break
            h=hl.get(k+a)
            if h:p.rr(x+a*cw-3,Y-sz*.86,cw+6,sz*1.12,6,h[1],h[0]);p.tx(ch,x+a*cw,Y,sz,INK if h[0]>.4 else col,1,MO_)
            elif ch!=' ':p.tx(ch,x+a*cw,Y,sz,col,.95,MO_)
        if j==len(V)-1 and cur and math.sin(t*14)>0:p.rr(x+min(len(l),n-k)*cw+3,Y-sz*.8,cw*.9,sz,2,col)
    return p
def rounds(im,t,v,y=185,hot=0.,a=1.):   # practice counter above the monitor
    if a<=0:return im
    p=Pad(740,170);p.rr(0,0,740,170,34,'#14161f',.96);p.rr(0,0,740,170,34,None,1,AM,6);p.tx('ROUND',40,108,62,WH,.85,'Inter Black');p.tx(f'{int(v):,}',700,122,112,YL,1,'Inter Black',1);return place(im,p.out(),540,y,a*(1+.05*hot),rz=-1,a=cl(a*2),sh=.5,glow=(BGR(AM),.3+.5*hot))
def floatn(im,t,t0,n,seed,x0=540,y0=620,sp=420,rise=520,d=1.5,a=1.):   # notes flying out of the monitor
    r=random.Random(seed)
    for i in range(n):
        u=(t-t0-i*.11)/d
        if 0<u<1:
            c=RB[i%7];an=r.uniform(-1.25,1.25);s=(.35+1.15*u)*r.uniform(.8,1.3);x=x0+math.sin(an)*sp*u*1.3+18*math.sin(t*5+i);y=y0-math.cos(an)*rise*u*.55+r.uniform(-60,60);im=place(im,memo(('nt',i%7,i%2),lambda c=c,i=i:nt(c,i%2)),x,y,s,rz=16*math.sin(t*4+i),ry=30*math.sin(t*3+i),a=a*min(1,u*6)*(1-pr(u,.7,1)),sh=.35,glow=(BGR(c),.5))
    return im
def nt(c,k):
    p=Pad(130,150)
    if k:p.ln([(38,112),(38,26),(104,12),(104,98)],12,c);p.ln([(38,26),(104,12)],24,c);p.ci(26,114,20,c);p.ci(92,100,20,c)
    else:p.ln([(66,112),(66,18),(104,52)],12,c);p.ci(50,114,24,c)
    return p.out()
def P0(t):
    m=C['music'];p=scr();u=pr(t,-.4,.5)
    p.tx('MIT LAB 1',395,150,96,PH,1,MO_,.5)
    for i in range(28):h=(40+150*abs(math.sin(i*.55+t*5.2)*math.sin(i*.21+t*2.3)))*(.35+.65*pr(t,m-.3,m+.2));p.rr(66+i*23.8,305-h/2,15,h,7,RB[i%7],.95)
    p.tx('can it make music?',395,478,48,AM,1,MO_,.5)
    im=room(t,p,1.03+.07*pr(t,0,3.95),keys=[(60+((i*5+int(t*8))%24),.8,RB[i%7]) for i in range(3)] if t>m else None);im=floatn(im,t,m-.05,13,3);im=put_m(im,'t0',t,wrap=.34,sh=.45)
    def h():p=Pad(940,210);p.rr(0,0,940,210,34,WH);V.rich(p,[[('I taught a computer',INK)],[('to make MUSIC',RD)]],470,90,76,82);return p.out()
    o=ez(pr(t,3.70,3.95));return place(im,memo('hd',h),540,150-o*380,1,rz=-.6*math.sin(t*1.3),sh=.5)
SNG=open('/home/claude/lab/repo/mitdeeplearning/data/irish.abc').read()[:1500]
def P1(t):
    a,s,l=C['gave'],C['sound'],C['letters'];p=scr();z=ez(pr(t,C['page']-.05,C['page']+.45));n=int(60+(t-3.9)*210);typed(p,SNG,40,66,40,n,w=30,lines=9,t=t)
    im=room(t,p,1.05+.45*z,.5,.30-.02*z)
    if t<C['page']+.1:
        q=1-pr(t,C['page']-.10,C['page']+.05)
        for i in range(16):   # song sheets dive into the monitor
            u=pr(t,a-.1+.085*i,a+.75+.085*i)
            if 0<u<1:
                e=ei(u);r=random.Random(i);x0=(-120 if i%2 else 1200);y0=r.uniform(500,1300);im=place(im,memo('sheet',sheet),lerp(x0,540,e),lerp(y0,600,e)-180*math.sin(u*3.14),lerp(1.1,.12,e),rz=r.uniform(-40,40)*(1-e),ry=50*math.sin(u*5+i),sh=.35)
        v=int(round(800*eo(pr(t,C['n800']-.35,C['n800']+.35))));k=pp(t,C['n800']-.3)*(1-pr(t,s-.14,s-.02))
        if k>0:im=big(im,f'{v} SONGS',165,170,cl(k),INK,YL,-1.5)
        k=pp(t,s,1.7)*q
        if k>0:
            im=place(im,memo('spk',spk),540,600,k,sh=.5);j=pr(t,s+.25,s+.42)
            if j>0:b=Pad(470,470);b.ln([(50,50),(50+370*j,50+370*j)],44,RD);im=place(im,b.out(),540,600,k,sh=.4)
    k=pr(t,l-.05,l+.15)
    if k>0:im=big(im,'ONLY LETTERS',165,125,k,INK,YL,-1.5)
    k=pr(t,C['page']-.05,C['page']+.1)
    if k>0:   # quiet band behind the caption
        g=np.exp(-((np.arange(1920)-968)/62.)**2)[:,None,None]*.82*k;im=(im*(1-g)).astype(np.uint8)
    return put_m(im,'t1',t,wrap=.34,sh=.45)
def sheet():
    p=Pad(300,380);p.rr(0,0,300,380,14,'#fffaf0')
    for j in range(4):
        for k in range(5):p.rr(24,44+j*84+k*11,252,2.5,1,'#8a7f70')
        for m in range(5):x=50+m*50;y=48+j*84+((m*7+j*5)%5)*10;p.ci(x,y,9,INK);p.rr(x+6,y-38,4,40,2,INK)
    return p.out()
def spk():p=Pad(440,440);p.ci(220,220,212,WH);p.ln([(90,175),(150,175),(235,100),(235,340),(150,265),(90,265)],0,INK,1,True,INK);[p.arc(235,220,55+45*i,-.8,.8,20,INK) for i in(0,1)];return p.out()
def P2(t):
    s=TN['first'];E=EV['first'];p=scr('#160606' if t>M1 else '#04140d');hl={}
    for e in E:
        if 0<=t-M1-e[0]<.28:hl[e[3]]=(1-(t-M1-e[0])/.28,AM)
    n=int(pr(t,8.45,9.35)*150);typed(p,s,40,74,42,n,hl,w=28,lines=9,col='#ff8a70' if t>M1 else PH,t=t)
    ho=[h for h in hits(E,t,M1,[RD,OR])];im=room(t,p,1.06+.05*pr(t,8.3,11.4),col=(90,90,255) if t>M1 else (140,230,120),glow=.5+.5*(len(ho)>0),keys=ho);im=rounds(im,t,0,a=pp(t,C['first']+.05,1.3))
    for i,e in enumerate(E):
        u=(t-M1-e[0])/.9
        if 0<u<1:r=random.Random(i+5);im=place(im,memo(('bad',i%3),lambda i=i:nt((RD,'#8a4a3a',OR)[i%3],i%2)),r.uniform(180,900),lerp(880,1130,u*u)-90*math.sin(u*3.1),.8,rz=r.uniform(-200,200)*u,a=1-pr(u,.7,1),sh=.3);
        im=shake(im,t,M1+e[0],7,.14)
    return put_m(im,'t2',t,wrap=.34,sh=.45)
def P3(t):
    h=C['terr'];p=scr('#160606');g=np.random.default_rng(int(t*30)).integers(0,70,(143,198),np.uint8);q=cv2.cvtColor(cv2.resize(g,(790,570),interpolation=cv2.INTER_NEAREST),cv2.COLOR_GRAY2BGR)
    def sad():p=Pad(790,570);p.rr(230,170,70,110,30,PH);p.rr(490,170,70,110,30,PH);p.arc(395,470,110,-2.6,-.54,26,PH);return p.out()
    s=memo('sad',sad);q=cv2.add(q,s[:,:,:3]);im=room(t,q,1.14+.05*pr(t,11.4,13.6),.5,.42,glow=.4);im=put_m(im,'t3',t,wrap=.34,sh=.45);im=big(im,'TERRIBLE!',200,190,pr(t,h,h+.16),WH,RD,-4);return shake(im,t,h+.06,18,.35)
def curve(p,n,x=60,y=330,w=670,h=200):   # the real training curve of this run
    K=[float(np.mean(LOSS[max(0,i-15):i+1])) for i in range(0,len(LOSS),10)];m=min(len(K),max(2,int(len(K)*n/3000)+1));S=max(40,m);P=[(x+w*i/(S-1),y+h*(1-cl((K[i]-.6)/3.0))) for i in range(m)]
    for j in range(4):p.rr(x,y+j*h/3,w,2,1,PD_)
    p.ln(P,8,AM);p.ci(*P[-1],13,YL);p.tx('mistakes',x,y-16,38,AM,1,MO_)
def P4(t):
    f=C['four'];n=400*ez(pr(t,C['kept'],f+.55));p=scr();E=EV['mid'];s=TN['mid']
    if t<M2-.1:
        curve(p,max(8,n),y=300);r=random.Random(int(t*16));p.tx(''.join(r.choice('ABCDEFGabcdefg|23') for _ in range(24)),60,130,46,PH,1,MO_);p.tx(''.join(r.choice('ABCDEFGabcdefg|23') for _ in range(24)),60,200,46,PH,.6,MO_)
        im=room(t,p,1.05)
    else:
        b=s.index('\n',s.index('K:'))+1;hl={};last=b
        for e in E:
            if t-M2>=e[0]-.03:last=int(e[4])
            if 0<=t-M2-e[0]<max(.16,e[1]):
                for q in range(int(e[3]),int(e[4])):hl[q-b]=(1,RB[int(e[2])%7])
        typed(p,s[b:b+58].replace('\n',' '),48,140,58,60,hl,w=20,lines=3,lh=1.5,cur=False);roll(p,E,t-M2,330,210,2.35);im=room(t,p,1.06+.05*pr(t,16,18.6),keys=hits(E,t,M2,RB),glow=.8);im=floatn(im,t,M2+.1,14,8,d=1.3)
    im=rounds(im,t,n,hot=abs(math.sin(t*22))*(0<pr(t,C['kept'],f+.55)<1));im=put_m(im,'t4',t,wrap=.34,sh=.45);return im
def roll(p,E,t,y,h,span):   # piano roll
    lo=min(e[2] for e in E);hi=max(e[2] for e in E)
    for e in E:
        x=50+690*e[0]/span
        if x<745:on=e[0]<=t;Y=y+h*(1-(e[2]-lo)/max(1,hi-lo));p.rr(x,Y-10,max(12,690*e[1]/span-6),20,9,RB[e[2]%7],1 if on else .22)
    if 0<t<span:p.rr(50+690*t/span,y-30,5,h+60,2,WH,.9)
def P5(t):
    p=scr();k=pr(t,18.7,19.0);p.tx('it even invented',395,140,50,PH,k,MO_,.5);p.tx('a title:',395,205,50,PH,k,MO_,.5);q=pr(t,19.1,19.9);s='"Misic in the Sorna"';p.tx(s[:int(len(s)*q)],395,350,60,YL,1,MO_,.5,730)
    im=room(t,p,1.12+.05*pr(t,18.6,20.7),.5,.40);im=put_m(im,'t5',t,wrap=.34,sh=.45);return big(im,'ALMOST!',180,180,pr(t,C['almost'],C['almost']+.2),INK,YL,-2)
def P6(t):
    a=C['three'];n=400+2600*ez(pr(t,a-.1,a+.95));d=ez(pr(t,21.6,22.7));p=scr()
    curve(p,n,y=200,h=260);im=room(t,p,1.06+.14*ez(pr(t,20.7,22.95)),.5,.40,dim=.62*d,glow=.5+.4*d);im=rounds(im,t,n,hot=abs(math.sin(t*22))*(pr(t,a-.1,a+.95)<1));return put_m(im,'t6',t,wrap=.42,sh=.40,gain=1-.22*d)
def stream(im,t,u,a=1.):   # the tune pours out of the monitor and over the room, in perspective
    L=Pad(W,H);E=[e for e in EV['final'] if -.1<e[0]-u<2.6 or 0<=u-e[0]<e[1]+.25]
    def pt(x,z):q=1/(1+z*1.15);return 540+(x)*q*1.0,1072-(1072-612)*(1-q)*1.28
    for e in reversed(E):
        z0=max(0,e[0]-u);z1=max(.02,e[0]+e[1]*.92-u)
        if z1<=.02:continue
        x=keypos(e[2])-540;w=27;c=RB[e[2]%7];A=pt((x-w),z0);B_=pt((x+w),z0);G=pt((x+w),z1);Q=pt((x-w),z1);f=cl((2.7-z0)/.7)*a;L.ln([A,B_,G,Q],0,c,f*.92,True,c)
    s=L.out();im=add_(im,halo((90,200,255)),540,1560,6.0,.16*(1-((u/(TN['q']*4))%1))**2) if u>0 else im;g=cv2.resize(cv2.GaussianBlur(cv2.resize(s[:,:,:3],(270,480)),(0,0),6),(W,H));return over_(cv2.add(im,cv2.convertScaleAbs(g,alpha=.9)),s)
def beams(im,t,u,a):
    b=u/(TN['q']*4);k=(1-(b%1))**1.5;L=np.zeros((480,270,3),np.uint8)
    for i in range(5):an=-1.0+.5*i+.22*math.sin(t*1.3+i*1.7);c=BGR(RB[(i+int(b))%7]);x=135+(i-2)*14;cv2.fillConvexPoly(L,np.int32([[x-3,150],[x+3,150],[x+math.sin(an)*520+44,150-math.cos(an)*520],[x+math.sin(an)*520-44,150-math.cos(an)*520]]),tuple(int(v*(.25+.35*k)) for v in c),cv2.LINE_AA)
    return cv2.addWeighted(im,1,cv2.resize(cv2.GaussianBlur(L,(0,0),5),(W,H)),a,0)
def perf(t,z,cx,cy,dim=.55):
    u=t-M3;E=EV['final'];p=scr('#03100c')
    s=TN['final'];b=s.index('\n',s.index('K:'))+1;cur=[e for e in E if e[0]<=u];i=int(cur[-1][3]) if cur else b;hl={}
    for e in E:
        if 0<=u-e[0]<max(.14,e[1]):
            for q in range(int(e[3]),int(e[4])):hl[q-b]=(1,RB[int(e[2])%7])
    typed(p,s[b:].replace('\n',' '),46,120,62,(i-b)//18*18+53,hl,w=18,lines=3,lh=1.5,cur=False)
    for j in range(31):
        h=14
        for e in E:
            if 0<=u-e[0]<.5:h+=190*math.exp(-((j-(e[2]-57)*1.15)/2.2)**2)*math.exp(-(u-e[0])*5)
        p.rr(40+j*23,530-h,16,h,6,RB[j%7])
    return room(t,p,z,cx,cy,dim=dim,glow=1.3,keys=hits(E,u,0,RB,.22),col=(150,230,120))
def P7(t):
    u=t-M3;i=int(max(0,u)/(TN['q']*16));v=(max(0,u)/(TN['q']*16))%1;im=perf(t,1.06+.06*v,.5,(.42,.40,.42,.40)[i%4]);im=beams(im,t,u,1.);im=stream(im,t,u);im=floatn(im,t,23.4,52,11,y0=1010,sp=760,rise=900,d=2.1,a=.95);im=put_m(im,'t7',t,wrap=.5,sh=.35,gain=.94)
    k=pp(t,23.9,1.4)
    if k>0:
        def f():p=Pad(860,190);p.rr(0,0,860,190,36,'#12141d',.96);p.rr(0,0,860,190,36,None,1,YL,6);p.tx('"Genty Maidsoom"',430,92,72,YL,1,'Inter Black',.5,780);p.tx('written by a computer',430,156,48,WH,.9,'Inter ExtraBold',.5);return p.out()
        im=place(im,memo('ttl',f),540,160,k,rz=-1.2+1.2*math.sin(t*2.2),ry=5*math.sin(t*1.6),a=cl(k*2),sh=.5,glow=(BGR(YL),.45))
    if t<M3+.25:im=cv2.addWeighted(im,1,np.full_like(im,255),.55*(1-pr(t,M3,M3+.25))*(t>=M3),0)
    return im
def P8(t):
    e,m=C['exist'],C['madeup'];im=perf(t,1.06+.05*pr(t,29.7,33.3),.5,.40,.30);im=stream(im,t,t-M3,.75);im=put_m(im,'t8',t,wrap=.42,sh=.42);im=big(im,'BRAND NEW SONG',165,104,pr(t,e+.75,e+.97)*(1-pr(t,m-.14,m-.02)),INK,YL,-1.5);return big(im,'MADE BY AI',170,160,pr(t,m+.05,m+.27),WH,GN,-2)
def P9(t):
    Q=[('TEACHER',C['teacher'],0),('FANCY MACHINE',C['fancy'],0),('MIT FREE LAB',C['lab'],1)];p=scr()
    for i,(s,a,ok) in enumerate(Q):
        k=pr(t,a,a+.15)
        if k>0:y=105+i*108;p.tx(s,170,y+22,64,PH if ok else '#b9c7bf',k,MO_,0,560);j=back(pr(t,a+.16,a+.36),1.8);(tick(p,95,y,62*j,1,PH,16) if ok else (p.ln([(65,y-30),(125,y+30)],16,RD,cl(j)),p.ln([(125,y-30),(65,y+30)],16,RD,cl(j)))) if j>0 else None
    if t>C['lab']+.55:p.tx('practice time: 13 minutes',395,436,42,AM,pr(t,C['lab']+.55,C['lab']+.75),MO_,.5)
    im=room(t,p,1.10+.05*pr(t,33.3,37),.5,.38,keys=hits(EV['final'],t,M3,RB,.2));im=put_m(im,'t9',t,wrap=.34,sh=.45);return big(im,'FREE',165,190,pr(t,C['lab']+.35,C['lab']+.55),INK,YL,-3)
def blr(t,a,b):
    im=memo('mb',lambda:cv2.GaussianBlur(cam(bgi('music',1512,.72),1.10,.5,.42),(0,0),11));return dust(cam(im,1.03+.04*pr(t,a,b)),t,(110,180,240),20,3,10)
def PA(t):
    im=blr(t,36.9,40.1);w=C['want'];k=pp(t,w+.05)*(1-pr(t,C['comment']-.2,C['comment']-.05))
    if k>0:im=place(im,memo('ty',lambda:cd(780,340,lambda p:(p.tx('YOUR TURN',390,160,122,INK,1,'Inter Black',.5,700),[p.rr(60+j*60,210,54,90,8,'#eef1f6') for j in range(11)],[p.rr(97+j*60,210,34,54,6,INK) for j in range(10) if j%7 not in(2,6)]))),540,560,k,rz=-2,ry=(1-k)*60+5*math.sin(t*2),a=cl(k*2),sh=.5)
    im=cta(im,t,C,'MIT','gold','#c4263f',btn='#3a0c16',y=570,hh=235);im=floatn(im,t,C['kw'],9,21,y0=560,d=1.4);return put_m(im,'ta',t,wrap=.38,sh=.42)
def PB(t):
    im=blr(t,40,42.1);im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=floatn(im,t,40.3,12,31,y0=800,d=1.5);im=put_m(im,'tb',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:972 if t<36.95 else 1068
def over(im,t):return bar(B.caps(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
SH=[shot(P0,0),shot(P1,3.95,tr_whip,.28),shot(P2,8.28,wl,.28),shot(P3,11.42,tr_zoom,.20),shot(P4,13.60,tr_whip,.28),shot(P5,18.60,tr_zoom,.24),shot(P6,20.74,tr_whip,.26),shot(P7,23.00,tr_zoom,.16),shot(P8,29.74,tr_zoom,.26),shot(P9,33.30,tr_whip,.28),shot(PA,36.92,tr_zoom,.28),shot(PB,40.02,tr_whip,.26)]
if __name__=='__main__':run('song',D,SH,over)
