from kit import *
MO_='JetBrains Mono'
def emo(n):
    def f():q=cv2.imread(R0+f'emo/{n}.png',-1);a=q[:,:,3:].astype(np.float32)/255;return np.dstack([(q[:,:,:3]*a).astype(np.uint8),q[:,:,3]])
    return memo(('emo',n),f)
def head(s1,s2,c2=RD,c1=INK,bg=WH,h=210):
    def f():p=Pad(940,h);p.rr(0,0,940,h,34,bg);V.rich(p,[[(s1,c1)],[(s2,c2)]],470,90,76,82);return p.out()
    return f
def hd(im,t,key,f,t1,y=150):o=ez(pr(t,t1-.25,t1));return place(im,memo(('hd',key),f),540,y-o*380,1,rz=-.6*math.sin(t*1.3),sh=.5)
def setbg(n,k=1.06):return cam(memo(('sb',n,k),lambda:bgi(n,1512,k)),1.0,.5,.5).copy()
def blurbg(n,t,a,b,k=.72,col=(110,180,240),z=1.10,cy=.42):
    im=memo(('bb',n,k),lambda:cv2.GaussianBlur(cam(bgi(n,1512,k),z,.5,cy),(0,0),11));return dust(cam(im,1.03+.04*pr(t,a,b)),t,col,20,3,10)
def chip(s,fg=INK,bg=YL,sz=54,px=34):
    def f():q=Pad(8,8);w=int(q.tw(s,'Inter Black',sz)+2*px);p=Pad(w,int(sz*1.7));p.rr(0,0,w,p.h,p.h/2,bg);p.tx(s,px,p.h/2+sz*.36,sz,fg,1,'Inter Black');return p.out()
    return memo(('chip',s,fg,bg,sz),f)
def flash(im,t,t0,d=.22,a=.6,col=(255,255,255)):return cv2.addWeighted(im,1,np.full_like(im,col),a*(1-pr(t,t0,t0+d)),0) if t0<=t<t0+d else im
def band(im,y,a=.8,s=62.):
    if a<=0:return im
    g=np.exp(-((np.arange(H)-y)/s)**2)[:,None,None]*a;return (im*(1-g)).astype(np.uint8)
wl=lambda A,B_,k:tr_whip(A,B_,k,-1)
def sp_(n):   # 3D object from the library
    return obj(n)[0]
