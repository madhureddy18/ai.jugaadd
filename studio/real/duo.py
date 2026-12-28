# phones, hologram / glitch look for a second Maddie, small story props
from mg import *
def crop(id,t,s=300,dy=-110,bg=(120,80,50)):
    P,a,q=mfr(id,t);x,y=q['hd'];x,y=int(cl(x,s,W-s)),int(cl(y+dy,s,H-s));p=P[y-s:y+s,x-s:x+s].astype(np.float32);al=a[y-s:y+s,x-s:x+s,None].astype(np.float32)/255;g=np.linspace(1.25,.75,2*s)[:,None,None];return (p+np.array(bg)*g*(1-al)).clip(0,255).astype(np.uint8)
def avatar(p,face,x,y,r,ring='#ffffff',w=6):
    p.img(face,x-r,y-r,2*r,2*r,r);p.ci(x,y,r,None,1,ring,w)
def handset(p,x,y,s,col='#ffffff',down=False):   # a simple phone receiver
    c=p.c;c.save();c.translate(x,y);c.rotate(2.35 if down else 0);c.scale(s,s);c.new_path();c.move_to(-.62,-.62);c.curve_to(-.75,.35,-.35,.75,.62,.62);c.line_to(.62,.22);c.line_to(.22,.10);c.line_to(.06,.28);c.curve_to(-.12,.18,-.18,.12,-.28,-.06);c.line_to(-.10,-.22);c.line_to(-.22,-.62);c.close_path();p.col(col);c.fill();c.restore()
def device(draw,w=470,h=900,wall=('#0b1230','#241a4d')):
    p=Pad(w,h);p.rr(0,0,w,h,70,'#0a0a10');p.rr(0,0,w,h,70,None,1,p.lg(0,0,w,h,(0,'#c9d3ff',.9),(.5,'#4a4f70',.9),(1,'#aab4e6',.9)),5);p.rr(14,14,w-28,h-28,58,p.lg(0,0,0,h,(0,wall[0],1),(1,wall[1],1)));p.c.save();p.path(14,14,w-28,h-28,58);p.c.clip();draw(p,w,h);p.c.restore();p.rr(w/2-52,30,104,28,14,'#000000');return p.out()
def ringing(face,name,sub,t,acc='#37e07f'):
    def d(p,w,h):
        p.tx('incoming call',w/2,130,34,'#ffffff',.75,'Inter Medium',.5);u=(t*1.6)%1
        for j in range(3):v=(u+j/3)%1;p.ci(w/2,310,125+90*v,None,1,'#ffffff',4,.5*(1-v))
        avatar(p,face,w/2,310,122);p.tx(name,w/2,530,76,'#ffffff',1,'Inter Bold',.5,w-60);p.tx(sub,w/2,590,36,'#ffffff',.8,'Inter Medium',.5,w-60);b=1+.07*math.sin(t*14);p.ci(120,760,60,'#ff3b4e');handset(p,120,760,46,'#ffffff',True);p.ci(w-120,760,60*b,acc);handset(p,w-120,760,46*b)
    return d
