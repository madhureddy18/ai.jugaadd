from mg import *
T=json.load(open(R0+'watch/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.22
V=json.load(open('/home/claude/mad/watch.json'))['env'];vol=lambda t:V[int(cl(t*30,0,len(V)-1))]
EM='#19e08c';CY='#2cc9ff';RD='#ff3b4e';YE='#ffd23f';INK='#071513'
TN=dict(em=(.62,.95,.30),cy=(1.25,.72,.16),te=(1.0,.95,.22),bl=(1.45,.50,.22),gr=(.8,.8,.8))
def bg(t,z=1.06,cx=.5,cy=.5,k=.62,blur=2,rot=None,tn='em'):
    # cy decides where the glowing iris sits: near his head it works as a halo
    im=setbg('watch',t,z+.01*math.sin(t*.8),cx,cy,k,max(blur,2),1.0,rot=0 if rot is None else rot);T_=TN[tn];l=memo(('tn',tn),lambda:np.dstack([np.clip(np.arange(256)*T_[c]*.88,0,255).astype(np.uint8)[None] for c in range(3)]));im=cv2.LUT(im,l)
    def sh():yy=np.arange(H,dtype=np.float32)[:,None];v=np.clip(1.0-.55*np.exp(-((yy-740)/330)**2),0,1);return cv2.merge([np.repeat((v*255).astype(np.uint8),W,1)]*3)
    im=cv2.multiply(im,memo('dk',sh),scale=1/255.);return dust(im,t,(190,255,120) if tn=='em' else (255,215,120),26,8,16)
def corners(im,x,y,w,h,col,a=1.,L=46,th=7):
    c=tuple(int(v*a) for v in BGR(col));x0,y0,x1,y1=(int(v) for v in(x-w/2,y-h/2,x+w/2,y+h/2));l=int(min(L,w/3,h/3));o=np.zeros_like(im[max(0,y0-30):y1+30,max(0,x0-30):x1+30])
    if o.size==0:return im
    ox,oy=max(0,x0-30),max(0,y0-30)
    for(px,py,dx,dy) in((x0,y0,1,1),(x1,y0,-1,1),(x0,y1,1,-1),(x1,y1,-1,-1)):px-=ox;py-=oy;cv2.line(o,(px,py),(px+dx*l,py),c,th,cv2.LINE_AA);cv2.line(o,(px,py),(px,py+dy*l),c,th,cv2.LINE_AA)
    s=(max(2,o.shape[1]//4),max(2,o.shape[0]//4));g=cv2.resize(cv2.GaussianBlur(cv2.resize(o,s,interpolation=cv2.INTER_AREA),(0,0),3),(o.shape[1],o.shape[0]));R=im[oy:oy+o.shape[0],ox:ox+o.shape[1]];R[:]=cv2.add(cv2.add(cv2.subtract(R,cv2.convertScaleAbs(o,alpha=.0)),o),cv2.convertScaleAbs(g,alpha=1.1));return im
def tag(im,t_,x,y,col,a=1.,s=1.):return place(im,pill(t_,'#04130e',col,34,22,'Inter Black',58),x,y,s,a=a,sh=.3,sho=10)
def box(im,id,t,kind,t0,t1,col=EM,txt=''):   # tracker that locks on to him
    m=meta(id,t)
    if m is None or not t0<t<t1:return im
    k=back(pr(t,t0,t0+.32),1.4);a=cl((t-t0)*8)*(1-pr(t,t1-.12,t1));j=1.5*math.sin(t*31)
    if kind=='face':x,y=m['hd'];s=SC[id];y-=1.05*s;w,h=5.0*s,6.0*s
    else:
        S=kind[-1];x=m['w'+S][0]*.45+m['t'+S][0]*.55;y=m['w'+S][1]*.45+m['t'+S][1]*.55;s=SC[id];w=h=2.7*s
    e=lerp(1.7,1,k);im=corners(im,x+j,y,w*e,h*e,col,a);
    if txt:im=tag(im,txt,x,y-h/2*e-44,col,a*pr(t,t0+.15,t0+.3))
    return im
SC=dict(w0=106,w1=155,w3=106,w4=106,w9=110)
def rec(im,t,a=1.):   # camera read-outs
    if (t*1.6)%1<.6:cv2.circle(im,(92,498),13,BGR(RD),-1,cv2.LINE_AA)
    s=f'00:{int(t):02d}:{int(t*30%30):02d}';p=Pad(330,70);p.tx(s,10,48,42,'#ffffff',.92*a,'Inter Bold');place(im,p.out(),285,496,1,sh=.4,sho=8);return im
def chat(im,t):pass
def D0(t):
    im=bg(t,1.30+.07*t,.5,.44,.85);im=put_m(im,'w0',t,wrap=.5,sh=.4)
    # big eye-like play lens
    k=back(pr(t,-.3,.35),1.4);a=1-ez(pr(t,2.2,2.6));p=Pad(860,480);T0=C['now']
    def f():
        p=Pad(860,480);p.img(still(0,860,480),0,0,r=0);return p.out()
    y=sy=pr((t*.62)%1,0,1);v=cv2.cvtColor(still(int(t*1.4)%9,860,480),cv2.COLOR_BGR2BGRA);p.rr(0,0,860,480,44,'#000000');p.img(v,0,0,r=44);Y=480*(.5-.5*math.cos(t*4.2));p.rr(0,Y-90,860,90,0,p.lg(0,Y-90,0,Y,(0,EM,0),(1,EM,.45)));p.rr(0,Y-4,860,8,4,'#d4ffe9');p.rr(0,0,860,480,44,None,1,EM,5)
    i=int(t*1.4)%9;q=POS[i];u=t*1.4%1;e=back(pr(u,.05,.3),1.6);J=2*math.sin(t*40)
    for lb,cx_,cy_,bw,bh in(('person',q[0]*860,480*.80,150,250),('sun',q[1]*860,q[2]*480,190,190)):
        z=lerp(1.5,1,e);p.rr(cx_-bw/2*z+J,cy_-bh/2*z,bw*z,bh*z,14,None,1,'#ffffff',5,min(1,e));p.rr(cx_-bw/2*z+J,cy_-bh/2*z-44,p.tw(lb,'Inter Bold',28)+28,40,10,'#ffffff',.95*min(1,e));p.tx(lb,cx_-bw/2*z+14+J,cy_-bh/2*z-15,28,INK,min(1,e),'Inter Bold')
    place(im,p.out(),540,725,k*(1+.02*t),rx=(1-k)*60+4,ry=9*math.sin(t*1.5),a=a*cl(k*2),glow=(BGR(EM),.65),gr=50)
    e=back(pr(t,.05,.5),1.8);place(im,obj('mag')[0],850+20*math.sin(t*3),935,.62*e,0,16*math.sin(t*2),a=a)
    return box(rec(im,t),'w0',t,'face',.85,2.7,EM,'')
def D1(t):
    im=bg(t,1.7+.08*(t-2.6),.5,.52,.75,6,tn='cy');l=C['listen'];e=vol(t);k=eo(pr(t,l-.05,l+.15))
    if t>l-.05:   # rings of sound come out from behind his ear
        hx,hy=meta('w1',t)['hd'];L=np.zeros((H//2,W//2,3),np.uint8)
        for j in range(5):
            u=((t-l)*1.25+j/5)%1;cv2.ellipse(L,(int((hx+260)/2),int((hy-120)/2)),(int(60+360*u),int(60+360*u)),0,0,360,tuple(v*(1-u)*k for v in BGR(CY)),max(1,int(10*(1-u))),cv2.LINE_AA)
        im=cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),7),alpha=1.1)),(W,H)))
    im=put_m(im,'w1',t,wrap=.6,sh=.4);im=box(rec(im,t),'w1',t,'face',2.62,l-.02,CY,'')
    if t>l-.05:
        L=np.zeros((H//2,W//2,3),np.uint8)
        for i in range(60):
            x=6+i*9;q=abs(math.sin(i*.8+t*18)*math.sin(i*.31-t*11));h_=(8+120*q*(.3+e));cv2.line(L,(x,int(310-h_/2)),(x,int(310+h_/2)),tuple(v*k for v in BGR(EM)),4,cv2.LINE_AA)
        im=cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),7),alpha=1.1)),(W,H)))
    return im
