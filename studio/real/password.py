from kit2 import *
T,C,D=setup('password');CY='#35c8ff';AM='#ffb03a';GR='#3df08a'
FA=lambda:memo('fa',lambda:crop('e8',34.6,290,-110,(140,110,70)))
DX,DY=540,640   # centre of the door in the picture
def door(t,z=1.05,cy=.38,col=None,a=.2,open_=0.,k=1.08):
    im=setbg('lock',k)
    if open_>0:im=add_(im,halo((120,220,255)),DX,DY,4.6,open_)
    im=add_(im,halo(BGR(col or AM)),DX,DY,5.2,a*(.8+.2*math.sin(t*3)));return vign(dust(cam(im,z,.5,cy),t,(230,190,120),18,4,8),.28)
def plate(s,hl={},col=WH,bd=CY,w=900,h=250,sz=150,bg='#07101f',sub=None):
    p=Pad(w,h);p.rr(0,0,w,h,44,bg,.94);p.rr(0,0,w,h,44,p.lg(0,0,0,h,(0,'#ffffff',.14),(.5,'#ffffff',.02),(1,'#ffffff',0)));p.rr(0,0,w,h,44,None,1,bd,7)
    q=Pad(8,8);tw=q.tw(s,MO_,sz);sz=sz*min(1,(w-90)/tw);cw=q.tw('M',MO_,sz);x=w/2-cw*len(s)/2;y=h/2+sz*.34
    for i,c in enumerate(s):
        if i in hl:p.rr(x+i*cw+3,y-sz*.98,cw-6,sz*1.30,16,hl[i]);p.tx(c,x+i*cw,y,sz,INK,1,MO_)
        else:p.tx(c,x+i*cw,y,sz,col,1,MO_)
    return p.out()
PW='P@ssw0rd'
def P0(t):
    im=door(t,1.03+.07*pr(t,0,2.95));im=place(im,sp_('lock'),540,430,.62*(1+.02*math.sin(t*5)),ry=12*math.sin(t*1.5),sh=.6,glow=(BGR(AM),.5))
    n=int(cl((t+.25)/1.0)*8);im=place(im,memo('p0',lambda:plate(PW)),540,735,1,ry=4*math.sin(t*1.4),sh=.55,glow=(BGR(CY),.55))
    im=put_m(im,'e0',t,wrap=.34,sh=.48);return hd(im,t,'h0',head('How long to GUESS','this password?'),2.93)
def P1(t):
    im=door(t,1.10+.04*pr(t,2.9,6.05));L=[(0,C['cap'],'CAPITAL',AM),(1,C['sym'],'SYMBOL',CY),(5,C['num'],'NUMBER',GR)];hl={i:c for i,a,_,c in L if t>a+.1}
    last=max([a for _,a,_,_ in L if t>a+.1] or [0]);im=place(im,memo(('p1',len(hl)),lambda:plate(PW,hl)),540,480,1+.06*(1-pr(t,last+.1,last+.35))*(len(hl)>0),ry=4*math.sin(t*1.4),sh=.55,glow=(BGR(CY),.55))
    for j,(i,a,s,c) in enumerate(L):
        k=pp(t,a+.12,1.7)
        if k>0:
            def f(s=s,c=c):p=Pad(330,120);p.rr(0,0,330,120,36,c);tick(p,56,60,58,1,INK,12);p.tx(s,100,78,46,INK,1,'Inter Black',0,215);return p.out()
            im=place(im,memo(('b1',s),f),190+350*j,745,k,rz=(-3,0,3)[j],a=cl(k*2),sh=.5)
    k=pr(t,C['num']+.55,C['num']+.75);im=big(im,'LOOKS STRONG',180,118,k,INK,GR,-2);return put_m(im,'e1',t,wrap=.34,sh=.48)
def P2(t):
    l=C['less'];hit=t>l;im=door(t,1.16+.10*ez(pr(t,6.0,l)),.36,RD if hit else AM,.45 if hit else .15,.5*pr(t,l,l+.15) if hit else 0,1.0 if hit else .85)
    k=1+.05*math.sin(t*40)*(not hit);im=place(im,memo('p2a',lambda:plate(PW)) if not hit else memo('p2b',lambda:plate(PW,{},'#ffd0d0',RD,bg='#2a0508')),540,430,k,sh=.55,glow=(BGR(RD if hit else CY),.7))
    im=put_m(im,'e2',t,wrap=.34,sh=.48)
    if hit:im=big(im,'LESS THAN',650,110,pr(t,l,l+.16),WH,RD,-3);im=big(im,'1 SECOND',810,190,pr(t,l+.25,l+.43),INK,YL,-3);im=burst(im,540,430,t,l,BGR(RD),620,22,.5);im=shake(im,t,l,22,.45)
    return flash(im,t,l,.2,.5,(60,60,255))
