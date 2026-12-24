import subprocess,json,numpy as np,re,difflib,sys,importlib.util
SR=48000;d=sys.argv[1];sp=importlib.util.spec_from_file_location('c',d+'/vo.py');c=importlib.util.module_from_spec(sp);sp.loader.exec_module(c)
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{d}/{c.RAW}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
buf=np.zeros(SR*70,np.float32);pos=0;segs=[]
for lid,a,b,g,cue in c.SEG:
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={c.TEMPO}','-f','f32le','-'],input=raw[int(a*SR):int(b*SR)].tobytes(),capture_output=True).stdout,np.float32).copy()
    f=int(.012*SR);y[:f]*=np.linspace(0,1,f);q=int(.05*SR);y[-q:]*=np.linspace(1,0,q);pos+=g;i=int(pos*SR);buf[i:i+len(y)]+=y;segs.append((lid,a,b,pos,pos+len(y)/SR,cue));pos+=len(y)/SR
D=round((pos+c.TAIL)*30)/30;print('D',D);buf=buf[:int(D*SR)];buf.tofile(d+'/v.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',d+'/v.f32','-af','highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,loudnorm=I=-15:TP=-1.5','-ar',str(SR),d+'/voice.wav'],check=True)
from faster_whisper import WhisperModel
a16=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',d+'/voice.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
s,_=WhisperModel('small.en',compute_type='int8').transcribe(a16,word_timestamps=True)
norm=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
H=[(norm(w.word),float(w.start),float(w.end)) for x in s for w in x.words];print(' '.join(f'{w}@{a:.2f}' for w,a,b in H))
W=[]
for lid,cue,t in [(s[0],s[5],t) for s,t in zip(segs,c.TXT)]:
    hl=False
    for n,tok in enumerate(t.split()):
        if tok.startswith('*'):hl=True
        e=tok.endswith('*');W.append([tok.strip('*'),None,None,hl,lid,cue,n]);hl=hl and not e
S=[norm(w[0]) for w in W]
for b in difflib.SequenceMatcher(None,S,[x[0] for x in H],autojunk=False).get_matching_blocks():
    for k in range(b.size):W[b.a+k][1],W[b.a+k][2]=H[b.b+k][1],H[b.b+k][2]
for sg in segs:
    I=[w for w in W if w[5]==sg[5]];I[0][1]=sg[3]+.02;I[-1][2]=sg[4]-.03
    for i,w in enumerate(I):
        if w[1] is None or not sg[3]-.05<=w[1]<=sg[4]:w[1]=None
    i=0
    while i<len(I):
        if I[i][1] is None:
            j=i
            while j<len(I) and I[j][1] is None:j+=1
            p=I[i-1][1]+.12;q=I[j][1] if j<len(I) else sg[4]
            for k in range(j-i):I[i+k][1]=p+(q-p)*(k+.4)/(j-i)
            print('interp',[x[0] for x in I[i:j]]);i=j
        else:i+=1
    for i,w in enumerate(I):w[2]=I[i+1][1] if i+1<len(I) else sg[4]-.03
C={s[5]:round(s[3]+.02,3) for s in segs}
for k,(cue,word) in c.CUES.items():C[k]=round(next(w[1] for w in W if w[5]==cue and norm(w[0])==word),3)
print(C)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',d+'/voice.wav','-ac','1','-ar','6000','-f','f32le','-'],capture_output=True).stdout,np.float32)
rms=np.array([np.sqrt((v[k:k+200]**2).mean()) for k in range(0,len(v)-200,200)]);rms=np.clip(rms/np.percentile(rms,97),0,1)
ids=list(dict.fromkeys(s[0] for s in segs));lr={l:(min(s[3] for s in segs if s[0]==l),max(s[4] for s in segs if s[0]==l)) for l in ids}
lines=[dict(id=l,who='maddie',t=round(lr[l][0],3),end=round(lr[l][1],3),env=[round(float(x),3) for x in rms[int(lr[l][0]*30):int(lr[l][1]*30)+2]]) for l in ids]
ch=[];ph=[]
for i,w in enumerate(W):
    ph.append(w)
    if i==len(W)-1 or W[i+1][5]!=w[5] or w[0][-1] in '.!?…,':
        n=len(ph);k=max(1,int(np.ceil(n/3)));ed=[round(n*j/k) for j in range(k+1)];ch+=[ph[ed[j]:ed[j+1]] for j in range(k)];ph=[]
chunks=[dict(s=round(q[0][1]-.04,3),w=[[x[0].rstrip('.,').replace('…',''),round(x[1],3),bool(x[3])] for x in q]) for q in ch]
for i,q in enumerate(chunks):e=ch[i][-1][2]+.35;q['e']=round(min(e,chunks[i+1]['s']) if i+1<len(chunks) else e,3)
print(' | '.join(f"{q['s']}:"+' '.join(w[0] for w in q['w']) for q in chunks))
json.dump(dict(D=D,lines=lines,cues=C,chunks=chunks),open(d+'/timing.json','w'))
