import subprocess,json,numpy as np,re,difflib
SR=48000;BPM=118;HB=60/BPM/2;TEMPO=1.05;LEAD=0.0
raw=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','raw2.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
# (line id, raw start, raw end)
SEG=[('hook',0,.40),('hook',.62,1.30),('hook',1.58,2.24),('hook',2.32,3.36),('hook',3.76,6.90),('hook',7.36,9.52),('stop',9.86,10.70),('stop',10.94,13.34),('google',13.88,15.52),('google',15.76,16.70),
('openai',17.18,20.26),('openai',20.52,22.52),('claude',23.12,24.68),('claude',24.94,25.92),('claude',26.14,27.16),('ibm',27.52,29.16),('ibm',29.52,30.36),('ibm',30.72,33.08),('total',33.54,34.40),('total',34.42,35.70),('total',35.98,36.86),('monday',37.26,38.06),('monday',38.44,39.92),('cta',40.36,41.64),('cta',41.92,43.12),('cta',43.40,44.76),('cta',45.06,46.20),('follow',46.52,48.30)]
script=dict(hook="*Google!* *OpenAI!* *Anthropic!* And *IBM!* They're all giving out official AI badges… *for free.* And you can get *all four* in *one weekend.*",stop="So please… *stop paying* for random AI certificates.",google="Google's takes *forty-five minutes.* That's *one lunch break.*",openai="OpenAI's takes *seventy minutes,* then twenty questions. Score *eighty percent…* and the badge is *yours.*",claude="Anthropic's Claude course? *Two and a half hours.* *Zero coding* needed.",ibm="And IBM's is the *big one.* *Ten hours.* But recruiters can *verify it* with *one click.*",total="Add it all up… about *fifteen hours.* That's *one weekend.*",monday="And on Monday morning… your LinkedIn looks like *this!*",cta="So *save this* for Saturday. And comment *BADGE,* or *send this reel* to my DMs. I'll send you *all four links.*",follow="And *follow* for more *free AI courses.*")
D=0;buf=np.zeros(SR*60,np.float32);pos=0.254;segs=[];prev=None
for n,(lid,a,b) in enumerate(SEG):
    x=raw[int(a*SR):int(b*SR)].tobytes()
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={TEMPO}','-f','f32le','-'],input=x,capture_output=True).stdout,np.float32).copy()
    f=int(.012*SR);y[:f]*=np.linspace(0,1,f);g=int(.05*SR);y[-g:]*=np.linspace(1,0,g)
    if n: 
        mn=pos+(.05 if lid==prev else .1); pos=np.ceil(mn/HB-1e-6)*HB
    i=int(pos*SR);buf[i:i+len(y)]+=y;segs.append((lid,a,b,pos,pos+len(y)/SR));pos+=len(y)/SR;prev=lid
end=pos;print('voice end',round(end,2));dur=end+1.6
buf=buf[:int(dur*SR)]
buf.tofile('v.f32');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','v.f32','-af','highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,loudnorm=I=-15:TP=-1.5','-ar',str(SR),'voice.wav'],check=True)
from faster_whisper import WhisperModel
a16=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel('small.en',compute_type='int8');s,_=m.transcribe(a16,word_timestamps=True,initial_prompt="Google! OpenAI! Anthropic! IBM! Claude, LinkedIn, BADGE.")
H=[(re.sub(r'[^a-z0-9%]','',w.word.lower()),float(w.start),float(w.end)) for x in s for w in x.words];print(' '.join(f'{w}@{a:.2f}' for w,a,b in H))
W=[]
for lid,t in script.items():
    hl=False
    for tok in t.split():
        if tok.startswith('*'): hl=True
        e=tok.endswith('*'); W.append([tok.strip('*'),None,None,hl,lid]); hl=hl and not e
norm=lambda w:re.sub(r'[^a-z0-9%]','',w.lower())
num={'fortyfive':'45','seventy':'70','twenty':'20','ten':'10','fifteen':'15','eighty':'80%'}
S=[num.get(norm(w[0]),norm(w[0])) for w in W]
for t,i,j,n in difflib.SequenceMatcher(None,S,[x[0] for x in H],autojunk=False).get_matching_blocks() and [(0,b.a,b.b,b.size) for b in difflib.SequenceMatcher(None,S,[x[0] for x in H],autojunk=False).get_matching_blocks()]:
    for k in range(n): W[i+k][1],W[i+k][2]=H[j+k][1],H[j+k][2]
