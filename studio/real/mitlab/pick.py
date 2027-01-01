import json,torch,regex,sys,collections
from train import *
import abcp
def longest(mel,C):   # longest run of pitches also found in any training tune
    b=0
    for i in range(len(mel)):
        j=i+b+1
        while j<=len(mel) and any(tuple(mel[i:j])==() or sub in c for c in C for sub in [','.join(map(str,mel[i:j]))+',']):b=j-i;j+=1
    return b
C=[','.join(str(n[2]) for n in abcp.parse(s)[1])+',' for s in songs]
out=[]
for ck,N in((3000,14),(400,8)):
    m=LSTMModel(len(vocab),256,1024);m.load_state_dict(torch.load(f'ck_{ck}.pt'));R=[]
    for sd in range(N):
        t=gen(m,'X',1500,100+sd)
        for s in t.split('\n\n'):
            if not s.startswith('X') or 'K:' not in s:continue
            try:h,n,b=abcp.parse(s)
            except Exception as e:continue
            if len(n)<50:continue
            M=h.get('M','');L={'C':8,'C|':8,'4/4':8,'6/8':6,'9/8':9,'3/4':6,'2/4':4,'12/8':12,'2/2':8}.get(M)
            if not L or h.get('L')!='1/8':continue
            good=sum(abs(x-L)<.01 for x in b[1:-1])/max(1,len(b)-2);mel=[x[2] for x in n];R.append((round(good,2),longest(mel[:80],C),len(n),h.get('T'),M,h.get('K'),s))
    R.sort(key=lambda r:-r[0]+r[1]*.01);print('CK',ck,len(R))
    for r in R[:9]:print(r[:6])
    json.dump(R,open(f'cand_{ck}.json','w'))
    if ck==3000:
        for r in R[:5]:print(r[6]);print()
