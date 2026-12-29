from duo import *
T=json.load(open(R0+'bunker/timing.json'));C=dict(T['cues']);D=T['D']
RD='#ff3b30';YL='#ffd23f';OR='#ff9a3c';BL='#5fb4ff';INK='#0c1018'
def S_(n):return n if os.path.exists(R0+f'sets/{n}.png') else n+'_t'
FA=lambda:memo('fa',lambda:crop('b2',10.9,290,-110,(120,80,50)))
def bgi(n,w=1512,k=1.,sat=1.):
    def f():b=cv2.imread(R0+f'sets/{S_(n)}.png');b=cv2.resize(b,(w,w*16//9),interpolation=cv2.INTER_CUBIC) if b.shape[1]!=w else b;b=cv2.convertScaleAbs(b,alpha=k) if k!=1 else b;return b
    return memo(('bg',n,w,k,sat),f)
# ---------- the house on the hill
rg=random.Random(7);CT=[(rg.uniform(-.02,1.02),rg.uniform(.002,.030)**1.0,rg.random(),rg.choice([(120,190,255),(150,210,255),(210,230,255),(90,160,255)]),rg.uniform(.6,1.8)) for _ in range(520)]
HZ=.254   # horizon in the picture
def estate(t,z=1.,cx=.5,cy=.5,city=1.,off=None,flash=0,bl=0,k=1.12):
    """city lights sit on the horizon in picture space, then the camera moves over everything"""
    b=bgi('estate',1512,k).copy();h,w=b.shape[:2];y=int(h*HZ)
    if city>0 or flash>0:
        L=np.zeros((340,w,3),np.uint8);o=y-230
        if city>0:
            for (x,d,p,c,r) in CT:
                on=1. if off is None else 1-pr(t,off+x*.95+.18*p,off+x*.95+.18*p+.05)
                if off is not None and 0<t-(off+x*.95)<.25:on*=.4+.6*(math.sin(t*90+p*9)>0)
                on*=city*(.75+.25*math.sin(t*(2+4*p)+p*9))
                if on>.03:cv2.circle(L,(int(x*w*8),int((230+d*h-8)*8)),int(r*8*1.6),tuple(v*on for v in c),-1,cv2.LINE_AA,3)
            g=cv2.GaussianBlur(L,(0,0),9);L=cv2.add(L,cv2.convertScaleAbs(g,alpha=1.8))
            gl=np.zeros((340,w,3),np.float32);yy=np.arange(340)[:,None];xx=np.linspace(0,1,w)[None];of=1. if off is None else np.clip(1-(t-off-xx*.95)/.35,0,1);gl+=(np.exp(-((yy-225)/70.)**2)*of*(.5+.5*np.sin(xx*7+1)**2)*city)[...,None]*np.array((60,96,150));L=cv2.add(L,gl.clip(0,255).astype(np.uint8))
        for i in range(5):
            if flash<=0:break
            a0=flash+(0,.42,.95,1.45,2.0)[i];u=t-a0
            if u>0:
                x=(.16,.42,.26,.60,.10)[i];e=math.exp(-u*3.2)*(1-math.exp(-u*60));yy,xx=np.mgrid[0:340,0:w].astype(np.float32);q=np.exp(-((xx/w-x)/.10)**2-((yy-232)/88.)**2)*e*1.35;L=cv2.add(L,(q[...,None]*np.array((60,150,255))).clip(0,255).astype(np.uint8))
        m=cv2.cvtColor(b[o:o+340],cv2.COLOR_BGR2GRAY);b[o:o+340]=cv2.add(b[o:o+340],L)
    s=memo('strs',lambda:[(rg.random(),rg.random()*HZ*.86,rg.random()) for _ in range(150)])
    for x,yy,p in s:cv2.circle(b,(int(x*w),int(yy*h)),1,tuple(int(v*(.45+.55*math.sin(t*(1+3*p)+p*20)**2)) for v in (235,215,190)),-1,cv2.LINE_AA)
    if bl:b=cv2.GaussianBlur(b,(0,0),bl)
    return cam(b,z,cx,cy)
def studio(t,z=1.04,cx=.5,dim=1.):
    b=memo('stb',lambda:cv2.GaussianBlur(cv2.resize(cv2.imread(R0+f'sets/{S_("studio")}.png'),(1296,2304),interpolation=cv2.INTER_CUBIC),(0,0),3.2));return dust(cam(cv2.convertScaleAbs(b,alpha=.80*dim),z,cx,.5),t,(190,140,90),16,4,10)
def desk(im,t,z=1.):
    def f():
        d=cv2.imread(R0+f'sets/{S_("desk")}.png',-1);d=(d/257).astype(np.uint8) if d.dtype==np.uint16 else d;d=cv2.resize(d,(W,H),interpolation=cv2.INTER_CUBIC);d=cv2.warpAffine(d,np.float32([[1,0,0],[0,.62,1625-.62*1413]]),(W,H),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE);a=d[:,:,3:].astype(np.float32)/255;return np.dstack([(d[:,:,:3]*a).astype(np.uint8),d[:,:,3]])
    d=memo('dsk',f)
    if z!=1:d=cv2.warpAffine(d,cv2.getRotationMatrix2D((W/2,1640),0,z),(W,H),flags=cv2.INTER_LINEAR)
    return over_(im,d)
def anchor(t,id,fn,z=1.04,cx=.5):
    im=studio(t,z,cx);im=fn(im) if fn else im;im=put_m(im,id,t,wrap=.42,sh=.42);return desk(im,t,1+(z-1.04)*.8)
def screen(im,draw,w,h,y,k,col=BL,ry=0,key=None):
    """the panel that hangs behind the anchor"""
    if k<=0:return im
    p=Pad(w,h);p.rr(0,0,w,h,30,p.lg(0,0,0,h,(0,'#142347',.97),(1,'#0a1228',.97)));draw(p);p.rr(0,0,w,h,30,None,1,col,5,.9);return place(im,p.out(),540,y,k,rx=(1-k)*40+2,ry=ry+3*math.sin(t_[0]*1.1),a=cl(k*2),glow=(BGR(col),.55),gr=50,sh=.4)
t_=[0]
def big(im,s,y,sz,k,col='#ffffff',box=None,rz=0,x=540,mx=880,sh=.65):
    if k<=0:return im
    def f():
        q=Pad(8,8);z=sz;w=q.tw(s,'Inter Black',z)
        if w>mx:z*=mx/w;w=mx
        p=Pad(int(w)+80,int(z*1.25))
        if box:p.rr(0,0,p.w,p.h,24,box)
        p.tx(s,40,z*.98,z,col,1,'Inter Black');return p.out()
    e=back(k,1.6);return place(im,memo(('bg_',s,col,sz),f),x,y+(1-e)*50,.6+.4*e,rx=(1-e)*50,rz=rz,a=cl(k*2.5),sh=sh)
def rich(p,L,x,y,sz,lh,font='Inter Black'):
    for i,R in enumerate(L):
        X=x-sum(p.tw(s,font,sz) for s,_ in R)/2
        for s,c in R:X+=p.tx(s,X,y+i*lh,sz,c,1,font)
HL=[[('This house is ready for',INK)],[('the END of the world.','#e0241b')]]
def head(im,t,b=3.3):
    o=ez(pr(t,b-.25,b))
    if o>=1:return im
    def f():p=Pad(960,236);p.rr(0,0,960,236,30,'#ffffff');rich(p,HL,480,100,70,84);return p.out()
    return place(im,memo('hd',f),540,250-o*430,1,rz=-.5*math.sin(t*1.2),sh=.5)
def vign(im,a):
    v=memo('vg',lambda:cv2.merge([(255*(1-np.clip((np.hypot(*np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H)))-.35)/1.05,0,1)**1.3)).astype(np.uint8)]*3));return cv2.addWeighted(im,1-a,cv2.multiply(im,v,scale=1/255.),a,0)
