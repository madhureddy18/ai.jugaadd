import numpy as np,json,glob,cv2,os,gzip,sys
from scipy.sparse import csr_matrix,coo_matrix
D='/home/claude/mad/dl/';T=D+'mh/makehuman/data/targets/';SY=D+'makehuman_system_assets_cc0/'
def obj(p):
    V,VT,F,FT,G=[],[],[],[],[];g=''
    for l in open(p,errors='ignore'):
        s=l.split()
        if not s:continue
        if s[0]=='v':V.append([float(x) for x in s[1:4]])
        elif s[0]=='vt':VT.append([float(x) for x in s[1:3]])
        elif s[0]=='g':g=s[1]
        elif s[0]=='f':
            q=[x.split('/') for x in s[1:]];F.append([int(x[0])-1 for x in q]);FT.append([int(x[1])-1 if len(x)>1 and x[1] else 0 for x in q]);G.append(g)
    return np.array(V),np.array(VT or [[0,0]]),F,FT,G
V0,VT,F,FT,G=obj(D+'mh/makehuman/data/3dobjs/base.obj');NV=len(V0)
def tgt(p):
    d=np.zeros((NV,3))
    for l in open(p):
        if l[0]=='#' or not l.strip():continue
        s=l.split();d[int(s[0])]=[float(x) for x in s[1:4]]
    return d
S=json.load(open('/home/claude/mad/style2.json'))
B=V0.copy();m=S['macro']
for r in('caucasian','asian','african'):
    if m.get(r):B+=m[r]*tgt(T+f'macrodetails/{r}-male-young.target')
B+=tgt(T+'macrodetails/universal-male-young-averagemuscle-averageweight.target')*m.get('avg',1)
for k,w in m.get('uni',{}).items():B+=w*tgt(T+f'macrodetails/{k}.target')
for k,w in S['t'].items():
    for kk in ([k] if '#' not in k else [k.replace('#','l'),k.replace('#','r')]):B+=w*tgt(T+kk+'.target')
# whole-body proportions: legs shorter
yc=B[:,1];hipy=S['hipy'];
def ymap(y):return np.where(y<hipy,hipy+(y-hipy)*S['leg'],y)
B[:,1]=ymap(B[:,1]);LEG=lambda y:np.where(y<hipy,S['leg'],1.)
legk=LEG(yc)
# skeleton
sk=json.load(open(D+'mh/makehuman/data/rigs/default.mhskel'));wt=json.load(open(D+'mh/makehuman/data/rigs/default_weights.mhw'))['weights']
J={k:B[v].mean(0) for k,v in sk['joints'].items()}
par={k:v['parent'] for k,v in sk['bones'].items()}
keep=['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','head']
for s in 'LR':
    keep+=[f'{x}.{s}' for x in('clavicle','shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02','wrist','upperleg01','lowerleg01','foot','toe1-1')]+[f'finger{i}-{j}.{s}' for i in range(1,6) for j in(1,2,3)]
ks=set(keep);
def mp(b):
    if b.startswith('toe') :return 'toe1-1'+b[-2:]
    if b=='neck03':return 'neck02'
    while b not in ks:b=par[b]
    return b
bi={b:i for i,b in enumerate(keep)};BN=len(keep)
Wm=np.zeros((NV,BN))
for b,l in wt.items():
    a=np.array(l);Wm[a[:,0].astype(int),bi[mp(b)]]+=a[:,1]
s_=Wm.sum(1);
from scipy.spatial import cKDTree as KD_
_ok=np.where(s_>0)[0];_z=np.where(s_==0)[0]
if len(_z):Wm[_z]=Wm[_ok[KD_(V0[_ok]).query(V0[_z])[1]]]
Wm/=Wm.sum(1,keepdims=True)
hd={b:J[sk['bones'][b]['head']].copy() for b in keep};tl={b:J[sk['bones'][b]['tail']].copy() for b in keep}
def pk(b):
    p=par[b]
    return None if p is None else mp(p)
