import json,urllib.request,math,time
from concurrent.futures import ThreadPoolExecutor as E
pts=[]
def g(a,b,c,d,s=6):
    y=a
    while y<=b:
        x=c;k=s/max(.35,math.cos(math.radians(y)))
        while x<=d:pts.append((y,x));x+=k
        y+=s
g(36,58,-10,32);g(26,49,-124,-68);g(8,32,68,92);g(20,42,102,142);g(-8,18,96,122);g(20,32,42,60);g(-38,-22,140,154);g(-32,0,-60,-38,9);g(14,24,-106,-66,7);g(-34,6,20,40,12);g(48,62,-60,-14,8);g(40,60,34,62,10)
print(len(pts));P={}
def f(p):
    for i in range(3):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(f'https://api.adsb.lol/v2/point/{p[0]:.2f}/{p[1]:.2f}/250',headers={'User-Agent':'maddiee-reel'}),timeout=20));return d.get('ac',[])
        except Exception as e:time.sleep(1.5)
    return None
bad=0
with E(4) as ex:
    for r in ex.map(f,pts):
        if r is None:bad+=1;continue
        for a in r:
            if a.get('lat') is not None and a.get('alt_baro')!='ground':P[a['hex']]=[a['lat'],a['lon'],a.get('alt_baro'),a.get('gs') or 0,a.get('track') or 0,(a.get('flight')or'').strip(),a.get('t')]
print('planes',len(P),'bad',bad);json.dump({'t':time.time(),'p':list(P.values())},open('planes.json','w'))