def ghost(im,id,t,kind='holo',a=1.,dx=0,dy=0,cut=0.,seed=0):
    """a second Maddie that is clearly not here: cyan light, or a red broken copy"""
    r=mfr(id,t) if a>.01 else None
    if r is None:return im
    P,A,_=r;ys=np.flatnonzero(A.max(1)>2);xs=np.flatnonzero(A.max(0)>2)
    if not len(ys):return im
    pd=90;y0,y1,x0,x1=max(0,ys[0]-pd),min(H,ys[-1]+pd),max(0,xs[0]-pd),min(W,xs[-1]+pd);P=P[y0:y1,x0:x1].copy();A=A[y0:y1,x0:x1].copy();h,w=A.shape;col=(255,215,90) if kind=='holo' else (50,40,255)
    g=cv2.cvtColor(P,cv2.COLOR_BGR2GRAY);tint=cv2.merge([cv2.convertScaleAbs(g,alpha=c/255*1.25) for c in col]);k=.46 if kind=='holo' else .34;P=cv2.addWeighted(P,1-k,tint,k,0)
    yy=np.arange(h);ln=(1-.20*(((yy+int(t*70))%7)<3)).astype(np.float32);sw=np.exp(-(((yy/h-(t*.5%1.3)+.15))/.05)**2)*.45;P=cv2.multiply(P,cv2.merge([np.repeat(((ln+sw)*170).clip(0,255).astype(np.uint8)[:,None],w,1)]*3),scale=1/170.)
    if kind!='holo' or cut>0:   # torn slices
        rg=random.Random(int(t*14)+seed);n=3 if cut==0 else 16;m=16 if cut==0 else 260*cut
        if cut>0 or rg.random()<.55:
            for _i in range(n):
                q=rg.randrange(0,max(1,h-60));hh=rg.randrange(12,70);d=int(rg.uniform(-m,m));P[q:q+hh]=np.roll(P[q:q+hh],d,1);A[q:q+hh]=np.roll(A[q:q+hh],d,1)
        s=int(5+16*cut);P[:,:,2]=np.roll(P[:,:,2],s,1);P[:,:,0]=np.roll(P[:,:,0],-s,1)
    A=cv2.GaussianBlur(A,(0,0),.7);fl=a*(.93+.05*math.sin(t*37)+.02*math.sin(t*91))
    if fl<1:P=cv2.convertScaleAbs(P,alpha=fl);A=cv2.convertScaleAbs(A,alpha=fl)
    Y0,X0=y0+int(dy),x0+int(dx);ya,xa=max(0,-Y0),max(0,-X0);yb,xb=min(h,H-Y0),min(w,W-X0)
    if yb<=ya or xb<=xa:return im
    P=P[ya:yb,xa:xb];A=A[ya:yb,xa:xb];R=im[Y0+ya:Y0+yb,X0+xa:X0+xb];s8=(max(2,A.shape[1]//8),max(2,A.shape[0]//8));gl=cv2.GaussianBlur(cv2.resize(A,s8,interpolation=cv2.INTER_AREA),(0,0),4);gl=cv2.resize(gl,(A.shape[1],A.shape[0]));R2=cv2.add(R,cv2.merge([cv2.convertScaleAbs(gl,alpha=c/255*.62) for c in col]))
    im=im.copy();im[Y0+ya:Y0+yb,X0+xa:X0+xb]=cv2.add(cv2.multiply(R2,cv2.merge([255-A]*3),scale=1/255.),P);return im
def wave(p,x,y,w,h,t,col,env=1.,sd=0,n=46,a=1.):
    st=w/n
    for i in range(n):q=(.12+.88*abs(math.sin(i*.83+sd)*math.sin(i*.29+sd*2+t*0)))*(.35+.65*env)*(.75+.25*math.sin(t*14+i));p.rr(x+i*st,y-h*q/2,st*.58,h*q,st*.29,col,a)
def calpage(mo,day,mark=None,k=1.):
    p=Pad(480,520);p.rr(0,20,480,500,38,'#f6f2ea');p.rr(0,20,480,130,38,'#e0342f');p.rr(0,100,480,50,0,'#e0342f')
    for x in(110,370):p.rr(x-12,0,24,64,12,'#c9ced8')
    p.tx(mo,240,118,74,'#ffffff',1,'Inter Black',.5);p.tx(str(day),240,390,250,'#17171f',1,'Inter Display Black',.5)
    if mark=='x' and k>0:
        a=min(1,k*2);b=cl(k*2-1);p.ln([(90,190),(90+300*a,190+270*a)],30,'#ff2338',.95)
        if b>0:p.ln([(390,190),(390-300*b,190+270*b)],30,'#ff2338',.95)
    if mark=='v' and k>0:tick(p,240,330,330,k,'#19c06a',40)
    return p.out()
def shake(im,t,t0,amp=16,d=.4):
    u=(t-t0)/d
    if not 0<u<1:return im
    k=amp*(1-u)**2;return cam(im,1.035,.5+k*math.sin(t*95)/W,.5+k*math.cos(t*81)/H)

def ripple(im,c,ax,col,k,w=5):
    """a ring of light: added to the picture, so it fades to nothing and never to black"""
    if k<=.02:return
    x0,x1,y0,y1=max(0,c[0]-ax[0]-w-2),min(W,c[0]+ax[0]+w+2),max(0,c[1]-ax[1]-w-2),min(H,c[1]+ax[1]+w+2)
    L=np.zeros((y1-y0,x1-x0,3),np.uint8);cv2.ellipse(L,(c[0]-x0,c[1]-y0),ax,0,0,360,tuple(int(v*k) for v in col),w,cv2.LINE_AA)
    R=im[y0:y1,x0:x1];cv2.add(R,L,dst=R) if R.flags['C_CONTIGUOUS'] else R.__setitem__(slice(None),cv2.add(R,L))
