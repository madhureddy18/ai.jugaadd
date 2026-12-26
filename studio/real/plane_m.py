from ed import *
from mad import *
from globe import globe
T=json.load(open(R0+'plane/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.25;SK=json.load(open(R0+'c/sky.json'))
a=[0,C['next']-.24,C['point']-.12,C['two']-.24,C['app']-.18,C['comment']-.22,C['follow']-.22]
def path(t):   # one unbroken move: skim over Europe, then rise until the whole planet fits
    k=ez(pr(t,1.7,5.4));di=math.exp(lerp(math.log(.215+.012*t),math.log(2.55),k))+1
    return dict(lat=lerp(48.6+.25*t,38,k),lon=lerp(3.5+.9*t,-6-2.0*max(0,t-4),k),dist=di,roll=lerp(-16+1.5*t,-8,k),tilt=lerp(9,0,k),cy=lerp(0,40,k),f=lerp(1450,1750,k),sim=t*170)
def gl(t,**o):q=path(t);q.update(o);return globe(q['lat'],q['lon'],q['dist'],t,roll=q['roll'],cy=q['cy'],f=q['f'],tilt=q['tilt'],sim=q['sim'])
hook=lambda t:grade(gl(max(0,t)),con=.15,sat=1.1)
def house(t):
    u=t-a[1];q=(u+.2)/3.2;im=clip('house').at(.95+u*1.0);return bloom(grade(cam(im,lerp(1.0,1.14,q),lerp(.60,.50,q),lerp(.5,.42,q)),con=.5,sat=1.35,warm=.02,gam=.74,gain=.94),.08,215)
def ar(t):
    u=t-a[2];fi=u*.8;sky=clip('sky').at(fi);px,py=SK[int(cl(fi*FPS,0,len(SK)-1))]
    e=eo((u+.05)/.75);bg=grade(cam(sky,1.18,.40+.02*u,.5),con=.3,sat=1.25);bg=bgblur(bg,lerp(4,22,e),lerp(1,.80,e))
    z=lerp(2.3,3.3,eo((u-.2)/1.6));sw=3*math.sin(u*1.3)
    M=np.float32([[z,0,310-px*z+sw],[0,z,760-py*z+2*math.cos(u*1.7)]]);s=cv2.warpAffine(sky,M,(620,1250),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT);s=grade(s,con=.4,sat=1.35)
    # lock-on brackets
    k=back(pr(t,C['point']+.45,C['point']+.8));ka=pr(t,C['point']+.45,C['point']+.62)
    if ka>0:
        r=int(lerp(190,112,k));q=s.copy();x,y=310+sw,760
        for sx in(-1,1):
            for sy in(-1,1):
                X,Y=int(x+sx*r),int(y+sy*r*.62);cv2.line(q,(X,Y),(X-sx*34,Y),(255,255,255),5,cv2.LINE_AA);cv2.line(q,(X,Y),(X,Y-sy*34),(255,255,255),5,cv2.LINE_AA)
        s=cv2.addWeighted(q,ka,s,1-ka,0)
    kc=eo(pr(t,C['came']-.12,C['came']+.25))
    if kc>0:
        cv2.line(s,(310,686),(310,int(lerp(686,560,kc))),(255,255,255),3,cv2.LINE_AA);glass(s,36,150+int(30*(1-kc)),548,410,40,kc,.24)
        def tx(t_,f,sz,x,y,al,c=(255,255,255)):
            if al>0:w=word(t_,f,sz,c,.25);put(s,w[0],x-w[2],y-w[2]+(1-al)*12,al)
        k1=eo(pr(t,C['came'],C['came']+.3));k2=eo(pr(t,C['going'],C['going']+.3));k3=eo(pr(t,C['high'],C['high']+.3));k4=eo(pr(t,C['fast'],C['fast']+.3))
        tx('FROM','i6',26,72,184,k1,(225,230,240));tx('London','s',84,72,208,k1);tx('TO','i6',26,340,184,k2,(225,230,240));tx('New York','s',74,322,216,k2)
        if k2>0:cv2.line(s,(74,338),(74+int(472*k2),338),(255,255,255),2,cv2.LINE_AA);pl=spr('plane',lambda d,i:_plane(i),56,56);put(s,pl,74+472*k2-28,310,k2)
        tx('HEIGHT','i6',26,72,378,k3,(225,230,240));tx(f'{int(round(37000*eo(pr(t,C["high"],C["high"]+.7)),-2)):,} ft','i7',50,72,412,k3);tx('SPEED','i6',26,340,378,k4,(225,230,240));tx(f'{int(560*eo(pr(t,C["fast"],C["fast"]+.6)))} mph','i7',50,340,412,k4);tx('Example flight','i5',26,72,498,k1*.8,(225,230,240))
    return phone_m(bg,s,min(.62,u*.5),None,lerp(1.16,1.13,e)+.012*max(0,u-.5),lerp(100,94,e),lerp(900,40,e)-3*u,lerp(3,1.2,e)+.4*math.sin(u*1.3),1.0,back=lambda b:put_m(b,'plane2',t))
def _plane(im):
    q=Image.new('RGBA',(224,224),(0,0,0,0));d=ImageDraw.Draw(q);w=(255,255,255,255);d.rounded_rectangle((14,98,210,126),14,fill=w);d.polygon([(128,104),(74,14),(98,14),(168,104)],fill=w);d.polygon([(128,120),(74,210),(98,210),(168,120)],fill=w);d.polygon([(40,104),(14,66),(32,66),(64,104)],fill=w);d.polygon([(40,120),(14,158),(32,158),(64,120)],fill=w);im.paste(q.resize((56,56),Image.LANCZOS))
def usa(t):
    u=t-a[3];return grade(globe(37.5-.4*u,-96+3.2*u,1.42+.05*u,t,roll=6-2*u,f=1420,tilt=24,cy=60,sim=600+u*420),con=.15,sat=1.1)
def app(t):
    u=t-a[4];g=cv2.resize(globe(47+.5*u,6+2*u,1.36,t,roll=-8,f=1500,sim=900+u*260)[0:1920,64:1016],(620,1250),interpolation=cv2.INTER_AREA);bg=grade(bgblur(cam(clip('city').at(1+u*.6),1.1,.35,.5),20,.9),con=.3,sat=1.3)
    e=eo((u+.1)/.7);return phone_m(bg,g,3.2+u*.8,lambda f,M,qa:ripple(put_m(f,'plane4',t,popmask(M,qa,pr(t,16.6,16.85)),alpha=pr(t,16.4,16.6),sh=.5,shd=(26,46),shs=34) if t>16.4 else f,qa,t,16.55),lerp(1.08,1.05,e)+.02*max(0,u-.5),lerp(18,6,e),lerp(700,60,e)-8*u,lerp(2,-.6,e),.9)
def wing(t):
    u=t-a[5];q=(u+.2)/3.3;return bloom(grade(cam(clip('wing').at(.3+u),lerp(1.0,1.09,q),lerp(.60,.63,q),.5),con=.35,sat=1.25,gam=1.12,lift=0),.2,190)
def end(t):
    k=ez(pr(t,a[6]+.35,D));p0=path(0);di=math.exp(lerp(math.log(2.9),math.log(p0['dist']-1),k))+1;return grade(globe(lerp(26,p0['lat'],k),lerp(38,p0['lon'],k),di,t,roll=lerp(-14,p0['roll'],k),tilt=lerp(0,p0['tilt'],k),f=lerp(1750,p0['f'],k),cy=lerp(60,0,k),sim=(t-D)*170),con=.15,sat=1.1)
hook0=hook
def glint(im,t):   # one of the planes follows his finger
    k=1-pr(t,1.7,2.0);return trail(im,'plane0','tL',t,18,(90,170,255),24,wob=6,a=k) if k>0 else im
def hook(t):return glint(put_m(hook0(t),'plane0',t,wrap=.55,sh=.55,shs=60),t)
ab=C['thou']-.2
_st0=None
def ball(t):       # the whole planet, small enough to hold
    u=t-ab;m=meta('plane9',t) or dict(wL=[760,1040],wR=[320,1040],tL=[760,980],tR=[320,980]);cx=(m['wL'][0]+m['wR'][0]+m['tL'][0]+m['tR'][0])/4;cy=(m['wL'][1]+m['wR'][1]+m['tL'][1]+m['tR'][1])/4-34;gap=(m['tL'][0]+m['wL'][0]-m['tR'][0]-m['wR'][0])/4;R_=lerp(150,gap*1.0,eo(pr(t,ab-.1,ab+.9)));f=1750.;d=math.sqrt((f/R_)**2+1);dy=cy-H/2
    g=grade(globe(26+3*math.sin(u*.5),2+24*u,d,t,roll=-14,f=f,cy=dy,sim=300+u*900,ps=1.55,bright=1.7),con=.2,sat=1.15)
    # globe() is centred in x: slide it under his hands
    M_=np.float32([[1,0,cx-W/2],[0,1,0]]);g=cv2.warpAffine(g,M_,(W,H),borderMode=cv2.BORDER_REFLECT);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);r=np.hypot(xx-cx,yy-cy);disc=np.clip(R_-r+.5,0,1)[...,None]
    bk=cv2.convertScaleAbs(cv2.GaussianBlur(neb0(),(0,0),2),alpha=.55);bk=cam(bk,1.05+.03*u,.5,.5);im=put_m(bk,'plane9',t,sh=0,wrap=.3)
    im=orbit(im,cx,cy,R_*1.75,R_*.42,t,False,n=6,sp=1.7,sd=4)
    halo=np.where(r>R_,np.exp(-(r-R_)/(R_*.045))*.60+np.exp(-(r-R_)/(R_*.30))*.30,0)[...,None];sh_=np.where(r>R_,np.exp(-(r-R_)/(R_*.16))*.35,0)[...,None]
    out=(im*(1-sh_*.6)+halo*np.array([235,165,95],np.float32))*(1-disc)+g*disc
    # fingers come round the front
    out=put_m(np.clip(out,0,255).astype(np.uint8),'plane9',t,hands('plane9',t,m),sh=.4,shs=14,wrap=.1)
    return orbit(out,cx,cy,R_*1.75,R_*.42,t,True,n=6,sp=1.7,sd=4)
_nb=[None]
def neb0():
    if _nb[0] is None:_nb[0]=cv2.convertScaleAbs(globe(0,200,60,0,f=60,pk=0),alpha=1.6)
    return _nb[0]
_f={}
def house_m(t):return put_m(house(t),'plane1',t,sh=.34,shd=(10,14),shs=12,wrap=.5,soft=.8,gain=.97)
def usa_m(t):
    im=usa(t);k=(540,1080);im=orbit(im,540,1050,470,120,t,False,n=9,sp=1.9,sd=7);im=put_m(im,'plane3',t,sh=.5,shs=50);return orbit(im,540,1530,520,70,t,True,n=9,sp=1.9,sd=7)
end0=end
def end(t):
    f=put_m(end0(t),'plane6',t,sh=.5,shs=50,wrap=.5);k=pr(t,D-.30,D-.02);return tr_zoom(f,hook(t-D),k) if k>0 else f
SH=[dict(a=0,f=hook),dict(a=ab,f=ball,tr=tr_zoom,d=.5),
 dict(a=a[1],f=house_m,tr=tr_zoom,d=.5),
 dict(a=a[2],f=ar,tr=tr_dis,d=.36),
 dict(a=a[3],f=usa_m,tr=tr_zoom,d=.5),
 dict(a=a[4],f=app,tr=tr_dis,d=.36),
 dict(a=a[5],f=lambda t:put_m(wing(t),'plane5',t,wrap=.6),tr=tr_zoom,d=.46),
 dict(a=a[6],f=end,tr=tr_luma,d=.5)]
_sc=(1-.52*np.exp(-((np.arange(H)-1275)/135.)**2))
_sc=cv2.merge([np.repeat((255*_sc).astype(np.uint8)[:,None],W,1)]*3)
_st=(1-.36*np.exp(-((np.arange(H)-610)/190.)**2))
_st=cv2.merge([np.repeat((255*_st).astype(np.uint8)[:,None],W,1)]*3)
def over(im,t):
    if a[5]-.05<t<a[6]+.05:im=cv2.multiply(im,_st,scale=1/255.)
    if t<a[1] or a[3]<t<a[4] or t>a[6]:im=cv2.multiply(im,_sc,scale=1/255.)
    k=eo(pr(t,.9,1.3))*(1-pr(t,a[1]-.4,a[1]-.15))
    if k>0:q=word('Real flight data, 26 Dec 2026','i5',34,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],1440-q[2],k*.85)
    A,B=C['two']-.05,a[4]-.05;k=eo(pr(t,A,A+.35))*(1-pr(t,B-.2,B))
    if k>0:
        n=int(round(200000*(1-(1-pr(t,A,A+1.35))**3),-2 if t<A+1.3 else 0));s=f'{n:,}';w=F('s',250).getlength('200,000');q=word(s,'s',250,(255,255,255));put(im,q[0],W/2-w/2-q[2],210-q[2]+(1-k)*26,k);r=word('flights, every day','si',88,ACC);put(im,r[0],W/2-r[1]/2-r[2],480-r[2]+(1-k)*20,k)
    comment(im,t,C,'PLANE',470);follow(im,t,C,D-.3,440);caps(im,t,T);return im
for _i,_t in {2: 'whip', 3: 'zoom', 5: 'zoom', 6: 'whip', 7: 'zoom'}.items():SH[_i]['tr']=dict(zoom=tr_zoom,whip=tr_whip)[_t];SH[_i]['d']=.44 if _t=='zoom' else .36
if __name__=='__main__':main('plane_m',D,SH,over)
