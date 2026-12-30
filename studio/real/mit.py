from kit import *
T,C,D=setup('mit');CS,GO='Cabin Sketch','Gochi Hand';CW='#f3f1e6';CY='#ffd95e';CP='#ff9fb4';CG='#8ff0b0';CB='#9fd8ff'
FA=lambda:memo('fa',lambda:crop('v7',26.0,290,-110,(60,90,60)))
NZ=memo('nz',lambda:(.66+.34*np.clip(cv2.GaussianBlur(np.random.default_rng(1).random((H,W)).astype(np.float32),(0,0),1.0)*5-2.0,0,1)))
def chalk(im,p,k=None):   # stroke texture + faint dust, on the board
    s=p.out() if isinstance(p,Pad) else p;q=(s*NZ[...,None]).astype(np.uint8);g=cv2.resize(cv2.GaussianBlur(cv2.resize(q[:,:,:3],(270,480)),(0,0),4),(W,H));return over_(cv2.add(im,cv2.convertScaleAbs(g,alpha=.22)),q)
def wipe(draw,k,x0,x1):
    if k<=0:return np.zeros((H,W,4),np.uint8)
    p=Pad(W,H);draw(p);s=p.out()
    if k<1:e=x0+(x1-x0+120)*k;m=np.clip((e-np.arange(W))/60.,0,1).astype(np.float32);s=(s*m[None,:,None]).astype(np.uint8)
    return s
def poly(p,P,w,c,k,a=1.):   # draw a line up to share k of its length
    if k<=0:return
    P=[np.array(q,float) for q in P];L=[np.linalg.norm(b-a_) for a_,b in zip(P,P[1:])];r=sum(L)*min(1,k);o=[P[0]]
    for a_,b,l in zip(P,P[1:],L):
        if r<=0:break
        o.append(a_+(b-a_)*min(1,r/max(l,1e-6)));r-=l
    p.ln([tuple(q) for q in o],w,c,a)
def cls(t,fn=None,z=1.03,cx=.5,cy=.42,k=1.05,dim=0):
    im=cam(bgi('class',1512,k),1.0,.5,.5).copy()
    if fn:im=fn(im)
    im=cam(im,z,cx,cy);im=dust(im,t,(150,190,220),20,3,10);return vign(im,.25+dim)
def star(p,x,y,r,col,n=14,rot=0):p.ln([(x+math.cos(rot+i*math.pi/n)*r*(1 if i%2 else .84),y+math.sin(rot+i*math.pi/n)*r*(1 if i%2 else .84)) for i in range(2*n)],0,col,1,True,col)
def P0(t):
    j=C['jan']
    def f(im):
        im=chalk(im,wipe(lambda p:p.tx('MIT',490,500,410,CW,1,CS,.5),pr(t,-.5,.35),130,900));im=chalk(im,wipe(lambda p:p.tx('AI class',540,670,165,CY,1,GO,.5),pr(t,.30,1.15),200,880))
        im=chalk(im,wipe(lambda p:p.tx('starts JAN 4',540,850,128,CW,1,GO,.5),pr(t,j-.1,j+.45),160,900))
        if t>j+.4:p=Pad(W,H);poly(p,[(735+178*math.cos(a),810+82*math.sin(a)+6*math.sin(a*2)) for a in np.linspace(-2.6,4.0,40)],10,CP,eo(pr(t,j+.4,j+.85)));im=chalk(im,p)
        return im
    im=cls(t,f,1.03+.06*pr(t,0,3.6),.5,.35);im=put_m(im,'v0',t,wrap=.32,sh=.45)
    def s():p=Pad(300,300);star(p,150,150,146,YL);p.tx('FREE',150,176,88,INK,1,'Inter Black',.5,220);return p.out()
    return place(im,memo('st',s),935,265,1+.05*math.sin(t*6),rz=10+5*math.sin(t*2.2),sh=.5)
def lecture(p,x,y,w,h,n,play=True):
    p.rr(x,y,w,h,22,'#17382f');p.rr(x,y,w,h,22,None,1,'#b9783f',7);p.tx(f'LECTURE',x+w/2,y+h*.34,h*.17,CW,.9,GO,.5);p.tx(str(n),x+w/2,y+h*.80,h*.46,CY,1,GO,.5)