lr={l:(min(s[3] for s in segs if s[0]==l),max(s[4] for s in segs if s[0]==l)) for l in script}
for i,w in enumerate(W):
    if w[1] is None:
        j=i
        while j<len(W) and W[j][1] is None:j+=1
        p=W[i-1][2] if i and W[i-1][4]==w[4] else lr[w[4]][0]; q=W[j][1] if j<len(W) and W[j][4]==w[4] else lr[w[4]][1]
        n=j-i
        for k in range(n): W[i+k][1]=p+(q-p)*k/n;W[i+k][2]=p+(q-p)*(k+1)/n
        print('interp',w[0],round(p,2),round(q,2))
# snap segment-initial words to real cut points
for s in segs:
    c=min((w for w in W if w[4]==s[0]),key=lambda w:abs(w[1]-s[3]))
    if abs(c[1]-s[3])<.5:c[1]=s[3]+.02
def cue(l,word,nth=0): return [w for w in W if w[4]==l and norm(w[0])==word][nth][1]
C={'h_google':cue('hook','google')+.1,'h_openai':cue('hook','openai')+.1,'h_anthropic':cue('hook','anthropic')+.1,'h_ibm':cue('hook','ibm')+.05,'free':cue('hook','free'),'all':cue('hook','and',1),'weekend':cue('hook','one'),'stopw':cue('stop','stop'),
'google2':lr['google'][0]+.1,'openai2':lr['openai'][0]+.1,'anthropic2':lr['claude'][0]+.1,'ibm2':lr['ibm'][0]+.1,'fortyfive':cue('google','fortyfive'),'lunch':cue('google','thats'),'seventy':cue('openai','seventy'),'twenty':cue('openai','twenty'),'score':cue('openai','score'),'eighty':cue('openai','eighty'),'twoandhalf':cue('claude','two'),'zero':cue('claude','zero'),'ten':cue('ibm','ten'),'recruiters':cue('ibm','recruiters'),'click':cue('ibm','one',1),
'fifteen':cue('total','fifteen'),'oneweekend':cue('total','one'),'looks':cue('monday','your'),'this':cue('monday','this'),'save':cue('cta','save'),'saturday':cue('cta','saturday'),'comment':cue('cta','comment'),'badge':cue('cta','badge'),'send':cue('cta','send'),'links':cue('cta','all'),'followw':cue('follow','follow')}
C={k:round(float(v),3) for k,v in C.items()};print(C)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar','6000','-f','f32le','-'],capture_output=True).stdout,np.float32)
rms=np.array([np.sqrt((v[k:k+200]**2).mean()) for k in range(0,len(v)-200,200)]);rms=np.clip(rms/(np.percentile(rms,97)),0,1)
lines=[dict(id=l,who='maddie',t=round(lr[l][0],3),end=round(lr[l][1],3),env=[round(float(x),3) for x in rms[int(lr[l][0]*30):int(lr[l][1]*30)+2]]) for l in script]
ch=[];ph=[]
for i,w in enumerate(W):
    ph.append(w)
    if i==len(W)-1 or W[i+1][4]!=w[4] or w[0][-1] in '.!?…,':
        n=len(ph);k=max(1,int(np.ceil(n/3)))
        ed=[round(n*j/k) for j in range(k+1)]
        ch+=[ph[ed[j]:ed[j+1]] for j in range(k)];ph=[]
chunks=[dict(s=round(c[0][1]-.04,3),w=[[x[0].rstrip('.,').replace('…',''),round(x[1],3),bool(x[3])] for x in c]) for c in ch]
for i,c in enumerate(chunks): e=ch[i][-1][2]+.35;c['e']=round(min(e,chunks[i+1]['s']) if i+1<len(chunks) else e,3)
print(' | '.join(' '.join(w[0] for w in c['w']) for c in chunks))
json.dump(dict(D=round(dur,3),lines=lines,cues=C,chunks=chunks),open('timing.json','w'))