def P0(t):
    im=estate(t,1.02+.10*ez(pr(t,1.4,3.45)),.5,.50,1,C['dark']+.98);im=put_m(im,'c0',t,wrap=.35,sh=.50);return head(im,t)
def pin(im,t,t0,x,y,X,Y,s,sub,col=YL):
    """callout: dot on the object, line, label"""
    k=eo(pr(t,t0,t0+.35))
    if k<=0:return im
    u=(t*1.2)%1;ripple(im,(int(x),int(y)),(int(14+50*u),int(14+50*u)),BGR(col),1-u,5);p=Pad(W,H);p.ci(x,y,13*k,col);p.ci(x,y,5,'#ffffff');p.ln([(x,y),(lerp(x,X,k),lerp(y,Y,k))],5,col,.95);im=over_(im,p.out());q=back(pr(t,t0+.22,t0+.52),1.6)
    if q>0:
        def f():
            z=Pad(8,8);w=int(max(z.tw(s,'Inter Black',66),z.tw(sub,'Inter Bold',40)))+72;p=Pad(w,166);p.rr(0,0,w,166,26,INK,.93);p.rr(0,0,12,166,6,col);p.tx(s,42,76,66,'#ffffff',1,'Inter Black');p.tx(sub,42,134,40,col,1,'Inter ExtraBold');return p.out()
        im=place(im,memo(('pin',s),f),X,Y-70,q,a=cl(q*2),sh=.5)
    return im