def P3(t):
    a,b,f=C['aat'],C['ozero'],C['first'];im=door(t,1.08+.05*pr(t,8.3,14.6));im=put_m(im,'e3',t,wrap=.34,sh=.48)
    if t<f-.05:
        s=list('Password');hl={}
        if t>a+.35:s[1]='@';hl[1]=CY
        if t>b+.55:s[5]='0';hl[5]=GR
        q=[x for x in(a+.35,b+.55) if t>x];pu=.07*(1-pr(t,q[-1],q[-1]+.25)) if q else 0;im=place(im,memo(('p3',''.join(s)),lambda:plate(''.join(s),hl)),540,470,1+pu,ry=4*math.sin(t*1.3),sh=.55,glow=(BGR(CY),.55))
        k=pr(t,C['trick']+.55,C['trick']+.75);im=big(im,'SAME TRICK',180,120,k,INK,YL,-2)
        for s_,t0,x,c in(('a → @',a,290,CY),('o → 0',b,790,GR)):
            k=pp(t,t0+.05,1.6)
            if k>0:im=place(im,memo(('tr',s_),lambda:(lambda p:(p.rr(0,0,430,170,40,c),p.tx(s_[0],60,122,110,INK,1,MO_),p.tx(s_[-1],305,122,110,INK,1,MO_),p.ln([(165,86),(262,86)],14,INK),p.ln([(232,58),(264,86),(232,114)],14,INK),p.out())[5])(Pad(430,170))),x,740,k,rz=-2 if x<540 else 2,a=cl(k*2),sh=.5)
    else:   # the guessing list
        W_=['password','password1','Password','passw0rd','Password1','P@ssword','P@ssw0rd','P@ssw0rd1','Passw0rd1'];u=ez(pr(t,f+.05,f+1.25))*6;k=pp(t,f,1.3)
        def lst():
            p=Pad(860,620);p.rr(0,0,860,620,46,'#07101f',.95);p.rr(0,0,860,620,46,None,1,CY,6);p.c.save();p.path(8,110,844,500,30);p.c.clip()
            for i,w in enumerate(W_):
                y=330+(i-u)*104;on=abs(i-u)<.5;hit=i==6 and u>5.97
                if on:p.rr(30,y-62,800,92,24,GR if hit else '#173154')
                p.tx(w,70,y,62,INK if hit else (WH if on else '#6f86a8'),1,MO_)
                if hit:tick(p,770,y-16,60,pr(t,f+1.25,f+1.5),INK,12)
                elif i<u-.5:p.ln([(750,y-34),(790,y+6)],8,RD);p.ln([(790,y-34),(750,y+6)],8,RD)
            p.c.restore();p.rr(0,0,860,100,46,CY);p.rr(0,50,860,50,0,CY);p.tx('GUESSING LIST',430,72,58,INK,1,'Inter Black',.5);return p.out()
        im=place(im,lst(),540,500,k*.94,ry=(1-k)*50+3*math.sin(t*1.3),a=cl(k*2),sh=.55,glow=(BGR(CY),.5));im=burst(im,540,550,t,f+1.28,BGR(GR),520,20,.5)
    return im
def P4(t):
    h=C['hours'];o=C['onetwo'];im=door(t,1.08+.06*pr(t,14.6,18.4),.38,RD if t>h else AM,.35 if t>h else .18);s='Rahul'+('@123' if t>o-.02 else '');hl={} if t>o-.02 else {}
    k=pp(t,C['name']-.05,1.4)
    if k>0:im=place(im,memo(('p4',s),lambda:plate(s,hl,bd=AM)),540,440,k*(1+.06*(1-pr(t,o,o+.25))*(t>o)),ry=4*math.sin(t*1.4),a=cl(k*2),sh=.55,glow=(BGR(AM),.55))
    im=put_m(im,'e4',t,wrap=.34,sh=.48)
    if t>o+.5:   # clock
        k=pp(t,o+.45,1.3)*(1-pr(t,h-.12,h-.02));an=(t-o)*14
        if k>0:p=Pad(300,300);p.ci(150,150,140,WH);p.ci(150,150,140,None,1,INK,12);p.ln([(150,150),(150+95*math.sin(an),150-95*math.cos(an))],12,RD);p.ln([(150,150),(150+62*math.sin(an/6),150-62*math.cos(an/6))],16,INK);im=place(im,p.out(),540,740,k,sh=.5)
    im=big(im,'3 HOURS',740,200,pr(t,h,h+.18),WH,RD,-3);return shake(im,t,h,18,.4)
