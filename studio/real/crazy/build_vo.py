# joins the best takes, leaves air after each command, writes timing.json
import numpy as np,subprocess,json,re
SR=48000
rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
R={1:rd('t1.wav'),2:rd('t2.wav')}
# take, in, out, gap before, cue, [(word, time in take, highlighted)]
S=[(1,0,1.60,.06,'hook','This@0 edit@.18 can@.48 *hear@.88 *me@1.26'),
(1,1.95,2.42,.10,'watch','Watch@1.97'),
(1,2.66,3.10,.34,'lights','*Lights@2.70'),
(1,3.29,4.43,.95,'behind','Put@3.32 the@3.44 text@3.62 *behind@3.84 me@4.18'),
(1,4.43,5.12,1.0,'front','Now@4.44 in@4.62 *front@4.86'),
(1,5.31,6.62,.95,'inside','Now@5.44 put@5.48 it@5.68 *inside@5.78 the@6.10 *room@6.26'),
(2,8.66,8.93,1.05,'freeze','*Freeze@8.68'),
(2,9.90,10.17,1.55,'okay','Okay@9.92'),
(2,10.47,11.0,.40,'move','now@10.49 *move@10.62'),
(1,7.78,8.71,.70,'rain','Make@7.80 it@7.88 *rain@8.00'),
(1,8.71,9.79,.70,'tokyo','Make@8.72 it@8.80 *Tokyo@8.94'),
(1,9.79,10.95,.70,'space','Make@9.80 it@9.90 *space@10.10'),
(1,11.02,11.62,.95,'loud1','*Louder@11.04'),
(1,11.62,12.29,.28,'loud2','*LOUDER@11.66'),
(1,12.29,12.71,.95,'stop','Now@12.30 *stop@12.42'),
(1,12.71,13.47,1.0,'noae','No@12.72 *After@12.80 *Effects@13.04'),
(1,13.47,14.38,.10,'noapp','No@13.48 *editing@13.60 *app@13.86'),
(1,14.40,16.36,.12,'told','I@14.42 just@14.54 told@14.70 *Claude@15.08 what@15.40 I@15.64 wanted@15.76'),
(1,16.54,17.84,.22,'every','And@16.56 *every@16.66 single@16.96 thing@17.18 you@17.38 saw@17.50 is@17.72'),
(1,18.36,18.95,.30,'code','*code@18.38'),
(1,18.95,19.66,.42,'want','Want@18.96 my@19.04 *full@19.18 *setup@19.36'),
(1,20.00,20.71,.16,'comment','Comment@20.12 *CRAZY@20.28'),
(1,20.71,22.17,.06,'send',"and@20.72 I'll@21.10 send@21.22 you@21.36 the@21.50 *PDF@21.60"),
(1,22.17,22.70,.26,'follow','And@22.20 *follow@22.30'),
(1,23.06,23.66,.26,'next','Next@23.10 time@23.22'),
(1,23.66,24.27,.12,'you','*you@23.68 *talk@23.78'),
(1,24.27,24.94,.12,'edits','It@24.28 *edits@24.44')]
def low(x,t,r=.07):  # nearest quiet point to a cut
    a=int((t-r)*SR);a=max(0,a);b=min(len(x),int((t+r)*SR));w=int(.008*SR);e=[np.abs(x[i:i+w]).mean() for i in range(a,b-w,w//2)]
    return (a+int(np.argmin(e))*(w//2)+w//2)/SR if e else t
buf=np.zeros(SR*60,np.float32);pos=0;W=[];C={};L=[]
for k,a,b,g,cue,ws in S:
    x=R[k];a0=low(x,a) if a>0 else 0;b0=low(x,b) if b<len(x)/SR-.1 else b;y=x[int(a0*SR):int(b0*SR)].copy();f=int(.008*SR);q=int(.022*SR);y[:f]*=np.linspace(0,1,f);y[-q:]*=np.linspace(1,0,q)
    pos+=g;i=int(pos*SR);buf[i:i+len(y)]+=y;q=[]
    for w in ws.split():
        w,t=w.split('@');q.append([w.strip('*'),round(max(pos+.01,pos+float(t)-a0),3),w[0]=='*'])
    C[cue]=q[0][1];end=pos+len(y)/SR;L.append(dict(id=cue,who='maddie',t=round(pos,3),end=round(end,3)));W.append(q);pos=end
D=round((pos+.42)*30)/30;buf=buf[:int(D*SR)];buf.tofile('v.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','v.f32','-af','highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.2:g=3,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=3,loudnorm=I=-15:TP=-1.5','-ar',str(SR),'voice.wav'],check=True)
v=rd('voice.wav')[::8];r=np.array([np.sqrt((v[k:k+200]**2).mean()) for k in range(0,len(v)-200,200)]);r=np.clip(r/np.percentile(r[r>.02],95),0,1)
for l in L:l['env']=[round(float(x),3) for x in r[int(l['t']*30):int(l['end']*30)+2]]
for k,(c,w) in dict(k_hear=('hook','hear'),k_beh=('behind','behind'),k_front=('front','front'),k_in=('inside','inside'),k_room=('inside','room'),k_move=('move','move'),k_rain=('rain','rain'),k_tok=('tokyo','Tokyo'),k_spa=('space','space'),k_stop=('stop','stop'),k_cl=('told','Claude'),k_crazy=('comment','CRAZY'),k_pdf=('send','PDF'),k_talk=('you','talk'),k_edits=('edits','edits')).items():C[k]=next(x[1] for q,l in zip(W,L) if l['id']==c for x in q if x[0]==w)
for l in L:C['e_'+l['id']]=l['end']
json.dump(dict(D=D,lines=L,cues=C,chunks=[dict(s=q[0][1],e=l['end'],w=q) for q,l in zip(W,L)],env=[round(float(x),3) for x in r]),open('timing.json','w'))
print('D',D);print({k:v for k,v in C.items() if not k.startswith('e_')})
