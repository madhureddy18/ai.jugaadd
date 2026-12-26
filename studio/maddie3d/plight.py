# average colours of each shot's footage, so Maddie is lit by the scene he is in
import sys,cv2,numpy as np,json
sys.path.insert(0,'/home/claude/real');k=sys.argv[1];src=open(f'/home/claude/real/{k}.py').read().replace("main('%s',D,SH,over)"%k,"pass");sys.argv=['x','none'];g={'__name__':'c'};exec(compile(src,k,'exec'),g)
a=g['a']+[g['D']];O={}
lin=lambda c:[round(float(x),4) for x in (np.asarray(c)[::-1]/255.)**2.2]
for i,s in enumerate(g['SH']):
    L=[]
    for t in np.arange(max(0,a[i]-.1),a[i+1]+.1,.1):
        im=cv2.resize(s['f'](float(min(t,g['D']-.4))),(27,48),interpolation=cv2.INTER_AREA).astype(np.float32);im=((im/255)**2.2)
        m=lambda q:[round(float(x),4) for x in q.reshape(-1,3).mean(0)[::-1]]
        L.append([round(float(t),2),m(im[:16]),m(im[16:34]),m(im[32:]),m(im[:,:9]),m(im[:,18:])])
    O[i]=L
json.dump(O,open(f'/home/claude/mad/{k}_l.json','w'));print(k,{i:O[i][len(O[i])//2] for i in O})
