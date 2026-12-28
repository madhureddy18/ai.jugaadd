# stills.sh "s0@.1,..." cols px
node run.js show3.js stills "$1" /tmp/s2 2 2>&1 | grep -vE " ms$|favicon|404"
python3 - $2 $3 <<'P'
import cv2,glob,numpy as np,sys
c,p=int(sys.argv[1]),int(sys.argv[2]);I=[]
for f in sorted(glob.glob('/tmp/s2/*.jpg')):
    q=cv2.imread(f);a=q[:,1080:,1:2]/255.;x=q[:,:1080]+np.array([46,38,40])*(1-a);I.append(cv2.resize(x.clip(0,255).astype('uint8'),(p,p*16//9),interpolation=3))
while len(I)%c:I.append(I[0]*0)
cv2.imwrite('/tmp/a.jpg',np.vstack([np.hstack(I[i:i+c]) for i in range(0,len(I),c)]))
P
