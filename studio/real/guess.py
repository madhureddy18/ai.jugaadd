from kit2 import *
T,C,D=setup('guess');CY='#7fd4ff';GR='#3df08a';PK_='#ff6fae';GO='#ffc94a'
FA=lambda:memo('fa',lambda:crop('qb',37.3,290,-110,(60,30,110)))
X0,Y0,X1,Y1=147,263,939,863;SW_,SH_=X1-X0,Y1-Y0
def bulbs():   # mask of the bulbs round the screen, and where each one sits
    im=memo('sb0',lambda:setbg('quiz',1.)).astype(np.float32);m=np.clip((im.min(2)-200)/50,0,1);k=np.zeros_like(m);k[215:912,98:990]=1;k[Y0+8:Y1-8,X0+8:X1-8]=0;m=cv2.GaussianBlur(m*k,(0,0),9)*2.2;y,x=np.mgrid[0:H,0:W];return np.clip(m,0,1)[...,None],np.arctan2(y-563.,x-543.)
def stage(t,draw=None,key=None,z=1.04,cx=.5,cy=.34,k=1.,glow=None,win=0.,gk=.45):
    im=memo(('sb',k),lambda:setbg('quiz',k)).copy();M,An=memo('bulbs',bulbs)
    w=.5+.5*np.sin(An*(6 if win<=0 else 10)-t*(5 if win<=0 else 16));y0,y1,x0,x1=190,935,70,1015
    im[y0:y1,x0:x1]=np.clip(im[y0:y1,x0:x1]+M[y0:y1,x0:x1]*w[y0:y1,x0:x1,None]*np.float32([120,205,255]),0,255).astype(np.uint8)
    im[Y0+6:Y1-6,X0+6:X1-6]=(im[Y0+6:Y1-6,X0+6:X1-6]*.18+np.float32([44,16,14])*.82).astype(np.uint8)
    if draw:
        s=draw() if key is None else memo(key,draw);a=s[:,:,3:].astype(np.float32)/255;r=im[Y0:Y1,X0:X1].astype(np.float32);g=cv2.resize(cv2.GaussianBlur(cv2.resize(s[:,:,:3],(SW_//4,SH_//4)),(0,0),7),(SW_,SH_));im[Y0:Y1,X0:X1]=np.clip(r*(1-a)+s[:,:,:3]+g*gk,0,255).astype(np.uint8)
    if glow:im=add_(im,halo(BGR(glow[0])),543,563,6.2,glow[1])
    for s in(-1,1):   # two slow light beams
        L=np.zeros((480,270),np.uint8);a=.26*s+.10*math.sin(t*1.1+s);cv2.fillConvexPoly(L,np.int32([[135+s*95,-8],[135+s*95+10,-8],[int(135+s*95-430*math.tan(a)+44),480],[int(135+s*95-430*math.tan(a)-44),480]]),34);im=cv2.add(im,cv2.cvtColor(cv2.resize(cv2.GaussianBlur(L,(0,0),9),(W,H)),cv2.COLOR_GRAY2BGR))
    return vign(dust(cam(im,z,.5,cy) if cx==.5 else cam(im,z,cx,cy),t,(200,190,255),18,4,8),.26)
def title(im,t,s,t0,t1,bg=GO,fg=INK,sz=70):
    k=pp(t,t0,1.5)*(1-pr(t,t1-.14,t1));return place(im,chip(s,fg,bg,sz,44),540,150,k,rz=-1.2*math.sin(t*1.2),a=cl(k*2),sh=.5,glow=(BGR(bg),.35)) if k>0 else im
def fit(p,s,sz,w):return sz*min(1,w/p.tw(s,'Inter Black',sz))
def line(l1,l2,word=None,t=0,wc=GO,k=1.,sz1=78,sz2=78,blink=True,y1=190,y2=330):   # the sentence with a blank at the end
    p=Pad(SW_,SH_);a=fit(p,l1,sz1,SW_-90);p.tx(l1,SW_/2,y1,a,WH,1,'Inter Black',.5)
    if l2:b=fit(p,l2,sz2,SW_-90);p.tx(l2,SW_/2,y2,b,WH,1,'Inter Black',.5)
    y=y2+170 if l2 else y2
    if word:p.tx(word,SW_/2,y+10,fit(p,word,150,SW_-100)*k,wc,min(1,k),'Inter Black',.5)
    else:p.rr(SW_/2-190,y-10,380,20,10,wc,.45+.55*(.5+.5*math.sin(t*9)) if blink else 1);p.tx('?',SW_/2,y-36,110,wc,.35+.65*(.5+.5*math.sin(t*9)),'Inter Black',.5)
    return p.out()
def bars(hd_,L,u,win=None,foot=None):   # honest bars: full width = 100%
    p=Pad(SW_,SH_);p.tx(hd_,SW_/2,78,fit(p,hd_,46,SW_-80),CY,1,'Inter Bold',.5);n=len(L);h=(SH_-150)/n
    for i,(w,v,c) in enumerate(L):
        y=118+i*h;q=eo(cl((u-.09*i)/.55));s=min(62,h*.56);p.tx(w,46,y+h*.60,s,c if i==0 and win else WH,cl(u*5-i*.4),'Inter Black',0,232);p.rr(300,y+h*.18,330,h*.50,12,'#ffffff',.10);p.rr(300,y+h*.18,max(7,330*v/100*q),h*.50,min(12,max(7,330*v/100*q)/2),c);p.tx(f'{int(v*q)}%' if v>=10 else f'{v*q:.1f}%',SW_-34,y+h*.60,s*.86,c if i==0 and win else WH,cl(u*5-i*.4),'Inter Black',1)
    return p.out()
def dots(im,t,a,b,y=836):   # the think timer
    u=pr(t,a,b)
    if u<=0 or u>=1:return im
    p=Pad(360,40);p.rr(0,12,360,16,8,WH,.25);p.rr(0,12,max(16,360*(1-u)),16,8,GO);return place(im,p.out(),540,y,1,sh=0)
def P0(t):
    st=C['star'];tw=C['twinkle'];hot=t>=st;im=stage(t,(lambda:line('Twinkle, twinkle,','little …','star!' if hot else None,t,GO,back(pr(t,st,st+.28),1.8) if hot else 1)),z=1.03+.05*pr(t,0,3.45)+(.05*(1-pr(t,st,st+.3)) if hot else 0),win=1. if hot else 0,glow=(GO,.55*(1-pr(t,st+.5,st+1.5))+.15) if hot else None)
    im=put_m(im,'q0' if t<3.45 else 'q1',t,wrap=.34,sh=.50);im=title(im,t,'FINISH THE LINE',-1,5.1)
    if not hot:im=dots(im,t,C['twinkle']+1.45,st)
    else:im=burst(im,543,620,t,st,BGR(GO),620,26,.55);im=confetti(im,t,st,[BGR(GO),BGR(CY),BGR(PK_),(255,255,255)],80,5,540,520);im=flash(im,t,st,.18,.35)
    return im
def close(t,a,b,sid,k=.62):
    im=memo('cl',lambda:cv2.GaussianBlur(cam(setbg('quiz',.80),1.5,.5,.30),(0,0),15));im=dust(cam(im,1.03+.05*pr(t,a,b)),t,(150,190,255),26,3,12);im=add_(im,halo(BGR('#ff5f8f')),150,500,4,.30);im=add_(im,halo(BGR('#6f8fff')),930,560,4,.30);return put_m(vign(im,.30),sid,t,wrap=.50,sh=.40)
def P2(t):return close(t,5.25,6.95,'q2')
NW=[('The',None),('cat',None),('sat','next1'),('on','next2'),('the','next3')]
def P3(t):   # words arrive one by one, exactly when he says "next"
    W_=['The','cat'];ts=[C['next1']+.55,C['next2']+.28,C['next3']+.22];n=sum(t>x for x in ts);add=['sat','on','my'][:n];last=ts[n-1] if n else -9
    def d():
        p=Pad(SW_,SH_);ws=W_+add;rows=[ws[:3],ws[3:]];sz=128
        for r,row in enumerate(rows):
            if not row and r:continue
            tw=sum(p.tw(w,'Inter Black',sz) for w in row)+34*(len(row)-1);x=46
            for j,w in enumerate(row):
                i=r*3+j;new=i>=2;k=back(pr(t,ts[i-2],ts[i-2]+.25),1.8) if new else 1;ww=p.tw(w,'Inter Black',sz);p.tx(w,x+ww/2,250+r*190,sz*max(.05,k),GO if new and i==len(ws)-1 else WH,1,'Inter Black',.5);x+=ww+34
            if r==len([q for q in rows if q])-1 and (r==1 or len(row)<3):p.rr(x,250+r*190-6,120,16,8,GO,.5+.5*math.sin(t*12))
        if len(ws)==3:p.rr(46,434,120,16,8,GO,.5+.5*math.sin(t*12))
        return p.out()
    im=stage(t,d,z=1.04+.06*pr(t,6.95,9.35)+.03*(1-pr(t,last,last+.25))*(n>0));im=put_m(im,'q3',t,wrap=.34,sh=.50);return title(im,t,'GUESS, GUESS, GUESS',C['next1']+.1,9.25,CY)
ST=[('star',91.5,GO),('stars',.7,CY),('baby',.5,CY),('angel',.3,CY)];JN=[('John',1.3,CY),('Chris',.8,CY),('David',.7,CY),('Michael',.6,CY)];RH=[('Rahul',35.4,GO),('Sonia',1.2,CY),('Arvind',.6,CY),('Rajiv',.3,CY)]
def P4(t):
    q,p_=C['starq'],C['pct91'];u=t-q;im=stage(t,(lambda:line('Twinkle, twinkle,','little …',None,t)) if u<-.05 else (lambda:bars('“Twinkle, twinkle, little …”',ST,u if u<p_-q-.25 else u,True)),z=1.04+.06*pr(t,9.35,12.95),win=1. if t>p_ else 0,glow=(GO,.4*pr(t,p_,p_+.2)))
    im=put_m(im,'q4',t,wrap=.34,sh=.50);im=title(im,t,'WE TESTED A SMALL AI',C['test']+.1,p_-.02,WH,INK,62);im=big(im,'91% SURE',160,132,pr(t,p_,p_+.2)*(1-pr(t,12.8,12.94)),INK,GO,-2);return burst(im,540,330,t,p_,BGR(GO),520,22,.5)
def P5(t):
    f=C['friend'];im=stage(t,(lambda:line('My best','friend’s name is',None,t)) if t>f-.04 else (lambda:(lambda p:(p.tx('ROUND 2',SW_/2,340,150,GO,1,'Inter Black',.5),p.out())[1])(Pad(SW_,SH_))),z=1.04+.10*ez(pr(t,12.95,16.65)),cy=.32);im=put_m(im,'q5',t,wrap=.34,sh=.50);im=title(im,t,'NOW TRY THIS ONE',C['butnow']+.2,16.5);return dots(im,t,f+1.7,C['noidea'])
def P6(t):
    n,g,j=C['noidea'],C['gives'],C['john'];hot=t>=j
    d=(lambda:bars('Its best guesses for a name',JN,t-n-.15)) if not hot else (lambda:line('My best','friend’s name is','John?',t,PK_,back(pr(t,j,j+.25),1.9)))
    im=stage(t,d,z=1.05+.05*pr(t,16.65,20.05)+(.05*(1-pr(t,j,j+.3)) if hot else 0),glow=(PK_,.35) if hot else None);im=put_m(im,'q6',t,wrap=.34,sh=.50);im=big(im,'NO IDEA',160,150,pr(t,n+.15,n+.35)*(1-pr(t,j-.15,j-.03)),WH,RD,-3)
    if hot:im=big(im,'ONLY 1.3% SURE',160,112,pr(t,j+.16,j+.34),WH,RD,-2);im=shake(im,t,j,20,.4)
    return im
def P7(t):
    r,q=C['reason'],C['rather'];im=close(t,20.05,23.75,'q7');im=big(im,'WHY AI MAKES THINGS UP',190,76,pr(t,r+.15,r+.35),INK,GO,-1.5)
    k=pp(t,q+.15,1.6);im=bubble(im,'John!',205,420,k,WH,INK,1,76) if k>0 else im
    k=pp(t,q+.95,1.6)
    if k>0:im=place(im,memo('sh',lambda:(lambda p:(p.rr(0,0,330,130,50,'#3a3550'),p.tx('I don’t know',165,86,48,'#a9a3c6',1,'Inter Bold',.5,290),p.ln([(24,66),(306,66)],9,RD),p.out())[3])(Pad(330,130))),870,430,k,rz=4,a=cl(k*2),sh=.45)
    return im
def P8(t):
    r,a=C['rahul1'],C['again'];s='My best friend is Rahul.';n=int(cl((t-r)/1.05)*len(s))
    def d():
        p=Pad(SW_,SH_);z=fit(p,s,70,SW_-130);w=p.tw(s,'Inter Black',z)
        if t>r-.1:p.rr(SW_/2-w/2-28,58,w+56,122,26,GR,.95);p.tx(s[:n]+('|' if int(t*6)%2 and n<len(s) else ''),SW_/2-w/2,58+84,z,INK,1,'Inter Black')
        if t>a-.05 or t<r-.1 or 1:p.tx('My best friend’s',SW_/2,290,76,WH,1 if t>a-.05 else .35,'Inter Black',.5);p.tx('name is',SW_/2,382,76,WH,1 if t>a-.05 else .35,'Inter Black',.5)
        if t>a-.05:p.rr(SW_/2-190,520,380,20,10,GO,.45+.55*(.5+.5*math.sin(t*9)));p.tx('?',SW_/2,500,100,GO,.4+.6*(.5+.5*math.sin(t*9)),'Inter Black',.5)
        else:p.rr(SW_/2-190,520,380,20,10,WH,.2)
        return p.out()
    im=stage(t,d,z=1.05+.08*ez(pr(t,23.75,27.4)),cy=.32);im=put_m(im,'q8',t,wrap=.34,sh=.50);im=title(im,t,'TELL IT FIRST',C['tell']+.1,27.3,GR);return dots(im,t,a+.65,C['rahul2'])
def P9(t):
    r,p_,o=C['rahul2'],C['pct35'],C['oneline'];u=t-p_;d=(lambda:line('My best','friend’s name is','Rahul!',t,GR,back(pr(t,r,r+.28),1.9))) if u<-.1 else (lambda:bars('Now its best guesses',RH,u+.1,True))
    im=stage(t,d,z=1.09-.04*pr(t,27.4,28.2)+.05*(1-pr(t,r,r+.3)),win=1.,glow=(GR,.5));im=put_m(im,'q9',t,wrap=.34,sh=.50);im=burst(im,543,620,t,r,BGR(GR),620,26,.55);im=confetti(im,t,r,[BGR(GR),BGR(GO),(255,255,255)],80,8,540,520);im=flash(im,t,r,.18,.35)
    im=big(im,'1% → 35%' if 0 else '35% SURE',160,136,pr(t,p_,p_+.2)*(1-pr(t,o-.12,o)),INK,GO,-2);return big(im,'JUST 1 LINE',160,130,pr(t,o,o+.2),INK,GR,-2)
TH=[('who','WHO YOU ARE','I’m a student in class 10',GO),('what','WHAT YOU WANT','Make me a 5-day plan',CY),('example','1 EXAMPLE','Like this: Day 1, maths, 1 hour',GR)]
def PA(t):
    def d():
        p=Pad(SW_,SH_)
        for i,(c,a,b,col) in enumerate(TH):
            k=back(pr(t,C[c]-.05,C[c]+.28),1.5);y=36+i*182
            if k<=0:p.rr(40,y,SW_-80,164,30,WH,.07);p.tx(str(i+1),112,y+116,96,WH,.25,'Inter Black',.5);continue
            p.rr(40-10*(k-1),y,SW_-80,164,30,WH,min(1,k));p.rr(40,y,144,164,30,col);p.rr(110,y,74,164,0,col);p.tx(str(i+1),112,y+118,104,INK,1,'Inter Black',.5);p.tx(a,212,y+78,fit(p,a,62,500),INK,min(1,k),'Inter Black');p.tx(b,212,y+130,fit(p,b,38,500),'#3c4358',min(1,k),'Inter Bold')
        return p.out()
    im=stage(t,d,z=1.05+.05*pr(t,30.15,34.65),gk=.06);im=put_m(im,'qa',t,wrap=.34,sh=.50);im=title(im,t,'TELL IT 3 THINGS FIRST',C['things3']-.25,34.55,GO,INK,62)
    for c,_,_,col in TH:im=burst(im,200,300+182*[x[0] for x in TH].index(c),t,C[c],BGR(col),240,12,.4)
    return im
def PB(t):
    s,f=C['sendto'],C['follow'];im=memo('pb',lambda:cv2.GaussianBlur(cam(setbg('quiz',.75),1.15,.5,.34),(0,0),11));im=dust(cam(im,1.03+.04*pr(t,34.6,37.9)),t,(150,190,255),20,3,10)
    k=pp(t,s+.95,1.6)*(1-pr(t,f-.12,f))
    if k>0:im=place(im,memo('al',lambda:(lambda p:(p.rr(0,0,760,170,60,WH),p.tx('bro AI always lies',50,112,74,INK,1,'Inter Black',0,660),p.out())[2])(Pad(760,170))),460,420,k,rz=-2+1.5*math.sin(t*3),a=cl(k*2),sh=.5)
    k=pp(t,s+1.75,1.6)*(1-pr(t,f-.12,f))
    if k>0:im=place(im,memo('al2',lambda:(lambda p:(p.rr(0,0,700,170,60,'#23c06a'),p.tx('watch this 😄'[:10],50,112,80,WH,1,'Inter Black'),p.img(cv2.resize(emo('grin'),(104,104)),556,32),p.out())[3])(Pad(700,170))),640,640,k,rz=2,a=cl(k*2),sh=.5,glow=(BGR(GR),.4))
    im=big(im,'SEND THIS TO HIM',190,100,pr(t,s+.1,s+.3)*(1-pr(t,f-.12,f)),INK,GO,-2);k=pp(t,f-.02,1.5)
    if k>0:
        on=t>f+.42
        def fc():
            F_=FA();p=Pad(820,300);p.rr(0,0,820,300,56,'#10142c',.97);p.rr(0,0,820,300,56,None,1,GO,6);p.img(cv2.resize(F_,(210,210)),44,45);p.tx('maddiee.makess',290,128,64,WH,1,'Inter Black',0,480);p.rr(290,166,470,86,30,'#3a4060' if on else '#1f7cff');p.tx('Following ✓'[:9] if on else 'Follow',525,226,54,WH,1,'Inter Bold',.5);return p.out()
        im=place(im,memo(('fc',on),fc),540,540,k*(1-.05*math.exp(-((t-f-.42)/.06)**2)),ry=(1-k)*50,a=cl(k*2),sh=.55)
    return put_m(im,'qb',t,wrap=.34,sh=.48)
def PC(t):   # back to the start, so it loops
    im=stage(t,lambda:line('Twinkle, twinkle,','little …',None,t) if t>C['more']+.1 else (lambda p:(p.tx('ONE MORE',SW_/2,345,140,GO,1,'Inter Black',.5),p.out())[1])(Pad(SW_,SH_)),z=1.03);im=put_m(im,'qc',t,wrap=.34,sh=.50);return title(im,t,'FINISH THE LINE',C['more']-.05,99)
B.cb=lambda t:1560 if 5.25<=t<6.95 or 20.05<=t<23.75 else 1052
def over(im,t):return bar(B.caps(im,t),t,D,GO)
SH=[shot(P0,0),shot(P2,5.25,tr_zoom,.16),shot(P3,6.95,tr_whip,.22),shot(P4,9.35,wl,.24),shot(P5,12.95,tr_whip,.26),shot(P6,16.65,tr_zoom,.16),shot(P7,20.05,tr_zoom,.16),shot(P8,23.75,tr_whip,.24),shot(P9,27.40,tr_zoom,.10),shot(PA,30.15,wl,.26),shot(PB,34.65,tr_whip,.26),shot(PC,37.90,tr_zoom,.16)]
if __name__=='__main__':run('guess',D,SH,over)