# ---- a bit of gym: thicken around the bone, fullest at the muscle belly
MU=S.get('mus',{})
if MU:
    B0=B.copy()
    for q in 'LR':
        for grp,A_,C_,k_,c_,w_ in((('upperarm01','upperarm02'),'upperarm01.','lowerarm01.',MU['bicep'],.50,.34),(('lowerarm01','lowerarm02'),'lowerarm01.','wrist.',MU['fore'],.28,.30)):
            p,e=hd[A_+q],hd[C_+q];ax=(e-p);L_=np.linalg.norm(ax);ax/=L_;w=Wm[:,[bi[g_+'.'+q] for g_ in grp]].sum(1);r=B0-p;t=r@ax;per=r-t[:,None]*ax;f=k_*(.45+.55*np.exp(-((t/L_-c_)/w_)**2))*w;B+=per*f[:,None]
        p=hd['upperarm01.'+q];d=np.linalg.norm(B0-p,axis=1);w=np.exp(-(d/1.15)**2);B+=(B0-p)*(MU['delt']*w)[:,None]
    y=B0[:,1];tor=Wm[:,[bi[g_] for g_ in('spine01','spine02','spine03','spine04')]+[bi['clavicle.L'],bi['clavicle.R'],bi['shoulder01.L'],bi['shoulder01.R']]].sum(1);bp_=np.exp(-((y-4.6)/1.35)**2)*tor;B[:,0]+=B0[:,0]*MU['chest']*bp_;B[:,2]+=(B0[:,2]-.0)*MU['chest']*1.5*bp_*(B0[:,2]>0);nk_=Wm[:,[bi['neck01'],bi['neck02']]].sum(1);B[:,0]+=B0[:,0]*.18*nk_
# baked scale per bone: v' = c+s(v-c)
sc={b:(1.,np.zeros(3)) for b in keep}
def setsc(root,s):
    c=hd[root]
    for b in keep:
        q=b
        while q and q!=root:q=pk(q)
        if q==root:sc[b]=(s,c)
hs=S['head'];setsc('head',hs)
for s in 'LR':setsc('wrist.'+s,S['hand']);setsc('foot.'+s,S['foot'])
SA=np.array([sc[b][0] for b in keep]);SC=np.array([(1-sc[b][0])*sc[b][1] for b in keep])
sb=lambda b,p:sc[b][0]*p+(1-sc[b][0])*sc[b][1]
HD={b:sb(b,hd[b]) for b in keep};TL={b:sb(b,tl[b]) for b in keep}
for s,n in(('L','eye.L'),('R','eye.R')):HD['eye'+s]=sb('head',J[sk['bones'][n]['head']])
# ---- morphs on base
FU=sorted(glob.glob(D+'faceunits01/targets/faceunits/*.target'));VI=sorted(glob.glob(D+'visemes01/targets/visemes/*.target'))
MN=[os.path.basename(p)[:-7] for p in FU+VI];MD=[]
for p in FU+VI:
    d=tgt(p);d[:,1]*=1;MD.append(d)
def region(f):return f
def fit(mh,V,dl=None):
    """returns (positions, W sparse map base->mesh, scale)"""
    L=open(mh,errors='ignore').read().splitlines();sc_={};R=[];on=False;dv=[];dd=False
    for l in L:
        s=l.split()
        if not s or l[0]=='#':continue
        if s[0] in('x_scale','y_scale','z_scale'):sc_[s[0][0]]=(int(s[1]),int(s[2]),float(s[3]));continue
        if s[0]=='verts':on=True;continue
        if s[0]=='delete_verts':dd=True;on=False;continue
        if dd:
            i=0
            while i<len(s):
                if i+2<len(s) and s[i+1]=='-':dv+=list(range(int(s[i]),int(s[i+2])+1));i+=3
                else:dv.append(int(s[i]));i+=1
            continue
        if on and (s[0].lstrip('-').isdigit()):R.append([float(x) for x in s])
    n=len(R);r,c,v=[],[],[];off=np.zeros((n,3))
    for i,x in enumerate(R):
        if len(x)==1:r.append(i);c.append(int(x[0]));v.append(1.)
        else:
            for k in range(3):r.append(i);c.append(int(x[k]));v.append(x[3+k])
            off[i]=x[6:9]
    M=csr_matrix((v,(r,c)),shape=(n,NV));k=np.array([abs(V[sc_[a][0],j]-V[sc_[a][1],j])/sc_[a][2] if a in sc_ else 1. for j,a in enumerate('xyz')])
    return M@V+off*k,M,dv
