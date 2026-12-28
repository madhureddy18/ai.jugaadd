from duo import *
T=json.load(open(R0+'future/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.22
AM='#ffbe3d';CY='#46d5ff';BL='#6f86ff';GR='#37e07f';RD='#ff3b4e';INK='#0b1028'
FA=lambda:memo('fa',lambda:crop('f0',.62,330,-120,(150,90,40)))
FG=lambda:memo('fg',lambda:crop('g1',6.8,250,-90,(170,110,20)))
def night(t,z=1.05,cx=.5,cy=.5,k=.85,blur=0):return dust(setbg('night',t,z,cx,cy,k,blur,1.12),t,(120,190,255),26,3,12)
def hall(t,z=1.05,cx=.5,cy=.5,k=.8,blur=0):return dust(setbg('hall',t,z,cx,cy,k,blur,1.12),t,(255,190,120),30,5,20)
def A0(t):
    im=night(t,1.06+.02*t,.5,.52,.80);m=C['me']+.28;k=eo(pr(t,m-.05,m+.3));rg=1-k;im=add_(im,halo((255,120,90)),540,780,2.6,.42+.12*math.sin(t*12))
    for j in range(3):
        u=(t*1.5+j/3)%1;ripple(im,(540,790),(int(250+330*u),int(330+300*u)),(255,200,120),(1-u)*.6*rg)
    sp=device(ringing(FA(),'Me','31 December 2027',t));jx=7*math.sin(t*70)*rg*(math.sin(t*5)>-.3);place(im,sp,540+jx,800-20*k,(.80+.06*pr(t,0,1.6))*(1+.20*k),rx=5,ry=7*math.sin(t*1.8),rz=2.2*math.sin(t*62)*rg*(math.sin(t*5)>-.3),glow=(BGR(BL),.6),gr=50)
    im=burst(im,540,690,t,m,BGR(AM),640,28,.6);return put_m(im,'f0',t,wrap=.45,sh=.4)
def A1(t):
    u=t-3.1;im=hall(t,1.08+.16*ez(pr(t,3.1,5.45)),.5,.47,.92,0);im=ghost(im,'g0',t,'holo',pr(t,3.75,4.1));fl=pr(t,3.75,4.05)
    y=lerp(700,535,ez(pr(t,4.15,4.6)));h=lerp(250,150,ez(pr(t,4.15,4.6)))
    def an(i):
        if i<3:return dict(ry=6*math.sin(t*2+i),s=back(pr(t,3.12+.05*i,3.5+.05*i),1.7),a=pr(t,3.1,3.2))
        return dict(ry=(90*fl if fl<.5 else -90*(1-fl)*2*.5)*1.9 if 0<fl<1 else 0,s=back(pr(t,3.27,3.65),1.7),a=pr(t,3.1,3.2))
    word3d(im,'2026' if fl<.5 else '2027','gold',540,y,h,an,1,glow=((60,170,255),.55),sw=((t-4.1)%1.7)/.9);im=burst(im,700,y,t,3.95,BGR(AM),420,20,.5);return put_m(im,'f1',t,wrap=.45,sh=.4)
def promise(t):
    p=Pad(520,430);p.rr(0,0,520,430,34,p.lg(0,0,0,430,(0,'#fffaf0',1),(1,'#f1e6cf',1)));p.tx('My 2027 promise',36,70,44,'#1b1b26',1,'Inter Black')
    for i,s in enumerate(('Gym every morning','Learn a new skill','Save some money','Sleep on time')):
        y=128+i*74;q=pr(t,C['course']+.05+.10*i,C['course']+.3+.10*i);bad=pr(t,C['quit']+.05*i,C['quit']+.18+.05*i);p.rr(36,y-34,46,46,12,GR if q>0 and bad==0 else '#d9cfb8',1);tick(p,59,y-11,26,q*(bad==0),'#ffffff',7);p.tx(s,104,y,36,'#2a2a38',1-.5*bad,'Inter SemiBold')
        if bad>0:p.ln([(100,y-12),(100+(p.tw(s,'Inter SemiBold',36)+8)*bad,y-12)],7,RD)
    return p.out()
def A2(t):
    im=hall(t,1.14,.5,.47,.62,5);im=add_(im,halo((255,190,60)),250,1350,2.2,.35);im=add_(im,halo((60,130,255)),830,1350,2.2,.30);j=C['jan']+.02;q=C['quit']
    k=back(pr(t,C['promise']-.05,C['promise']+.4),1.4);fall=ei(pr(t,j-.1,j+.35))
    if k>0 and fall<1:place(im,promise(t),540,800+fall*900,1.0*k,rx=(1-k)*70+4,ry=6*math.sin(t*1.4)+20*fall,rz=-2+28*fall,a=cl(k*2),glow=(BGR(AM),.35))
    c=pr(t,j-.02,j+.22)
    if c>0:place(im,calpage('JANUARY',19,'x',pr(t,j+.30,j+.62)),540,795,lerp(2.1,.90,eo(c)),rx=lerp(-50,5,eo(c)),ry=5*math.sin(t*1.6),rz=lerp(12,-3,eo(c)),a=cl(c*3),glow=(BGR(RD),.5),gr=44)
    sp_=1 if (5.5<t<7.25 or 8.1<t<10.25) else 0;im=ghost(im,'g1',t,'holo',pr(t,5.45,5.6));im=put_m(im,'f2',t,wrap=.45,sh=.38)
    w=ez(pr(t,5.5,5.8))-ez(pr(t,7.25,7.5))*2+ez(pr(t,8.05,8.3))*2-ez(pr(t,10.25,10.5))*2;w=cl(w,-1,1);z=1.05+.05*abs(w);im=cam(im,z,.5-.022*w,.56);return shake(im,t,j+.10,22,.45)
def A3(t):
    im=hall(t,1.10+.07*(t-11),.5,.47,.85);k=back(pr(t,11.25,12.0),1.2);p_=C['pr']
    def f():
        p=Pad(620,440);p.rr(0,0,620,440,44,p.lg(0,0,620,440,(0,'#1d2f7a',1),(1,'#0c1236',1)));p.rr(0,0,620,440,44,None,1,p.lg(0,0,620,440,(0,CY,1),(.5,'#ffffff',.6),(1,AM,1)),6);p.tx('1 PROMPT',44,96,66,'#ffffff',1,'Inter Black')
        for i,w in enumerate((520,470,500,380,440)):p.rr(44,140+i*50,w,24,12,'#ffffff',.30 if i%2 else .20)
        p.rr(430,350,150,58,29,AM);p.tx('copy',505,391,36,'#1a1000',1,'Inter Bold',.5);return p.out()
    if k>0:place(im,sweep(memo('pm',f),(t-p_)/.7,.6,90),540,lerp(880,700,k),lerp(.12,1.06,k),rx=6*math.sin(t*1.6),ry=lerp(-220,10*math.sin(t*1.4),k),a=cl(k*2),glow=(BGR(CY),.75),gr=50)
    im=burst(im,540,700,t,p_+.02,BGR(CY),620,26,.6);im=orbit(im,540,720,470,90,t,False,6,1.5,(255,200,110));return put_m(im,'f3',t,wrap=.45,sh=.38)
QN=['What do you want most?','Why does it matter to you?','What stopped you last time?','How much time do you have?','Which days are the hardest?','Who can help you?','How will you know it worked?']
def A4(t):
    im=hall(t,1.12+.012*(t-13),.5,.47,.55,5);s,y_,st=C['seven'],C['year'],C['step'];a=seg(t,13.1,y_+.02,.3,.2)
    if a>0:
        u=cl((t-s-.05)/1.42)*7;n=min(6,int(u))
        for j in range(min(7,n+3)-1,n-1,-1):
            d=j-n-(eo(cl((u-n-.6)/.4)) if j>n else 0);o=eo(cl((u-n-.6)/.4)) if j==n and n<6 else 0
            def f(j=j):p=Pad(860,330);card(p,0,0,860,330,46,CY,'#101a45',.97);p.tx('question',300,110,38,'#ffffff',.6,'Inter SemiBold');q=QN[j].split();h=len(q)//2+1;p.tx(' '.join(q[:h]),300,178,54,'#ffffff',1,'Inter Bold',0,520);p.tx(' '.join(q[h:]),300,246,54,'#ffffff',1,'Inter Bold',0,520);return p.out()
            X,Y=540-o*900,730-46*max(0,d);Z=1-.07*max(0,d);place(im,memo(('q',j),f),X,Y,Z,ry=5*math.sin(t*2)-o*50,rz=-o*14,a=a*(1-.35*max(0,d))*cl((3-d)),glow=(BGR(CY),.45) if j==n else None);
    if seg(t,13.1,y_+.02,.3,.2)>0:q=u-n;word3d(im,str(n+1),'gold',245,730,190*(1+.22*math.exp(-9*q)),None,seg(t,13.1,y_+.02,.3,.2),glow=((60,170,255),.5),ry=8*math.sin(t*2)-50*math.exp(-9*q))
    a=seg(t,y_,st+.02,.3,.2)
    if a>0:
        k=back(pr(t,y_,y_+.45),1.3);p=Pad(940,600);card(p,0,0,940,600,44,AM,'#101532',.95);n=ez(pr(t,C['whole']-.1,C['whole']+.75))*52;M='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split();w=0
        for i,m in enumerate(M):
            x,yy=32+(i%4)*222,30+(i//4)*184;p.rr(x,yy,208,168,24,'#ffffff',.07);p.tx(m,x+20,yy+50,34,'#ffffff',.9,'Inter Black');c=4+(i%3==2)
            for j in range(c):on=cl(n-w);w+=1;X=x+32+j*(144/(c-1));p.rr(X-13,yy+86,26,50,10,'#ffffff',.12);p.rr(X-13,yy+86+50*(1-on),26,50*on,10,(AM,CY,GR,'#ff7aa8')[i//3]) if on>0 else None
        place(im,p.out(),540,745,k,rx=(1-k)*60+5,ry=6*math.sin(t*1.4),a=a*cl(k*2),glow=(BGR(AM),.4),gr=44)
    a=seg(t,st,18.6,.3,.2)
    if a>0:   # one small step
        hop=cl((t-st-.15)/1.35)*5;n=int(min(4.999,hop));e=hop-n if hop<5 else 1
        for i in range(6):
            q=back(pr(t,st+.05*i,st+.35+.05*i),1.5);x=130+i*164;y=1010-i*82;on=i<=n+(e>.95);L=Pad(170,560);L.rr(4,4,162,552,20,L.lg(0,0,0,420,(0,AM if on else '#33427f',1),(.16,AM if on else '#33427f',.9),(.17,'#182254',.95),(1,'#182254',.0)));L.tx(f'week {i+1}',85,130,34,'#ffffff',.9,'Inter Bold',.5);place(im,L.out(),x,y+270+(1-q)*300,1,a=a*cl(q),glow=(BGR(AM),.45) if on else None,sh=.2)
        X=130+(n+e)*164;Y=1010-(n+e)*82-62-110*math.sin(math.pi*e);im=add_(im,halo((90,190,255)),X,Y,.6,a*.7);cv2.circle(im,(int(X*16),int(Y*16)),44*16,(235,250,255),-1,cv2.LINE_AA,4) if a>.5 else None
        if a>.5:p=Pad(100,100);p.img(FA(),6,6,88,88,44);place(im,p.out(),X,Y,1,rz=e*0,sh=0)
    return put_m(im,'f4',t,wrap=.42,sh=.38)
def A5(t):
    im=night(t,1.12,.5,.5,.72,2);k=back(pr(t,18.4,18.95),1.3);d_=C['did'];y=pr(t,d_+.42,d_+.58);im=add_(im,halo((255,130,90)),540,760,2.3,.4)
    def ui(p,w,h):
        p.tx('Sunday',w/2,150,54,'#ffffff',.95,'Inter SemiBold',.5);p.tx('9:00',w/2,270,130,'#ffffff',1,'Inter Bold',.5);q=back(pr(t,C['asks'],C['asks']+.35),1.5)
        if q>0:
            yy=330+(1-q)*-90;p.rr(34,yy,w-68,250,36,'#ffffff',.96*cl(q*2));avatar(p,FG(),88,yy+58,30,CY,4);p.tx('Future you',134,yy+70,32,'#1b1b26',1,'Inter Bold');m='Did you do it?';n=int(len(m)*pr(t,d_-.08,d_+.32));p.tx(m[:n] if n else '...',62,yy+138,42,'#1b1b26',1,'Inter Black',0,w-120)
            a=pr(t,d_+.1,d_+.3);p.rr(62,yy+168,150,58,29,GR if y<=0 else '#12a35c',a);p.tx('Yes',137,yy+208,34,'#04130e',a,'Inter Black',.5);p.rr(230,yy+168,150,58,29,'#d8dbe6',a);p.tx('Not yet',305,yy+208,32,'#444a5c',a,'Inter Bold',.5)
        for i in range(7):p.ci(76+i*53,680,19,'#ffffff',.18);on=i<(6+(y>0));p.ci(76+i*53,680,19,AM) if on else None;tick(p,76+i*53,680,22,1 if on else 0,'#1a1000',5)
        p.tx('7 weeks in a row' if y>0 else '6 weeks in a row',w/2,755,34,'#ffffff',.85,'Inter SemiBold',.5)
    place(im,device(ui),540,800,.86*k,rx=(1-k)*60+4,ry=8*math.sin(t*1.5),a=cl(k*2),glow=(BGR(BL),.5),gr=46);cu=ez(pr(t,d_+.02,d_+.42))
    if t>d_:place(im,obj('cursor')[0],lerp(900,470,cu),lerp(1120,850,cu),.36*(1-.14*math.sin(math.pi*pr(t,d_+.38,d_+.56))),a=1-pr(t,d_+.75,d_+.9));im=burst(im,440,800,t,d_+.48,BGR(GR),340,18,.45)
    return put_m(im,'f5',t,wrap=.45,sh=.4)
def A6(t):
    n=C['not'];im=hall(t,1.10+.30*ez(pr(t,21.05,22.85)),.5,.45,1.0);rip=pr(t,n-.12,n+.45);im=add_(im,halo((70,150,255)),540,760,2.8,.5+.2*rip)
    place(im,calpage('JANUARY',20,'v',pr(t,n+.12,n+.42)),540,715,.96,rx=4,ry=5*math.sin(t*1.7),glow=(BGR(GR),.6*rip),gr=48)
    if rip<1:e=ei(rip);place(im,calpage('JANUARY',19,'x',1),540+e*760,715-e*420,.96+.3*e,rx=4+30*e,ry=5*math.sin(t*1.7)+100*e,rz=50*e)
    im=burst(im,540,730,t,n+.2,BGR(AM),720,30,.6,10);im=confetti(im,t,n+.25,[BGR(AM),BGR(CY),(255,255,255),BGR(GR)],70,4,540,720);return put_m(im,'f6',t,wrap=.5,sh=.4)
def A7(t):
    im=night(t,1.10+.01*(t-23),.5,.5,.62,3);a=seg(t,22.95,C['comment']-.02,.3,.2)
    if a>0:
        k=back(pr(t,22.95,23.4),1.4);place(im,sweep(memo('pm',lambda:np.zeros((8,8,4),np.uint8)),(t-23.2)/.6,.6,90),540,740,1.12*k,ry=10*math.sin(t*2),rx=(1-k)*60,a=a,glow=(BGR(CY),.7),gr=50)
    im=cta(im,t,C,'FUTURE','gold','#4a5cff',btn='#131b4d');return put_m(im,'f7',t,wrap=.42,sh=.38)
def A8(t):
    im=hall(t,1.12,.5,.47,.62,4);im=follow2(im,t,C,D,'#4a5cff','Free AI skills, tools and stories',face=FA());im=put_m(im,'f8',t,wrap=.45,sh=.38);im=ghost(im,'g2',t,'holo',pr(t,C['did2']+.02,C['did2']+.35));k=pr(t,D-.34,D-.02);return tr_zoom(im,A0(max(0,t-D)),k) if k>0 else im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(A0,0),shot(A1,3.1,tr_zoom,.42),shot(A2,5.45,tr_whip,.30),shot(A3,11.05,tr_zoom,.38),shot(A4,13.05,wl,.32),shot(A5,18.3,tr_zoom,.38),shot(A6,21.05,tr_whip,.30),shot(A7,22.85,tr_zoom,.38),shot(A8,26.0,wl,.32)]
def over(im,t):return bar(caps2(im,t,T,acc=AM),t,D,AM)
if __name__=='__main__':run('future',D,SH,over)
