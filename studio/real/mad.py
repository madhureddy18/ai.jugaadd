# puts the rendered Maddie inside a shot: soft edge, light wrap, contact shadow, layering masks
from ed import *
SQ='/home/claude/mad/seq/';_mc={}
def mfr(id,t):
    f=int(round(t*FPS))+100;k=(id,f)
    if k not in _mc:
        p=f'{SQ}{id}/{f:04d}.jpg'
        if not os.path.exists(p):
            if os.environ.get('MISS'):open('/tmp/miss.txt','a').write(f'{id}:{f-100}\n');return None
            # hold the nearest rendered frame at the very ends of a shot
            q=sorted(os.listdir(SQ+id)) if os.path.isdir(SQ+id) else [];q=[int(x[:4]) for x in q if x.endswith('.jpg')]
            if not q:raise SystemExit(f'no frames {id}')
            n=min(q,key=lambda x:abs(x-f))
            if abs(n-f)>3 and not os.environ.get('LOOSE'):raise SystemExit(f'missing {id} {f}')
            p=f'{SQ}{id}/{n:04d}.jpg'
        im=cv2.imread(p);
        if len(_mc)>5:_mc.pop(next(iter(_mc)))
        _mc[k]=(im[:,:W],im[:,W:,1],json.load(open(p[:-4]+'.json')))
    return _mc[k]
def meta(id,t):
    r=mfr(id,t);return r[2] if r else None
def put_m(im,id,t,mask=None,gain=1.,wrap=.42,sh=.30,shd=(0,18),shs=26,alpha=1.,soft=.55):
    """im: footage. mask: uint8 HxW, where he may show"""
    r=mfr(id,t)
    if r is None:return im
    P,a,_=r;x0=y0=0
    ys=np.flatnonzero(a.max(1)>2)
    if not len(ys):return im
    xs=np.flatnonzero(a.max(0)>2);p=70;y0,y1,x0,x1=max(0,ys[0]-p),min(H,ys[-1]+p),max(0,xs[0]-p),min(W,xs[-1]+p);P=P[y0:y1,x0:x1];a=a[y0:y1,x0:x1];roi=im[y0:y1,x0:x1]
    if gain!=1:P=cv2.convertScaleAbs(P,alpha=gain)
    if soft:P=cv2.GaussianBlur(P,(0,0),soft);a=cv2.GaussianBlur(a,(0,0),soft)
    h,w=a.shape;af=a.astype(np.float32)/255;s8=(max(2,w//8),max(2,h//8));bg=roi.astype(np.float32);A=af
    if mask is not None:m=mask[y0:y1,x0:x1].astype(np.float32)/255;A=af*m
    if alpha<1:A=A*alpha
    if sh>0:   # soft dark separation behind him
        q=cv2.resize(A,s8,interpolation=cv2.INTER_AREA);q=cv2.GaussianBlur(q,(0,0),shs/8);q=cv2.warpAffine(q,np.float32([[1,0,shd[0]/8],[0,1,shd[1]/8]]),s8);bg*=1-sh*cv2.resize(q,(w,h))[...,None]
    P=P.astype(np.float32);k=np.divide(A,np.maximum(af,1e-3))[...,None] if (mask is not None or alpha<1) else 1.
    # light from the footage spills over his edge
    bl=cv2.resize(cv2.GaussianBlur(cv2.resize(roi,s8,interpolation=cv2.INTER_AREA),(0,0),4),(w,h)).astype(np.float32);ib=cv2.resize(cv2.GaussianBlur(cv2.resize(1-af,s8,interpolation=cv2.INTER_AREA),(0,0),1.7),(w,h));e=(np.clip(ib*1.25-.12,0,1)*af)[...,None]*wrap
    fg=P+(bl*e)*(1-P/300.);out=bg*(1-A[...,None])+fg*k;im=im.copy();im[y0:y1,x0:x1]=np.clip(out,0,255).astype(np.uint8);return im
def hands(id,t,m,r=175):
    if mfr(id,t) is None:return np.zeros((H,W),np.uint8)
    P,a,q=mfr(id,t);yy,xx=np.mgrid[0:H:2,0:W:2].astype(np.float32);hm=np.zeros(xx.shape,np.float32)
    for s in'LR':x,y=q['w'+s][0]*.45+q['t'+s][0]*.55,q['w'+s][1]*.45+q['t'+s][1]*.55;hm=np.maximum(hm,np.clip((r-np.hypot(xx-x,(yy-y)*.8))/30,0,1))
    p=P[::2,::2].astype(np.float32);sk=np.clip((p[...,2]*1.0-p[...,0]*1.08-4)/14,0,1)*(a[::2,::2]>8);sk=cv2.morphologyEx((sk*255).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8));sk=cv2.GaussianBlur(sk,(0,0),1.0);return cv2.resize((hm*sk).astype(np.uint8),(W,H))
def spark(im,x,y,r,col,a=1.):
    """additive glow"""
    R=int(r*4);x0,y0,x1,y1=max(0,int(x-R)),max(0,int(y-R)),min(W,int(x+R)),min(H,int(y+R))
    if x1<=x0 or y1<=y0 or a<=0:return im
    yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);d=((xx-x)**2+(yy-y)**2)/(r*r);g=(np.exp(-d*6)*1.1+np.exp(-d*.9)*.42+.10/(1+d*2.5)*np.clip(1-np.sqrt(d)/4,0,1))*a;im[y0:y1,x0:x1]=np.clip(im[y0:y1,x0:x1]+g[...,None]*np.array(col,np.float32),0,255).astype(np.uint8);return im
