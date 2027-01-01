import json,numpy as np,re,abcp,regex
from synth import *
S0=json.load(open('samples.json'))['0'][0];R3=json.load(open('cand_3000.json'));R4=json.load(open('cand_400.json'))
A=next(r[6] for r in R3 if r[3]=='Genty Maidsoom');B=next(r[6] for r in R4 if r[3]=='Misic in the Sorna')
t=open('repo/mitdeeplearning/data/irish.abc').read();SG=[s[1] for s in regex.findall("(^|\n\n)(.*?)\n\n",t,overlapped=True,flags=regex.DOTALL)]
C=[','+','.join(str(n[2]) for n in abcp.parse(s)[1])+',' for s in SG];mel=[n[2] for n in abcp.parse(A)[1]];b=0
for i in range(len(mel)):
    while i+b+1<=len(mel) and any(','+','.join(map(str,mel[i:i+b+1]))+',' in c for c in C):b+=1
print('notes',len(mel),'longest shared run',b,'title in corpus',any('Genty' in s for s in SG))
ev={}
# first try: the letters A-G it typed, in order
rg=np.random.default_rng(5);ST=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11);E=[];tt=0
for i,c in enumerate(S0):
    if c in 'ABCDEFGabcdefg':
        d=float(rg.choice([.07,.11,.2,.27]));E.append([tt,d,60+ST[c.upper()]+12*c.islower(),i]);tt+=d
        if tt>1.9:break
ev['first']=E
q=.148;h,N,_=abcp.parse(B);ev['mid']=[[n[0]*q,n[1]*q,n[2],n[3],n[4]] for n in N if n[0]*q<2.3]
q=.1385;h,N,bars=abcp.parse(A);SW=.07
ev['final']=[[ (n[0]+(SW*2 if int(round(n[0]))%2 and abs(n[0]-round(n[0]))<.01 else 0))*q,n[1]*q,n[2],n[3],n[4]] for n in N]
json.dump(dict(ev=ev,first=S0,mid=B,final=A,q=q,bars=bars),open('/home/claude/real/song/tunes.json','w'));print(len(ev['first']),len(ev['mid']),len(ev['final']),ev['final'][-1][0],bars[:20])
def render(E,T,inst,g=1.,rel=.12):
    b=np.zeros((2,int(T*SR)))
    for e in E:put(b,e[0],note(inst,e[2],e[1],rel),g*(1+.0*e[0]),0)
    return b
import scipy.io.wavfile as wf
def sv(n,x):x=x/np.abs(x).max()*.8;wf.write(f'/home/claude/real/song/{n}.wav',SR,(x.T*32767).astype(np.int16))
sv('m_first',verb(render(ev['first'],3,'piano',rel=.3),.10));sv('m_mid',verb(render(ev['mid'],3.4,'piano',rel=.35),.14))
# final: melody is the AI's. Guitar, bass and drum are ours.
T=22.5;L=np.zeros((2,int(T*SR)));r=np.random.default_rng(1)
for e in ev['final']:
    if e[0]>T-1:break
    sc=1.15 if abs((e[0]/q)%4)<.3 else .92;y=note('violin',e[2],e[1]*.96,.07,.010);y2=note('violin',e[2],e[1]*.96,.07,.014)*1.;put(L,e[0],y,.62*sc,-.12);put(L,e[0]+.011,np.interp(np.arange(len(y2))*1.0016,np.arange(len(y2)),y2),.30*sc,.35);put(L,e[0],note('flute',e[2]+ (0),e[1]*.9,.06,.02),.16*sc,-.4)
CH={'Am':(45,[57,60,64,69],{9,0,4}),'G':(43,[55,59,62,67],{7,11,2}),'Em':(40,[55,59,64,67],{4,7,11}),'D':(50,[57,62,66,69],{2,6,9}),'C':(48,[55,60,64,67],{0,4,7})}
gt=np.zeros_like(L);nb=int(T/(8*q));prev=None;names=[]
for k in range(nb):
    for hf in(0,1):
        w={}
        for e in ev['final']:
            x=e[0]/q-k*8-hf*4
            if -.2<x<3.9:w[e[2]%12]=w.get(e[2]%12,0)+e[1]*(1.6 if x<.5 else 1)
        c=max(CH,key=lambda c:sum(v for p,v in w.items() if p in CH[c][2])+(.06 if c==prev else 0)+(.10 if c=='Am' else 0));prev=c if k or hf else 'Am';c='Am' if k==0 and hf==0 else c;names.append(c);t0=(k*8+hf*4)*q;ba,vo,_=CH[c]
        put(gt,t0,note('guitar-acoustic',ba,q*3.6,.2),.55);put(gt,t0,note('guitar-acoustic',ba-12 if ba>=45 else ba,q*3.6,.2),.30)
        for s,(o,g) in enumerate(((1,.16),(2,.30),(3,.20))):
            for j,v in enumerate(vo if s!=1 else vo[::-1]):put(gt,t0+o*q+j*.006,note('guitar-acoustic',v,q*.9,.10),g*.8,(j-1.5)*.25)
print(names[:16]);dr=np.zeros_like(L)
def bod(f=78,d=.22):n=int(d*SR);x=np.arange(n)/SR;return np.sin(2*np.pi*(f*x+18*(1-np.exp(-x*40))/40*1.0))*np.exp(-x*16)+.10*r.normal(0,1,n)*np.exp(-x*90)
for i in range(int(T/q)):
    t0=(i+(SW*2 if i%2 else 0))*q;g={0:1.,4:.75,3:.35,6:.45,7:.30,2:.25}.get(i%8,.14);put(dr,t0,bod(70 if i%4==0 else 118),g*.42,.1)
M=verb(L,.16)+gt*.75+dr;k=int(1.2*SR);M[:,-k:]*=np.linspace(1,0,k);sv('m_final',M);sv('m_lead',verb(L,.16))
