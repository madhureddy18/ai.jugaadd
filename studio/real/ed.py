import cv2,numpy as np,json,subprocess,sys,math,os,io
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
cv2.setNumThreads(1);W,H,FPS=1080,1920,30;R0='/home/claude/real/'
FD=R0+'fonts/ttf/';os.makedirs(FD,exist_ok=True)
for n,p in dict(i5='fontsource-inter-6.0.0/package/files/inter-latin-500-normal',i6='fontsource-inter-6.0.0/package/files/inter-latin-600-normal',i7='fontsource-inter-6.0.0/package/files/inter-latin-700-normal',s='fontsource-instrument-serif-6.0.0/package/files/instrument-serif-latin-400-normal',si='fontsource-instrument-serif-6.0.0/package/files/instrument-serif-latin-400-italic').items():
    if not os.path.exists(FD+n+'.ttf'):
        f=TTFont(R0+'fonts/'+p+'.woff2');f.flavor=None;f.save(FD+n+'.ttf')
_F={}
def F(n,s):
    if (n,s) not in _F:_F[n,s]=ImageFont.truetype(FD+n+'.ttf',s)
    return _F[n,s]
cl=lambda x,a=0.,b=1.:max(a,min(b,x));pr=lambda t,a,b:cl((t-a)/(b-a));ez=lambda x:x*x*x*(x*(x*6-15)+10);eo=lambda x:1-(1-cl(x))**3;ei=lambda x:cl(x)**3;lerp=lambda a,b,k:a+(b-a)*k
def back(x,s=1.4):x=cl(x)-1;return 1+(s+1)*x**3+s*x*x
class Clip:
    def __init__(s,n):s.p=R0+f'c/{n}.mp4';s.c=None;s.pos=-1;s.ca={}
    def raw(s,i):
        if s.c is None:s.c=cv2.VideoCapture(s.p);s.n=int(s.c.get(7))
        i=int(cl(i,0,s.n-1))
        if i in s.ca:return s.ca[i]
        if i!=s.pos:s.c.set(1,i)
        ok,f=s.c.read();s.pos=i+1
        if not ok:raise SystemExit(f'read {s.p} {i}/{s.n}')
        if len(s.ca)>3:s.ca.pop(next(iter(s.ca)))
        s.ca[i]=f;return f
    def at(s,u):
        x=u*FPS;i=math.floor(x);k=x-i;a=s.raw(i)
        return a if k<.04 else cv2.addWeighted(a,1-k,s.raw(i+1),k,0)
_CL={}
def clip(n):
    if n not in _CL:_CL[n]=Clip(n)
    return _CL[n]
def cam(im,z=1.,cx=.5,cy=.5,rot=0.,ox=0.,oy=0.):
    h,w=im.shape[:2];s=max(W/w,H/h)*z;M=cv2.getRotationMatrix2D((cx*w,cy*h),rot,s);M[0,2]+=W/2-cx*w+ox;M[1,2]+=H/2-cy*h+oy
    # keep frame filled
    if rot==0 and ox==0 and oy==0:
        M[0,2]=min(0,max(W-w*s,M[0,2]));M[1,2]=min(0,max(H-h*s,M[1,2]))
    return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC if s>1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def curve(lift=0,gamma=1.,gain=1.,con=0.,blk=0.):
    x=np.clip((np.arange(256)/255.-blk)/(1-blk),0,1);y=x**(1/gamma)*gain;y=y+con*(y-.5)*(1-np.abs(2*y-1))*1.;y=lift+(1-lift)*y;return np.clip(y*255,0,255).astype(np.uint8)
def grade(im,con=.25,gam=1.,sat=1.1,warm=0,lift=.012,gain=1.,blk=0.):
    c=curve(lift,gam,gain,con,blk);im=cv2.LUT(im,c)
    if sat!=1:g=cv2.cvtColor(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);im=cv2.addWeighted(im,sat,g,1-sat,0)
    if warm:im=cv2.merge([cv2.convertScaleAbs(im[:,:,0],alpha=1-warm),im[:,:,1],cv2.convertScaleAbs(im[:,:,2],alpha=1+warm)])
    return im
