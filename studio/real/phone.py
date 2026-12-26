import cv2,numpy as np,json,subprocess
S=2.14;W,H=1080,1920;cap=cv2.VideoCapture('mk/28300.mp4');cap.set(cv2.CAP_PROP_POS_MSEC,7600)
def ff(p,pix):return subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt',pix,'-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','10','-g','1','-pix_fmt','yuv420p',p],stdin=subprocess.PIPE)
a=ff('c/ph_rgb.mp4','bgr24');b=ff('c/ph_a.mp4','gray');Q=[];n=0
X0,Y0=690,30
while n<150:
    ok,f=cap.read()
    if not ok:break
    ok2,_=cap.read()  # 60->30 fps
    M=np.float32([[S,0,-X0*S],[0,S,-Y0*S]]);im=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_CUBIC)
    B,G,R=[c.astype(np.int16) for c in cv2.split(im)];d=(G-np.maximum(R,B)).astype(np.float32);al=255-np.clip((d-46)*255/70,0,255).astype(np.uint8);al=np.where(al>235,255,al).astype(np.uint8)
    g=(al<200).astype(np.uint8);nl,lab,st,ce=cv2.connectedComponentsWithStats(g,connectivity=4)
    for i in range(1,nl):
        if st[i][4]<9000 and np.median(d[lab==i])<118:
            al[lab==i]=255
    # inner screen: component that doesn't touch border, largest
    best=max((i for i in range(1,nl) if st[i][0]>4 and st[i][1]>4 and st[i][0]+st[i][2]<W-4 and st[i][1]+st[i][3]<H-4),key=lambda i:st[i][4]);m=lab==best;x,y,w,h=st[best][:4]
    ys=np.arange(y+60,y+int(h*.36),6);L=[];Rr=[]
    for q in ys:
        z=np.flatnonzero(m[q]);L.append(z[0]);Rr.append(z[-1])
    pl=np.polyfit(ys,L,1);pr=np.polyfit(ys,Rr,1);sl=(pl[0]+pr[0])/2
    xs=np.arange(x+int(w*.25),x+int(w*.75),8);T=[np.flatnonzero(m[:,q])[0] for q in xs];pt=np.polyfit(xs,T,1)
    Q.append([np.median(L-sl*(ys-ys[0])),np.median(Rr-sl*(ys-ys[0])),ys[0],sl,np.median(T-pt[0]*(xs-W/2)),pt[0]])
    k=np.minimum(G,np.maximum(R,B)+6).clip(0,255).astype(np.uint8);out=cv2.merge([B.astype(np.uint8),k,R.astype(np.uint8)])
    a.stdin.write(out.tobytes());b.stdin.write(al.tobytes());n+=1
for p in(a,b):p.stdin.close();p.wait()
Q=np.array(Q,float);ker=np.hanning(9);ker/=ker.sum();P=np.stack([np.convolve(np.pad(Q[:,i],4,'edge'),ker,'valid') for i in range(6)],1)
quads=[]
for L,R,y0,s,T,ts in P:
    wd=R-L;ht=wd*2.02
    def top(xq):return T+ts*(xq-W/2)
    # top corners at intersection of side lines & top line
    def corner(X):
        yy=T
        for _ in range(4):xx=X+s*(yy-y0);yy=top(xx)
        return np.array([xx,yy])
    tl,tr=corner(L),corner(R);dn=np.array([s,1.])/np.hypot(s,1);quads.append([tl.tolist(),tr.tolist(),(tr+dn*ht).tolist(),(tl+dn*ht).tolist()])
json.dump(quads,open('c/ph_q.json','w'));print(n,quads[0],quads[-1],P[:,0].min(),P[:,0].max())