def cc(F,FT,nv,nt,lv):
    """catmull-clark: returns sparse S(verts), St(uv), quads, uvquads"""
    S=csr_matrix((np.ones(nv),(range(nv),range(nv))),shape=(nv,nv));St=csr_matrix((np.ones(nt),(range(nt),range(nt))),shape=(nt,nt))
    for _ in range(lv):
        def step(F,n,smooth):
            nf=len(F);E={};fe=[];r,c,v=[],[],[]
            for i,f in enumerate(F):
                for x in f:r.append(i);c.append(x);v.append(1/len(f))
                q=[]
                for a,b in zip(f,f[1:]+f[:1]):
                    k=(min(a,b),max(a,b))
                    if k not in E:E[k]=[len(E),[]]
                    E[k][1].append(i);q.append(E[k][0])
                fe.append(q)
            ne=len(E);Fp=csr_matrix((v,(r,c)),shape=(nf,n));r,c,v=[],[],[];rf,cf,vf=[],[],[]
            vfaces=[[] for _ in range(n)];ved=[[] for _ in range(n)];bd=[[] for _ in range(n)]
            for (a,b),(e,fs) in E.items():
                if len(fs)==2 and smooth:
                    r+=[e,e];c+=[a,b];v+=[.25,.25];rf+=[e,e];cf+=fs;vf+=[.25,.25]
                else:r+=[e,e];c+=[a,b];v+=[.5,.5]
                ved[a].append(b);ved[b].append(a)
                if len(fs)!=2:bd[a].append(b);bd[b].append(a)
            Ep=csr_matrix((v,(r,c)),shape=(ne,n))+csr_matrix((vf,(rf,cf)),shape=(ne,nf))@Fp
            for i,f in enumerate(F):
                for x in f:vfaces[x].append(i)
            r,c,v=[],[],[];rf,cf,vf=[],[],[]
            for x in range(n):
                k=len(vfaces[x])
                if not k or not smooth:r.append(x);c.append(x);v.append(1.);continue
                if bd[x]:
                    if len(bd[x])==2:r+=[x]*3;c+=[x]+bd[x];v+=[.75,.125,.125]
                    else:r.append(x);c.append(x);v.append(1.)
                    continue
                m=len(ved[x]);r.append(x);c.append(x);v.append((m-3)/m+1/m)     # 2R/n + (n-3)P/n , R=avg mid edges
                for y in ved[x]:r.append(x);c.append(y);v.append(1/(m*m))
                for i in vfaces[x]:rf.append(x);cf.append(i);vf.append(1/(k*m))
            Vp=csr_matrix((v,(r,c)),shape=(n,n))+csr_matrix((vf,(rf,cf)),shape=(n,nf))@Fp
            from scipy.sparse import vstack
            M=vstack([Vp,Ep,Fp]).tocsr();Q=[]
            for i,f in enumerate(F):
                k=len(f)
                for j in range(k):Q.append([f[j],n+fe[i][j],n+ne+i,n+fe[i][j-1]])
            return M,Q,n+ne+nf
        M,F2,nv=step(F,nv,True);Mt,FT2,nt=step(FT,nt,False);S=M@S;St=Mt@St;F,FT=F2,FT2
    return S.tocsr(),St.tocsr(),F,FT
out=[];meta={'meshes':[],'morphs':MN,'bones':[]}
pos=0
def wr(a):
    global pos
    b=a.tobytes();b+=b'\0'*(-len(b)%4);out.append(b);o=pos;pos+=len(b);return [o,int(a.size)]
