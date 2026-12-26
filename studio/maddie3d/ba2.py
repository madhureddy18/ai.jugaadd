import cv2,numpy as np,sys
sys.path.insert(0,'/home/claude/real')
from ed import *
bg=cam(grade(clip('hook').at(4),con=.6,gam=1.02,sat=1.2,blk=.085),1.0)
def comp(i,y0,h):
    im=cv2.imread(f'/tmp/m1/{i:02d}.jpg');P=im[:,:W];a=im[:,W:,1:2].astype(np.float32)/255;return (bg*(1-a)+P).clip(0,255).astype(np.uint8)[y0:y0+h]
cv2.imwrite('/home/claude/out/smooth-maddie-test.jpg',np.hstack([comp(0,300,1560),np.full((1560,20,3),(20,16,14),np.uint8),comp(2,282,1560)]),[1,93])
