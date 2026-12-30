from kit import *
T,C,D=setup('year')
FA=lambda:memo('fa',lambda:crop('y7',22.95,290,-110,(90,50,100)))
def roof(t,z=1.05,cx=.5,cy=.45,k=1.2):return dust(cam(bgi('roof',1512,k),z,cx,cy),t,(120,170,255),22,5,10)
FWC=[(90,200,255),(200,110,255),(130,255,170),(255,190,90),(120,120,255)]
def show(im,t,t0,n=4,seed=2,gap=.42,hi=(240,620)):
    r=random.Random(seed)
    for i in range(n):im=fw(im,t,t0+gap*i+r.random()*.1,(230,850,520,300,800,560)[i%6],r.uniform(*hi),FWC[(i+seed)%5],r.uniform(250,360),seed*10+i)
    return im
QS=[('JAN','how to wake up at 5 am'),('MAR','why am I always tired'),('MAY','is it too late to change jobs'),('JUL','how to talk to my crush'),('SEP','write my resignation email'),('OCT','how to start a YouTube channel'),('NOV','why did I stop again')]
def qb(m,s,w=760):
    def f():
        p=Pad(w,128);p.rr(0,0,w,128,44,'#ffffff',.96);p.rr(20,28,128,72,26,'#10a37f');p.tx(m,84,80,42,WH,1,'Inter Black',.5);p.tx(s,172,81,44,INK,1,'Inter Bold',0,w-200);return p.out()
    return memo(('qb',m,s,w),f)
def P0(t):
    im=vign(lift(cam(bgi('night',1512,.95),1.08+.08*pr(t,0,2.9),.5,.42),1),.55);im=dust(im,t,(200,170,140),16,5,9)
    for i,(m,s) in enumerate(QS):
        y=1010-((t+.9)*250+i*0-(i*150))%1050;a=cl((y-40)/160)*cl((1010-y)/90)
        if a>0:im=place(im,qb(m,s),540+30*math.sin(i*2.1),y,.98,rz=1.6*math.sin(i*1.7),a=a,sh=.4)
    im=add_(im,halo((210,255,190)),540,1700,2.6,.35+.05*math.sin(t*7));im=put_m(im,'y0',t,wrap=.55,sh=.5)
    def h():p=Pad(940,240);p.rr(0,0,940,240,34,WH);V.rich(p,[[('ChatGPT knows',INK)],[('your whole 2026',RD)]],470,102,86,92);return p.out()
    o=ez(pr(t,2.7,2.95));return place(im,memo('hd',h),540,250-o*450,1,rz=-.6*math.sin(t*1.3),sh=.55)
def flap(s,w,h,c=WH,bg='#14161f'):
    p=Pad(w,h);p.rr(0,0,w,h,30,p.lg(0,0,0,h,(0,'#2a2e40',1),(.5,'#191c2a',1),(.5,'#11131d',1),(1,'#1c2030',1)));p.tx(s,w/2,h*.5+h*.285,h*.80,c,1,'Inter Black',.5);p.rr(0,h/2-3,w,6,0,'#05060a');return p.out()