WD=[('mango',AM),('scooter','#ffe45c'),('rain',CY),('violin','#ff8a5c')]
def cards(im,t,y,t0,st=.24,s=1.,go=0.):
    for i,(w,c) in enumerate(WD):
        k=pp(t,t0+st*i,1.6)
        if k<=0:continue
        def f(w=w,c=c):p=Pad(420,300);p.rr(0,0,420,300,44,c);p.rr(0,0,420,300,44,None,1,WH,7,.9);p.img(cv2.resize(emo(w),(int(150*emo(w).shape[1]/emo(w).shape[0]),150)),210-75*emo(w).shape[1]/emo(w).shape[0],28);p.tx(w,210,262,76,INK,1,'Inter Black',.5,380);return p.out()
        x=540+(-1 if i%2==0 else 1)*218*s;Y=y+(0 if i<2 else 318)*s;im=place(im,memo(('wd',w),f),x,Y,k*s,rz=(-3,2,2,-3)[i]+1.2*math.sin(t*2+i),ry=(1-k)*70,a=cl(k*2),sh=.5)
    return im
def P5(t):
    f,c,e=C['four'],C['cent'],C['easier'];ok=t>c;im=door(t,1.06+.06*pr(t,18.3,24.4),.38,GR if ok else CY,.42 if ok else .2)
    if t<c:
        if t<f:im=place(im,memo('q5',lambda:chip('THIS ONE ↓',INK,CY,80,50)),540,360+14*math.sin(t*8),pp(t,C['look']+.3,1.5),sh=.5)
        im=cards(im,t,400,f+.05,.30);im=put_m(im,'e5',t,wrap=.34,sh=.48)
    elif t<e-.05:
        im=place(im,memo('p5c',lambda:plate('mango scooter rain violin',{},WH,GR,960,170,90)),540,640,1,ry=4*math.sin(t*1.4),sh=.5,glow=(BGR(GR),.6));im=put_m(im,'e5',t,wrap=.34,sh=.48);im=big(im,'CENTURIES!',360,190,pr(t,c,c+.2),INK,GR,-3);im=burst(im,540,360,t,c,BGR(GR),620,26,.6);im=confetti(im,t,c,[BGR(GR),BGR(YL),(255,255,255)],70,3,540,420);im=flash(im,t,c,.2,.35)
    else:   # one funny picture in your head
        k=pp(t,e,1.4)
        def th():
            p=Pad(900,620)
            for x,y,r in((220,300,190),(430,220,200),(670,270,200),(300,420,170),(560,430,180),(740,400,140)):p.ci(x,y,r,WH)
            p.ci(470,620-18,30,WH);p.img(cv2.resize(emo('rain'),(270,270)),540,60);p.img(cv2.resize(emo('scooter'),(360,330)),250,250);p.img(cv2.resize(emo('mango'),(210,190)),300,120);p.img(cv2.resize(emo('violin'),(170,170)),470,190);return p.out()
        im=place(im,memo('th',th),540,520+10*math.sin(t*2),k*.96,rz=1.5*math.sin(t*1.5),a=cl(k*2),sh=.5,glow=(BGR(GR),.5));im=put_m(im,'e5',t,wrap=.34,sh=.48);im=big(im,'EASY TO REMEMBER',170,96,pr(t,e+.3,e+.5),INK,YL,-2)
    return im