Y0=None
MODS=[]
def add(name,P,M,F,FT,VTm,lv,morph=True,rigid=None):
    """P fitted neutral (unscaled space); M map to base"""
    used=np.zeros(len(P),bool)
    for f in F:used[f]=True
    S_,St,Q,QT=cc(F,FT,len(P),len(VTm),lv)
    W=M@Wm if rigid is None else rigid
    if name=='cloth':
        ii=[];jj=[]
        for q in F:
            for a_,b_ in zip(q,q[1:]+q[:1]):ii+=[a_,b_];jj+=[b_,a_]
        Ad=csr_matrix((np.ones(len(ii)),(ii,jj)),shape=(len(P),len(P)));dg=np.maximum(np.asarray(Ad.sum(1)),1)
        W=np.asarray(W)
        for _ in range(6):W=.4*W+.6*np.asarray(Ad@W)/dg
    W=W/np.maximum(W.sum(1,keepdims=True),1e-9);W=S_@W
    P2=S_@P;A=W@SA;P3=P2*A[:,None]+W@SC
    # weights top4
    o=np.argsort(-W,1)[:,:4];w4=np.take_along_axis(W,o,1);w4/=w4.sum(1,keepdims=True)
    uv=St@VTm
    # split verts by (v,uv)
    key={};idx=[];tri=[]
    for f,ft in zip(Q,QT):
        q=[]
        for a,b in zip(f,ft):
            k=(a,b)
            if k not in key:key[k]=len(idx);idx.append(k)
            q.append(key[k])
        for i in range(1,len(q)-1):tri+=[q[0],q[i],q[i+1]]
    idx=np.array(idx);src=idx[:,0]
    # compact welded
    u,inv=np.unique(src,return_inverse=True);P4=P3[u]
    e=dict(name=name,pos=wr(P4.astype(np.float32)),map=wr(inv.astype(np.uint32)),uv=wr(uv[idx[:,1]].astype(np.float32)),tri=wr(np.array(tri,np.uint32)),si=wr(o[u][inv].astype(np.uint16)),sw=wr(w4[u][inv].astype(np.float32)),morph={})
    if morph:
        MS=(S_@M)
        for n,d in zip(MN,MD):
            q=(MS@d)*A[:,None];q=q[u];nz=np.where(np.abs(q).max(1)>2e-4)[0]
            if len(nz):e['morph'][n]=[wr(nz.astype(np.uint32)),wr(q[nz].astype(np.float32))]
    meta['meshes'].append(e);print(name,len(P4),len(tri)//3,len(e['morph']),P4.min(0).round(2),P4.max(0).round(2));return P4
# assets
I=csr_matrix((np.ones(NV),(range(NV),range(NV))),shape=(NV,NV));hide=set();AS=S['assets'];L=[]
for name,(mh,ob,lv,mo) in AS.items():
    mh=mh.replace('SY/',SY).replace('D/',D);ob=ob.replace('SY/',SY).replace('D/',D)
    v,vt,f,ft,g=obj(ob);P,M,dv=fit(mh,B)
    if name in('cloth','shoes'):hide|=set(dv)
    if name=='hair' and S.get('hairscale'):
        c=J[sk['bones']['head']['tail']]*.5+hd['head']*.5;P=c+(P-c)*np.array(S['hairscale'])+np.array(S.get('hairoff',[0,0,0]))
    if name=='hair':
        # drop the lock that hangs across the eye
        pr_=list(range(len(P)))
        def fd(x):
            while pr_[x]!=x:pr_[x]=pr_[pr_[x]];x=pr_[x]
            return x
        for q in f:
            for b_ in q[1:]:pr_[fd(q[0])]=fd(b_)
        cp={}
        for i in range(len(P)):cp.setdefault(fd(i),[]).append(i)
        ey=J[sk['bones']['eye.L']['head']];bad=set()
        for k,v_ in cp.items():
            p=P[v_]
            if p[:,1].min()<ey[1]+S.get('lock',.28) and p[p[:,1].argmin(),2]>ey[2]-.05 :bad.add(k);print('lock',p.min(0).round(2),p.max(0).round(2))
        z=[(a_,b_) for a_,b_ in zip(f,ft) if fd(a_[0]) not in bad];f=[a_ for a_,_ in z];ft=[b_ for _,b_ in z]
    if name=='cloth':
        E_=[set() for _ in P]
        for q in f:
            for a_,b_ in zip(q,q[1:]+q[:1]):E_[a_].add(b_);E_[b_].add(a_)
        cnt={}
        for q in f:
            for a_,b_ in zip(q,q[1:]+q[:1]):k=(min(a_,b_),max(a_,b_));cnt[k]=cnt.get(k,0)+1
        bd=set(x for k,c in cnt.items() if c==1 for x in k)
        for _ in range(2):
            P2=P.copy()
            for i,e in enumerate(E_):
                if e and i not in bd and P[i,1]>1.0:P2[i]=.4*P[i]+.6*P[list(e)].mean(0)
            P=P2
        P=P+(P-np.array([0,0,.15]))*np.array([.035,0,.05])*(P[:,1:2]>1.2)
        nn=np.zeros_like(P)
        for q in f:
            c_=np.cross(P[q[2]]-P[q[0]],P[q[3 if len(q)>3 else 1]]-P[q[1]]);nn[q]+=c_
        nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9);P=P+nn*(.03+.10*np.clip((np.abs(P[:,0:1])-1.9)/.7,0,1))*(P[:,1:2]>1.0)
    if name=='eyes':
        for sg in(1,-1):
            i=P[:,0]*sg>0;c=P[i].mean(0);P[i]=c+(P[i]-c)*1.045
    if name=='brows' and S.get('browscale'):
        for sg in(1,-1):
            i=P[:,0]*sg>0;c=P[i].mean(0);P[i]=c+(P[i]-c)*np.array(S['browscale'])+np.array(S.get('browoff',[0,0,0]));P[i,1]-=S.get('browtilt',0)*(np.abs(P[i,0])-abs(c[0]))
    if name=='lash':
        ey=J[sk['bones']['eye.L']['head']];z=[(a_,b_) for a_,b_ in zip(f,ft) if P[a_][:,1].mean()>ey[1]-.02];f=[a_ for a_,_ in z];ft=[b_ for _,b_ in z]
    rig=None
    if name in('hair','eyes'):
        rig=np.zeros((len(P),BN));rig[:,bi['head']]=1
    L.append((name,P,M,f,ft,vt,lv,mo,rig))
