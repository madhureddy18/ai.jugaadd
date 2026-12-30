# motion-graphics kit: 3D-placed cards, 3D letters, light, particles, top captions
from ed import *
from mad import *
import cairocffi as cairo,random
RGB=lambda h:tuple(int(h[i:i+2],16)/255 for i in(1,3,5));BGR=lambda h:tuple(int(h[i:i+2],16) for i in(5,3,1))
seg=lambda t,a,b,i=.3,o=.25:eo(pr(t,a,a+i))*(1-pr(t,b-o,b))
class Pad:
    """cairo canvas -> premultiplied BGRA"""
    def __init__(s,w,h):s.w,s.h=w,h;s.sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,w,h);s.c=cairo.Context(s.sf)
    def col(s,f,a=1.):
        if isinstance(f,str):s.c.set_source_rgba(*RGB(f),a)
        else:s.c.set_source(f)
    def path(s,x,y,w,h,r):
        c=s.c;r=min(r,w/2,h/2);c.new_sub_path();c.arc(x+w-r,y+r,r,-math.pi/2,0);c.arc(x+w-r,y+h-r,r,0,math.pi/2);c.arc(x+r,y+h-r,r,math.pi/2,math.pi);c.arc(x+r,y+r,r,math.pi,1.5*math.pi);c.close_path()
    def rr(s,x,y,w,h,r,fill=None,a=1.,st=None,sw=2,sa=1.):
        if w<=0 or h<=0:return s
        if fill:s.path(x,y,w,h,r);s.col(fill,a);s.c.fill()
        if st:s.path(x+sw/2,y+sw/2,w-sw,h-sw,r-sw/2);s.col(st,sa);s.c.set_line_width(sw);s.c.stroke()
        return s
    def ci(s,x,y,r,fill=None,a=1.,st=None,sw=2,sa=1.):
        if r<=0:return s
        if fill:s.c.new_path();s.c.arc(x,y,r,0,7);s.col(fill,a);s.c.fill()
        if st:s.c.new_path();s.c.arc(x,y,r,0,7);s.col(st,sa);s.c.set_line_width(sw);s.c.stroke()
        return s
    def ln(s,P,w,f,a=1.,close=False,fill=None,fa=1.):
        c=s.c;c.new_path();c.set_line_cap(1);c.set_line_join(1)
        for i,(x,y) in enumerate(P):(c.line_to if i else c.move_to)(x,y)
        if close:c.close_path()
        if fill:s.col(fill,fa);(c.fill_preserve if w else c.fill)()
        if w:s.col(f,a);c.set_line_width(w);c.stroke()
        return s
    def arc(s,x,y,r,a0,a1,w,f,a=1.):
        if a1-a0<.001:return s
        c=s.c;c.new_path();c.set_line_cap(1);c.arc(x,y,r,a0,a1);s.col(f,a);c.set_line_width(w);c.stroke();return s
    def tw(s,t,f,sz):s.c.select_font_face(f);s.c.set_font_size(sz);return s.c.text_extents(t)[4]
    def tx(s,t,x,y,sz,f='#ffffff',a=1.,font='Inter SemiBold',al=0.,mx=None):
        if mx:
            w=s.tw(t,font,sz)
            if w>mx:sz*=mx/w
        w=s.tw(t,font,sz);s.col(f,a);s.c.move_to(x-w*al,y);s.c.show_text(t);return w
    def lg(s,x0,y0,x1,y1,*st):
        g=cairo.LinearGradient(x0,y0,x1,y1)
        for o,h,a in st:g.add_color_stop_rgba(o,*RGB(h),a)
        return g
    def out(s):s.sf.flush();b=np.frombuffer(s.sf.get_data(),np.uint8).reshape(s.h,s.sf.get_stride()//4,4)[:,:s.w].copy();return b
    def img(s,b,x,y,w=None,h=None,r=0,a=1.):   # paint a BGR/BGRA picture
        if b.shape[2]==3:b=cv2.cvtColor(b,cv2.COLOR_BGR2BGRA)
        if w:b=cv2.resize(b,(int(w),int(h)),interpolation=cv2.INTER_AREA)
        b=np.ascontiguousarray(b);sf=cairo.ImageSurface.create_for_data(bytearray(b.tobytes()),cairo.FORMAT_ARGB32,b.shape[1],b.shape[0],b.shape[1]*4);s.c.save()
        if r:s.path(x,y,b.shape[1],b.shape[0],r);s.c.clip()
        s.c.set_source_surface(sf,x,y);s.c.paint_with_alpha(a);s.c.restore();return s
_K={}
def memo(k,f):
    if k not in _K:_K[k]=f()
    return _K[k]
def over_(roi,sp):
    a=sp[:,:,3];return cv2.add(cv2.multiply(roi,cv2.merge([255-a]*3),scale=1/255.),sp[:,:,:3])
def place(im,sp,cx,cy,s=1.,rx=0.,ry=0.,rz=0.,a=1.,sh=.45,glow=None,gr=34,f=1500.,blur=0,sho=26):
    """sp premultiplied BGRA, centred at cx,cy with real perspective; degrees"""
    if a<=.004 or s<=.01:return im
    q=1
    while s<.5:sp=memo(('half',id(sp)),lambda sp=sp:(cv2.resize(sp,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA),sp))[0] if sp.size>4 else sp;s*=2
    h,w=sp.shape[:2];X,Y,Z=(math.radians(v) for v in(rx,ry,rz));P=np.float32([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]])*s
    R=np.array([[math.cos(Z),-math.sin(Z),0],[math.sin(Z),math.cos(Z),0],[0,0,1]])@np.array([[1,0,0],[0,math.cos(X),-math.sin(X)],[0,math.sin(X),math.cos(X)]])@np.array([[math.cos(Y),0,math.sin(Y)],[0,1,0],[-math.sin(Y),0,math.cos(Y)]])
    P=P@R.T;k=f/(f+P[:,2]);Q=np.stack([cx+P[:,0]*k,cy+P[:,1]*k],1).astype(np.float32);pd=int((gr*2.6 if glow else 0)+(sho*2.2 if sh else 0)+4+blur*3)
    x0,y0,x1,y1=max(0,int(Q[:,0].min())-pd),max(0,int(Q[:,1].min())-pd),min(W,int(Q[:,0].max())+pd),min(H,int(Q[:,1].max())+pd)
    if x1-x0<2 or y1-y0<2:return im
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),Q-np.float32([x0,y0]));sz=(x1-x0,y1-y0);g=cv2.warpPerspective(sp,M,sz,flags=cv2.INTER_LINEAR)
    if blur:g=cv2.GaussianBlur(g,(0,0),blur)
    if a<1:g=cv2.convertScaleAbs(g,alpha=a)
    roi=im[y0:y1,x0:x1];s4=(max(2,sz[0]//4),max(2,sz[1]//4))
    if sh or glow:
        al=cv2.resize(g[:,:,3],s4,interpolation=cv2.INTER_AREA)
        if sh:b=cv2.GaussianBlur(al,(0,0),sho/4);b=cv2.warpAffine(b,np.float32([[1,0,0],[0,1,sho*.8/4]]),s4);b=cv2.resize(cv2.convertScaleAbs(b,alpha=sh),sz);roi=cv2.multiply(roi,cv2.merge([255-b]*3),scale=1/255.)
        if glow:
            c,am=glow;b=cv2.GaussianBlur(al,(0,0),gr/4);b=cv2.addWeighted(b,.75,cv2.GaussianBlur(al,(0,0),gr/11),.45,0);b=cv2.resize(b,sz);roi=cv2.add(roi,cv2.merge([cv2.convertScaleAbs(b,alpha=v/255*am) for v in c]))
    im[y0:y1,x0:x1]=over_(roi,g);return im
def add_(im,sp,cx,cy,s=1.,a=1.):   # additive light sprite
    h,w=sp.shape[:2];M=np.float32([[s,0,cx-w*s/2],[0,s,cy-h*s/2]]);x0,y0,x1,y1=max(0,int(cx-w*s/2)),max(0,int(cy-h*s/2)),min(W,int(cx+w*s/2)+1),min(H,int(cy+h*s/2)+1)
    if x1-x0<2 or y1-y0<2 or a<=.004:return im
    M[:,2]-=[x0,y0];g=cv2.warpAffine(sp,M,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR);im[y0:y1,x0:x1]=cv2.add(im[y0:y1,x0:x1],cv2.convertScaleAbs(g,alpha=a) if a!=1 else g);return im
def halo(col,p=2.):
    def f():yy,xx=np.mgrid[-200:200,-200:200]/200.;d=np.clip(1-np.hypot(xx,yy),0,1)**p;return (d[...,None]*np.array(col)).clip(0,255).astype(np.uint8)
    return memo(('halo',col,p),f)
def flare(col):
    def f():
        yy,xx=np.mgrid[-100:100,-500:500].astype(np.float32);d=np.exp(-(yy/3.2)**2)*np.exp(-np.abs(xx)/150)+.8*np.exp(-(xx**2+yy**2)/520)+.25*np.exp(-(yy/16)**2)*np.exp(-np.abs(xx)/210);d*=np.clip(1-np.abs(xx)/500,0,1);return (d[...,None]*np.array(col)).clip(0,255).astype(np.uint8)
    return memo(('flare',col),f)
def sweep(sp,k,am=.55,bw=60,ang=.45):
    """a band of light crosses the sprite"""
    if not 0<k<1:return sp
    h,w=sp.shape[:2];x=(np.arange(0,w,2,dtype=np.float32)[None]+ang*np.arange(0,h,2,dtype=np.float32)[:,None]);c=-bw*2+k*(w+ang*h+bw*4);m=np.exp(-((x-c)/bw)**2)*am*255;m=cv2.resize(m.astype(np.uint8),(w,h));m=cv2.multiply(m,sp[:,:,3],scale=1/255.);return cv2.add(sp,cv2.merge([m,m,m,m*0]))
OBJ=R0+'obj/'
def obj(n):
    def f():
        q=cv2.imread(OBJ+n+'.png',-1)
        if q is None:raise SystemExit('no obj '+n)
        if q.dtype==np.uint16:q=(q/257).astype(np.uint8)
        if n.endswith('_gold') or n in('medal','reel'):q[:,:,:3]=cv2.LUT(q[:,:,:3],np.dstack([curve(0,1.32,.92,.25)[None],curve(0,1.32,1.14,.25)[None],curve(0,1.32,1.32,.25)[None]]))
        elif n.split('_')[-1] in('','vi','pk','ye','cy','em','or','rd') and '_' in n:
            c=cv2.LUT(q[:,:,:3],curve(0,.98,1.10,.45));g=cv2.cvtColor(cv2.cvtColor(c,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);q[:,:,:3]=cv2.addWeighted(c,1.28,g,-.28,0)
        a=q[:,:,3:].astype(np.float32)/255;q=np.dstack([(q[:,:,:3]*a).astype(np.uint8),q[:,:,3]]);ys=np.flatnonzero(q[:,:,3].max(1)>3);xs=np.flatnonzero(q[:,:,3].max(0)>3);return q[max(0,ys[0]-2):ys[-1]+3,max(0,xs[0]-2):xs[-1]+3],ys[0],xs[-1]-xs[0]
    return memo(('obj',n),f)
_nm={',':'comma','$':'usd'}
def word3d(im,s,mat,cx,cy,hh,anim=None,a=1.,gap=.02,glow=None,rx=0,ry=0,sw=None,sh=.5,sprites=None):
    """row of rendered 3D letters. hh = capital height in px. anim(i)->dict(dx,dy,s,rx,ry,rz,a)"""
    k=hh/290.;G=[]
    for i,c in enumerate(s):
        if c==' ':G.append(None);continue
        m=mat[i] if isinstance(mat,(list,tuple)) else mat;sp,_,_=obj(f'{_nm.get(c,c)}_{m}');G.append((sp,c))
    ws=[.30*hh if g is None else g[0].shape[1]*k*(.90 if g[1]!=',' else .8) for g in G];tot=sum(ws)+gap*hh*(len(G)-1);x=cx-tot/2;b=cy+hh/2
    for i,(g,w_) in enumerate(zip(G,ws)):
        if g:
            o=dict(dx=0,dy=0,s=1,rx=0,ry=0,rz=0,a=1);o.update(anim(i) if anim else {});sp=g[0]
            if sw is not None:sp=sweep(sp,(sw-i*.05)*1.6,.75,46)
            h=sp.shape[0]*k;y=b-h/2+(hh*.16 if g[1]==',' else .05*hh if g[1]=='$' else 0)+.03*hh
            place(im,sp,x+w_/2+o['dx'],y+o['dy'],k*o['s'],rx+o['rx'],ry+o['ry'],o['rz'],a*o['a'],sh=sh,glow=glow)
        x+=w_+gap*hh
    return im
def drop(t,t0,st=.05,h=520,d=.5):   # letters fall and settle one by one
    def f(i):
        k=pr(t,t0+i*st,t0+i*st+d);e=back(k,1.9);return dict(dy=-(1-e)*h,a=cl(k*6),rz=(1-e)*(-14 if i%2 else 14),rx=(1-e)*50)
    return f
def pop(t,t0,st=.04,d=.42):
    def f(i):k=pr(t,t0+i*st,t0+i*st+d);e=back(k,2.2);return dict(s=max(.01,e),a=cl(k*5),ry=(1-e)*70)
    return f
def dust(im,t,col,n=40,sd=1,up=26,sz=1.,a=1.):
    r=random.Random(sd);L=np.zeros((H//4,W//4,3),np.uint8)
    for i in range(n):
        x,y,z,p,q=(r.random() for _ in range(5));v=.4+z;X=(x*W+30*math.sin(t*(.4+q)+p*7)*v+t*14*(q-.5))%W;Y=(y*H-t*up*v)%H;k=(.35+.65*math.sin(t*(1+2*q)+p*9)**2)*(.35+.5*z)*a;R=(1.2+5*z**4)*sz;cv2.circle(L,(int(X*2),int(Y*2)),max(4,int(R*8)),tuple(c*k for c in col),-1,cv2.LINE_AA,3)
    L=cv2.GaussianBlur(L,(0,0),1.1);return cv2.add(im,cv2.resize(L,(W,H)))
def confetti(im,t,t0,cols,n=70,sd=2,x0=540,y0=760,g=1500,v=1250):
    u=t-t0
    if not 0<u<2.2:return im
    r=random.Random(sd)
    for i in range(n):
        an=r.uniform(-2.9,-.25);sp=v*r.uniform(.35,1.);c=cols[i%len(cols)];dr=1.5;X=x0+math.cos(an)*sp*(1-math.exp(-dr*u))/dr*1.5;Y=y0+math.sin(an)*sp*(1-math.exp(-dr*u))/dr*1.6+g*.22*u*u;w_=r.uniform(9,17);ph=r.random()*6;f=abs(math.cos(u*9*r.uniform(.6,1.3)+ph));b=cv2.boxPoints(((X,Y),(w_*(.15+.85*f),w_*1.7),math.degrees(u*3*r.uniform(-1,1)+ph)));k=(.55+.45*f);al=1-pr(u,1.6,2.2)
        if al>.3:cv2.fillConvexPoly(im,(b*16).astype(np.int32),tuple(int(q*k) for q in c),cv2.LINE_AA,4)
    return im
def burst(im,x,y,t,t0,col,R=420,n=18,d=.5,w=7):   # ring + rays
    u=(t-t0)/d
    if not 0<u<1:return im
    p=int(R*1.1);x0,y0,x1,y1=max(0,int(x-p)),max(0,int(y-p)),min(W,int(x+p)),min(H,int(y+p));L=np.zeros((y1-y0,x1-x0,3),np.uint8);e=eo(u);c=tuple(q*(1-u)**1.2 for q in col);o=(int((x-x0)*16),int((y-y0)*16));cv2.circle(L,o,int(R*e*16*.8),c,max(1,int(w*2.2*(1-u))),cv2.LINE_AA,4)
    for i in range(n):a_=6.283*i/n+.2;r0,r1=R*(.35+.55*e),R*(.35+.65*eo(min(1,u*1.5)));cv2.line(L,(int(o[0]+math.cos(a_)*r0*16),int(o[1]+math.sin(a_)*r0*16)),(int(o[0]+math.cos(a_)*r1*16),int(o[1]+math.sin(a_)*r1*16)),c,max(1,int(w*(1-u))),cv2.LINE_AA,4)
    im[y0:y1,x0:x1]=cv2.add(im[y0:y1,x0:x1],cv2.add(L,cv2.resize(cv2.GaussianBlur(cv2.resize(L,None,fx=.25,fy=.25),(0,0),4),(x1-x0,y1-y0))));return im
def card(p,x,y,w,h,r=40,acc='#ffffff',fill='#0d0d14',fa=.90,ba=.55):
    p.rr(x,y,w,h,r,fill,fa);p.rr(x,y,w,h,r,p.lg(0,y,0,y+h,(0,'#ffffff',.10),(.35,'#ffffff',.015),(1,'#ffffff',0)));p.rr(x,y,w,h,r,None,1,p.lg(x,y,x+w,y+h,(0,acc,ba+.35),(.5,'#ffffff',.18),(1,acc,ba)),3);return p
def bars(p,x,y,ws,h=18,gap=34,col='#ffffff',a=.35):
    for i,w in enumerate(ws):p.rr(x,y+i*gap,w,h,h/2,col,a)
def blurtext(w,h,t,sz,col='#ffffff',b=9,font='Inter Bold'):
    def f():p=Pad(w,h);p.tx(t,w/2,h/2+sz*.36,sz,col,1,font,.5);return cv2.GaussianBlur(p.out(),(0,0),b)
    return memo(('bt',w,h,t,sz,col,b),f)
def tick(p,x,y,s,k,col='#ffffff',w=7):
    if k<=0:return
    A,B,C_=(x-.42*s,y+.02*s),(x-.10*s,y+.32*s),(x+.46*s,y-.34*s);k1=min(1,k/.4);k2=cl((k-.4)/.6);P=[A,(lerp(A[0],B[0],k1),lerp(A[1],B[1],k1))]
    if k2>0:P.append((lerp(B[0],C_[0],k2),lerp(B[1],C_[1],k2)))
    p.ln(P,w,col)
def pill(t,fg,bg,sz=46,px=40,font='Inter Bold',h=None,st=None):
    def f():
        q=Pad(8,8);w=int(q.tw(t,font,sz)+2*px);hh=h or int(sz*1.75);p=Pad(w,hh);p.rr(0,0,w,hh,hh/2,bg,1);p.rr(0,0,w,hh,hh/2,p.lg(0,0,0,hh,(0,'#ffffff',.28),(.5,'#ffffff',.03),(1,'#000000',.10)))
        if st:p.rr(0,0,w,hh,hh/2,None,1,st,3)
        p.tx(t,w/2,hh/2+sz*.36,sz,fg,1,font,.5);return p.out()
    return memo(('pill',t,fg,bg,sz,px,font,h,st),f)
def label(t,sz=40,col='#ffffff',a=1.,font='Inter SemiBold',shd=True):
    def f():
        q=Pad(8,8);w=int(q.tw(t,font,sz))+60;p=Pad(w,int(sz*2));p.tx(t,30,sz*1.35,sz,'#000000',.85,font);b=cv2.GaussianBlur(p.out(),(0,0),7) if shd else p.out()*0;b=cv2.addWeighted(b,1,b,.8,0);p=Pad(w,int(sz*2));p.tx(t,30,sz*1.35,sz,col,1,font);q=p.out();al=q[:,:,3:].astype(np.uint16);return (q+(b.astype(np.uint16)*(255-al)//255)).clip(0,255).astype(np.uint8)
    return memo(('lb',t,sz,col,font,shd),f)
# ---- mini "movie stills", all drawn here
PAL=[('#1b2a6b','#ff8a4c','#ffd9a0'),('#3a0f4d','#ff4d7a','#ffd3b0'),('#04333d','#25c2a0','#e9ffd8'),('#2a1208','#e8791c','#ffe0a3'),('#0c1433','#4a7bff','#d8e6ff'),('#33060d','#e02b3c','#ffd1c2'),('#132a13','#7bbf4a','#f4ffd0'),('#1c1c24','#8d8da3','#f1f1f6'),('#0a2540','#19a7ce','#fff3c4')]
POS={}
def still(i,w=640,h=360):
    def f():
        p=Pad(w,h);c=p.c;a_,b_,l=PAL[i%9];k=(i*7+i//9)%6;r=random.Random(i);p.rr(0,0,w,h,0,p.lg(0,0,0,h,(0,a_,1),(.75,b_,1),(1,l,1)));sx=w*r.uniform(.25,.75);sy=h*r.uniform(.35,.6);g=cairo.RadialGradient(sx,sy,0,sx,sy,h*.7);g.add_color_stop_rgba(0,*RGB(l),.95);g.add_color_stop_rgba(.22,*RGB(l),.8);g.add_color_stop_rgba(.25,*RGB(l),.28);g.add_color_stop_rgba(1,*RGB(l),0);p.rr(0,0,w,h,0,g)
        for L in range(3):
            y=h*(.62+.13*L);pts=[(0,h),(0,y)];n=9 if k in(0,3,5) else 16
            for j in range(n+1):
                x=w*j/n
                if k in(1,4):q=h*r.uniform(.05,.34)*(1-.2*L);pts+=[(x,y-q),(x+w/n*.98,y-q)]
                elif k==2:pts.append((x,y+h*.04*math.sin(j*1.3+L)))
                else:pts.append((x,y-h*r.uniform(0,.22)*(1-.2*L)))
            pts.append((w,h));p.ln(pts,0,'#000000',1,True,a_,.55+.2*L)
        x=w*r.uniform(.3,.7);y=h*.86;s=h*.30;POS[i%27 if i<27 else i]=(x/w,sx/w,sy/h);p.ci(x,y-s*.95,s*.15,'#07070c');p.ln([(x-s*.2,y),(x-s*.17,y-s*.70),(x,y-s*.80),(x+s*.17,y-s*.70),(x+s*.2,y),(x+s*.1,y+s*.6),(x-s*.1,y+s*.6)],0,'#000000',1,True,'#07070c');p.rr(0,0,w,h*.085,0,'#000000');p.rr(0,h*.915,w,h*.09,0,'#000000');return cv2.cvtColor(p.out(),cv2.COLOR_BGRA2BGR)
    return memo(('still',i,w,h),f)
_B={}
def setbg(n,t,z=1.,cx=.5,cy=.5,k=1.,blur=0,sat=1.,rot=0):
    ky=(n,blur,k,sat)
    if ky not in _B:
        b=cv2.imread(R0+f'sets/{n}.png');b=cv2.resize(b,(1296,2304),interpolation=cv2.INTER_CUBIC) if b.shape[1]<1296 else b
        if blur:s=cv2.resize(b,(324,576),interpolation=cv2.INTER_AREA);b=cv2.resize(cv2.GaussianBlur(s,(0,0),blur/4),(1296,2304),interpolation=cv2.INTER_CUBIC)
        if sat!=1:g=cv2.cvtColor(cv2.cvtColor(b,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);b=cv2.addWeighted(b,sat,g,1-sat,0)
        if k!=1:b=cv2.convertScaleAbs(b,alpha=k)
        _B[ky]=b
    return cam(_B[ky],z,cx,cy,rot)
def caps2(im,t,T,base=366,acc='#ffd23f',sz=72):
    CH=T['chunks']
    for i,c in enumerate(CH):
        if i==0:c['s']=-.5
        e=min(c['e'],c['w'][-1][1]+1.05)
        if c['s']-.03<=t<e-.03:
            def f(c=c):
                q=Pad(8,8);F1,F2='Inter Bold','Inter ExtraBold';s=sz;sp=.27*sz;ws=[q.tw(w[0],F2 if w[2] else F1,s) for w in c['w']];tt_=sum(ws)+sp*(len(ws)-1)
                if tt_>950:k=950/tt_;s*=k;sp*=k;ws=[w*k for w in ws];tt_=950
                p=Pad(W,200);o=Pad(W,200);x=W/2-tt_/2
                for w,l in zip(c['w'],ws):
                    fn=F2 if w[2] else F1;p.tx(w[0],x,120,s,'#000000',1,fn);o.tx(w[0],x,120,s,acc if w[2] else '#ffffff',1,fn);x+=l+sp
                b=p.out();b=cv2.add(cv2.convertScaleAbs(cv2.GaussianBlur(b,(0,0),12),alpha=1.5),cv2.convertScaleAbs(cv2.GaussianBlur(b,(0,0),3),alpha=.8));q=o.out();al=q[:,:,3];return cv2.add(cv2.multiply(b,cv2.merge([255-al]*4),scale=1/255.),q)
            sp=memo(('cap',id(T),i),f);k=eo(pr(t,c['s']-.03,c['s']+.13));place(im,sp,W/2,base-20+(1-k)*22,.94+.06*k,a=.45+.55*k,sh=0)
    return im
def cta(im,t,C,kw,mat,acc,y=640,btn=None,p2='or send me this reel',hh=None):
    a=C['comment']-.05;e=C['cend']
    if t<a or t>e:return im
    out=1-pr(t,e-.2,e);k=back(pr(t,a,a+.45),1.6);n=len(kw)
    def f():
        p=Pad(920,430);p.rr(0,0,920,430,64,btn or acc,1);p.rr(0,0,920,430,64,p.lg(0,0,0,430,(0,'#ffffff',.30),(.45,'#ffffff',.03),(1,'#000000',.22)));p.rr(0,0,920,430,64,None,1,'#ffffff',4,.5)
        p.rr(300,50,62,46,16,'#ffffff');p.ln([(316,90),(312,114),(340,92)],0,'#fff',1,True,'#ffffff');p.tx('Comment',385,92,62,'#ffffff',1,'Inter Bold');return p.out()
    sp=memo(('cta',kw),f);pu=1+.018*math.sin((t-a)*7)*(t>a+.6);place(im,sweep(sp,((t-a-.7)%1.6)/.8,.35,90),540,y,k*pu,rx=(1-k)*40+3*math.sin(t*1.3),ry=4*math.sin(t*1.1),a=cl(k*2)*out,glow=(BGR(acc),.75),gr=46)
    word3d(im,kw,mat,540,y+62,hh or (170 if n<6 else 160),drop(t,C['kw']-.16,.045,420,.45),out*1.,sw=((t-C['kw']-.8)%1.7)/1.0,sh=.55)
    b=C['send']-.05
    if t>b:
        k2=back(pr(t,b,b+.42),1.6)
        def f2():
            p=Pad(760,128);p.rr(0,0,760,128,64,'#0d0d14',.92);p.rr(0,0,760,128,64,None,1,'#ffffff',3,.55);p.tx(p2,70,80,50,'#ffffff',1,'Inter SemiBold',0,540);p.ln([(640,40),(704,64),(640,90),(652,65)],0,'#fff',1,True,acc);return p.out()
        place(im,memo(('snd',kw),f2),540,y+318,k2,rx=(1-k2)*-50,a=cl(k2*2)*out,glow=(BGR(acc),.3))
    return im
def follow2(im,t,C,D,acc,sub,y=690,face=None):
    a=C['follow']-.05
    if t<a:return im
    k=back(pr(t,a,a+.5),1.5);tp=C['follow']+.62;on=t>tp
    def f(on):
        p=Pad(900,430);card(p,0,0,900,430,54,acc);p.ci(150,140,84,acc)
        if face is not None:p.img(face,72,62,156,156,78)
        p.tx('maddiee.makess',262,130,64,'#ffffff',1,'Inter Bold',0,600);p.tx(sub,262,190,38,'#ffffff',.72,'Inter Medium',0,600);p.rr(50,268,800,112,36,acc if not on else '#ffffff',1 if not on else .16)
        if on:p.tx('Following',420,342,54,'#ffffff',1,'Inter Bold',.5);tick(p,600,322,50,1,'#ffffff',8)
        else:p.tx('Follow',450,342,54,'#ffffff',1,'Inter Bold',.5)
        return p.out()
    s=k*(1-.05*math.sin(math.pi*pr(t,tp-.1,tp+.18)));place(im,sweep(memo(('fol',on,acc),lambda:f(on)),(t-tp)/.7,.4,90),540,y,s,rx=(1-k)*45,ry=5*math.sin(t*1.4),a=cl(k*2),glow=(BGR(acc),.6),gr=44)
    cu=pr(t,tp-.55,tp);
    if t>tp-.55 and t<tp+.9:place(im,obj('cursor')[0],lerp(980,640,ez(cu)),lerp(1150,y+165,ez(cu)),.42*(1-.12*math.sin(math.pi*pr(t,tp-.06,tp+.12))),a=1-pr(t,tp+.6,tp+.9))
    burst(im,540,y+110,t,tp,BGR(acc),420,20,.5);return confetti(im,t,tp,[BGR(acc),(255,255,255),(90,210,255)],46,5,540,y+90)
def bar(im,t,D,col):im[0:8,:int(W*t/D)]=BGR(col);return im
def cut(A,B,k,**_):return B if k>.5 else A
def shot(f,a,tr=None,d=.40):return dict(a=a,f=f,tr=tr or cut,d=d if tr else 1e-3)
def run(reel,D,SH,over):main(reel,D,SH,over)
