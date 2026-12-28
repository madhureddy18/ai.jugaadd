from duo import *
T=json.load(open(R0+'proof/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.20
GD='#ffbf4a';TL='#36d6d0';INK='#0b1a1c'
BR=dict(g=('#3f7dff','#1f4fd0','Google','Generative AI Leader','$99 exam'),a=('#ff9d2e','#d96a00','Amazon','AI Practitioner','$100 exam'),n=('#7ed321','#3f8f10','NVIDIA','Generative AI','$125 exam'),m=('#2fb7ff','#0a72c4','Microsoft','AI Agents Developer','for coders'))
FA=lambda:memo('fa',lambda:crop('p0',.62,300,-110,(120,120,40)))
def hall(t,z=1.05,cx=.5,cy=.5,k=.80,blur=0,tint=None,ta=.20):
    im=setbg('vault',t,z,cx,cy,k,blur,1.08)
    if tint:im=cv2.addWeighted(im,1,np.full_like(im,tuple(int(c*.45) for c in BGR(tint))),ta,0);im=add_(im,halo(tuple(int(c*.6) for c in BGR(tint))),540,790,3.0,.42)
    return dust(im,t,(120,215,255),24,3,14)
def seal(b):   # 3D gold seal with a coloured enamel face
    def f():
        s=obj('seal')[0].copy();h,w=s.shape[:2];c1,c2,n,s1,_=BR[b];p=Pad(w,h);cx,cy=w/2,h/2;R=w/2*.785
        g=cairo.RadialGradient(cx-R*.35,cy-R*.45,R*.1,cx,cy,R*1.15);g.add_color_stop_rgba(0,*RGB(c1),1);g.add_color_stop_rgba(1,*RGB(c2),1);p.ci(cx,cy,R,g);p.ci(cx,cy,R*.93,None,1,'#ffffff',3,.55)
        p.tx('CERTIFIED',cx,cy-R*.46,R*.17,'#ffffff',.92,'Inter Black',.5);p.tx(n,cx,cy+R*.06,R*.40,'#ffffff',1,'Inter Black',.5,R*1.42)
        ws=s1.split(' ');L=[s1] if len(s1)<16 else [' '.join(ws[:-1]),ws[-1]]
        for i,l in enumerate(L):p.tx(l,cx,cy+R*(.34+.2*i),R*.185,'#ffffff',.95,'Inter Bold',.5,R*1.5)
        for d in(-1,1):p.ci(cx+d*R*.62,cy-R*.52,R*.035,'#ffffff',.9)
        p.c.new_path();p.c.arc(cx,cy,R,0,7);p.c.clip();p.rr(0,0,w,cy,0,p.lg(0,cy-R,0,cy,(0,'#ffffff',.26),(1,'#ffffff',.02)))
        return over4(s,p.out())
    return memo(('seal',b),f)
def over4(a,b):al=b[:,:,3];return cv2.add(cv2.multiply(a,cv2.merge([255-al]*4),scale=1/255.),b)
def okbadge(k):
    def f():p=Pad(150,150);p.ci(75,75,70,'#16b46a');p.ci(75,75,70,p.lg(0,0,0,150,(0,'#ffffff',.35),(.5,'#ffffff',0)));p.ci(75,75,68,None,1,'#ffffff',6);tick(p,75,75,74,1,'#ffffff',15);return p.out()
    return memo('okb',f)
def P0(t):
    e=C['expert'];im=hall(t,1.18+.03*t,.5,.46,.60,5);p=Pad(840,620)
    p.rr(0,0,840,620,34,p.lg(0,0,0,620,(0,'#fffdf8',1),(1,'#ece6da',1)));p.img(FA(),44,44,150,150,24);p.rr(230,60,330,34,17,'#1c2b30',.9);p.rr(230,114,230,22,11,'#1c2b30',.35);p.rr(230,150,280,22,11,'#1c2b30',.25);p.rr(44,232,752,3,1,'#1c2b30',.25);p.tx('SKILLS',44,290,38,'#0f8f8a',1,'Inter Black')
    s='AI expert';n=int(cl((t-e+.05)/.07,0,9));hl=pr(t,e+.75,e+1.0);w=p.tw(s,'Inter Black',104)
    if hl>0:p.rr(34,322,(w+36)*eo(hl),122,18,'#ffd85a',.95)
    p.tx(s[:n],52,418,104,'#10181b',1,'Inter Black')
    if n<9 or (t*2.4)%1<.5:
        x=52+p.tw(s[:n],'Inter Black',104)+8;p.rr(x,330,7,104,3,'#0f8f8a')
    bars(p,52,494,[620,480],22,46,'#1c2b30',.20);k=back(pr(t,-.35,.12),1.2);place(im,p.out(),540,745,k,rx=5+(1-k)*40,ry=7*math.sin(t*1.5+.6),rz=-1.5,a=cl(k*2),glow=(BGR(GD),.35),gr=46)
    q=back(pr(t,e+1.05,e+1.35),2.2)
    if q>0:place(im,pill('says who?','#ffffff','#ff4d4d',66,42,'Inter Black'),800,1010,q,rz=-7+2*math.sin(t*9),a=cl(q*2),glow=((90,90,255),.7))
    return put_m(im,'p0',t,wrap=.4,sh=.38)
GR4=dict(g=(305,615),a=(775,615),n=(305,970),m=(775,970))
def P1(t):
    f,c=C['certs']-.30,C['check'];im=hall(t,1.06+.012*(t-2.5),.5,.5,.72,2);im=add_(im,halo((90,190,255)),540,790,3,.35)
    for i,b in enumerate('ganm'):
        x,y=GR4[b];a0=f+.13*i;k=pr(t,a0,a0+.6);e=back(k,1.4)
        if k<=0:continue
        X=lerp(540,x,eo(k));Y=lerp(1150,y,eo(k))+7*math.sin(t*1.7+i);sp=sweep(seal(b),(t-c-.05-.1*i)/.55,.8,70);place(im,sp,X,Y,.55*max(.05,e),rx=4*math.sin(t+i),ry=(1-eo(k))*300+9*math.sin(t*1.5+i),a=cl(k*4),glow=(BGR(BR[b][0]),.45),gr=40)
        q=back(pr(t,c+.12+.11*i,c+.42+.11*i),2.2);place(im,okbadge(1),X+122,Y+112,.72*q,a=cl(q*2),glow=((106,180,22),.7)) if q>0 else None
    return shake(put_m(im,'p1',t,wrap=.42,sh=.38),t,c+.1,8,.3)
def intro(im,t,b,num,c0,cb,cn,sub=None):
    """number drops, seal lands, then slides up-left while the name card opens"""
    col=BR[b][0];k=pr(t,cb-.12,cb+.42);e=back(k,1.5);m=ez(pr(t,cn-.05,cn+.40))
    q=back(pr(t,c0,c0+.4),1.7);o=1-pr(t,cb-.14,cb+.02)
    if o>0:word3d(im,num,'gold',540,745,360*max(.02,q),None,o,glow=(BGR(col),.8),ry=(1-q)*80+10*math.sin(t*3))
    if m>0:
        def f():
            p=Pad(640,250);card(p,0,0,640,250,44,col,'#0a1719',.94);p.tx(BR[b][2],250,86,42,col,1,'Inter Black',0,360);w=BR[b][3].split(' ');h=(len(w)+1)//2;L=[BR[b][3]] if len(BR[b][3])<16 else [' '.join(w[:h]),' '.join(w[h:])]
            for i,l in enumerate(L):p.tx(l,250,(148 if len(L)>1 else 160)+58*i,54,'#ffffff',1,'Inter Black',0,360)
            return p.out()
        place(im,memo(('nc',b),f),lerp(540,585,m),548,.5+.5*m,ry=(1-m)*-50+4*math.sin(t*1.3),rx=3,a=cl(m*1.6),glow=(BGR(col),.45))
    if k>0:
        sp=sweep(seal(b),(t-cb-.35)/.6,.85,80);place(im,sp,lerp(540,300,m),lerp(775,548,m),lerp(.94,.50,m)*max(.05,e),ry=(1-eo(k))*420+8*math.sin(t*1.6),rz=(1-eo(k))*-20,a=cl(k*4),glow=(BGR(col),.8),gr=54);im=burst(im,540,765,t,cb+.18,BGR(col),560,26,.5)
    q=back(pr(t,cn+.45,cn+.75),2)
    if q>0:place(im,pill(BR[b][4],'#241400',GD,42,30,'Inter Black'),812,430,q,rz=5,a=cl(q*2),glow=(BGR(GD),.5))
    return im
def P2(t):
    col=BR['g'][0];n=C['notech'];im=hall(t,1.10+.01*(t-5.6),.5,.5,.72,3,col);im=intro(im,t,'g','1',C['one']-.05,C['google'],C['gname'])
    k=back(pr(t,n-.02,n+.4),1.4)
    if k>0:
        p=Pad(800,310);card(p,0,0,800,310,44,col,'#0a1719',.92)
        for i,(s,ok) in enumerate((('Coding',0),('Tech background',0),('Just curiosity',1))):
            q=eo(pr(t,n+.12+.28*i,n+.36+.28*i));y=78+88*i
            if q<=0:continue
            p.ci(72,y-14,28,'#16b46a' if ok else '#ff4d5e',q)
            if ok:tick(p,72,y-14,32,q,'#ffffff',8)
            else:p.ln([(60,y-26),(84,y-2)],8,'#ffffff',q);p.ln([(84,y-26),(60,y-2)],8,'#ffffff',q)
            w=p.tx(s,128,y+4,50,'#ffffff',q*(1 if ok else .75),'Inter Bold')
            if not ok:p.rr(124,y-16,(w+8)*eo(pr(t,n+.35+.28*i,n+.6+.28*i)),6,3,'#ff4d5e')
        place(im,p.out(),540,885,k,rx=(1-k)*50+3,ry=5*math.sin(t*1.4),a=cl(k*2),glow=(BGR(col),.4))
    return put_m(im,'p2',t,wrap=.42,sh=.38)
def bub(s,bg,fg,left,sz=50):
    def f():q=Pad(8,8);w=int(q.tw(s,'Inter Bold',sz))+90;p=Pad(w,150);p.rr(0,0,w,122,48,bg);x=70 if left else w-70;p.ln([(x-22,112),(x+22,112),(x+(-26 if left else 26),148)],0,'#fff',1,True,bg);p.rr(0,0,w,122,48,p.lg(0,0,0,122,(0,'#ffffff',.25),(.6,'#ffffff',0)));p.tx(s,45,61+sz*.36,sz,fg,1,'Inter Bold');return p.out()
    return memo(('bub',s),f)
def P3(t):
    col=BR['a'][0];n=C['talk'];im=hall(t,1.12-.01*(t-10),.5,.5,.72,3,col);im=intro(im,t,'a','2',C['two']-.05,C['amazon'],C['aname'])
    for i,(s,bg,fg,x,y,l) in enumerate((('Can AI do this for us?','#ffffff','#1a1206',430,755,True),('Yes. Here is how.',col,'#1f0f00',700,890,False),('Great, you lead it!','#ffffff','#1a1206',410,1015,True))):
        q=back(pr(t,n+.05+.55*i,n+.40+.55*i),1.7)
        if q>0:place(im,bub(s,bg,fg,l),x,y+5*math.sin(t*1.8+i),q,ry=(8 if l else -8),rz=(1-q)*(12 if l else -12),a=cl(q*2),glow=(BGR(col),.35))
    return put_m(im,'p3',t,wrap=.42,sh=.38)
NET=[[(90,y) for y in(80,180,280)],[(300,y) for y in(40,135,230,325)],[(510,y) for y in(40,135,230,325)],[(720,y) for y in(130,240)]]
def P4(t):
    col=BR['n'][0];h,w=C['hour'],C['inside'];im=hall(t,1.10+.008*(t-14.5),.5,.5,.70,3,col);im=intro(im,t,'n','3',C['three']-.05,C['nvidia'],C['nvidia']+.62)
    a=seg(t,h-.15,w+.05,.3,.2)
    if a>0:   # one hour on a stopwatch
        k=back(pr(t,h-.15,h+.25),1.6);u=ez(pr(t,h,h+.85));p=Pad(380,400);p.rr(166,0,48,40,10,'#e8f3ee');p.ci(190,215,170,'#0a1719',.95);p.ci(190,215,170,None,1,'#e8f3ee',14);p.arc(190,215,142,-math.pi/2,-math.pi/2+6.283*u,22,col)
        for i in range(12):g=i*.5236;p.ln([(190+118*math.cos(g),215+118*math.sin(g)),(190+104*math.cos(g),215+104*math.sin(g))],5,'#ffffff',.6)
        p.tx(str(int(60*u)),190,240,104,'#ffffff',1,'Inter Black',.5);p.tx('minutes',190,286,32,'#ffffff',.8,'Inter Bold',.5);place(im,p.out(),540,890,k*1.0,ry=6*math.sin(t*2),a=a*cl(k*2),glow=(BGR(col),.6))
    k=back(pr(t,w,w+.45),1.3)
    if k>0:   # signal running through a small network
        p=Pad(810,410);card(p,0,0,810,410,46,col,'#0a1719',.93);ph=(t-w-.35)*1.5;gl=pr(t,C['works'],C['works']+.3)
        for L in range(3):
            f_=cl(ph-L*.75)
            for i,(x,y) in enumerate(NET[L]):
                for j,(X,Y) in enumerate(NET[L+1]):
                    on=((i*2+j+int(t*3))%3==0) or gl>0;p.ln([(x,y+20),(X,Y+20)],2.5,'#ffffff',.14)
                    if on and f_>0:p.ln([(x,y+20),(lerp(x,X,f_),lerp(y,Y,f_)+20)],4,col,.55+.35*gl)
                    if on and 0<f_:v=(t*1.3+i*.21+j*.13)%1;p.ci(lerp(x,X,v*f_),lerp(y,Y,v*f_)+20,6,'#ffffff',.9)
        for L in range(4):
            f_=pr(ph,L*.75-.3,L*.75+.1)
            for i,(x,y) in enumerate(NET[L]):p.ci(x,y+20,26+3*math.sin(t*6+i+L)*f_,'#12282a');p.ci(x,y+20,26+3*math.sin(t*6+i+L)*f_,col,.25+.75*f_);p.ci(x,y+20,26,None,1,'#ffffff',3,.7)
        place(im,p.out(),540,900,k,rx=(1-k)*50+4,ry=6*math.sin(t*1.3),a=cl(k*2),glow=(BGR(col),.45+.4*gl),gr=46)
    return put_m(im,'p4',t,wrap=.42,sh=.38)
CODE=[[('def ','#c792ea'),('agent','#ffd866'),('(task):','#e8f3f5')],[('  plan ','#e8f3f5'),('= ','#5fd7ff'),('think(task)','#ffd866')],[('  for ','#c792ea'),('step ','#e8f3f5'),('in ','#c792ea'),('plan:','#e8f3f5')],[('    use_tool(step)','#7ee787')],[('  return ','#c792ea'),('"done"','#ffb86b')]]
def bot(p,x,y,s,col,t,i):
    p.ln([(x,y-s*.62),(x,y-s*.86)],s*.07,'#e8f3f5');p.ci(x,y-s*.92,s*.10,col);p.rr(x-s*.62,y-s*.62,s*1.24,s*.98,s*.30,'#eef6f8');p.rr(x-s*.48,y-s*.46,s*.96,s*.62,s*.2,'#0a1719');b=.02 if (t*1.1+i*.37)%1<.06 else .13
    for d in(-1,1):p.rr(x+d*s*.22-s*.07,y-s*.17-s*b,s*.14,s*b*2,s*.06,col)
    p.rr(x-s*.42,y+s*.42,s*.84,s*.42,s*.18,col)
def P5(t):
    col=BR['m'][0];c,g=C['coders'],C['agents'];im=hall(t,1.12-.01*(t-20),.5,.5,.70,3,col);im=intro(im,t,'m','4',C['fourth']-.05,C['ms'],C['ms']+.40)
    a=seg(t,c-.02,g+.05,.3,.2)
    if a>0:
        k=back(pr(t,c-.02,c+.38),1.4);p=Pad(780,420);card(p,0,0,780,420,34,col,'#07131a',.96)
        for i,q in enumerate(('#ff5f57','#febc2e','#28c840')):p.ci(44+36*i,40,11,q)
        n=int((t-c)*62)
        for i,L in enumerate(CODE):
            x=44
            for s,q in L:
                s2=s[:max(0,n)];n-=len(s);x+=p.tx(s2,x,118+62*i,44,q,1,'DejaVu Sans Mono') if s2 else 0
        place(im,p.out(),540,890,k,rx=(1-k)*50+4,ry=5*math.sin(t*1.4),a=a*cl(k*2),glow=(BGR(col),.45))
    if t>g-.05:
        k=back(pr(t,g-.02,g+.4),1.4);p=Pad(860,430)
        X=[(150,120,'reads'),(710,120,'plans'),(430,300,'does it')]
        for i,(u,v) in enumerate(((0,1),(1,2),(2,0))):
            q=eo(pr(t,g+.3+.15*i,g+.6+.15*i));A,B=X[u],X[v];p.ln([(A[0],A[1]),(lerp(A[0],B[0],q),lerp(A[1],B[1],q))],7,col,.8)
            if q>=1:w=(t*1.1+i/3)%1;p.ci(lerp(A[0],B[0],w),lerp(A[1],B[1],w),12,'#ffffff')
        for i,(x,y,s) in enumerate(X):
            q=back(pr(t,g+.02+.14*i,g+.4+.14*i),2)
            if q>0:bot(p,x,y+4*math.sin(t*5+i*2),108*q,(col,GD,'#7ee787')[i],t,i)
        place(im,p.out(),540,890,1.0*k,ry=5*math.sin(t*1.5),a=cl(k*2),glow=(BGR(col),.55))
    return put_m(im,'p5',t,wrap=.42,sh=.38)
def P6(t):
    s=C['start'];im=hall(t,1.06,.5,.5,.72,2);m=ez(pr(t,s-.05,s+.45));im=add_(im,halo((90,200,255)),540,770,2.6,.6*m)
    for i,b in enumerate('anmg'):
        x,y=GR4[b];k=back(pr(t,24.5+.06*i,24.9+.06*i),1.5)
        if b=='g':place(im,sweep(seal(b),(t-s-.4)/.6,.9,80),lerp(x,540,m),lerp(y,770,m),lerp(.55,.94,m)*k,ry=360*m+7*math.sin(t*1.5),a=cl(k*3),glow=(BGR(GD),.4+.6*m),gr=50)
        else:place(im,seal(b),lerp(x,x+(x-540)*.9,m),lerp(y,y+160,m),.55*k*(1-.35*m),ry=8*math.sin(t*1.4+i),rz=(1 if x>540 else -1)*30*m,a=cl(k*3)*(1-m),glow=(BGR(BR[b][0]),.4))
    im=burst(im,540,770,t,s+.38,BGR(GD),620,28,.55);q=back(pr(t,s+.42,s+.75),2);place(im,pill('just 1','#241400',GD,70,46,'Inter Black'),850,985,q,rz=-3,a=cl(q*2),glow=(BGR(GD),.7)) if q>0 else None
    return put_m(im,'p6',t,wrap=.42,sh=.38)
def P7(t):
    im=hall(t,1.08,.5,.5,.72,2);a=seg(t,26.95,C['comment']-.02,.3,.2);pl=C['plan']
    if a>0:
        k=back(pr(t,26.98,27.4),1.4);m=ez(pr(t,pl-.10,pl+.35));p=Pad(860,560);card(p,0,0,860,560,50,TL,'#0a1719',.95);p.tx('Exam links' if m<.5 else '4-week study plan',48,86,56,'#ffffff',1,'Inter Black')
        for i,b in enumerate('ganm'):
            y=122+104*i;q=eo(pr(t,27.15+.09*i,27.45+.09*i))
            if m<1:
                p.rr(40,y,780*q,88,26,'#ffffff',.10*(1-m));p.ci(90,y+44,24,BR[b][0],q*(1-m));p.tx(BR[b][2],134,y+60,46,'#ffffff',q*(1-m),'Inter Bold');p.rr(560,y+34,200,20,10,'#ffffff',.25*q*(1-m));p.ln([(780,y+30),(796,y+44),(780,y+58)],6,TL,q*(1-m))
            if m>0:
                z=eo(pr(t,pl+.1+.16*i,pl+.4+.16*i));p.rr(40,y,780,88,26,'#ffffff',.10*m);p.rr(40,y,780*z,88,26,TL,.30*m);p.tx(f'Week {i+1}',72,y+60,46,'#ffffff',m,'Inter Bold');p.tx(('learn the basics','free course','practice test','book it')[i],780,y+58,38,'#ffffff',.85*m*z,'Inter SemiBold',1.)
        place(im,p.out(),540,745,k,rx=(1-k)*60+4,ry=5*math.sin(t*1.5)+(-10*math.sin(math.pi*m)),a=a*cl(k*2),glow=(BGR(TL),.45),gr=46)
    im=cta(im,t,C,'PROOF','gold','#13a39d',btn='#0b2c2e');return put_m(im,'p7',t,wrap=.42,sh=.36)
def P8(t):
    im=hall(t,1.05,.5,.5,.74,2);im=follow2(im,t,C,D,'#13a39d','AI skills, tools and stories',face=FA());im=put_m(im,'p8',t,wrap=.42,sh=.36);k=pr(t,D-.34,D-.02);return tr_zoom(im,P0(max(0,t-D)),k) if k>0 else im
wl=lambda A,B,k:tr_whip(A,B,k,-1)
SH=[shot(P0,0),shot(P1,2.5,tr_zoom,.36),shot(P2,5.6,tr_whip,.32),shot(P3,9.95,wl,.32),shot(P4,14.5,tr_whip,.32),shot(P5,20.0,wl,.32),shot(P6,24.4,tr_zoom,.36),shot(P7,26.85,tr_whip,.32),shot(P8,31.5,wl,.32)]
def over(im,t):return bar(caps2(im,t,T,acc=GD),t,D,GD)
if __name__=='__main__':run('proof',D,SH,over)