def P1(t):
    fr=C['fr'];im=dust(cam(bgi('night',1512,1.15),1.06+.06*pr(t,3.6,6.1),.5,.45),t,(200,170,140),18,5,9);im=add_(im,halo((255,170,90)),540,640,2.6,.25);g=pr(t,fr-.14,fr+.02);k=pp(t,3.75)
    if g<1:
        def d(p,w,h):
            p.rr(0,90,w,300,0,'#17382f');p.tx('AI CLASS',w/2,210,74,CW,1,CS,.5);p.tx('Lecture 1',w/2,300,60,CY,1,GO,.5);p.rr(30,350,(w-60),8,4,WH,.3);p.rr(30,350,(w-60)*((t-3.6)/2.6),8,4,RD)
            for j in range(3):p.rr(30,430+j*150,150,110,16,'#24524a');p.ln([(92,465+j*150),(92,505+j*150),(126,485+j*150)],0,WH,1,True,WH);p.rr(205,455+j*150,(210,180,220)[j],20,10,WH,.75);p.rr(205,493+j*150,(140,170,120)[j],16,8,WH,.35)
        im=place(im,device(d,470,900),540,610-g*700,.86*k,rx=6,ry=12*math.sin(t*1.7),rz=-3,sh=.6,glow=((255,190,110),.5));im=bubble(im,'your bed',235,330,pp(t,C['home'])*(1-g),YL,INK,1,64,-5)
    im=put_m(im,'v1',t,wrap=.42,sh=.42)
    if t>fr-.05:
        q=pr(t,fr-.05,fr+.12);im=word3d(im,'FREE','gold',540,600,300*lerp(1.8,1,eo(q)),None,cl(q*3),glow=((60,180,255),.7),ry=9*math.sin(t*2.2),sw=((t-fr-.2)%1.4)/.8);im=burst(im,540,600,t,fr+.06,BGR(YL),760,26,.5);im=confetti(im,t,fr+.05,[BGR(YL),(255,255,255),(120,200,255)],60,3,540,700)
    return shake(im,t,fr+.06,16,.35)
def P2(t):
    a,b,c=C['teach'],C['face'],C['img']-.32
    def lab(p,s,k,col=CW):
        if k>0:p.tx(s,540,338,112,'#0c2a22',.55*cl(k*2),GO,.5);p.tx(s,540,332,112,col,cl(k*2),GO,.5);p.tx(s,540,332,112,col,cl(k*2),GO,.5)
    def f(im):
        p=Pad(W,H)
        if t<b-.02:   # chat: question in, net, answer out
            k=pr(t,a+.05,a+.95);X=(330,540,750);Y=(3,4,3);N=[[(X[i],640+(j-(n-1)/2)*118) for j in range(n)] for i,n in enumerate(Y)]
            for i in(0,1):
                for q in N[i]:
                    for r in N[i+1]:poly(p,[q,r],4,CB,pr(t,a+.25+.2*i,a+.65+.2*i),.55)
            for i in range(3):
                for q in N[i]:g=pr(t,a+.05+.2*i,a+.25+.2*i);p.ci(q[0],q[1],26*g,'#17382f',1,CW,7);z=math.sin(t*8-i*1.3)>.3;p.ci(q[0],q[1],15*g,CY,1 if z else .25)
            for x,s,g,cl_ in((165,'?',pr(t,a,a+.3),CP),(915,'!',pr(t,a+.75,a+1.0),CG)):
                if g>0:poly(p,[(x-85,570),(x+85,570),(x+85,700),(x+20,700),(x-10,750),(x-25,700),(x-85,700),(x-85,570)],9,cl_,g);p.tx(s,x,685,130,cl_,g,GO,.5)
            lab(p,'ChatGPT',pr(t,C['teach']+.7,C['teach']+.95),CY)
        elif t<c:
            g=eo(pr(t,b,b+.35));lab(p,'face unlock',pr(t,b,b+.15),CG)
            poly(p,[(540+150*math.cos(q),640+190*math.sin(q)) for q in np.linspace(-1.57,4.71,60)],10,CW,g);[p.ci(540+s*58,600,15*g,CW) for s in(-1,1)];poly(p,[(540,620),(525,680),(548,685)],8,CW,g);poly(p,[(480,745),(540,768),(600,745)],9,CW,g)
            for sx in(-1,1):
                for sy in(-1,1):x,y=540+sx*250,640+sy*260;poly(p,[(x-sx*90,y),(x,y),(x,y-sy*90)],13,CG,g)
            y=640+240*math.sin((t-b)*5.5-1.2);p.rr(300,y-5,480,10,5,CG,.95)
            r=random.Random(3)
            for i in range(34):an=r.random()*6.28;q=math.sqrt(r.random());X,Y=540+150*q*math.cos(an),640+190*q*math.sin(an);p.ci(X,Y,5,CG,1 if Y<y else .3)
        else:lab(p,'AI images',pr(t,c+.05,c+.25),CP);poly(p,[(270,370),(810,370),(810,900),(270,900),(270,370)],12,CW,pr(t,c,c+.4))
        im=chalk(im,p)
        if t>=c:
            def pic():
                q=Pad(520,510);q.rr(0,0,520,510,0,q.lg(0,0,0,510,(0,'#2b2f77',1),(.45,'#ff6f61',1),(.75,'#ffc35c',1)));q.ci(260,270,70,'#fff2c0');q.ln([(0,400),(130,230),(240,360),(360,200),(520,390),(520,510),(0,510)],0,'#3a1f5c',1,True,'#3a1f5c');q.ln([(0,450),(200,340),(330,440),(520,360),(520,510),(0,510)],0,'#1d1238',1,True,'#1d1238');return q.out()
            q=memo('pic',pic);k=ez(pr(t,c+.25,c+1.25));n=26;rg=np.random.default_rng(int(t*15));m=memo('ord',lambda:np.random.default_rng(5).random((n,n)));nz=rg.integers(0,255,(n,n,3),np.uint8);nz=cv2.resize(nz,(520,510),interpolation=cv2.INTER_NEAREST);mk=cv2.resize((m<k).astype(np.uint8),(520,510),interpolation=cv2.INTER_NEAREST)[...,None];z=q[:,:,:3]*mk+(nz*.75).astype(np.uint8)*(1-mk);y0,x0=380,280;im=im.copy();im[y0:y0+510,x0:x0+520]=(z*cl(pr(t,c+.1,c+.3))+im[y0:y0+510,x0:x0+520]*(1-cl(pr(t,c+.1,c+.3)))).astype(np.uint8)
        return im
    im=cls(t,f,1.05+.05*pr(t,6.1,10.7),.5,.35);im=put_m(im,'v2',t,wrap=.32,sh=.45);im=burst(im,540,640,t,c+1.25,BGR(YL),560,22,.5);return im
