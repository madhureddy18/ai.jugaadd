# the original Maddie head, same parts, same places; seams melted together (SDF -> one smooth surface)
import numpy as np,json
from skimage.measure import marching_cubes
def R(rx,rz):
    cx,sx,cz,sz=np.cos(rx),np.sin(rx),np.cos(rz),np.sin(rz);return np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
def rb(P,w,h,d,r,c,rx=0,rz=0):
    q=(P-np.array(c))@R(rx,rz);b=np.abs(q)-(np.array([w,h,d])/2-r);return np.linalg.norm(np.maximum(b,0),axis=-1)+np.minimum(b.max(-1),0)-r
def el(P,r,s,c):
    q=(P-np.array(c))/np.array(s);return (np.linalg.norm(q,axis=-1)-r)*min(s)
def sm(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def mesh(f,lo,hi,st,cols=None):
    ax=[np.arange(l,h+st,st) for l,h in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32);v=f(G);V,F,_,_=marching_cubes(v,0,spacing=(st,)*3);V=V+np.array(lo);e=.004
    N=np.stack([f(V+np.eye(3)[i]*e)-f(V-np.eye(3)[i]*e) for i in range(3)],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)
    for _ in range(2):V=V-N*f(V)[:,None]
    fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);F=F if (fn*N[F[:,0]]).sum()>0 else F[:,::-1];return V,N,F
def skin(P):
    d=rb(P,.44,.46,.40,.15,(0,.24,0))
    for s in(-1,1):d=sm(d,el(P,.05,(.5,1,.8),(s*.225,.22,-.01)),.018)
    return sm(d,el(P,.025,(1,.8,.7),(0,.19,.205)),.012)
def hair(P):
    d=rb(P,.48,.20,.44,.09,(0,.44,-.015));k=.030
    d=sm(d,rb(P,.47,.30,.12,.05,(0,.30,-.17)),k)
    for s in(-1,1):d=sm(d,rb(P,.06,.20,.30,.025,(s*.225,.34,-.03)),.022)
    for x,y,z,w,rz in((-.13,.4,.2,.2,-.25),(0,.41,.205,.22,-.12),(.13,.42,.2,.18,.05)):d=sm(d,rb(P,w,.12,.10,.045,(x,y+.006,z),-.25,rz),.009)
    return sm(d,rb(P,.14,.10,.14,.045,(.05,.54,.02),0,-.4),.030)
o={}
for n,f,lo,hi,st in(('skin',skin,(-.30,-.03,-.25),(.30,.50,.27),.0085),('hair',hair,(-.30,.12,-.29),(.30,.66,.31),.0085)):
    V,N,F=mesh(f,lo,hi,st);print(n,V.shape,F.shape,V.min(0).round(3),V.max(0).round(3));o[n]=dict(p=V.astype(np.float32).round(5).ravel().tolist(),n=N.astype(np.float32).round(4).ravel().tolist(),i=F.ravel().tolist())
json.dump(o,open('toy.json','w'))