from scipy.spatial import cKDTree
def under(P,f,mrg):
    # body skin that sits beneath cloth and away from its open edges
    f=[q for q in f];E={}
    for q in f:
        for a,b in zip(q,q[1:]+q[:1]):E[(min(a,b),max(a,b))]=E.get((min(a,b),max(a,b)),0)+1
    bd=sorted({x for k,c in E.items() if c==1 for x in k});pts=[];
    for q in f:
        p=P[q];pts+=[p.mean(0)]+[(p[i]+p.mean(0))/2 for i in range(len(q))]+[(p[i]+p[i-1])/2 for i in range(len(q))]
    d,_=cKDTree(np.array(pts)).query(B);de,_=cKDTree(P[bd]).query(B);return (d<.42)&(de>mrg)
for a in L:
    if a[0]=='cloth':hm=under(a[1],a[3],.30)|(under(a[1],a[3],.10)&np.isin(Wm.argmax(1),[bi[x+q] for x in('clavicle','shoulder01','upperarm01') for q in('.L','.R')]))
    if a[0]=='shoes':hm|=under(a[1],a[3],.25)|(B[:,1]<-6.4)
for x in np.where(hm)[0]:hide.add(int(x))
hs_=Wm[:,bi['head']]>.5;hide|=set(np.where(hs_&(B[:,1]>6.7))[0].tolist())
bf=[(f,t) for f,t,g in zip(F,FT,G) if g=='body' and not all(x in hide for x in f)]
add('body',B,I,[a for a,_ in bf],[b for _,b in bf],VT,1)
for a in L:add(a[0],*a[1:7],morph=a[7],rigid=a[8])
for b in keep:meta['bones'].append(dict(name=b,parent=pk(b),head=HD[b].tolist(),tail=TL[b].tolist()))
for s in 'LR':meta['bones'].append(dict(name='eye'+s,parent='head',head=HD['eye'+s].tolist(),tail=(HD['eye'+s]+[0,0,1]).tolist()))
open('/home/claude/mad/m2.bin','wb').write(b''.join(out));json.dump(meta,open('/home/claude/mad/m2.json','w'));print('bytes',pos,{b:HD[b].round(2).tolist() for b in('root','head','foot.L','wrist.L','eyeL','upperarm01.L')},'top',TL['head'])