def proj(z,cx,cy,x,y):   # picture (0..1) to screen for cam()
    s=max(W/1512,H/2688)*z;ox=min(0,max(W-1512*s,W/2-cx*1512*s));oy=min(0,max(H-2688*s,H/2-cy*2688*s));return x*1512*s+ox,y*2688*s+oy
PT=dict(sun=(.80,.755),well=(.56,.775),tank=(.30,.705))
def P1(t):
    a,b,c=C['power'],C['well'],C['tanks'];m=ez(pr(t,b-.25,b+.30));n=ez(pr(t,c-.25,c+.35));z=lerp(lerp(1.85,1.70,m),1.75,n)+.02*(t-3.4);cx=lerp(lerp(.76,.52,m),.30,n);cy=lerp(lerp(.68,.66,m),.63,n);im=vign(estate(t,z,cx,cy,0,k=1.22),.5);im=dust(im,t,(150,190,255),22,5,16)
    if t<b-.15:im=pin(im,t,a+.35,*proj(z,cx,cy,*PT['sun']),540,560,'OWN ELECTRICITY','solar + generators')
    if b-.1<t<c-.1:im=pin(im,t,b+.10,*proj(z,cx,cy,*PT['well']),540,560,'OWN WELL','about 600 feet deep',BL)
    if t>c-.05:
        v=eo(pr(t,c+.35,C['five']+.65));k=back(pr(t,c,c+.4),1.3);p=Pad(900,470);p.rr(0,0,900,470,40,INK,.93);p.rr(0,0,900,470,40,None,1,BL,5);p.tx('WATER STORED',450,84,48,BL,1,'Inter Black',.5);N=int(500000*v);s=f'{N//100000},{N//1000%100:02d},{N%1000:03d}' if N>=100000 else f'{N:,}'
        p.tx(s+('+' if v>=1 else ''),450,232,140,'#ffffff',1,'Inter Black',.5,800);p.tx('litres',450,328,50,'#ffffff',.8,'Inter Bold',.5);p.rr(60,360,780,62,31,'#ffffff',.14);p.c.save();p.path(60,360,780,62,31);p.c.clip();w=780*v
        P=[(60,430)]+[(60+x,364+8*math.sin(x*.03+t*7)) for x in range(0,int(w)+1,12)]+[(60+w,430)];p.ln(P,0,BL,1,True,'#2f8dff');p.c.restore();place(im,p.out(),540,520,k,rx=(1-k)*40,ry=4*math.sin(t*1.3),a=cl(k*2),sh=.5,glow=(BGR(BL),.4))
        x,y=proj(z,cx,cy,*PT['tank']);u=(t*1.2)%1;ripple(im,(int(x),int(y)),(int(20+90*u),int(12+50*u)),BGR(BL),1-u,6)
    return im