def clock(im,t,y,k,s=1.,sec=None):
    if k<=0:return im
    sec=sec if sec is not None else min(59,53+int((t-4.3)*2.6));T_='1159'+f'{sec:02d}'
    for i,ch in enumerate(T_):
        x=540+((i-2.5)*150+(i//2-1)*36)*s;im=place(im,memo(('fl',ch,i>3),lambda:flap(ch,140,210,YL if i>3 else WH)),x,y,k*s,rx=(1-k)*60,a=cl(k*2),sh=.5)
    for q in(-1,1):
        for d in(-32,32):im=place(im,memo('dt',lambda:Pad(26,26).ci(13,13,12,YL).out()),540+q*168*s,y+d*s,s*k,sh=.2)
    return im
def P1(t):
    a,m,d=C['ask'],C['mid'],C['dec'];im=roof(t,1.03+.07*pr(t,2.8,6.6));im=show(im,t,d+.1,3,3,.35);k=pp(t,a)*(1-pr(t,m-.16,m-.02));im=big(im,'ONE QUESTION',480,190,pr(t,a+.30,a+.52)*(1-pr(t,m-.16,m-.02)),INK,YL,-2);im=clock(im,t,470,pp(t,m-.05),.98)
    k=pp(t,d-.04,1.7)
    if k>0:im=place(im,memo('d31',lambda:cd(560,170,lambda p:(p.tx('DEC',290,128,120,WH,1,'Inter Black',1),p.tx('31',326,130,128,YL,1,'Inter Black')),RD,40)),540,740,k,rz=-3,a=cl(k*2),sh=.5,glow=(BGR(RD),.5));im=burst(im,540,740,t,d+.06,BGR(YL),600,24,.45)
    return put_m(im,'y1',t,wrap=.42,sh=.45)
QC=[('What did I','WORRY about?','#6f7dff','q1'),('What did I keep','STARTING?','#ff8a2b','q2'),('What did I','NEVER FINISH?','#ff3f6e','q3')]
def P2(t):
    im=vign(lift(cam(memo('rfb',lambda:cv2.GaussianBlur(bgi('roof',1512,1.0),(0,0),8)),1.05+.05*pr(t,6.5,10.7),.5,.4),1),.35);im=dust(im,t,(120,170,255),20,5,10);n=sum(t>=C[q[3]]-.1 for q in QC)
    for i,(a,b,c,q) in enumerate(QC):
        t0=C[q];k=pp(t,t0,1.6,.34)
        if k<=0:continue
        old=1 if n-1>i else 0;m=ez(pr(t,C[QC[i+1][3]]-.1,C[QC[i+1][3]]+.15)) if i<2 else 0;y=330+252*i
        def f():
            p=Pad(960,226);p.rr(0,0,960,226,46,p.lg(0,0,960,0,(0,c,1),(1,V.B.INK if False else '#2a1440',1)));p.ci(116,113,78,WH);u=t
            if i==0:
                P=[(116+ (14+34*abs(math.sin(j*.9)))*math.cos(j*1.35+u*2),113+(14+34*abs(math.sin(j*.9)))*math.sin(j*1.35+u*2)) for j in range(26)];p.ln(P,7,c)
            if i==1:
                p.arc(116,113,44,u*5,u*5+4.6,13,c);an=u*5+4.6;x,y_=116+44*math.cos(an),113+44*math.sin(an);p.ln([(x+22*math.cos(an),y_+22*math.sin(an)),(x-22*math.cos(an),y_-22*math.sin(an)),(x-24*math.sin(an),y_+24*math.cos(an))],0,c,1,True,c)
            if i==2:v=.8*eo(pr(u,t0+.1,t0+.9));p.arc(116,113,46,-1.57,4.71,16,'#e4e7ef');p.arc(116,113,46,-1.57,-1.57+6.28*v,16,c);p.tx(f'{int(v*100)}%',116,127,38,INK,1,'Inter Black',.5)
            p.tx(a,232,82,52,WH,.9,'Inter Bold');p.tx(b,230,172,92,WH,1,'Inter Black',0,700);return p.out()
        im=place(im,f(),540,y,k*(1-.05*m),ry=(1-k)*-80+3*math.sin(t*1.5+i),rz=(1-k)*8,a=cl(k*2)*(1-.25*m),sh=.5,glow=(BGR(c),.55*(1-m)))
    return put_m(im,'y2',t,wrap=.42,sh=.45)
MO='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split()
def P3(t):
    g,l=C['guess'],C['looks'];im=vign(lift(cam(memo('rfb',lambda:cv2.GaussianBlur(bgi('roof',1512,1.0),(0,0),8)),1.08,.5,.4),.85),.35);o=1-ez(pr(t,l-.16,l+.02))
    if o>0:
        k=pp(t,g)*o
        if k>0:im=place(im,memo('gs',lambda:cd(760,420,lambda p:(p.tx('GUESSING',380,190,130,'#a2a8b8',1,'Inter Black',.5,660),p.tx('?  ?  ?',380,340,130,'#cfd4e0',1,'Inter Black',.5)),WH,56)),540,560,k,rz=-3,ry=(1-k)*70,a=cl(k*2),sh=.5);j=pr(t,g+.36,g+.58)
        if k>0 and j>0:p=Pad(840,80);p.ln([(24,40),(24+790*j,40)],34,RD);im=place(im,p.out(),540,560,k,rz=-14,sh=.4)
    if t>l-.12:
        k=pp(t,l-.05,1.3);u=ez(pr(t,l+.05,l+1.5));p=Pad(940,700);p.rr(0,0,940,700,50,WH,.97);p.rr(0,0,940,96,50,'#10a37f');p.rr(0,50,940,46,1,'#10a37f');p.tx('your chats, 2026',46,66,50,WH,1,'Inter Black');p.c.save();p.path(0,96,940,604,30);p.c.clip();sc=u*760
        for j in range(16):
            y=130+j*96-sc
            if not 30<y<720:continue
            m,s=QS[j%7];h=j%3==1;q=pr(y,560,430)  if False else cl((520-y)/60)
            if h and q>0:p.rr(30,y-6,880*q,84,20,YL)
            p.rr(46,y+8,104,56,18,'#e8ebf2');p.tx(MO[min(11,j*12//16)],98,y+49,32,INK,1,'Inter Black',.5);p.tx(s,176,y+50,40,INK,1 if h else .45,'Inter ExtraBold' if h else 'Inter Medium',0,700)
        p.c.restore();im=place(im,p.out(),540,600,k,rx=(1-k)*40,ry=4*math.sin(t*1.8),a=cl(k*2),sh=.5,glow=((160,220,120),.45));sp,_,_=obj('mag');im=place(im,sp,770+60*math.sin(t*3),560+130*math.sin(t*2.1),.62*cl(k),rz=-8+6*math.sin(t*2.6),sh=.5)
    return put_m(im,'y3',t,wrap=.42,sh=.45)
def P4(t):
    a,h,n=C['three'],C['thr'],C['n27'];im=roof(t,1.10-.05*pr(t,13.3,15.9),.5,.42);im=show(im,t,n+.05,3,5,.3)
    k=pp(t,n-.08)
    if k>0:im=word3d(im,'2027','gold',540,330,220,pop(t,n-.08,.05),cl(k*2),glow=((60,170,255),.6),ry=7*math.sin(t*2),sw=((t-n-.4)%1.6)/.8)
    for i in range(3):
        k=pp(t,h-.05+.13*i,1.7);x=540+(i-1)*325
        if k<=0:continue
        c=('#6f7dff','#ff8a2b','#ff3f6e')[i];im=place(im,memo(('t3',i),lambda:cd(296,340,lambda p:(p.rr(0,0,296,340,40,p.lg(0,0,0,340,(0,c,1),(1,'#1a1030',1))),p.tx(str(i+1),148,215,210,WH,1,'Inter Black',.5),p.rr(58,262,180,16,8,WH,.85),p.rr(88,292,120,16,8,WH,.5)))),x,730+8*math.sin(t*3+i),k,ry=(1-k)*120+7*math.sin(t*2+i),rz=(-4,0,4)[i],a=cl(k*2),sh=.5,glow=(BGR(c),.6))
    return put_m(im,'y4',t,wrap=.42,sh=.45)
def P5(t):
    m,s,p_,o=C['mine'],C['stop'],C['post'],C['ouch'];im=vign(roof(t,1.12+.05*pr(t,15.8,19.2),.40,.44),.35);u=t-o;q=math.exp(-max(0,u)*3)*(u>0)
    im=bubble(im,'My 2027:',640,300,pp(t,m),'#10a37f',WH,1,76,-2);im=bubble(im,'Stop planning.',560,520,pp(t,s,1.7),WH,INK,1,104,-1.5);im=bubble(im,'Start posting.',580,760,pp(t,p_,1.8),YL,INK,1,108,2)
    if u>0:im=tint(im,(20,10,120),.35*q)
    im=put_m(im,'y5',t,wrap=.42,sh=.45)
    if u>-.05:im=big(im,'OUCH!',985,190,pr(t,o-.05,o+.12),WH,RD,-6,590);im=burst(im,700,985,t,o,(80,80,255),460,20,.4)
    for w in(s,p_):im=shake(im,t,w+.12,8,.2)
    return shake(im,t,o,24,.45)
def P6(t):
    im=vign(memo('rfb2',lambda:cv2.GaussianBlur(cam(bgi('roof',1512,.95),1.08,.5,.42),(0,0),8)),.35);im=dust(im,t,(120,170,255),20,5,10);w=C['want'];k=pp(t,w+.05)*(1-pr(t,C['comment']-.2,C['comment']-.05))
    if k>0:
        def f():
            p=Pad(860,520);p.rr(0,0,860,520,50,'#12141d',.97);p.rr(0,0,860,520,50,None,1,'#10a37f',6);p.tx('THE PROMPT',50,100,66,'#3fe0b0',1,'Inter Black');n=eo(pr(t,w+.15,w+.95))*5
            for j in range(5):p.rr(50,150+j*62,(740,690,760,640,420)[j]*cl(n-j),34,17,WH,.82 if j%2 else .5)
            p.rr(600,40,210,80,30,YL);p.tx('COPY',705,97,48,INK,1,'Inter Black',.5);return p.out()
        im=place(im,f(),540,600,k,ry=(1-k)*60+5*math.sin(t*1.7),rz=-1.5,a=cl(k*2),sh=.55,glow=((160,220,120),.5))
    im=cta(im,t,C,'YEAR','gold','#10a37f',btn='#0a2b24',y=570,hh=200);return put_m(im,'y6',t,wrap=.42,sh=.42)
def P7(t):
    im=roof(t,1.05,.5,.42);im=show(im,t,22.75,7,8,.26,(170,760));im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=640,face=FA());im=put_m(im,'y7',t,wrap=.42,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:1068 if not C['ouch']-.1<t<19.2 else 1500
over=lambda im,t:bar(B.caps(im,t),t,D,YL)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
SH=[shot(P0,0),shot(P1,2.85,tr_zoom,.28),shot(P2,6.54,tr_whip,.28),shot(P3,10.66,wl,.28),shot(P4,13.38,tr_zoom,.28),shot(P5,15.80,tr_whip,.26),shot(P6,19.18,tr_zoom,.26),shot(P7,22.40,tr_whip,.26)]
if __name__=='__main__':run('year',D,SH,over)