_r=np.random.default_rng(4);_G=[]
for i in range(7):
    g=_r.normal(0,1,(H//1,W)).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),.7);g=g/g.std()*3.1;_G.append((np.clip(g,0,40).astype(np.uint8),np.clip(-g,0,40).astype(np.uint8)))
_G=[(cv2.merge([a]*3),cv2.merge([b]*3)) for a,b in _G]
_y,_x=np.mgrid[0:H,0:W].astype(np.float32);_v=1-.34*np.clip((np.hypot((_x-W/2)/(W*.62),(_y-H/2)/(H*.60))-.55)/.9,0,1)**1.6;VIG=cv2.merge([(255*_v).astype(np.uint8)]*3);del _x,_y,_v
def bloom(im,a=.22,th=170):
    s=cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA);s=cv2.subtract(s,(th,th,th,0));s=cv2.GaussianBlur(s,(0,0),14);return cv2.add(im,cv2.convertScaleAbs(cv2.resize(s,(W,H)),alpha=a*255/(255-th)))
def finish(im,i,gr=1):
    im=cv2.multiply(im,VIG,scale=1/255.)
    a,b=_G[(i*5+i//7)%7];
    if i%2:a,b=a[::-1],b[::-1]
    return cv2.subtract(cv2.add(im,a),b)
# ---- transitions
def rad(im,z0,z1,n=11,rot=0):
    acc=None
    for k in range(n):
        z=lerp(z0,z1,k/(n-1));M=cv2.getRotationMatrix2D((W/2,H/2),rot*k/(n-1),z);f=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);acc=f.astype(np.uint16) if acc is None else cv2.add(acc,f.astype(np.uint16))
    return (acc//n).astype(np.uint8)
def tr_zoom(A,B,k,dt=.1):      # smooth push through: A grows, B lands
    e=ez(k);v=4*k*(1-k)
    a=rad(A,1+1.1*e*e,1+1.1*e*e+.20*v+.002) if e<.98 else None;z=1.38-.38*eo(k);b=rad(B,z,z+.10*v+.002) if e>.02 else None
    al=cl((k-.36)/.28);al=al*al*(3-2*al)
    return a if b is None or al==0 else b if a is None or al==1 else cv2.addWeighted(a,1-al,b,al,0)
def tr_dis(A,B,k):e=k*k*(3-2*k);return cv2.addWeighted(A,1-e,B,e,0)
def tr_luma(A,B,k):            # light areas of the new shot appear first
    l=cv2.GaussianBlur(cv2.resize(cv2.cvtColor(B,cv2.COLOR_BGR2GRAY),(W//4,H//4)),(0,0),6).astype(np.float32)/255.;m=np.clip((k*1.7-(1-l))/.7,0,1);m=cv2.resize(m*m*(3-2*m),(W,H))[...,None];return (A*(1-m)+B*m).astype(np.uint8)
def tr_whip(A,B,k,sg=1):
    e=ez(k);v=4*k*(1-k);st=np.hstack([A,B] if sg>0 else [B,A]);x=e*W if sg>0 else (1-e)*W;f=cv2.warpAffine(st,np.float32([[1,0,-x],[0,1,0]]),(W,H));n=int(v*170)|1;return cv2.blur(f,(n,1)) if n>2 else f
def tr_light(A,B,k):           # sunlight wash
    e=k*k*(3-2*k);f=cv2.addWeighted(A,1-e,B,e,0);v=(4*k*(1-k))**1.5;g=cv2.resize(cv2.GaussianBlur(cv2.resize(f,(W//8,H//8)),(0,0),16),(W,H));f=cv2.addWeighted(f,1,g,1.1*v,28*v);return f
# ---- text sprites (premultiplied, BGR+a float32)
_S={}
def spr(key,draw,w,h):
    if key not in _S:
        im=Image.new('RGBA',(w,h),(0,0,0,0));draw(ImageDraw.Draw(im),im);a=np.asarray(im).astype(np.float32);al=a[...,3:]/255;_S[key]=np.dstack([a[...,2::-1]*al,al])
    return _S[key]
def put(im,sp,x,y,a=1.,s=1.,mask=None):
    if a<=.003:return im
    if s!=1:sp=cv2.resize(sp,None,fx=s,fy=s,interpolation=cv2.INTER_LINEAR)
    h,w=sp.shape[:2];fx,fy=x-math.floor(x),y-math.floor(y);x,y=math.floor(x),math.floor(y)
    if fx>.05 or fy>.05:sp=cv2.warpAffine(sp,np.float32([[1,0,fx],[0,1,fy]]),(w+1,h+1));h+=1;w+=1
    x0,y0,x1,y1=max(x,0),max(y,0),min(x+w,W),min(y+h,H)
    if x1<=x0 or y1<=y0:return im
    q=sp[y0-y:y1-y,x0-x:x1-x];al=q[...,3:]*a;c=q[...,:3]*a
    if mask is not None:m=mask[y0:y1,x0:x1,None];al=al*m;c=c*m
    r=im[y0:y1,x0:x1];r[:]=np.clip(r*(1-al)+c,0,255).astype(np.uint8);return im
def word(t,f,size,col=(255,255,255),sh=.55,ls=0):
    k=('w',t,f,size,col,sh,ls);ft=F(f,size);bb=ft.getbbox(t);adv=ft.getlength(t)+ls*max(0,len(t)-1);p=34;w=int(max(adv,bb[2])+2*p+8);h=int(size*1.5+2*p)
    def d(dr,im):
        def body(dd,fill):
            if ls:
                x=p
                for ch in t:dd.text((x,p),ch,font=ft,fill=fill);x+=ft.getlength(ch)+ls
            else:dd.text((p,p),t,font=ft,fill=fill)
        if sh:
            s=Image.new('L',im.size,0);body(ImageDraw.Draw(s),255);s1=s.filter(ImageFilter.GaussianBlur(14));s2=s.filter(ImageFilter.GaussianBlur(3));q=np.clip(np.asarray(s1).astype(float)*sh*2.3+np.asarray(s2).astype(float)*sh*.9,0,225).astype(np.uint8);im.paste(Image.merge('RGBA',[Image.new('L',im.size,0)]*3+[Image.fromarray(q)]))
            l=Image.new('RGBA',im.size,(0,0,0,0));body(ImageDraw.Draw(l),col+(255,));im.alpha_composite(l)
        else:body(dr,col+(255,))
    return spr(k,d,w,h),adv,p,ft.getmetrics()[0]
def line(im,parts,cx,base,a=1.,rise=0,gap=.27,mask=None):
    """parts: list of (text,font,size,col,alpha,dy)"""
    W_=[word(t,f,s,c) for t,f,s,c,_,_ in parts];g=[parts[i][2]*gap for i in range(len(parts))];tot=sum(w[1] for w in W_)+sum(g[1:]);x=cx-tot/2
    for i,(w,p) in enumerate(zip(W_,parts)):
        if i:x+=g[i]
        put(im,w[0],x-w[2],base-w[3]-w[2]+p[5],a*p[4],mask=mask);x+=w[1]
    return im
ACC=(255,216,128)
def caps(im,t,T,base=1290,acc=ACC,mx=920):
    for i,c in enumerate(T['chunks']):
        e=T['chunks'][i+1]['s'] if i+1<len(T['chunks']) else c['w'][-1][1]+.9;last=c['w'][-1][1];e=min(e,last+.95)
        if c['s']-.02<=t<e:
            out=1-pr(t,e-.09,e-.005);P=[]
            for w,s,h in c['w']:
                k=eo(pr(t,s-.05,s+.16));P.append((w,'si' if h else 'i6',118 if h else 74,acc if h else (255,255,255),k*out,(1-k)*16))
            L=[P];tw=sum(F(p[1],p[2]).getlength(p[0]) for p in P)+.27*sum(p[2] for p in P[1:])
            if tw>mx and len(P)>1:
                b=min(range(1,len(P)),key=lambda j:abs(sum(F(p[1],p[2]).getlength(p[0]) for p in P[:j])-tw/2));L=[P[:b],P[b:]]
            for j,l in enumerate(L):line(im,l,W/2,base+(j-(len(L)-1)/2)*112)
    return im
def rr(key,w,h,r,fill,stroke=None,sw=2):
    def d(dr,im):
        s=3;q=Image.new('RGBA',(w*s,h*s),(0,0,0,0));ImageDraw.Draw(q).rounded_rectangle((s,s,w*s-s-1,h*s-s-1),r*s,fill=fill,outline=stroke,width=sw*s if stroke else 0);im.paste(q.resize((w,h),Image.LANCZOS))
    return spr(('rr',key,w,h,r,fill,stroke),d,w,h)
def glass(im,x,y,w,h,r,a=1.,tint=.16,s=1.):
    if a<=.01:return im
    if s!=1:cx,cy=x+w/2,y+h/2;w,h=int(w*s),int(h*s);x,y=int(cx-w/2),int(cy-h/2);r=int(r*s)
    x,y=int(x),int(y);roi=im[y:y+h,x:x+w];sm=cv2.resize(roi,(max(2,w//6),max(2,h//6)),interpolation=cv2.INTER_AREA);bl=cv2.resize(cv2.GaussianBlur(sm,(0,0),5),(w,h),interpolation=cv2.INTER_CUBIC).astype(np.float32);bl=bl*(1-tint)+255*tint+6
    m=rr('gm',w,h,r,(255,255,255,255))[...,3:]*a;roi[:]=np.clip(roi*(1-m)+bl*m,0,255).astype(np.uint8);put(im,rr('gs',w,h,r,(255,255,255,0),(255,255,255,110),2),x,y,a);return im
def comment(im,t,C,kw,y=560,label='or send me this reel'):
    a=C['comment']-.05
    if t<a or t>C['cend']:return im
    out=1-pr(t,C['cend']-.22,C['cend']);k=back(pr(t,a,a+.42));w,h=880,132;s=lerp(.86,1,k);al=eo(pr(t,a,a+.22))*out;X=(W-w)//2;glass(im,X,y,w,h,66,al,.20,s)
    put(im,rr('av',84,84,42,(255,255,255,255)),X+26,y+24,al);z=word('M','i7',46,(20,20,26),0);put(im,z[0],X+26+42-z[1]/2-z[2],y+24+42-z[3]*.64-z[2]-2+1,al)
    tk=C['kw']-.10;n=int(cl((t-tk)/.42)*len(kw)+.001) if t>tk else 0
    if n==0:q=word('Add a comment…','i5',46,(235,235,240),0);put(im,q[0],X+140-q[2],y+66-q[3]*.64-q[2],al*.8)
    else:q=word(kw[:n],'i7',54,(255,255,255),0);put(im,q[0],X+140-q[2],y+66-q[3]*.64-q[2],al)
    if t>tk-.2 and (t*2.2%1<.6 or n<len(kw)):cx=X+146+(F('i7',54).getlength(kw[:n]) if n else 0);put(im,rr('cu',4,58,2,(255,255,255,255)),cx,y+37,al)
    ps=C['kw']+.62;pb=1-.10*math.sin(math.pi*pr(t,ps,ps+.22));pw=160;bs=rr('po',pw,76,38,(52,120,255,255));put(im,bs,X+w-pw-28+pw*(1-pb)/2,y+28+38*(1-pb),al,pb);q=word('Post','i6',38,(255,255,255),0);put(im,q[0],X+w-pw-28+pw/2-q[1]/2-q[2],y+66-q[3]*.64-q[2],al)
    b=C['send']-.05;al2=eo(pr(t,b,b+.25))*out
    if al2>0:
        q=word(label,'i6',42,(255,255,255),0);w2=int(q[1]+150);yy=y+h+24+(1-back(pr(t,b,b+.4)))*22;glass(im,(W-w2)//2,yy,w2,92,46,al2,.16);put(im,q[0],(W-w2)/2+44-q[2],yy+46-q[3]*.64-q[2],al2);ar=spr('arrow',lambda d,i:_arrow(i),52,52);put(im,ar,(W+w2)/2-84+4*math.sin(t*5),yy+20,al2)
    return im
def _arrow(im):
    q=Image.new('RGBA',(208,208),(0,0,0,0));ImageDraw.Draw(q).polygon([(16,24),(200,104),(16,184),(48,112),(130,104),(48,96)],fill=(255,255,255,255));im.paste(q.resize((52,52),Image.LANCZOS))
def follow(im,t,C,end,y=470):
    a=C['follow']-.02
    if t<a or t>end:return im
    al=eo(pr(t,a,a+.25))*(1-pr(t,end-.2,end));tp=C['follow']+.55;on=t>tp;q=word('Following' if on else 'Follow','i6',50,(255,255,255) if on else (20,20,26),0);w=int(q[1]+110);s=1-.08*math.sin(math.pi*pr(t,tp-.08,tp+.16))
    if on:glass(im,(W-w)//2,y,w,104,52,al,.22,s)
    else:put(im,rr('fo',w,104,52,(255,255,255,255)),(W-w*s)/2,y+52*(1-s),al,s)
    put(im,q[0],W/2-q[1]/2-q[2],y+52-q[3]*.64-q[2],al);h=word('@maddiee.makess','i5',38,(255,255,255));put(im,h[0],W/2-h[1]/2-h[2],y+120-h[2],al*.92);return im
# ---- phone in hand
_Q=None
def warpx(q,A,fl):   # mirrored sideways only, so a shifted wrist still reaches the edge
    B=(A@np.array([[1,0,-200],[0,1,0],[0,0,1]],np.float64))[:2].astype(np.float32);return cv2.warpAffine(cv2.copyMakeBorder(q,0,0,200,200,cv2.BORDER_REFLECT_101),B,(W,H),flags=fl,borderMode=cv2.BORDER_REPLICATE)
def phone(bg,screen,u,scale=1.,dx=0,dy=0,rot=0,dim=1.):
    """bg 1080x1920, screen img any size (~1:2.02), u = seconds into phone clip"""
    global _Q
    if _Q is None:_Q=json.load(open(R0+'c/ph_q.json'))
    i=int(cl(u*FPS,0,len(_Q)-1));rgb=clip('ph_rgb').raw(i);al=clip('ph_a').raw(i)[:,:,0];q=np.float32(_Q[i]);h,w=screen.shape[:2]
    P=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),q);A=np.eye(3);A[:2]=cv2.getRotationMatrix2D((W/2,H/2),rot,scale);A[0,2]+=dx;A[1,2]+=dy;A=A.astype(np.float32)
    sc=cv2.warpPerspective(screen,A@P,(W,H),flags=cv2.INTER_AREA if w>700 else cv2.INTER_LINEAR);M=np.zeros((H,W),np.uint8);qa=cv2.perspectiveTransform(q[None],A)[0];c=qa.mean(0);qe=c+(qa-c)*1.012;cv2.fillConvexPoly(M,(qe*16).astype(np.int32),255,cv2.LINE_AA,4)
    al=cv2.erode(al,np.ones((5,5),np.uint8));al=cv2.GaussianBlur(al,(0,0),1.3);g_=cv2.cvtColor(cv2.cvtColor(rgb,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR);rgb=cv2.addWeighted(rgb,.78,g_,.22,0)
    rg=warpx(rgb,A,cv2.INTER_CUBIC);aa=warpx(al,A,cv2.INTER_LINEAR)
    # remove tracking mark
    mk=np.zeros((H,W),np.uint8);p=cv2.perspectiveTransform(np.float32([[[w*.5,h*.135]]]),A@P)[0][0];cv2.circle(mk,(int(p[0]),int(p[1])),int(62*scale),255,-1);aa=np.where(mk>0,0,aa).astype(np.uint8)
    f=bg.astype(np.float32);sh=cv2.resize(cv2.GaussianBlur(cv2.resize(np.maximum(aa,M),(W//8,H//8)),(0,0),9),(W,H)).astype(np.float32)[...,None]/255;f*=1-.42*sh;m=M[...,None].astype(np.float32)/255;f=f*(1-m)+sc*m;a=aa[...,None].astype(np.float32)/255;f=f*(1-a)+rg*dim*a;return np.clip(f,0,255).astype(np.uint8)
def bgblur(im,s=26,k=.55):return cv2.convertScaleAbs(cv2.resize(cv2.GaussianBlur(cv2.resize(im,(W//6,H//6),interpolation=cv2.INTER_AREA),(0,0),s/6),(W,H),interpolation=cv2.INTER_CUBIC),alpha=k)
# ---- run
def frame(SH,over,t,i):
    """SH: list of dict(a,b,f,tr,d) ; tr/d = transition INTO this shot"""
    k=max(j for j in range(len(SH)) if SH[j]['a']<=t+1e-6 or j==0);s=SH[k]
    if k+1<len(SH) and t>SH[k+1]['a']-SH[k+1]['d']/2:im=SH[k+1]['tr'](s['f'](t),SH[k+1]['f'](t),pr(t,SH[k+1]['a']-SH[k+1]['d']/2,SH[k+1]['a']+SH[k+1]['d']/2))
    elif k and t<s['a']+s['d']/2:im=s['tr'](SH[k-1]['f'](t),s['f'](t),pr(t,s['a']-s['d']/2,s['a']+s['d']/2))
    else:im=s['f'](t)
    im=finish(im,i);return over(im,t)
def main(reel,D,SH,over):
    m=sys.argv[1]
    if m=='stills':
        ts=[float(x) for x in sys.argv[2].split(',')];cols=int(sys.argv[3]);px=int(sys.argv[4]);I=[]
        for t in ts:I.append(cv2.resize(frame(SH,over,t,int(t*FPS)),(px,int(px*16/9)),interpolation=cv2.INTER_AREA))
        while len(I)%cols:I.append(np.zeros_like(I[0]))
        cv2.imwrite('/tmp/a.jpg',np.vstack([np.hstack(I[r:r+cols]) for r in range(0,len(I),cols)]),[1,90])
    elif m=='full':cv2.imwrite(sys.argv[3],frame(SH,over,float(sys.argv[2]),0),[1,95])
    else:
        p,n=int(sys.argv[2]),int(sys.argv[3]);N=round(D*FPS);a,b=N*p//n,N*(p+1)//n;o=f'{R0}{reel}/s{p}';ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o+'.part.mp4'],stdin=subprocess.PIPE)
        for i in range(a,b):ff.stdin.write(frame(SH,over,i/FPS,i).tobytes())
        ff.stdin.close()
        if ff.wait()==0:os.rename(o+'.part.mp4',o+'.mp4');print('done',p)