def P2(t):
    o=C['owner']
    def scr(im):
        t_[0]=t;k=back(pr(t,o-.15,o+.30),1.3)
        if k<=0:return screen(im,lambda p:(p.tx('YEARS AGO',400,160,110,'#ffffff',1,'Inter Black',.5),),800,240,430,back(pr(t,9.45,9.85),1.3),YL)
        def f():
            p=Pad(760,560);p.rr(0,0,760,560,10,'#f4efe4');p.tx('THE INTERVIEW',44,84,54,INK,1,'Inter Black');p.tx('2016',716,82,40,'#e0241b',1,'Inter Black',1.);p.rr(44,106,672,5,1,INK);p.tx('\u201c',36,260,190,'#e0241b',1,'Inter Black');bars(p,150,170,[540,500,520],22,44,INK,.22);p.tx('what I keep ready:',150,372,56,INK,1,'Inter Black');bars(p,44,430,[670,620,300],20,40,INK,.16);return p.out()
        q=pr(t,11.40,11.75);im=place(im,memo('mag',f),540,440,k*(1+.05*ez(pr(t,o,12.7))),rx=(1-k)*40+3,ry=5*math.sin(t*1.1),rz=-2,a=cl(k*2),sh=.6);return im
    return anchor(t,'b2',scr,1.04+.03*pr(t,9.3,12.75),.48)
