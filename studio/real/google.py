from kit2 import *
T,C,D=setup('google');CO=['#ff4a3d','#ff9a2e','#ffd23f','#2fc46b','#3d82ff'];TL='#0e7c86'
FA=lambda:memo('fa',lambda:crop('o6',27.2,290,-110,(190,150,60)))
A=json.load(open(R0+'sets/steps.json'))
def arch(im):   # clean, bright doorway
    o=im.copy();cv2.ellipse(o,(905,447),(89,88),0,180,360,(186,236,255),-1,cv2.LINE_AA);cv2.rectangle(o,(816,446),(994,650),(186,236,255),-1);m=cv2.GaussianBlur((np.abs(o.astype(int)-im).sum(2)>0).astype(np.float32),(0,0),2)[...,None];return (im*(1-m)+o*m).astype(np.uint8)
def steps(t,z=1.04,cx=.5,cy=.42,on=(),door=.35,k=1.08,post=None):
    im=memo(('dr',k),lambda:arch(setbg('steps',k))).copy();dx,dy=A['door'];im=add_(im,halo((150,225,255)),dx,dy,1.9,door)
    if door>.6:   # light falls out of the door
        L=np.zeros((480,270,3),np.uint8);q=(door-.6)*1.6;cv2.fillConvexPoly(L,np.int32([[213,105],[241,105],[120,470],[-60,470]]),tuple(int(v*q*.30) for v in(150,225,255)),cv2.LINE_AA);im=cv2.add(im,cv2.resize(cv2.GaussianBlur(L,(0,0),12),(W,H)))
    for i,a in on:
        if a>0:x,y=A[f'n{i}'];im=add_(im,halo(BGR(CO[i-1])),x,y,1.15,.9*a)
    if post:im=post(im)
    return band(vign(dust(cam(im,z,cx,cy),t,(170,220,255),18,4,8),.24),950,.38,70)
def hop(im,t,i,t0,s=86):   # a round badge lands on step i
    k=pr(t,t0,t0+.32)
    if k<=0:return im
    x,y=A[f's{i}'];e=back(k,1.9);im=burst(im,x,y-10,t,t0+.14,BGR(CO[i-1]),230,12,.45)
    return place(im,memo(('dy',i),lambda:(lambda p:(p.ci(95,95,92,WH),p.ci(95,95,92,None,1,CO[i-1],13),p.tx('DAY',95,74,40,'#7a7f92',1,'Inter Black',.5),p.tx(str(i),95,154,92,INK,1,'Inter Black',.5),p.out())[4])(Pad(190,190))),x,y-92-(1-e)*260,.86,rz=5*math.sin(t*3+i),a=cl(k*4),sh=.45)
def P0(t):
    f,j,v=C['free'],C['jan'],C['five'];hk=ez(pr(t,v-.25,v));
    def post(im):
        for i in range(1,6):im=hop(im,t,i,C['five_']-.35+.13*i)
        return im
    im=steps(t,1.04+.06*pr(t,0,5),.5,.42,[(i,pr(t,C['five_']-.3+.13*i,C['five_']+.13*i)) for i in range(1,6)],.35+.25*pr(t,4,5),post=post)
    k=(1 if t<j-.1 else 1)*(1-hk)
    if k>0:
        c=pp(t,j-.05,1.6) if t>j-.1 else 0
        if c>0:im=place(im,memo('cal',lambda:calpage('JAN',25)),340,560,.98*c*(.5+.5*k),rz=-4+2*math.sin(t*2),ry=(1-c)*70,a=cl(c*2)*k,sh=.55,glow=(BGR(RD),.35))
        fr=pp(t,f-.05,1.6)*(1-pr(t,j-.2,j-.05)) if t>.0 else 0
        if t<j-.05:im=place(im,memo('fr',lambda:cd(620,300,lambda p:(p.rr(0,0,620,300,40,None,1,RD,10),p.tx('₹0',310,205,210,RD,1,'Inter Black',.5)),r=40)),370,540,max(.96,fr) if t<f else 1+.06*(1-pr(t,f,f+.25)),rz=-4,a=1,sh=.55)
    im=big(im,'ONLY 5 DAYS',400,150,pr(t,C['five_']+.1,C['five_']+.3),INK,YL,-3);im=put_m(im,'o0',t,wrap=.36,sh=.48);return hd(im,t,'h0',head("GOOGLE's free",'AI class',RD),3.0)
