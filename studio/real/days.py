import csv,json,subprocess,urllib.request
from concurrent.futures import ThreadPoolExecutor as E
import numpy as np,cv2
R=list(csv.DictReader(open('bday.csv',encoding='utf-8-sig')));D={};last=None
for r in R:
    if r['Date']:last=tuple(map(int,r['Date'].split()[0].split('/')[:2]))
    D.setdefault(last,[]).append((r['Image_File'],r['Name'],r['Year'],r['Description']))
print(len(D))
B='https://science.nasa.gov/specials/apps/what-did-hubble-see-on-your-birthday/images/'
def f(k):
    best=None
    for c in D[k][:3]:
        p='hub/day/'+c[0]
        try:
            import os
            if not os.path.exists(p):open(p,'wb').write(urllib.request.urlopen(urllib.request.Request(B+urllib.request.quote(c[0]),headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read())
            im=cv2.imread(p,cv2.IMREAD_REDUCED_COLOR_2)
            if im is None:continue
            h,w=im.shape[:2];s=min(h,w);q=cv2.resize(im[(h-s)//2:(h+s)//2,(w-s)//2:(w+s)//2],(240,240),interpolation=cv2.INTER_AREA);v=float(cv2.cvtColor(q,cv2.COLOR_BGR2HSV)[...,1].mean())*.6+float(q.mean())
            if best is None or v>best[0]:best=(v,c,q,im.shape)
        except Exception as e:pass
    return k,best
T={}
with E(10) as ex:
    for k,b in ex.map(f,sorted(D)):
        if b:T[k]=b
print('got',len(T));ks=sorted(T);np.save('hub/thumbs.npy',np.stack([T[k][2] for k in ks]));json.dump([[k,T[k][1],T[k][3][:2]] for k in ks],open('hub/days.json','w'))
