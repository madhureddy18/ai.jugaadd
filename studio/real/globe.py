import cv2,numpy as np,json,math
from ed import W,H,cl,lerp,ez,eo
R0='/home/claude/real/'
_B=None
def tex():
    global _B
    if _B is None:
        b=cv2.imread(R0+'bm.jpg');b=cv2.copyMakeBorder(b,0,0,2,2,cv2.BORDER_WRAP);_B=b
    return _B
d=json.load(open(R0+'planes.json'))['p'];PL=np.array([[p[0],p[1],p[3],p[4]] for p in d if p[3]>120],np.float64)
rad=math.radians
def basis(lat,lon,roll=0):
    """camera above lat,lon ; returns right,up,out unit vectors"""
    a,o=rad(lat),rad(lon);out=np.array([math.cos(a)*math.cos(o),math.cos(a)*math.sin(o),math.sin(a)]);e=np.array([-math.sin(o),math.cos(o),0]);n=np.cross(out,e);c,s=math.cos(rad(roll)),math.sin(rad(roll));return e*c+n*s,n*c-e*s,out
_xx,_yy=np.meshgrid((np.arange(0,W,2)-W/2+.5),(np.arange(0,H,2)-H/2+.5));_xx=_xx.astype(np.float32);_yy=_yy.astype(np.float32)
_r=np.random.default_rng(5);STAR=np.zeros((H,W,3),np.uint8)
for _ in range(520):
    x,y=_r.integers(4,W-4),_r.integers(4,H-4);v=int(40+150*_r.random()**3);cv2.circle(STAR,(int(x),int(y)),1 if v<130 else 2,(v,v,int(v*.93)),-1,cv2.LINE_AA)
STAR=cv2.GaussianBlur(STAR,(0,0),.8)
def globe(lat,lon,dist,t,roll=0,cy=0.,f=1500.,tilt=0.,pk=1.,ps=1.,sim=0.,bright=1.):
    """dist in earth radii from centre ; tilt pitches the camera up (deg) ; sim seconds of flight"""
    r,u,o=basis(lat,lon,roll);C=o*dist
    # camera frame, pitched
    ti=rad(tilt);fw=-o*math.cos(ti)+u*math.sin(ti);up=u*math.cos(ti)+o*math.sin(ti)
    X=_xx/f;Y=-(_yy-cy)/f;D=X[...,None]*r.astype(np.float32)+Y[...,None]*up.astype(np.float32)+fw.astype(np.float32);L2=(D*D).sum(2);b=(D@C.astype(np.float32));c=dist*dist-1;disc=b*b-L2*c;hit=(disc>0)&(b<0);tt=np.where(hit,(-b-np.sqrt(np.maximum(disc,0)))/L2,0)
    P=D*tt[...,None]+C.astype(np.float32);la=np.arcsin(np.clip(P[...,2],-1,1));lo=np.arctan2(P[...,1],P[...,0]);B=tex();mx=((lo/np.pi+1)/2*13500+2-.5).astype(np.float32);my=((.5-la/np.pi)*6750-.5).astype(np.float32)
    # avoid the seam tearing on upsample
    jump=(np.abs(np.diff(mx,axis=1,prepend=mx[:,:1]))>4000)
    MX,MY=cv2.resize(mx,(W,H),interpolation=cv2.INTER_LINEAR),cv2.resize(my,(W,H),interpolation=cv2.INTER_LINEAR);im=cv2.remap(B,MX,MY,cv2.INTER_LINEAR).astype(np.float32)
    # shading: limb darkening + blue air
    nd=np.clip((P*o.astype(np.float32)).sum(2),0,1);cosv=np.clip(-(P*D).sum(2)/np.sqrt(L2),0,1);h=cv2.resize(hit.astype(np.float32),(W,H),interpolation=cv2.INTER_LINEAR)[...,None];cv_=cv2.resize(cosv,(W,H))[...,None]
    im=cv2.GaussianBlur(np.minimum(im,np.array([62,44,40],np.float32)),(0,0),1.6);im=np.clip((im-10)*np.array([1.75,1.75,1.45],np.float32)*bright,0,255);im=im*(.35+.65*np.minimum(1,cv_*1.7));air=(1-cv_)**3.2;im+=air*np.array([150,84,30],np.float32)*.95
    # halo outside
    mp=-b/L2;q=D*mp[...,None]+C.astype(np.float32);h0=np.sqrt((q*q).sum(2));hal=np.where(~hit&(b<0),np.exp(-(h0-1)/.013)*.55+np.exp(-(h0-1)/.06)*.16,0).astype(np.float32);hal=cv2.resize(hal,(W,H))[...,None]
    im=im*h+(STAR.astype(np.float32)+hal*np.array([235,160,92],np.float32))*(1-h)
    # planes
    if pk>0:
        gl=np.zeros((H,W,3),np.float32)
        def pos(T):
            s=PL[:,2]*1.852/3600*T/6371.;a1,o1,az=np.radians(PL[:,0]),np.radians(PL[:,1]),np.radians(PL[:,3]);a2=np.arcsin(np.sin(a1)*np.cos(s)+np.cos(a1)*np.sin(s)*np.cos(az));o2=o1+np.arctan2(np.sin(az)*np.sin(s)*np.cos(a1),np.cos(s)-np.sin(a1)*np.sin(a2));R=1.004;return np.stack([R*np.cos(a2)*np.cos(o2),R*np.cos(a2)*np.sin(o2),R*np.sin(a2)],1)
        def proj(Q):
            V=Q-C;z=V@fw;return np.stack([W/2+f*(V@r)/z,H/2+cy-f*(V@up)/z],1),(Q@C>1.0)&(z>0),z
        tr=[proj(pos(sim-k*85)) for k in range(7)];p0,v0,z0=tr[0];ok=v0&(p0[:,0]>-60)&(p0[:,0]<W+60)&(p0[:,1]>-60)&(p0[:,1]<H+60);idx=np.flatnonzero(ok);sc=cl(f/ (dist-1)/2600,.35,3.4)*ps
        tl=np.zeros((H,W,3),np.uint8)
        for k in range(5,-1,-1):
            a=((1-k/6)**1.6)*200*pk
            for i in idx:cv2.line(tl,tuple((tr[k][0][i]*8).astype(int)),tuple((tr[k+1][0][i]*8).astype(int)),(a*.42,a*.74,a),max(1,int(1.15*sc)),cv2.LINE_AA,3)
        hd=np.zeros((H,W,3),np.uint8)
        for i in idx:cv2.circle(hd,tuple((p0[i]*8).astype(int)),int(8*1.75*sc),(205,238,255),-1,cv2.LINE_AA,3)
        g=cv2.GaussianBlur(cv2.resize(hd,(W//2,H//2),interpolation=cv2.INTER_AREA),(0,0),2.4+1.9*sc);g=cv2.resize(g,(W,H)).astype(np.float32)*np.array([.42,.80,1.25],np.float32)
        im=im*(1-.25*pk*h)+tl.astype(np.float32)*.8+g*(1.6*pk)+hd.astype(np.float32)*pk
    return np.clip(im,0,255).astype(np.uint8)
if __name__=='__main__':
    import time;t=time.time();A=[globe(49.5,8,1.30,0,roll=-12,f=1500,sim=0),globe(48,2,1.75,0,f=1500,tilt=14,sim=600),globe(40,-30,3.6,0,f=1700),globe(38,-92,1.5,0,f=1400,tilt=22,sim=900)];print((time.time()-t)/4);cv2.imwrite('/tmp/a.jpg',np.hstack([cv2.resize(x,(640,1138),interpolation=cv2.INTER_AREA) for x in A]))
