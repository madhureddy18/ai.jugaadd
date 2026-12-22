import subprocess,json,numpy as np,re,difflib
SR=48000;TEMPO=1.04
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','raw1.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
# line, raw start, raw end, target start (abs) or gap after the previous piece (neg = gap)
SEG=[('hook',0,.62,.10),('hook',1.05,1.96,1.22),('hook',2.50,3.76,2.72),('again',4.36,5.30,-.30),('again',5.78,6.50,-.22),('people',7.16,8.60,-.62),('people',9.02,10.02,-.22),('people',10.28,11.55,-.42),
('you',12.14,12.80,-.95),('you',13.16,14.10,-.16),('wait',14.90,15.52,-.42),('wait',16.12,16.95,-.16),('wait',17.60,18.08,-.24),('wait',18.68,19.36,-.42),('wait',19.70,20.14,-.24),('give',20.78,22.40,-.75),
('jobs',22.84,23.72,-.42),('jobs',24.04,24.88,-.18),('jobs',25.36,26.32,-.16),('jobs',26.62,28.00,-.16),('jobs',28.56,29.50,-.10),('say',30.14,31.00,-.38),('say',31.26,32.22,-.12),
('cta',32.90,33.66,-1.05),('cta',34.12,35.10,-.12),('cta',35.40,36.72,-.16),('cta',37.34,37.62,-.18),('follow',37.92,38.80,-.75),('follow',38.80,39.98,-.10)]
script=dict(hook="Watch this. *Four tyres…* *one point eight* seconds!",again="Now watch it again… *slowly.*",people="More than *twenty people.* *One job each.* All at the *same time.*",you="Now here's *you…* using AI.",wait="One chat. One task. *Wait.* Next task. *Wait.*",give="So give your AI a *pit crew!*",jobs="One *researches.* One *writes.* One *designs.* One *checks* for mistakes. And one *fixes* them.",say="You say it *once…* and they *all go together!*",cta="Comment *CREW,* or send me this reel, and I'll send you the *whole team.* *Free!*",follow="And *follow…* before the next lap.")
buf=np.zeros(SR*60,np.float32);pos=0;segs=[]
for lid,a,b,g in SEG:
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={TEMPO}','-f','f32le','-'],input=raw[int(a*SR):int(b*SR)].tobytes(),capture_output=True).stdout,np.float32).copy()
    f=int(.012*SR);y[:f]*=np.linspace(0,1,f);q=int(.05*SR);y[-q:]*=np.linspace(1,0,q)
    pos=max(pos,g) if g>0 else pos-g
    i=int(pos*SR);buf[i:i+len(y)]+=y;segs.append((lid,a,b,pos,pos+len(y)/SR));pos+=len(y)/SR
D=round((pos+.62)*30)/30;print('D',D);buf=buf[:int(D*SR)]
buf.tofile('v.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','v.f32','-af','highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,loudnorm=I=-15:TP=-1.5','-ar',str(SR),'voice.wav'],check=True)
from faster_whisper import WhisperModel
a16=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
s,_=WhisperModel('small.en',compute_type='int8').transcribe(a16,word_timestamps=True)
norm=lambda w:re.sub(r'[^a-z0-9%.]','',w.lower()).strip('.')
H=[(norm(w.word),float(w.start),float(w.end)) for x in s for w in x.words];print(' '.join(f'{w}@{a:.2f}' for w,a,b in H))
W=[]
for lid,t in script.items():
    hl=False
    for tok in t.split():
        if tok.startswith('*'): hl=True
        e=tok.endswith('*');W.append([tok.strip('*'),None,None,hl,lid]);hl=hl and not e
num={'twenty':'20','tyres':'tires'}
S=[num.get(norm(w[0]),norm(w[0])) for w in W]
for b in difflib.SequenceMatcher(None,S,[x[0] for x in H],autojunk=False).get_matching_blocks():
    for k in range(b.size): W[b.a+k][1],W[b.a+k][2]=H[b.b+k][1],H[b.b+k][2]
lr={l:(min(s[3] for s in segs if s[0]==l),max(s[4] for s in segs if s[0]==l)) for l in script}
for i,w in enumerate(W):
    if w[1] is None:
        j=i
        while j<len(W) and W[j][1] is None:j+=1
        p=W[i-1][2] if i and W[i-1][4]==w[4] else lr[w[4]][0];q=W[j][1] if j<len(W) and W[j][4]==w[4] else lr[w[4]][1];n=j-i
        for k in range(n): W[i+k][1]=p+(q-p)*k/n;W[i+k][2]=p+(q-p)*(k+1)/n
        print('interp',w[0],round(p,2),round(q,2))
def at(k): return segs[k][3]+.02
idx={0:0,2:1,4:2,8:3,12:4}   # first word of a segment snaps to its real cut
first=[];cnt={}
SW=["Watch","Four","one","Now","slowly.","More","One","All","Now","using","One","One","Wait.","Next","Wait.","So","One","One","One","One","And","You","and","Comment","or","and","Free!","And","before"]
k=0
for i,w in enumerate(W):
    if k<len(SW) and norm(w[0])==norm(SW[k]): 
        w[1]=at(k);
        if w[2]<w[1]:w[2]=w[1]+.2
        k+=1
print('snapped',k,len(SW))
C=dict(stop=.85,again=at(3),slowly=at(4),more=at(5),people=[w for w in W if norm(w[0])=='people'][0][1],onejob=at(6),allsame=at(7),here=at(8),using=at(9),onechat=at(10),onetask=at(11),wait1=at(12),next=at(13),wait2=at(14),give=at(15),crew=[w for w in W if w[4]=='give' and norm(w[0])=='pit'][0][1],r=at(16),w=at(17),d=at(18),ch=at(19),fx=at(20),say=at(21),together=at(22),comment=at(23),crewkw=[w for w in W if w[4]=='cta' and norm(w[0])=='crew'][0][1],send=at(24),whole=at(25),free=at(26),follow=at(27),before=at(28))
C={a:round(float(b),3) for a,b in C.items()};print(C)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar','6000','-f','f32le','-'],capture_output=True).stdout,np.float32)
rms=np.array([np.sqrt((v[k:k+200]**2).mean()) for k in range(0,len(v)-200,200)]);rms=np.clip(rms/np.percentile(rms,97),0,1)
lines=[dict(id=l,who='maddie',t=round(lr[l][0],3),end=round(lr[l][1],3),env=[round(float(x),3) for x in rms[int(lr[l][0]*30):int(lr[l][1]*30)+2]]) for l in script]
ch=[];ph=[]
for i,w in enumerate(W):
    ph.append(w)
    if i==len(W)-1 or W[i+1][4]!=w[4] or w[0][-1] in '.!?…,':
        n=len(ph);k=max(1,int(np.ceil(n/3)));ed=[round(n*j/k) for j in range(k+1)];ch+=[ph[ed[j]:ed[j+1]] for j in range(k)];ph=[]
chunks=[dict(s=round(c[0][1]-.04,3),w=[[x[0].rstrip('.,').replace('…',''),round(x[1],3),bool(x[3])] for x in c]) for c in ch]
for i,c in enumerate(chunks): e=ch[i][-1][2]+.35;c['e']=round(min(e,chunks[i+1]['s']) if i+1<len(chunks) else e,3)
print(' | '.join(f"{c['s']}:"+' '.join(w[0] for w in c['w']) for c in chunks))
json.dump(dict(D=D,lines=lines,cues=C,chunks=chunks),open('timing.json','w'))