def P6(t):
    n,c,m,w,r=C['tonight'],C['change'],C['email'],C['whoever'],C['resetall'];im=door(t,1.10+.06*pr(t,24.4,30.8),.38,RD if t>r else CY,.38 if t>r else .2);im=put_m(im,'e6',t,wrap=.34,sh=.48)
    im=big(im,'CHANGE JUST 1',180,112,pr(t,c,c+.2)*(1-pr(t,w-.15,w)),INK,YL,-2)
    k=pp(t,m-.02,1.5);I=[('bank',200,330),('photo',880,330),('cart',200,760),('chat',880,760)]
    if t>w:
        for i,(e_,x,y) in enumerate(I):
            q=pr(t,w+.12*i,w+.3+.12*i);bad=t>r+.14*i
            if q>0:
                L=Pad(W,1000);L.ln([(540,545),(lerp(540,x,q),lerp(545,y,q))],12,RD if bad else CY,.95);im=over_(im[:1000],L.out()) if 0 else _ov(im,L.out())
                def f(e_=e_,bad=bad):p=Pad(250,250);p.rr(0,0,250,250,56,'#3a0a10' if bad else WH);p.rr(0,0,250,250,56,None,1,RD if bad else CY,9);p.img(cv2.resize(emo(e_),(160,160)),45,45,a=.45 if bad else 1);(p.ln([(50,50),(200,200)],22,RD),p.ln([(200,50),(50,200)],22,RD)) if bad else 0;return p.out()
                z=back(pr(t,w+.15+.12*i,w+.5+.12*i),1.6);im=place(im,memo(('ac',e_,bad),f),x,y,z*(1+.12*(1-pr(t,r+.14*i,r+.14*i+.2))*bad),sh=.5)
    if k>0:
        def f():p=Pad(420,420);p.rr(0,0,420,420,90,'#1d6bff');p.ln([(70,120),(350,120),(350,310),(70,310)],0,'#fff',1,True,WH);p.ln([(74,126),(210,232),(346,126)],18,'#1d6bff');p.tx('EMAIL',210,384,60,WH,1,'Inter Black',.5);return p.out()
        im=place(im,memo('em',f),540,545,k*(.94 if t<w else .74+.20*(1-pr(t,w,w+.3))),rz=2*math.sin(t*2),a=cl(k*2),sh=.55,glow=(BGR(RD if t>r else CY),.75))
    return shake(im,t,r,16,.5) if t>r else im
def _ov(im,s):im=im.copy();im[:1000]=over_(im[:1000],s);return im
def P7(t):
    im=blurbg('lock',t,30.7,33.6,.85);k=pp(t,C['sendto']+.05,1.5);s=C['sendto']+1.25
    if k>0:im=place(im,memo('fr',lambda:(lambda p:(p.rr(0,0,760,170,60,'#23c06a'),p.tx('bro what is your wifi password?',380,104,58,WH,1,'Inter Bold',.5,690),p.out())[2])(Pad(760,170))),600,360,k,rz=1,a=cl(k*2),sh=.5)
    k=pp(t,s-.35,1.6)
    if k>0:im=place(im,memo('fr2',lambda:(lambda p:(p.rr(0,0,760,300,60,WH),p.tx('rohit@123',40,150,118,INK,1,'Inter Black',0,520),p.img(cv2.resize(emo('grin'),(160,160)),570,50),p.tx('his name is Rohit',40,246,58,'#7a7f92',1,'Inter Bold'),p.out())[4])(Pad(760,300))),470,620,k,rz=-2+1.5*math.sin(t*3),a=cl(k*2),sh=.5,glow=(BGR(YL),.4))
    im=put_m(im,'e7',t,wrap=.34,sh=.48);return big(im,'SEND THIS TO HIM',170,100,pr(t,C['sendto']+.1,C['sendto']+.3),INK,YL,-2)
def P8(t):
    im=blurbg('lock',t,33.6,35.5,.75);im=follow2(im,t,C,D,'#1f7cff','Useful AI, made simple',y=600,face=FA());im=put_m(im,'e8',t,wrap=.38,sh=.42);return fin(im,t,D,lambda:P0(0.))
B.cb=lambda t:972 if t<33.6 else 1068
def over(im,t):return bar(B.caps(im,t),t,D,YL)
SH=[shot(P0,0),shot(P1,2.93,tr_whip,.26),shot(P2,6.05,tr_zoom,.20),shot(P3,8.35,tr_whip,.28),shot(P4,14.60,wl,.28),shot(P5,18.35,tr_whip,.28),shot(P6,24.40,tr_zoom,.26),shot(P7,30.75,wl,.28),shot(P8,33.60,tr_whip,.26)]
if __name__=='__main__':run('password',D,SH,over)