def sign(im,t,s1,s2,col,y,k,rz=0):
    return place(im,memo(('sg',s1),lambda:cd(820,330,lambda p:(p.rr(0,0,820,330,44,None,1,col,12),p.tx(s1,410,140,92,INK,1,'Inter Black',.5,740),p.tx(s2,410,262,110,col,1,'Inter Black',.5,740)),r=44)),540,y,k,rz=rz+1.2*math.sin(t*2),ry=(1-k)*60,a=cl(k*2),sh=.55,glow=(BGR(col),.4)) if k>0 else im
def P1(t):
    c,n,a=C['catch'],C['notfor'],C['agents'];im=steps(t,1.10+.06*pr(t,5,9.9),.5,.42,door=.1,k=.82 if t>n else .95)
    im=big(im,'THE CATCH',180,130,pr(t,c+.25,c+.45)*(1-pr(t,a-.12,a)),WH,RD,-3);im=sign(im,t,'NOT for','BEGINNERS',RD,520,pp(t,n,1.5)*(1-pr(t,a-.14,a-.02)),-2)
    k=pp(t,a+.25,1.5)
    if k>0:
        def rb():return cd(820,520,lambda p:(p.rr(0,0,820,110,44,'#3d82ff'),p.rr(0,60,820,50,0,'#3d82ff'),p.tx('YOU NEED THIS FIRST',410,78,58,WH,1,'Inter Black',.5,740),p.img(cv2.resize(emo('robot'),(250,250)),60,170),p.tx('AI AGENTS',345,260,82,INK,1,'Inter Black',0,440),p.tx('AI that does a job',345,335,46,'#5c6378',1,'Inter Bold',0,440),p.tx('for you, step by step',345,395,46,'#5c6378',1,'Inter Bold',0,440)),r=44)
        im=place(im,memo('rb',rb),540,540,k,rz=1.2*math.sin(t*2),ry=(1-k)*60,a=cl(k*2),sh=.55,glow=(BGR('#3d82ff'),.45))
    im=put_m(im,'o1',t,wrap=.36,sh=.48);return shake(im,t,n,14,.4)
def tick_(no,tt,sub,col,ok=None):
    return memo(('tk',no,ok),lambda:cd(880,250,lambda p:(p.rr(0,0,190,250,44,col),p.rr(100,0,90,250,0,col),p.tx(str(no),95,172,150,WH,1,'Inter Black',.5),p.tx(tt,225,112,70,INK,1,'Inter Black',0,620),p.tx(sub,225,188,48,'#5c6378',1,'Inter Bold',0,620),tick(p,800,70,70,1,GN,14) if ok else None),r=44))
def P2(t):
    b,al,d,tr=C['beginner'],C['also'],C['dothat'],C['trick']
    def post(im):
        for i in range(1,6):im=hop(im,t,i,al-.1+.10*i) if t>al-.1 else im
        return im
    im=steps(t,1.05+.06*pr(t,9.9,15.4),.5,.42,[(i,pr(t,al+.1*i,al+.25+.1*i)) for i in range(1,6)],.35,post=post)
    im=big(im,'THE TRICK',190,150,pr(t,tr+.3,tr+.5)*(1-pr(t,b-.1,b)),INK,YL,-3)
    k=pp(t,b+.1,1.5)
    if k>0:hot=t>d;im=place(im,tick_(1,'Beginner class','FREE, 5 days','#2fc46b',hot),540,250,k*(1+.07*(1-pr(t,d,d+.3))*hot),rz=-1.5,ry=(1-k)*50,a=cl(k*2),sh=.5,glow=(BGR('#2fc46b'),.8 if hot else .3))
    k=pp(t,d+.45,1.5)
    if k>0:im=place(im,tick_(2,'Live class','FREE, 5 days, Jan 25','#3d82ff'),540,520,k,rz=1.5,ry=(1-k)*50,a=cl(k*2),sh=.5,glow=(BGR('#3d82ff'),.3))
    im=put_m(im,'o2',t,wrap=.36,sh=.48);return big(im,'DO THIS FIRST',430,92,pr(t,d+.02,d+.2)*(1-pr(t,d+.38,d+.46)),INK,GR_,-2) if t>d else im
