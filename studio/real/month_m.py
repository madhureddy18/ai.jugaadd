from ed import *
from mad import *
T=json.load(open(R0+'month/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.25
_N={}
def N(n):
    if n not in _N:
        z=np.load(R0+f'hub/n_{n}.npz');d=cv2.resize(z['d'],(W,H)).astype(np.float32)/255;_N[n]=(z['b'],z['s1'],z['s2'],d)
    return _N[n]
GX,GY=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
def neb(n,z,px=0.,py=0.,cx=.5,cy=.5,k=1.,g={}):
    """fly in: z zoom, px/py sideways drift in px; near things move more"""
    b,s1,s2,d=N(n);S=1296/W;a=z-1
    zz=1+a*(.55+.75*k*d);mx=((GX-W*cx-px*(.35+k*d))/zz+W*cx)*S;my=((GY-H*cy-py*(.35+k*d))/zz+H*cy)*S;im=cv2.remap(b,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    for s,q,h in((s1,.75,.3),(s2,2.3,1.9)):
        zq=1+a*q;f=zq/S;M=np.float32([[f,0,W*cx*(1-zq)+px*h],[0,f,H*cy*(1-zq)+py*h]]);im=cv2.add(im,cv2.warpAffine(s,M,(W,H),flags=cv2.INTER_LINEAR))
    return bloom(grade(im,**g),.28,150)
# --- photos by date (all from NASA's list)
def ph(f,cx=.5,cy=.5,hf=1.):
    im=cv2.imread(R0+'hub/day/'+f);h,w=im.shape[:2];ch=min(h*hf,w*16/9);cw=ch*9/16;x=min(max(cx*w-cw/2,0),w-cw);y=min(max(cy*h-ch/2,0),h-ch);return cv2.resize(im[int(y):int(y+ch),int(x):int(x+cw)],(1188,2112),interpolation=cv2.INTER_AREA if cw>1188 else cv2.INTER_CUBIC)
RL=[('May','4','may-4-2002-cat-s-eye-nebula.jpg',.5,.5,.96),('April','30','april-30-2002-v838mon.jpg',.5,.5,1),('September','19','september-19-2011-ring-nebula-m57.jpg',.5,.5,.9),('October','23','october-23-2012-horsehead-nebula.jpg',.5,.5,1),('January','1','january-1-2023-ngc-1333.jpg',.5,.45,1),('January','19','january-19-2005-whirlpool-galaxy.jpg',.40,.55,.95)]
_P={}
def P(i):
    if i not in _P:_P[i]=ph(*RL[i][2:])
    return _P[i]
sn=C['bday']+1.70;ST=[0,.42,.76,1.04,1.28,1.48,1.66]   # roll speeds up, then the camera fires
def roll(t):
    i=max(j for j in range(6) if ST[j]<=t or j==0);a,b=ST[i],ST[i+1];k=(t-a)/(b-a);f=lambda j,q:cam(P(j),1.0+.10*q)
    im=f(i,k);d=.11
    if i<5 and t>b-d/2:im=tr_zoom(im,f(i+1,(t-b)/.3),pr(t,b-d/2,b+d/2))
    elif i and t<a+d/2:im=tr_zoom(f(i-1,1+(t-a)/.3),im,pr(t,a-d/2,a+d/2))
    return bloom(grade(im,con=.3,sat=1.12),.2)
def hook(t):
    if t<sn-.03:return roll(t)
    s=pr(t,sn+.05,sn+.16);im=neb('orion',1.02+.07*max(0,t-sn),0,0,.4,.45,1,dict(con=.3,sat=1.12))
    if t<sn+.05:return np.zeros((H,W,3),np.uint8)
    return cv2.convertScaleAbs(im,alpha=1+.9*(1-s)**2,beta=60*(1-s)**2)
a=[0,C['pillars']-.30,C['rose']-.28,C['butter']-.26,C['saturn']-.24,C['every']-.24,C['pick']-.08,C['comment']-.24,C['follow']-.24]
_s=cv2.imread(R0+'hub/nasa_july-4-2020-saturn.jpg')
_sb=[None]
def satbg(im,t):
    if _sb[0] is None:
        b=neb('deep',1.05,0,0,.5,.45,.6,dict(con=.35,sat=1.1,gam=1.0));_sb[0]=cv2.convertScaleAbs(cv2.GaussianBlur(b,(0,0),1.2),alpha=.55)
    u=t-a[4];q=cam(_sb[0],1.06+.02*u,.5,.5);m=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(0,0),5).astype(np.float32)[...,None]/255;return np.clip(im+q*(1-np.clip(m*4,0,1)),0,255).astype(np.uint8)
def sat(t):
    u=t-a[4];s=lerp(.30,.40,eo(u/1.4))+.006*u;mt=meta('month4',t);TX,TY=(mt['tL'] if mt else (700,900));TY-=(78*s/.40+6);h,w=_s.shape[:2];M=cv2.getRotationMatrix2D((w*.505,h*.505),lerp(-9,-3,eo(u/2.6)),s);M[0,2]+=TX-w*.505;M[1,2]+=TY-h*.505;im=cv2.warpAffine(_s,M,(W,H),flags=cv2.INTER_CUBIC);return put_m(satbg(bloom(grade(im,con=.25,sat=1.2,warm=.01,lift=0,blk=.02),.3,160),t),'month4',t,sh=0,wrap=.25)
# wall of all 366 days
_w=None
def wall(t):
    global _w
    if _w is None:
        th=np.load(R0+'hub/thumbs.npy');r=np.random.default_rng(8);o=list(r.permutation(len(th)));c,rw=16,30;x=[th[o[i%len(th)]] for i in range(c*rw)];hero=(14,7);ds=json.load(open(R0+'hub/days.json'));j=[i for i,q in enumerate(ds) if q[0]==[12,17]][0];x[hero[0]*c+hero[1]]=th[j]
        g=6;cell=240+g;_w=np.zeros((rw*cell,c*cell,3),np.uint8)
        for i,q in enumerate(x):y0,x0=(i//c)*cell,(i%c)*cell;_w[y0:y0+240,x0:x0+240]=q
        _w=(_w,(hero[1]+.5)*cell,(hero[0]+.5)*cell,cv2.resize(_w,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
    big,hx,hy,half=_w;u=t-a[5];k=ez(pr(u,-.1,1.6));s=math.exp(lerp(math.log(2.5),math.log(.30),k))*(1-.012*max(0,u-1.6));rot=lerp(0,-5,k);src,f=(half,2) if s<.62 else (big,1);M=cv2.getRotationMatrix2D((hx/f,hy/f),rot,s*f);M[0,2]+=W/2-hx/f;M[1,2]+=H/2-hy/f-26*max(0,u-.6)
    im=cv2.warpAffine(src,M,(W,H),flags=cv2.INTER_AREA if s*f<1 else cv2.INTER_LINEAR);v=pr(t,C['whats']-.15,C['whats']+.45);im=grade(im,con=.25,sat=1.15)
    if v>0:im=cv2.addWeighted(im,1-v,bgblur(im,24,.62),v,0)
    return im
MO=['January','February','March','April','May','June','July','August','September','October','November','December']
_ce=None
def phone_s(t):
    global _ce
    u=t-a[6];s=np.full((1250,620,3),(20,14,12),np.uint8);sp=C['nasa']-.12;q=word('Pick your day','i7',50,(255,255,255),0);put(s,q[0],310-q[1]/2-q[2],250-q[2])
    # wheel eases to May 4
    k=eo(pr(t,a[6]-.1,sp-.22));m=lerp(1.0,4.0,k);d=lerp(19.,4.,k);yc=640
    put(s,rr('sel',540,112,26,(255,255,255,30)),40,yc-56)
    for j in range(12):
        y=yc+(j-m)*104;v=1-abs(y-yc)/330
        if v>0:q=word(MO[j],'i6',50,(255,255,255),0);put(s,q[0],80-q[2],y-q[3]*.64-q[2]+0,v*v if abs(y-yc)>50 else 1)
    for j in range(1,32):
        y=yc+(j-d)*104;v=1-abs(y-yc)/330
        if v>0:q=word(str(j),'i6',50,(255,255,255),0);put(s,q[0],500-q[1]/2-q[2],y-q[3]*.64-q[2],v*v if abs(y-yc)>50 else 1)
    r=eo(pr(t,sp,sp+.45))
    if r>0:
        if _ce is None:_ce=ph('may-4-2002-cat-s-eye-nebula.jpg',.5,.5,.98)
        z=1.0+.05*max(0,t-sp);c=cv2.warpAffine(_ce,cv2.getRotationMatrix2D((594,1056),0,z*.60),(1188,2112),flags=cv2.INTER_AREA)[1056-625:1056+625,594-310:594+310];c=grade(c,con=.25,sat=1.2);h=int(1250*r);s[1250-h:]=c[:h] if h<1250 else c
        o=eo(pr(t,sp+.3,sp+.6));q=word('May 4','s',120,(255,255,255));put(s,q[0],310-q[1]/2-q[2],150-q[2],o)
    e=eo((u+.1)/.8);bg=bgblur(neb('lagoon',1.05+.02*u,g=dict(con=.3,sat=1.1)),40,.62)
    return phone_m(bg,s,.6+u*.8,None,lerp(1.16,1.13,e)+.02*max(0,u-.5),lerp(100,94,e),lerp(760,40,e)-8*u,lerp(3,1.2,e)+.3*math.sin(u*1.6),.95,back=lambda b:put_m(b,'month6',t))
def end(t):
    u=t-a[8];f=put_m(neb('deep',1.04+.13*u+.05*u*u,0,0,.5,.45,.6,dict(con=.35,sat=1.25,gam=1.05)),'month8',t);k=pr(t,D-.34,D-.02);return tr_zoom(f,hook(t-D if t<D else 0),k) if k>0 else f
def fly(n,i,z0,z1,dur,g,dx=(0,0),dy=(0,0),c=(.5,.5),k=1.):
    def f(t):q=(t-a[i])/dur;return neb(n,lerp(z0,z1,q),lerp(dx[0],dx[1],q),lerp(dy[0],dy[1],q),c[0],c[1],k,g)
    return f
SH=[dict(a=0,f=hook),
 dict(a=a[1],f=fly('pillars',1,1.03,1.24,2.6,dict(con=.32,sat=1.12),(-34,34),(20,-10),(.45,.42)),tr=tr_zoom,d=.5),
 dict(a=a[2],f=fly('rose',2,1.02,1.27,4.3,dict(con=.4,sat=1.22,gam=1.12),(30,-30),(0,0),(.42,.24)),tr=tr_luma,d=.6),
 dict(a=a[3],f=fly('fly',3,1.03,1.30,4.3,dict(con=.38,sat=1.18,gain=.84,gam=.9),(-30,30),(0,0),(.5,.52)),tr=tr_zoom,d=.5),
 dict(a=a[4],f=sat,tr=tr_dis,d=.55),
 dict(a=a[5],f=wall,tr=tr_zoom,d=.46),
 dict(a=a[6],f=phone_s,tr=tr_dis,d=.4),
 dict(a=a[7],f=fly('orion',7,1.03,1.17,3.3,dict(con=.35,sat=1.12,gain=.86,gam=.92),(24,-24),(0,0),(.4,.45)),tr=tr_zoom,d=.5),
 dict(a=a[8],f=end,tr=tr_zoom,d=.5)]
_f=[q['f'] for q in SH];hook0=hook
def hook(t):
    im=hook0(t)
    if sn-.03<=t<sn+.05:return im
    k=math.exp(-(t-sn-.05)*7) if t>=sn+.05 else 0
    return cv2.convertScaleAbs(put_m(im,'month0',t),alpha=1+.35*k,beta=0)
def dust(im,t):   # two sparks chase each other when he says two galaxies
    k=pr(t,7.95,8.2)*(1-pr(t,9.1,9.35))
    if k>0:
        for key,c in(('tL',(90,150,255)),('tR',(255,170,90))):im=trail(im,'month2',key,t,16,c,30,wob=18,a=k*.8)
    return im
def w(i,fx=None):
    def f(t):im=put_m(_f[i](t),f'month{i}',t);return fx(im,t) if fx else im
    return f
SH[0]['f']=hook
for i in(1,3,5,7):SH[i]['f']=w(i)
SH[2]['f']=w(2,dust)
def date(im,t,A,B,m,d,sub,y=250):
    k=eo(pr(t,A,A+.45));o=1-pr(t,B-.2,B)
    if k<=0 or o<=0:return
    q=word(f'{m} {d}','s',164,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],y-q[2]+(1-k)*26,k*o);k2=eo(pr(t,A+.75,A+1.2))
    if sub:q=word(sub,'i5',46,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],y+196-q[2]+(1-k2)*12,k2*o*.9)
def over(im,t):
    if t<sn-.03:
        i=max(j for j in range(6) if ST[j]<=t or j==0);q=word(f'{RL[i][0]} {RL[i][1]}','s',164,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],250-q[2],1)
    k=eo(pr(t,sn+.35,sn+.7))*(1-pr(t,a[1]-.3,a[1]-.08))
    if k>0:q=word('Photos: NASA, ESA, Hubble','i5',34,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],1440-q[2],k*.85)
    date(im,t,C['pillars']-.02,a[2]-.05,'September','5','Pillars of Creation');date(im,t,C['rose']-.02,a[3]-.05,'December','17','two galaxies pulling on each other',1440 if 0 else 250);date(im,t,C['butter']-.02,a[4]-.08,'October','6','Butterfly Nebula');date(im,t,C['saturn']+.02,a[5]-.05,'July','4','Saturn')
    comment(im,t,C,'OCTOBER',470);follow(im,t,C,D-.3,440);caps(im,t,T);return im
for _i,_t in {2: 'whip', 4: 'whip', 6: 'zoom'}.items():SH[_i]['tr']=dict(zoom=tr_zoom,whip=tr_whip)[_t];SH[_i]['d']=.44 if _t=='zoom' else .36
if __name__=='__main__':main('month_m',D,SH,over)
