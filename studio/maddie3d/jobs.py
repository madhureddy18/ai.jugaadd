import sys,importlib.util
sys.path.insert(0,'/home/claude/real')
for k in sys.argv[1:]:
    src=open(f'/home/claude/real/{k}_m.py').read();g={'__name__':'c'};exec(compile(src,k,'exec'),g);SH,D=g['SH'],g['D'];ids=list(range(len(SH)))
    if k=='plane':ids=[0,9]+list(range(1,7))
    out=[]
    for i,q in enumerate(SH):
        a=int((q['a']-q.get('d',0)/2)*30)-2 if i else -13;b=int((SH[i+1]['a']+SH[i+1]['d']/2)*30)+3 if i+1<len(SH) else int(D*30)+1
        if k=='earth' and i==7:a=580
        if k=='plane' and ids[i]==4:a=max(a,490)
        out.append(f'{k}{ids[i]}:{a}:{b}:3')
    print(','.join(out),end=',')