def trail(im,id,key,t,n=14,col=(120,255,120),r=26,dt=1/30.,wob=0,a=1.):
    """light ribbon that follows a fingertip"""
    L=np.zeros((H//2,W//2,3),np.uint8);P=[]
    for i in range(n):
        m=mfr(id,t-i*dt) if os.path.exists(f'{SQ}{id}/{int(round((t-i*dt)*FPS))+100:04d}.jpg') or i==0 else None
        if m is None:break
        x,y=m[2][key];P.append((x+wob*math.sin(i*.55+t*5)*i/n,y+wob*math.cos(i*.45+t*4)*i/n))
    for i in range(len(P)-1,0,-1):
        k=(1-i/n)**1.5;cv2.line(L,(int(P[i][0]*4),int(P[i][1]*4)),(int(P[i-1][0]*4),int(P[i-1][1]*4)),tuple(c*k for c in col),max(1,int(r*.32*k)),cv2.LINE_AA,3)
    g=cv2.GaussianBlur(L,(0,0),r*.30);L=cv2.add(cv2.convertScaleAbs(L,alpha=.75*a),cv2.convertScaleAbs(g,alpha=1.5*a));im=cv2.add(im,cv2.resize(L,(W,H)))
    if P:im=spark(im,*P[0],r*1.5,col,a)
    return im
def phone_m(bg,screen,u,mid,scale=1.,dx=0,dy=0,rot=0,dim=1.,back=None):
    """the phone shot with him layered: back = drawn behind the phone, mid = climbs out of the glass, in front of it but behind the thumb"""
    if back:bg=back(bg)
    if mid is None:return phone(bg,screen,u,scale,dx,dy,rot,dim)
    import ed
    if ed._Q is None:ed._Q=json.load(open(R0+'c/ph_q.json'))
    f=phone(bg,screen,u,scale,dx,dy,rot,dim);i=int(cl(u*FPS,0,len(ed._Q)-1));q=np.float32(ed._Q[i]);A=np.eye(3);A[:2]=cv2.getRotationMatrix2D((W/2,H/2),rot,scale);A[0,2]+=dx;A[1,2]+=dy;qa=cv2.perspectiveTransform(q[None],A.astype(np.float32))[0]
    al=clip('ph_a').raw(i)[:,:,0];al=cv2.GaussianBlur(cv2.erode(al,np.ones((5,5),np.uint8)),(0,0),1.3);aa=ed.warpx(al,A,cv2.INTER_LINEAR)
    M=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(M,(qa*16).astype(np.int32),255,cv2.LINE_AA,4)
    g=mid(f,M,qa)
    # thumb goes back on top (only the hand that lies over the glass)
    c=qa.mean(0);qe=c+(qa-c)*np.float32([.955,.985]);In=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(In,(qe*16).astype(np.int32),255,cv2.LINE_AA,4);sk=np.clip((f[...,2].astype(np.float32)-f[...,0]*1.0-14)/18,0,1);sk=cv2.GaussianBlur(cv2.morphologyEx((sk*255).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8)),(0,0),1.2).astype(np.float32)/255;th=aa.astype(np.float32)/255*sk;th[:,:int(c[0]+20)]=0
    mk=np.float32([[[screen.shape[1]*.5,screen.shape[0]*.135]]]);h_,w_=screen.shape[:2];Pm=cv2.getPerspectiveTransform(np.float32([[0,0],[w_,0],[w_,h_],[0,h_]]),q);pt=cv2.perspectiveTransform(mk,A.astype(np.float32)@Pm)[0][0];cv2.circle(th,(int(pt[0]),int(pt[1])),int(66*scale),0,-1)
    th[:int(qa[:,1].mean()-40)]=0;th=th[...,None];return np.clip(g*(1-th)+f*th,0,255).astype(np.uint8)
def popmask(M,qa,k):
    """k 0: only inside the glass, 1: free above the lower third"""
    y=qa[:,1].min()+(qa[:,1].max()-qa[:,1].min())*.80;c=qa.mean(0);m=np.zeros((H,W),np.float32);yy=np.arange(H)[:,None].astype(np.float32);free=np.clip((y-yy)/90+.5,0,1)*k;return np.maximum(M.astype(np.float32),np.repeat(free,W,1)*255).astype(np.uint8)
def ripple(im,qa,t,t0):
    """the glass ripples like water where he comes through"""
    if not t0-.02<t<t0+1.3:return im
    c=qa.mean(0);w=np.linalg.norm(qa[1]-qa[0]);M=np.zeros((H//2,W//2),np.uint8)
    for j in range(3):
        u=(t-t0-.17*j)/.95
        if 0<u<1:cv2.ellipse(M,(int(c[0]*4),int((c[1]+60)*4)),(int(w*.62*u*4),int(w*.40*u*4)),0,0,360,int(230*(1-u)**1.3),max(1,int(7*(1-u))),cv2.LINE_AA,3)
    q=np.zeros((H//2,W//2),np.uint8);cv2.fillConvexPoly(q,(qa*8).astype(np.int32),255,cv2.LINE_AA,4);M=cv2.min(M,q);g=cv2.add(M,cv2.convertScaleAbs(cv2.GaussianBlur(M,(0,0),7),alpha=1.6));g=cv2.resize(g,(W,H));return cv2.add(im,cv2.merge([g,cv2.convertScaleAbs(g,alpha=.85),cv2.convertScaleAbs(g,alpha=.62)]))
def orbit(im,cx,cy,rx,ry,t,front,n=7,sp=1.5,col=(120,190,255),tilt=-.16,sd=2):
    """lit planes circling him: back half first, front half after"""
    r=np.random.default_rng(sd);L=np.zeros((H//2,W//2,3),np.uint8);hd=[]
    for i in range(n):
        ph,k,v,s=r.random()*6.283,.72+.5*r.random(),(.75+.5*r.random())*sp,r.random();oy=(s-.5)*ry*3.2
        for j in range(16):
            a0,a1=ph+t*v-j*.045,ph+t*v-(j+1)*.045;z=math.sin(a0)
            if (z>0)!=front:continue
            P=lambda a:(cx+rx*k*math.cos(a)-tilt*0,cy+oy+ry*k*math.sin(a)+tilt*rx*k*math.cos(a));p,q=P(a0),P(a1);e=(1-j/16)**1.6*(.55+.45*(z if front else 1+z));cv2.line(L,(int(p[0]*4),int(p[1]*4)),(int(q[0]*4),int(q[1]*4)),tuple(c*e for c in col),max(1,int((2.6 if front else 1.5)*(1-j/18))),cv2.LINE_AA,3)
            if j==0:hd.append((p,1.25 if front else .7))
    im=cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(cv2.GaussianBlur(L,(0,0),4),alpha=1.3)),(W,H)))
    for p,k in hd:im=spark(im,p[0],p[1],15*k,(185,225,255),.95)
    return im