NI=((.24,.365),(.765,.375),(.24,.70),(.765,.68));NW=(('GUNS',RD),('GOLD',YL),('ANTIBIOTICS','#4fe0c0'),('GAS MASKS',OR))
def P3(t):
    A=[C['guns'],C['gold'],C['pills'],C['masks']];i=max([0]+[j for j in range(4) if t>=A[j]-.16]);j=max(0,i-1);k=ez(pr(t,A[i]-.16,A[i]+.14)) if i else 1;z=2.02+.10*pr(t,A[i],A[i]+1.1)-.35*math.sin(math.pi*k)*(i>0);cx=lerp(NI[j][0],NI[i][0],k);cy=lerp(NI[j][1],NI[i][1],k)
    b=bgi('stash',1512,1.15);im=cam(b,z,cx,cy);v=math.sin(math.pi*k)*(i>0)
    if v>.05:n=int(v*70)|1;im=cv2.blur(im,(n,1) if i!=2 else (n,n//2|1))
    im=vign(im,.55);im=dust(im,t,(140,190,235),26,6,18);s,c=NW[i];im=big(im,s,330,210 if len(s)<6 else 150,pr(t,A[i]-.03,A[i]+.20),INK if c!=RD else '#ffffff',c,-2+i);p=Pad(300,70)
    for q in range(4):p.ci(45+70*q,35,13,'#ffffff' if q<=i else '#ffffff',1 if q<=i else .3)
    return place(im,p.out(),540,470,1,sh=0)
def man(p,x,y,s,col,hat=None):
    p.ci(x,y-s*.62,s*.30,col);p.ln([(x-s*.62,y+s*.55),(x-s*.56,y+s*.02),(x-s*.30,y-s*.22),(x+s*.30,y-s*.22),(x+s*.56,y+s*.02),(x+s*.62,y+s*.55)],0,col,1,True,col)
    if hat=='h':p.c.new_path();p.c.arc(x,y-s*.66,s*.38,math.pi,0);p.c.close_path();p.col(col);p.c.fill();p.rr(x-s*.46,y-s*.70,s*.92,s*.09,s*.04,col)
    if hat=='s':p.rr(x-s*.52,y-s*.84,s*1.04,s*.09,s*.04,col);p.rr(x-s*.28,y-s*1.12,s*.56,s*.34,s*.08,col)
def P4(t):
    q,a,b,n=C['who'],C['soldier'],C['spy'],C['no']
    def scr(im):
        for i,(t0,nm,h,x) in enumerate(((a,'SOLDIER?','h',285),(b,'SPY?','s',795))):
            k=back(pr(t,t0-.05,t0+.30),1.4)
            if k<=0:continue
            def d(p,h=h,nm=nm):p.ci(225,235,165,'#ffffff',.06);man(p,225,262,205,'#9fb4dd',h);p.tx(nm,225,470,68,'#ffffff',1,'Inter Black',.5)
            p=Pad(450,520);p.rr(0,0,450,520,34,p.lg(0,0,0,520,(0,'#16264d',.97),(1,'#0a1228',.97)));d(p);p.rr(0,0,450,520,34,None,1,BL,5);x_=pr(t,n-.02+.08*i,n+.14+.08*i)
            if x_>0:p.ln([(80,90),(80+290*min(1,x_*2),90+300*min(1,x_*2))],34,RD);p.ln([(370,90),(370-290*max(0,x_*2-1),90+300*max(0,x_*2-1))],34,RD) if x_>.5 else None
            im=place(im,p.out(),x,440,k,rx=(1-k)*40,ry=(8 if i==0 else -8)+2*math.sin(t*1.4),a=cl(k*2),glow=(BGR(RD if x_>0 else BL),.5),gr=46,sh=.45)
        if t<a-.02:im=big(im,'WHO IS HE?',430,170,pr(t,q-.02,q+.25)*(1-pr(t,a-.15,a-.02)),INK,YL,-2)
        return im
    return shake(anchor(t,'b4',scr,1.04+.05*pr(t,16.2,19.3),.52),t,n,12,.3)
def P5(t):
    a,s=C['man'],C['sam'];k=ez(pr(t,s-.15,s+.15));im=estate(t,1.9-.25*ez(pr(t,19.2,22.1)),.5,.50,0,bl=0,k=.95);im=cv2.GaussianBlur(cv2.resize(im,(270,480)),(0,0),2.2);im=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC);im=vign(im,.8);im=cv2.convertScaleAbs(im,alpha=.62)
    im=add_(im,halo((70,150,255)),540,800,3.4,.55*k)
    im=big(im,'THE MAN BEHIND',lerp(640,275,k),104,pr(t,a,a+.28));im=big(im,'ChatGPT',lerp(810,460,k),210,pr(t,a+.62,a+.86),INK,'#ffffff',-1.5)
    if t>s-.05:
        im=big(im,'SAM',790,330,pr(t,s,s+.20),YL);im=big(im,'ALTMAN',1080,300,pr(t,s+.20,s+.42),YL,mx=960);im=burst(im,540,930,t,s+.05,BGR(YL),760,30,.55)
    return shake(im,t,s+.02,16,.35)
WD=(('under','UNDERGROUND','#e8edf2',520,0),('heavy','HEAVY','#e8edf2',650,1),('reinf','REINFORCED...','#e8edf2',780,0))
def P6(t):
    h,j,b=C['hesaid'],C['just'],C['base'];im=cam(bgi('blast',1512,1.18),1.0+.10*ez(pr(t,22,28.2)),.5,.44);r=.5+.5*math.sin(t*5);im=cv2.addWeighted(im,1,np.full_like(im,(6,8,60)),.35*r*(1-pr(t,b,b+.2)),0);dm=pr(t,j-.1,j+.2);im=cv2.convertScaleAbs(im,alpha=1-.38*dm);im=dust(im,t,(170,200,220),24,8,12)
    im=big(im,'IS THERE',330,130,pr(t,C['isthere'],C['isthere']+.22)*(1-pr(t,h-.12,h)));im=big(im,'A BUNKER?',500,190,pr(t,C['isthere']+.18,C['isthere']+.42)*(1-pr(t,h-.12,h)),INK,YL,-1.5)
    im=big(im,'NO.',430,380,pr(t,h+.25,h+.45)*(1-pr(t,j+.12,j+.28)),'#ffffff',RD,-2);im=big(im,'just...',330,120,pr(t,j+.05,j+.3),'#cfd8e6',mx=600)
    for c,s,col,y,_ in WD:im=big(im,s,y-55,128,pr(t,C[c]-.02,C[c]+.2),col,'#2a3440')
    if t>b-.03:im=big(im,'BASEMENTS',890,175,pr(t,b-.02,b+.22),INK,YL,-2.5)
    im=shake(im,t,C['under'],9,.25);im=shake(im,t,C['heavy'],11,.25);im=shake(im,t,C['reinf'],13,.25);return put_m(im,'c6',t,wrap=.4,sh=.45)
def P7(t):
    g,m,p_=C['guess'],C['half'],C['plan']
    def scr(im):
        t_[0]=t;k=back(pr(t,g-.25,g+.15),1.25)
        if t<g-.2:return big(im,"HE'S NOT ALONE",430,150,pr(t,C['alone'],C['alone']+.25)*(1-pr(t,g-.32,g-.2)),INK,YL,-2)
        def d(p):
            p.tx("SILICON VALLEY'S RICHEST",460,78,50,'#ffffff',1,'Inter Black',.5)
            for i in range(10):
                x,y=110+(i%5)*175,215+(i//5)*205;q=eo(pr(t,g+.10+.05*i,g+.35+.05*i));on=i<6 and t>m+.10*i;man(p,x,y,78*q,YL if on else '#5a6f9e')
                if on:z=back(pr(t,m+.10*i,m+.10*i+.25),2);p.ci(x+52,y-62,27*z,'#16b46a');tick(p,x+52,y-62,32*z,1,'#ffffff',7)
            z=eo(pr(t,p_,p_+.3));p.rr(60,515,800*z,92,26,YL);p.tx('MORE THAN HALF: ESCAPE PLAN',460,580,46,INK,z,'Inter Black',.5,740);p.tx("one billionaire's guess, 2017",460,655,32,'#ffffff',.65,'Inter Bold',.5)
        return screen(im,d,920,690,440,k,YL)
    return anchor(t,'b7',scr,1.04+.04*pr(t,28.1,33.6),.5)
def P8(t):
    o,i,n=C['our'],C['inv'],C['noodles'];off=pr(t,o+.70,o+.74)*(1-.0);fl=1-.10*abs(math.sin(t*13)*math.sin(t*7.3));b=bgi('poor',1512,1.0)
    z=1.02+.05*pr(t,33.5,37)+.62*ez(pr(t,i-.22,i+.12))*(1-ez(pr(t,n-.25,n+.12)))+.72*ez(pr(t,n-.25,n+.12));cx=lerp(lerp(.5,  .33,ez(pr(t,i-.22,i+.12))),.80,ez(pr(t,n-.25,n+.12)));cy=lerp(.52,.57,ez(pr(t,i-.22,i+.12)))
    im=cam(b,z,cx,cy);on=1-off
    if on>.01:im=cv2.addWeighted(im,1,np.full_like(im,(70,82,96)),.55*on,0)
    im=cv2.convertScaleAbs(im,alpha=fl*(1.12 if off else 1.0));im=vign(im,.65*off);im=big(im,'OUR ESCAPE PLAN',360,130,pr(t,o,o+.25)*(1-pr(t,i-.12,i)),INK,YL,-1.5);im=big(im,'1 INVERTER',400,170,pr(t,i-.02,i+.2)*(1-pr(t,n-.1,n)),'#ffffff','#16834f',1.5);im=big(im,'2 PACKETS',330,170,pr(t,n,n+.2),INK,OR,-1.5);im=big(im,'of noodles',510,130,pr(t,n+.45,n+.65),'#ffffff')
    return im
def P9(t):
    k_,w,n,r,e=C['know'],C['wedont'],C['nothing'],C['rich'],C['exp']
    def scr(im):
        t_[0]=t
        if t<n-.05:
            q=back(pr(t,k_-.02,k_+.35),1.4);p=Pad(700,700);p.tx('?',350,600,720,YL,1,'Inter Black',.5);im=add_(im,halo((60,160,255)),540,420,2.6,.5*cl(q));return place(im,p.out(),540,430,q*(1+.03*math.sin(t*5)),ry=18*math.sin(t*1.8),a=cl(q*2)*(1-pr(t,n-.15,n-.05)),glow=(BGR(YL),.6),sh=.4)
        if t<r-.1:return big(im,'NOTHING?',430,190,pr(t,n+.08,n+.32)*(1-pr(t,r-.2,r-.1)),'#ffffff','#33415f',1)
        im=big(im,'RICH PEOPLE',250,130,pr(t,r,r+.25));im=big(im,'GET SCARED',400,150,pr(t,r+.55,r+.8),INK,YL,-1);k=back(pr(t,e,e+.35),1.4)
        if k>0:
            v=eo(pr(t,e+.10,e+.95));p=Pad(760,250);p.rr(0,0,760,250,34,'#16834f');p.tx('in building permits',380,206,48,'#ffffff',.9,'Inter ExtraBold',.5);p.tx(f'$ {22.5*v:.1f} million',380,130,96,'#ffffff',1,'Inter Black',.5,700);im=place(im,p.out(),540,612,k,rz=2,ry=5*math.sin(t*1.5),a=cl(k*2),sh=.5)
        return im
    return anchor(t,'b9',scr,1.04+.06*pr(t,36.9,42.5),.47)
def PA(t):
    a,b,c,d=C['strange'],C['same'],C['ifai'],C['nobunk'];im=cam(bgi('blast',1512,.95),1.18-.08*pr(t,42.4,47.8),.5,.42);im=cv2.convertScaleAbs(im,alpha=.62);im=dust(im,t,(120,150,235),24,9,12);im=big(im,'THE STRANGE PART',430,140,pr(t,a,a+.25)*(1-pr(t,b-.12,b)),INK,YL,-2)
    k=back(pr(t,b,b+.35),1.25)
    if k>0:
        p=Pad(940,740);p.rr(0,0,940,740,36,'#f6f1e6');p.tx('\u201c',44,190,210,RD,1,'Inter Black')
        L=((c,'If AGI goes wrong,',INK,190),(d,"no bunker's",RD,330),(d+.40,'going to help',INK,450),(C['any'],'anyone.',INK,585))
        for t0,s,col,y in L:q=eo(pr(t,t0-.03,t0+.22));p.tx(s,170,y+22*(1-q),94 if s[:3]!='no ' else 128,col,q,'Inter Black',0,720) if q>0 else None
        q=eo(pr(t,b+.15,b+.5));p.rr(44,640,852,4,1,INK,.25);p.tx('Sam Altman, to TIME, 2023',44,698,42,INK,.75*q,'Inter Bold');place(im,p.out(),540,520,k,rx=(1-k)*40+2,ry=4*math.sin(t*1.1),rz=-1,a=cl(k*2),sh=.6)
    return put_m(shake(im,t,d,10,.3),'ca',t,wrap=.4,sh=.45)
def PB(t):
    s,w,n,b=C['so'],C['why'],C['notai'],C['bombs'];im=estate(t,1.14-.10*pr(t,47.6,52.7),.42,.44,.55,None,b+.30 if t>b+.25 else 0,k=1.05);im=vign(im,.35)
    im=big(im,'WHY GET READY?',420,150,pr(t,w,w+.25)*(1-pr(t,n-.12,n)),INK,YL,-1.5)
    if t<b-.02:
        k=pr(t,n+.35,n+.6)*(1-pr(t,b-.15,b-.02));im=big(im,'because of AI',420,150,k,'#ffffff','#33415f');q=eo(pr(t,n+.95,n+1.25))
        if q>0 and k>0:p=Pad(960,60);p.ln([(20,30),(20+920*q,30)],24,RD);im=place(im,p.out(),540,425,1,rz=-3,a=k,sh=.3)
    im=big(im,'PEOPLE ARE',310,140,pr(t,b+.30,b+.52));im=big(im,'DROPPING BOMBS',480,150,pr(t,C['drop']-.02,C['drop']+.2),'#ffffff',RD,-1.5);im=big(im,'AGAIN.',650,170,pr(t,C['drop']+.55,C['drop']+.75))
    if t>b+.3:
        for i in range(5):im=shake(im,t,b+.32+(0,.42,.95,1.45,2.0)[i],7,.28)
    return put_m(im,'cb',t,wrap=.38,sh=.5)
def wifi(p,x,y,s,n,col):
    p.ci(x,y,s*.13,col if n>0 else '#55617d')
    for i in range(3):p.arc(x,y,s*(.38+.27*i),-math.pi*.78,-math.pi*.22,s*.13,col if n>i+1 else '#55617d')
def PC(t):
    f=C['follow'];n=C['net']
    def scr(im):
        im=follow2(im,t,C,D,'#1f7cff','AI stories, told simply',y=400,face=FA());g=4 if t<n+.45 else 4-int(min(4,(t-n-.45)/.13));k=back(pr(t,n,n+.3),1.5)
        if k>0:p=Pad(260,220);wifi(p,130,180,170,g,'#ffffff' if g else '#ffffff');place(im,p.out(),540,745,k,a=cl(k*2),sh=.4)
        return im
    im=anchor(t,'bc',scr,1.04,.5);e=pr(t,D-.42,D-.36)
    if e>0:im=cv2.convertScaleAbs(im,alpha=max(0.10,1-e)*(1 if math.sin(t*140)>0 or t>D-.25 else 2.2))
    if t>D-.16:im=cv2.addWeighted(im,1-pr(t,D-.16,D),P0(0.0),pr(t,D-.16,D),0)
    return im
def caps(im,t):
    for i,c in enumerate(T['chunks']):
        e=min(c['e'],c['w'][-1][1]+1.05);a=-.5 if i==0 else c['s']
        if a-.03<=t<e-.03:
            def f(c=c):
                q=Pad(8,8);F='Inter ExtraBold';z=78;sp=21;ws=[q.tw(w[0],F,z) for w in c['w']];tt=sum(ws)+sp*(len(ws)-1);r=min(1,950/tt);z*=r;sp*=r;ws=[w*r for w in ws];tt*=r;p=Pad(W,200);o=Pad(W,200);x=W/2-tt/2
                for w,l in zip(c['w'],ws):p.tx(w[0],x,120,z,'#000000',1,F);o.tx(w[0],x,120,z,YL if w[2] else '#ffffff',1,F);x+=l+sp
                b=p.out();b=cv2.add(cv2.convertScaleAbs(cv2.GaussianBlur(b,(0,0),12),alpha=1.6),cv2.convertScaleAbs(cv2.GaussianBlur(b,(0,0),3),alpha=.9));q=o.out();al=q[:,:,3];return cv2.add(cv2.multiply(b,cv2.merge([255-al]*4),scale=1/255.),q)
            k=eo(pr(t,a-.03,a+.13));return place(im,memo(('cap',i),f),W/2,cb(t)-20+(1-k)*20,.94+.06*k,a=.45+.55*k,sh=0)
    return im
def cb(t):return 1010 if t<3.45 or 22.0<=t<28.12 or 42.47<=t<52.65 else (1430 if t<9.3 or 33.55<t<36.95 or 19.25<t<22 else 1545)
def over(im,t):
    if 21.0<t<22.0 or 24.75<t<28.1 or 12.73<t<16.24:return bar(im,t,D,YL)
    return bar(caps(im,t),t,D,YL)
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(P0,0),shot(P1,3.45,tr_zoom,.36),shot(P2,9.30,tr_whip,.30),shot(P3,12.72,tr_zoom,.30),shot(P4,16.25,wl,.30),shot(P5,19.27,tr_zoom,.30),shot(P6,22.02,tr_whip,.30),shot(P7,28.12,wl,.30),shot(P8,33.57,tr_whip,.30),shot(P9,36.95,wl,.30),shot(PA,42.47,tr_zoom,.32),shot(PB,47.67,tr_dis,.40),shot(PC,52.67,tr_whip,.28)]
if __name__=='__main__':run('bunker',D,SH,over)