LINES=['so today I will show you','how I edit my videos','first open the timeline','and then we cut the','boring parts out okay','now let us add music','and some text here']
def D2(t):
    im=bg(t,1.04,.5,.5,.42,7);im=cv2.convertScaleAbs(cv2.addWeighted(cv2.cvtColor(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR),.8,im,.2,0));k=back(pr(t,4.62,5.1),1.3);rd=C['before']+.65
    p=Pad(880,560);card(p,0,0,880,560,40,'#9aa5a1','#101614',.96);p.tx('TRANSCRIPT',50,84,40,'#ffffff',.55,'Inter Black');p.rr(600,44,230,54,27,'#ffffff',.12);p.tx('words only',715,82,32,'#ffffff',.8,'Inter Bold',.5);q=pr(t,rd,6.4)*7
    for i,s in enumerate(LINES):
        on=cl(q-i);p.tx(s,50,160+i*58,42,'#ffffff',.30+.65*on,'Inter SemiBold')
        if 0<on<1:p.rr(44,160+i*58-40,(p.tw(s,'Inter SemiBold',42)+14)*on,52,8,'#ffffff',.2)
    m0=im.copy();m1=put_m(im,'w2',t,wrap=.2,sh=.3)   # he is only a mosaic to it
    s=cv2.resize(m1[950:],(W//44,970//44),interpolation=cv2.INTER_AREA);s=cv2.addWeighted(s,.45,cv2.cvtColor(cv2.cvtColor(s,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR),.55,0);m1[950:]=cv2.resize(s,(W,970),interpolation=cv2.INTER_NEAREST)
    place(m1,p.out(),540,735,k,rx=(1-k)*60+4,ry=5*math.sin(t*1.4),a=cl(k*2));a=eo(pr(t,5.3,5.55));tag(m1,'could not see this',540,1690,'#ffffff',a,1.25);return m1
def D3(t):
    im=bg(t,1.18+.04*(t-6.5),.5,.44,.9,1);im=put_m(im,'w3',t,wrap=.6,sh=.4);k=1-pr(t,6.5,6.85)
    if k>0:im=cv2.convertScaleAbs(im,alpha=1+.9*k,beta=70*k)
    im=rec(im,t);im=box(im,'w3',t,'face',C['face']+.65,9.2,EM,'face');im=box(im,'w3',t,'handL',C['hands']+.25,9.2,CY,'hand');im=box(im,'w3',t,'handR',C['hands']+.33,9.2,CY,'hand')
    a=seg(t,6.75,9.2,.35,.1);p=Pad(900,300);card(p,0,0,900,300,40,EM,'#0a1614',.93)
    for i,(n,c,q) in enumerate((('smile',EM,.62+.3*math.sin(t*3)),('eyes on camera',CY,.8+.14*math.sin(t*5)),('energy',YE,.35+.6*vol(t)))):
        y=66+i*84;p.tx(n,44,y+14,40,'#ffffff',.92,'Inter SemiBold');p.rr(400,y-16,450,30,15,'#ffffff',.12);p.rr(400,y-16,max(30,450*cl(q)),30,15,c)
    e=back(pr(t,6.75,7.2),1.4);return place(im,p.out(),540,690,e,rx=(1-e)*60+4,ry=6*math.sin(t*1.5),a=a,glow=(BGR(EM),.4))
def tline(w,h,segs,head,t,wave=True):
    """segs: (a,b,colour,label,lift,alpha)"""
    p=Pad(w,h);p.rr(0,h*.0,w,h,30,'#0a1210',.95);p.rr(0,0,w,h,30,None,1,'#ffffff',3,.3)
    for a,b,c,l,up,al in segs:
        x=20+a*(w-40);ww=(b-a)*(w-40)-5
        if ww<4:continue
        p.rr(x,28+up,ww,h*.40,12,c,al)
        if l:p.tx(l,x+ww/2,28+up+h*.27,min(36,ww*.23),'#04130e',al,'Inter Black',.5)
        if wave:
            for j in range(int(ww//10)):q=(.2+.8*abs(math.sin((x+j*10)*.11)*math.sin((x+j*10)*.037+1)))*(.35 if c==RD else 1);p.rr(x+j*10,h*.75+up-h*.13*q,5,h*.26*q,2,c,al*.85)
    hx=20+(w-40)*head;p.rr(hx-3,12,6,h-24,3,'#ffffff');p.ln([(hx-14,6),(hx+14,6),(hx,28)],0,'#fff',1,True,'#ffffff');return p.out()
def D4(t):
    b0=C['boring']+.62;im=bg(t,1.35,.5,.42,.7,5,tn='te');im=put_m(im,'w4',t,wrap=.5,sh=.4);k=back(pr(t,9.15,9.6),1.3);z=ez(pr(t,b0-.1,b0+.35));bl=.55+.45*math.sin(t*14)*(t>b0)
    S=[(0,.26,EM,'',0,1),(.265,.42,EM,'',0,1),(.425,.66,RD if t>b0-.1 else EM,'boring' if t>b0 else '',0,.6+.4*bl if t>b0 else 1),(.665,.84,EM,'',0,1),(.845,1,EM,'',0,1)]
    sp=tline(1000,300,S,lerp(.05,.54,ez(pr(t,9.2,b0+.1))),t);place(im,sp,540,735,lerp(.98,1.45,z)*k,rx=(1-k)*60+4,ry=lerp(-10,4,z),rz=-3*z,a=cl(k*2),glow=(BGR(RD if t>b0 else EM),.6),gr=46)
    if t>b0:
        for i in range(3):q=t-b0-.18*i;place(im,label('z',(54,74,98)[i],'#ffffff',.9,'Inter Black'),(770,820,885)[i]+8*math.sin(t*5+i),1130-60*q-60*i,1,rz=12,a=cl(q*4),sh=0) if q>0 else None
    return im
BUB=[('is my reel good?',1,EM),('bro its fire',0,None),('super!!',0,None),('nice nice',0,None),('10/10',0,None)]
def D5(t):
    im=bg(t,1.5-.04*(t-11),.5,.42,.75,9,tn='bl');t0=C['friends'];g=C['good'];x_=pr(t,g+.02,g+.22)
    for i,(s,me,c) in enumerate(BUB):
        a=t0+(.05,.55,.95,1.30,1.65)[i];k=back(pr(t,a,a+.32),1.9)
        if k<=0:continue
        def f(s=s,me=me):
            q=Pad(8,8);w=int(q.tw(s,'Inter SemiBold',50))+90;p=Pad(w,118);p.rr(0,0,w,118,52,EM if me else '#23302c');p.rr(0,0,w,118,52,p.lg(0,0,0,118,(0,'#ffffff',.22),(.6,'#ffffff',0)));p.tx(s,45,77,50,'#04130e' if me else '#ffffff',1,'Inter SemiBold');return p.out()
        sp=memo(('bb',i),f);w=sp.shape[1];X=(1020-w/2) if me else 60+w/2+(0,0,210,60,330)[i];Y=(505,640,770,900,1010)[i];place(im,sp,X+4*math.sin(t*2+i),Y,k,rz=(1-k)*(-20 if me else 20)+1.2*math.sin(t*2+i),a=cl(k*2)*(1-.45*x_),glow=(BGR(EM),.35) if me else None,sho=14)
    if x_>0:
        q=back(x_,1.8)
        def f():p=Pad(640,170);p.rr(6,6,628,158,30,None,1,RD,14);p.tx('NOT HELPFUL',320,112,80,RD,1,'Inter Black',.5);return p.out()
        place(im,memo('nh',f),540,790,1.35*lerp(1.8,1,eo(x_)),rz=-9,a=x_,glow=(BGR(RD),.6))
    return put_m(im,'w5',t,wrap=.5,sh=.4)
def D6(t):
    u0=C['upload'];f4=C['four'];im=bg(t,1.5+.12*(t-14),.5,.555,1.0,2,rot=(t-14)*10);go=u0+.62;im=add_(im,halo((150,255,90)),540,735,1.5+.1*math.sin(t*9),.55)
    k=back(pr(t,u0-.05,u0+.3),1.3);e=ei(pr(t,go,go+.42))
    if e<1:
        p=Pad(700,430);p.img(still(4,700,430),0,0,r=40);p.rr(0,0,700,430,40,None,1,'#ffffff',6);p.rr(26,330,300,72,18,'#000000',.65);p.tx('raw_video.mp4',46,378,38,'#ffffff',1,'Inter SemiBold');place(im,p.out(),540,lerp(760,735,e),lerp(1.12,.05,e)*k,rx=(1-k)*70,ry=lerp(-14,60,e),rz=lerp(3,200,e),a=1-ei(pr(t,go+.3,go+.42)),glow=(BGR(EM),.7),gr=46);place(im,obj('play_em')[0],540,lerp(740,735,e),.36*k*(1-e),0,10*math.sin(t*3),rz=200*e)
    im=burst(im,540,735,t,go+.36,BGR(EM),640,26,.6,9)
    for i in range(4):
        a=f4-.05+.10*i;q=back(pr(t,a,a+.4),1.8)
        if q>0:
            def f(i=i):p=Pad(430,240);card(p,0,0,430,240,40,(EM,CY,YE,'#b18cff')[i],'#0a1614',.95);p.tx('ask',200,102,38,'#ffffff',.6,'Inter SemiBold');bars(p,200,134,(180,130),20,38,'#ffffff',.3);return p.out()
            X,Y=((300,620),(780,620),(300,880),(780,880))[i];place(im,memo(('ask',i),f),lerp(540,X,min(1,q)),lerp(735,Y,min(1,q)),1.03*q,ry=(1-q)*140+5*math.sin(t*1.7+i),rz=(1-q)*90,a=cl(q*2),glow=(BGR((EM,CY,YE,'#b18cff')[i]),.5));word3d(im,str(i+1),'em',lerp(540,X-125,min(1,q)),lerp(735,Y+4,min(1,q)),104*q,None,cl(q*2),ry=10*math.sin(t*2+i))
    return put_m(im,'w6',t,wrap=.6,sh=.4)
def qhead(im,t,n,txt,a,b,col=EM):
    al=seg(t,a,b,.3,.2);k=back(pr(t,a,a+.4),1.7)
    if al<=0:return im
    def f():q=Pad(8,8);w=int(q.tw(txt,'Inter Bold',46))+190;p=Pad(w,110);p.rr(0,0,w,110,55,'#0a1614',.95);p.rr(0,0,w,110,55,None,1,col,4);p.tx(txt,150,72,46,'#ffffff',1,'Inter Bold');return p.out()
    sp=memo(('qh',n),f);place(im,sp,540,500,k,rx=(1-k)*-60,a=al,glow=(BGR(col),.5));return word3d(im,str(n),'em',540-sp.shape[1]/2+78,491,84*k,None,al,ry=20*math.sin(t*2.4))
def D7(t):
    im=bg(t,1.32+.02*(t-17),.5,.42,.75,6,tn='te');a1,a2=C['q1'],C['q2'];st_=C['stop'];
    im=qhead(im,t,1,'where would you stop?',a1,a2-.05);im=qhead(im,t,2,'which parts to cut?',a2,20.95,CY)
    a=seg(t,a1+.05,a2-.04,.3,.2)
    if a>0:   # people leaving
        k=back(pr(t,a1+.05,a1+.5),1.3);p=Pad(920,440);card(p,0,0,920,440,40,EM,'#0a1614',.95);q=ez(pr(t,st_-.15,st_+.95));fx=lambda x:.12+.10*x if x<.52 else .172+.62*(1-math.exp(-(x-.52)*9))*1.0 if x<.75 else .72+.12*(x-.75);P=[(60+800*x,50+330*fx(x)) for x in np.linspace(0,max(.01,q),60)];p.ln(P+[(P[-1][0],395),(60,395)],0,'#fff',1,True,p.lg(0,50,0,395,(0,EM,.5),(1,EM,.02)));p.ln(P,10,EM)
        for i in range(5):p.ln([(60,60+i*84),(860,60+i*84)],2,'#ffffff',.08)
        d=pr(t,st_+.42,st_+.6);X,Y=60+800*.53,50+330*fx(.53)
        if d>0:p.ln([(X,40),(X,395)],5,RD,d);p.ci(X,Y,20*back(d,2.5),RD,1,'#ffffff',6);p.rr(X+30,44,300,70,20,RD,d);p.tx('they leave here',X+180,91,36,'#ffffff',d,'Inter Bold',.5)
        for i in range(5):p.tx(f'0:{i*5:02d}',60+i*200,428,28,'#ffffff',.6,'Inter Medium',.5)
        place(im,p.out(),540,795,k,rx=(1-k)*60+4,ry=6*math.sin(t*1.4),a=a,glow=(BGR(EM),.45),gr=44)
    a=seg(t,a2+.05,21.1,.3,.1)
    if a>0:
        k=back(pr(t,a2+.05,a2+.5),1.3);c=C['cutq']+.88;m=ez(pr(t,c+.22,c+.6));fl=pr(t,c,c+.5);rd=pr(t,a2+.5,a2+.7);S=[];x=0
        for i,(w,b) in enumerate(((.17,0),(.13,1),(.20,0),(.10,1),(.16,0),(.12,1),(.12,0))):
            w2=w*(1-m) if b else w
            S.append((x,x+w2,RD if b and rd>.5 else EM,'',(ei(fl)*420 if b else 0),(1-fl) if b else 1));x+=w2
        sp=tline(980,320,S,.02+.9*pr(t,a2+.1,21)*lerp(1,.65,m),t);place(im,sp,540,800,k,rx=(1-k)*60+4,ry=6*math.sin(t*1.4),a=a,glow=(BGR(CY),.45),gr=44);im=burst(im,540,800,t,c+.5,BGR(EM),560,24,.5)
        for x_ in(.235,.55,.82):
            f=1-pr(t,c,c+.18);
            if t>c-.06 and f>0:X=50+980*x_;cv2.line(im,(int(X+70),int(620)),(int(X-70),int(980)),(255,255,255),int(4+12*f),cv2.LINE_AA)
        e=back(pr(t,c+.5,c+.85),1.8);place(im,pill('shorter. faster.','#04130e',EM,44,34,'Inter Black'),540,1010,e,a=a*cl(e*2)) if e>0 else None
    return put_m(im,'w7',t,wrap=.5,sh=.4)
def D8(t):
    im=bg(t,1.42-.02*(t-21),.5,.42,.75,6,tn='cy');a3,a4=C['q3'],C['q4'];b_=C['best']+.4;hk=C['hook']-.12;cp=C['caps']
    im=qhead(im,t,3,'find my best line',a3,a4-.05);im=qhead(im,t,4,'write my captions',a4,26.6,CY)
    a=seg(t,a3+.05,a4-.04,.3,.2)
    if a>0:
        k=back(pr(t,a3+.05,a3+.5),1.3);g=eo(pr(t,b_,b_+.3));m=ez(pr(t,hk-.25,hk+.2));N=[.2,.16,.2,.18,.24];cols=[EM]*5
        ps=[0,.2,.36,.56,.74];sh_=.18*m;S=[]
        for i in range(5):
            x=ps[i]+(sh_ if i<3 else 0)
            if i==3:continue
            S.append((x,x+N[i],'#1d6b50',None,0,1))
        sp=tline(980,320,S,.02+.9*pr(t,a3+.1,b_)*(1-m)+.0,t);place(im,sp,540,890,k,rx=(1-k)*60+4,ry=5*math.sin(t*1.4),a=a,glow=(BGR(EM),.35),gr=44)
        def f():p=Pad(178,250);p.rr(0,0,178,250,20,p.lg(0,0,0,250,(0,'#ffe98a',1),(1,'#ffb400',1)));p.rr(0,0,178,250,20,None,1,'#ffffff',6);p.ln([(89,40),(105,84),(152,86),(115,114),(128,160),(89,133),(50,160),(63,114),(26,86),(73,84)],4,'#7a4a00',1,True,'#7a4a00');p.tx('best line',89,215,32,'#3a2300',1,'Inter Black',.5);return p.out()
        def f0():p=Pad(178,250);p.rr(0,20,178,128,14,'#1d6b50');[p.rr(8+j*12,205-30*abs(math.sin(j*1.3)),6,60*abs(math.sin(j*1.3)),3,'#1d6b50') for j in range(14)];return p.out()
        X=lerp(50+20+940*.83,50+20+940*.09,m);Y=lerp(890-22,880,m)-190*math.sin(math.pi*m);place(im,memo('bl1',f) if g>.3 else memo('bl0',f0),X,Y,lerp(.94,1.12,g)*(1+.35*math.sin(math.pi*m)),rz=-14*math.sin(math.pi*m)+2*math.sin(t*5)*g*(1-m),ry=360*m if 0<m<1 else 0,a=a*cl(k*2),glow=(BGR(YE),.9*g) if g>0 else None,gr=40)
        if m>=1:im=burst(im,X,Y,t,hk+.2,BGR(YE),420,20,.5);e=back(pr(t,hk+.12,hk+.4),2.2);place(im,pill('HOOK','#3a2300',YE,64,36,'Inter Black'),X+30,690,e,rz=-6,a=a,glow=(BGR(YE),.7))
    a=seg(t,a4+.05,26.6,.3,.1)
    if a>0:
        k=back(pr(t,a4+.05,a4+.5),1.3);p=Pad(960,540);card(p,0,0,960,540,40,CY,'#0a1614',.95);p.img(still(8,330,470),30,35,r=26);ti=C['caps']+1.4
        CP=[('0:00','Stop asking friends'),('0:02','Ask this instead'),('0:04','It watched my video'),('0:07','and fixed my hook')];act=int((t*1.3)%4)
        p.rr(48,400,294,70,16,'#000000',.7);p.tx(CP[act][1],195,446,34,YE,1,'Inter Black',.5,270)
        for i,(tm,s) in enumerate(CP):
            y=50+i*116;q=eo(pr(t,cp+.1+.16*i,cp+.4+.16*i));n=int(len(s)*pr(t,cp+.15+.16*i,cp+.75+.16*i))
            if q<=0:continue
            tq=pr(t,ti-.1,ti+.2);p.rr(390,y,540*q,98,24,'#ffffff',.14 if i==act else .06);p.rr(406,y+20,116,58,16,CY if tq>0 else '#ffffff',.18+.82*tq);p.tx(tm,464,y+62,36,'#04130e' if tq>.5 else '#ffffff',q,'Inter Black',.5);p.tx(s[:n],542,y+62,37,'#ffffff',1,'Inter SemiBold',0,372)
        place(im,p.out(),540,850,.99*k,rx=(1-k)*60+4,ry=5*math.sin(t*1.4),a=a,glow=(BGR(CY),.5),gr=46)
    return put_m(im,'w8',t,wrap=.5,sh=.4)
QS=['where they stop watching','which parts to cut','the best hook','captions with times']
def D9(t):
    im=bg(t,1.3+.04*(t-26.4),.5,.44,.85,3);k=back(pr(t,26.45,26.95),1.3);on=C['one'];m=ez(pr(t,on-.3,on+.15))
    if m<1:
        p=Pad(900,560);card(p,0,0,900,560,44,EM,'#0a1614',.96)
        for i,s in enumerate(QS):
            y=34+i*126;q=pr(t,26.75+.22*i,27.05+.22*i);p.rr(30,y,840,110,30,'#ffffff',.06+.07*q);p.ci(92,y+55,34,EM if q>0 else None,q,'#ffffff',4,.5);tick(p,92,y+55,42,q,'#04130e',9);p.tx(s,152,y+72,50,'#ffffff',.5+.5*q,'Inter SemiBold')
        place(im,p.out(),540,755,k*(1-.75*m),rx=(1-k)*60+4,ry=6*math.sin(t*1.4),rz=-10*m,a=cl(k*2)*(1-ei(m)),glow=(BGR(EM),.5),gr=46)
    if m>.35:
        e=back(pr(t,on-.1,on+.35),1.8)
        def f():
            p=Pad(780,300);p.rr(0,0,780,250,70,p.lg(0,0,780,250,(0,EM,1),(1,CY,1)));p.ln([(110,240),(90,298),(200,240)],4,CY,1,True,EM);p.rr(0,0,780,250,70,None,1,'#ffffff',5,.7);p.tx('1 chat',390,175,150,'#04130e',1,'Inter Black',.5);return p.out()
        im=burst(im,540,735,t,on+.05,BGR(EM),620,28,.6,9);place(im,sweep(memo('oc',f),(t-on-.3)/.6,.5,90),540,740,1.08*e,ry=8*math.sin(t*2),a=cl(e*2),glow=(BGR(EM),.8),gr=52)
    return put_m(im,'w9',t,wrap=.5,sh=.4)
def DA(t):
    im=bg(t,1.22,.5,.44,.8,3,tn='te');a=seg(t,30.68,C['comment']-.02,.3,.2)
    if a>0:
        for i in range(4):
            e=back(pr(t,30.72+.12*i,31.15+.12*i),1.6);c=(EM,CY,YE,'#b18cff')[i]
            def f(i=i,c=c):p=Pad(460,280);card(p,0,0,460,280,40,c,'#0a1614',.97);p.tx('PROMPT',160,88,42,'#ffffff',.95,'Inter Black');[p.rr(36,136+j*42,(380,330,240)[(i+j)%3],20,10,'#ffffff',.36) for j in range(3)];return p.out()
            X,Y=((290,600),(790,600),(290,900),(790,900))[i]
            if e>0:place(im,memo(('pm',i),f),X,Y+8*math.sin(t*2+i),1.02*e,rx=(1-e)*70,ry=(1-e)*120+5*math.sin(t*1.6+i),rz=(-3,3,2,-2)[i],a=a*cl(e*2),glow=(BGR(c),.5));word3d(im,str(i+1),'em',X-150,Y-68+8*math.sin(t*2+i),74*e,None,a*cl(e*2))
    im=cta(im,t,C,'WATCH','em','#12b876',btn='#0a2a22');return put_m(im,'wa',t,wrap=.5,sh=.4)
def face():
    P,a,q=mfr('wb',36.2);x,y=q['hd'];x,y=int(x),int(y)-110;s=300;p=P[y-s:y+s,x-s:x+s].astype(np.float32);al=a[y-s:y+s,x-s:x+s,None].astype(np.float32)/255;return (p+np.array([70,90,30])*(1-al)).clip(0,255).astype(np.uint8)
def DB(t):
    im=bg(t,1.3,.5,.44,.85,3);im=follow2(im,t,C,D,'#12b876','Free AI tricks, tools and courses',face=memo('face',face));im=put_m(im,'wb',t,wrap=.5,sh=.4);k=pr(t,D-.34,D-.02);return tr_zoom(im,D0(max(0,t-D)),k) if k>0 else im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(D0,0),shot(D1,2.6,tr_zoom,.38),shot(D2,4.55,tr_whip,.32),shot(D3,6.5),shot(D4,9.1,wl,.32),shot(D5,11.05,tr_zoom,.38),shot(D6,14.0,tr_whip,.34),shot(D7,16.9,tr_zoom,.40),shot(D8,20.75,wl,.34),shot(D9,26.4,tr_zoom,.40),shot(DA,30.6,tr_whip,.34),shot(DB,34.85,tr_zoom,.40)]
def over(im,t):return bar(caps2(im,t,T,acc='#3df0a0'),t,D,EM)
if __name__=='__main__':run('watch',D,SH,over)