GR_='#3df08a'
def P3(t):
    w,wk,r=C['weeks'],C['walk'],C['ready'];dr=.35+.9*ez(pr(t,wk,r));im=steps(t,1.05+.40*ez(pr(t,wk,r+.3)),.5+.24*ez(pr(t,wk,r+.3)),.42-.10*ez(pr(t,wk,r+.3)),[(i,pr(t,wk+.25*i,wk+.25*i+.2)) for i in range(1,6)],dr)
    k=pp(t,w,1.5)*(1-pr(t,wk-.1,wk+.05))
    if k>0:
        u=eo(pr(t,w+.3,w+1.1))
        im=place(im,(lambda p:(p.rr(0,0,900,400,50,WH),p.tx('3 WEEKS',450,150,140,INK,1,'Inter Black',.5),p.rr(60,215,780,44,22,'#dfe3ec'),p.rr(60,215,max(44,780*u),44,22,GN),p.ci(60+780*u,237,36,GN),p.ci(60+780*u,237,16,WH),p.tx('today',60,340,54,'#5c6378',1,'Inter Bold'),p.tx('Jan 25',840,340,54,RD,1,'Inter Black',1),p.out())[8])(Pad(900,400)),540,430,k,rz=-1,a=cl(k*2),sh=.5)
    im=put_m(im,'o3',t,wrap=.36,sh=.48)
    if t>r-.02:im=big(im,'READY!',420,210,pr(t,r,r+.16),INK,GR_,-3);im=burst(im,540,420,t,r,BGR(YL),620,24,.5);im=flash(im,t,r,.25,.5,(200,240,255))
    return im
def P4(t):
    m=C['million'];im=blurbg('steps',t,19.2,21.9,.9,(170,220,255));r=random.Random(4)
    for i in range(46):
        x,y=r.uniform(40,1040),r.uniform(60,900);k=pp(t,m-.05+.022*i,1.7)
        if k>0:im=place(im,emo('people'),x,y+8*math.sin(t*3+i),.34*k*r.uniform(.7,1.2),a=.85,sh=.25,sho=10)
    im=band(im,500,.45,190);im=word3d(im,'2,000,000','gold',540,470,165,drop(t,m+.1,.05,460,.45),sw=((t-m-1)%1.6)/1.0,glow=(BGR(YL),.45));im=big(im,'AND MORE',690,110,pr(t,m+1.1,m+1.3),INK,YL,-2);return put_m(im,'o4',t,wrap=.36,sh=.48)
def P5(t):
    im=blurbg('steps',t,21.85,26.1,.72,(170,220,255));o=1-pr(t,C['comment']-.2,C['comment']-.05)
    for i,(y,t0,a) in enumerate(((330,C['want'],(1,'Beginner class','link','#2fc46b')),(600,C['want']+.3,(2,'Live class, Jan 25','link','#3d82ff')))):
        k=pp(t,t0+.05,1.5)*o*(1-pr(t,C['plan']-.1,C['plan']+.05))
        if k>0:im=place(im,memo(('lk',i),lambda a=a:cd(880,230,lambda p:(p.rr(0,0,170,230,44,a[3]),p.rr(90,0,80,230,0,a[3]),p.tx(str(a[0]),85,160,140,WH,1,'Inter Black',.5),p.tx(a[1],205,140,72,INK,1,'Inter Black',0,640)),r=44)),540,y+50,k,rz=(-1.5,1.5)[i],a=cl(k*2),sh=.5)
    k=pp(t,C['plan'],1.5)*o
    if k>0:
        def pl():return cd(820,640,lambda p:(p.rr(0,0,820,120,44,RD),p.rr(0,70,820,50,0,RD),p.tx('DAY BY DAY PLAN',410,84,62,WH,1,'Inter Black',.5),[(p.ci(80,190+i*88,32,CO[i]),p.tx(str(i+1),80,206+i*88,44,WH,1,'Inter Black',.5),p.rr(140,174+i*88,(560,480,590,430,520)[i],32,16,'#d8dce6')) for i in range(5)]),r=44)
        im=place(im,memo('pl',pl),540,520,k,rz=-1.5,a=cl(k*2),sh=.5)
    im=cta(im,t,C,'GOOGLE','gold','#1f6fff',btn='#0b2f66',y=570,hh=165);return put_m(im,'o5',t,wrap=.38,sh=.42)
def P6(t):
    im=blurbg('steps',t,26,28.2,.72,(170,220,255));im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=big(im,'SEE YOU JAN 25',250,104,pr(t,C['see'],C['see']+.2),INK,YL,-2);im=put_m(im,'o6',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:972 if t<21.85 else 1068
def over(im,t):return bar(B.caps(im,t),t,D,YL)
SH=[shot(P0,0),shot(P1,5.0,tr_zoom,.24),shot(P2,9.9,tr_whip,.28),shot(P3,15.4,wl,.28),shot(P4,19.25,tr_zoom,.24),shot(P5,21.85,tr_whip,.28),shot(P6,26.05,wl,.26)]
if __name__=='__main__':run('google',D,SH,over)