def P3(t):
    l,al=C['last'],C['allit'];im=memo('clb',lambda:cv2.GaussianBlur(cam(bgi('class',1512,.72),1.12,.5,.4),(0,0),12));im=dust(cam(im,1.03+.04*pr(t,10.7,13.5)),t,(150,190,220),20,3,10)
    for i in range(9):
        k=pp(t,l+.10+.12*i,1.5)
        if k<=0:continue
        def f(i=i):p=Pad(300,216);lecture(p,3,3,294,210,i+1);return p.out()
        x,y=540+(i%3-1)*322,380+(i//3)*236;j=pr(t,al+.03*i,al+.12+.03*i);im=place(im,memo(('lc',i),f),x,y+5*math.sin(t*2+i),k*(1+.08*math.sin(math.pi*j)),ry=(1-k)*70+4*math.sin(t*1.3+i),a=cl(k*2),sh=.5)
        if j>0:
            def g():p=Pad(110,110);p.ci(55,55,52,GN);tick(p,55,57,54,1,WH,12);return p.out()
            im=place(im,memo('ck',g),x+118,y-84,back(j,2.),sh=.4)
    im=put_m(im,'v3',t,wrap=.36,sh=.45);return big(im,'ONLINE NOW',165,92,pr(t,C['last']+1.05,C['last']+1.3),INK,YL,-1.5)
SC=[60,64,67,72,76,72,67,79,76,72,67,64,72,76,79,84];MT=[C['music']-.05+.135*i for i in range(8)];LT_=[C['lab']+.35+.27*i for i in range(9)]
def P4(t):
    m=C['music'];im=dust(cam(bgi('motion',1512,1.05),1.05+.06*pr(t,13.5,17.3),.5,.5),t,(255,150,220),26,4,14)
    kx=lambda n:150+(n-60)*31.;p=Pad(W,H);hit={}
    ev=[(q,SC[i%16]) for i,q in enumerate(LT_+MT)]
    for i,(q,n) in enumerate(ev):
        u=(t-(q-.75))/.75;c=(CP,CY,CB,CG,'#c9a4ff')[i%5]
        if 0<u<1.25:y=250+520*u;h=92;y1=min(y+h/2,770);y0=max(250,y-h/2);p.rr(kx(n)-6,y0,58,max(0,y1-y0),18,c,cl(u*4)) if y1>y0 else None
        if 0<=t-q<.30:hit[n]=(1-(t-q)/.30,c)
    im=over_(im,p.out());p=Pad(W,H);p.rr(90,760,900,190,20,'#120a24',.95);wk=[60,62,64,65,67,69,71,72,74,76,77,79,81,83,84]
    for i,n in enumerate(wk):
        g=hit.get(n);x=102+i*58.4;p.rr(x,772,54,166,9,WH)
        if g:p.rr(x,772,54,166,9,g[1],g[0])
    for n in(61,63,66,68,70,73,75,78,80,82):i=sum(1 for w in wk if w<n);x=102+i*58.4-19;p.rr(x,772,36,100,7,'#120a24')
    im=over_(im,p.out())
    for n,(g,c) in hit.items():im=add_(im,halo(BGR(c)),kx(n)+22,768,.9,.8*g)
    im=big(im,'LAB 1',235,150,pp(t,C['lab']+.55,1.4)*1.,INK,YL,-2);im=put_m(im,'v4',t,wrap=.45,sh=.40);im=burst(im,540,560,t,m,(255,120,220),700,26,.5)
    for j in range(7):
        u=t-m-.12*j
        if 0<u<1.2:X=(140,930,240,850,90,980,380)[j];im=place(im,memo(('nt',j%3),lambda j=j:Pad(90,120).ln([(34,96),(34,14),(74,26)],10,(CY,CP,CB)[j%3]).ci(22,98,18,(CY,CP,CB)[j%3]).out()),X+20*math.sin(t*4+j),1150-560*u,1.0,rz=14*math.sin(t*5+j),a=1-pr(u,.8,1.2),sh=.3)
    return im
def P5(t):
    b,s,n=C['beg'],C['there'],C['new']
    def f(im):
        p=Pad(W,H);g=eo(pr(t,n+.05,n+.75));poly(p,[(400,960),(400,790),(690,790),(690,560),(985,560)],14,CW,g);im=chalk(im,p)
        im=chalk(im,wipe(lambda p:(p.tx('beginner',545,730,96,CG,1,GO,.5,260),p.tx('FREE',545,775,10,CG,0,GO,.5)),pr(t,b+.2,b+.65),410,690))
        im=chalk(im,wipe(lambda p:(p.tx('MIT',838,430,130,CY,1,CS,.5),p.tx('AI class',838,520,86,CY,1,GO,.5,260)),pr(t,b+.7,b+1.15),700,985))
        q=pr(t,s-.05,s+.25)
        if q>0:p=Pad(W,H);y=12*math.sin(t*8);poly(p,[(545,360+y),(545,600+y)],16,CP,q);poly(p,[(490,545+y),(545,610+y),(600,545+y)],16,CP,pr(t,s+.1,s+.3));p.tx('start here',545,335+y,92,CP,cl(q*2),GO,.5);im=chalk(im,p)
        return im
    im=cls(t,f,1.02+.03*pr(t,17.2,20.9),.6,.35);im=put_m(im,'v5',t,wrap=.32,sh=.45);return big(im,'NEW TO AI?',210,100,pr(t,n,n+.2)*(1-pr(t,b+.05,b+.18)),INK,YL,-1.5)
def P6(t):
    im=memo('clb',lambda:cv2.GaussianBlur(cam(bgi('class',1512,.72),1.12,.5,.4),(0,0),12));im=dust(cam(im,1.03+.04*pr(t,20.9,25.1)),t,(150,190,220),20,3,10);w=C['want'];o=1-pr(t,C['comment']-.2,C['comment']-.05)
    for i,(a,b,c,x) in enumerate((('BEGINNER','course',GN,300),('MIT AI','class',YL,780))):
        k=pp(t,w+.12+.28*i)*o
        if k>0:im=place(im,memo(('lk',i),lambda a=a,b=b,c=c:cd(440,300,lambda p:(p.rr(0,0,440,84,36,c),p.rr(0,48,440,36,1,c),p.tx('FREE LINK',220,60,46,INK,1,'Inter Black',.5),p.tx(a,220,180,72,INK,1,'Inter Black',.5,380),p.tx(b,220,250,56,INK,.7,'Inter ExtraBold',.5)))),x,450,k,ry=(1-k)*60+(6-12*i),rz=-3+6*i,a=cl(k*2),sh=.5)
    k=pp(t,w+1.2)*o
    if k>0:im=place(im,memo('pl',lambda:cd(760,190,lambda p:(p.tx('SIMPLE PLAN',50,75,56,INK,1,'Inter Black'),[p.rr(50+j*96,108,84,44,14,(GN if j<3 else '#d9dde6')) for j in range(7)]))),540,770,k,rz=1.5,a=cl(k*2),sh=.5)
    im=cta(im,t,C,'MIT','gold','#c4263f',btn='#3a0c16',y=570,hh=235);return put_m(im,'v6',t,wrap=.38,sh=.42)
def P7(t):
    im=memo('clb',lambda:cv2.GaussianBlur(cam(bgi('class',1512,.72),1.12,.5,.4),(0,0),12));im=dust(im,t,(150,190,220),20,3,10);im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=put_m(im,'v7',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:1068
over=lambda im,t:bar(B.caps(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
SH=[shot(P0,0),shot(P1,3.60,tr_zoom,.30),shot(P2,6.12,tr_whip,.28),shot(P3,10.70,tr_zoom,.30),shot(P4,13.50,tr_whip,.28),shot(P5,17.23,wl,.28),shot(P6,20.90,tr_zoom,.30),shot(P7,25.12,tr_whip,.28)]
if __name__=='__main__':run('mit',D,SH,over)
