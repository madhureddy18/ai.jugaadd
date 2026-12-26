import cv2,numpy as np,sys
NW,NH=1296,2304
def crop(p,cx,cy,hf):
    im=cv2.imread(p);h,w=im.shape[:2];ch=h*hf;cw=ch*9/16
    if cw>w:cw=w;ch=cw*16/9
    x=min(max(cx*w-cw/2,0),w-cw);y=min(max(cy*h-ch/2,0),max(0,h-ch));M=np.float32([[NW/cw,0,-x*NW/cw],[0,NH/ch,-y*NH/ch]]);print(p,im.shape,'crop',int(cw),int(ch))
    if cw>NW:im=cv2.GaussianBlur(im,(0,0),max(.01,.42*cw/NW))
    return cv2.warpAffine(im,M,(NW,NH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def make(name,p,cx=.5,cy=.5,hf=1.,mode='bright',thr=26,k=23,seed=1):
    im=crop(p,cx,cy,hf);op=cv2.morphologyEx(im,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)));op=cv2.GaussianBlur(op,(0,0),4)
    g=cv2.cvtColor(cv2.subtract(im,op),cv2.COLOR_BGR2GRAY);m=(g>thr).astype(np.uint8);n,lab,st,ce=cv2.connectedComponentsWithStats(m);r=np.random.default_rng(seed);kind=np.zeros(n,np.uint8)
    pk=np.zeros(n);np.maximum.at(pk,lab.ravel(),g.ravel())
    for i in range(1,n):
        w,h,a=st[i][2],st[i][3],st[i][4]
        if a>=5 and max(w,h)<90 and max(w,h)<2.6*min(w,h)+3 and pk[i]>thr*1.6:kind[i]=2 if (a>70 or r.random()<.25) else 1
    L=kind[lab];out=[]
    rest=im.astype(np.int16)
    for q in(1,2):
        z=cv2.dilate((L==q).astype(np.uint8)*255,np.ones((5,5) if q==1 else (11,11),np.uint8));z=cv2.GaussianBlur(z,(0,0),1.6 if q==1 else 3).astype(np.float32)[...,None]/255
        s=np.clip((rest-op).clip(0)*z,0,255).astype(np.int16);rest=rest-s;out.append(s.astype(np.uint8))
    base=np.clip(rest,0,255).astype(np.uint8);b=cv2.resize(base,(NW//8,NH//8),interpolation=cv2.INTER_AREA).astype(np.float32)
    if mode=='pillar':d=(b[...,2]-b[...,0]*.75)+18*(np.arange(NH//8)[:,None]/(NH/8)>.55)
    else:d=b.mean(2)
    d=cv2.GaussianBlur(d,(0,0),7);d=(d-np.percentile(d,4))/(np.percentile(d,97)-np.percentile(d,4)+1e-3);d=cv2.resize(np.clip(d,0,1),(NW,NH),interpolation=cv2.INTER_CUBIC).clip(0,1)
    np.savez('hub/n_'+name+'.npz',b=base,s1=out[0],s2=out[1],d=(d*255).astype(np.uint8));print(name,'stars',int((kind==1).sum()),int((kind==2).sum()))
D='hub/day/'
make('pillars','hub/heic1501a.jpg',.50,.50,1.0,'pillar')
make('rose','hub/heic1107a.jpg',.50,.50,1.0)
make('fly','hub/nasa_october-6-2019-butterfly-nebula.jpg',.50,.50,1.0,thr=30)
make('orion','hub/heic0601a.jpg',.52,.47,.92)
make('deep','hub/heic0406a.jpg',.55,.55,.62,thr=16,k=41)
make('lagoon','hub/heic1808a.jpg',.50,.5,1.0)
