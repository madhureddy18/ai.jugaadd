import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',compute_type='int8')
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    s,_=m.transcribe(a,word_timestamps=True);print('\n##',f,round(len(a)/16000,2));print(' '.join(f'{w.word.strip()}@{w.start:.2f}-{w.end:.2f}' for x in s for w in x.words))
    e=np.array([np.sqrt((a[k:k+160]**2).mean()) for k in range(0,len(a)-160,160)]);q=e<max(.006,np.percentile(e,95)*.04);i=0;o=[]
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=11:o.append(f'{i/100:.2f}-{j/100:.2f}')
            i=j
        else:i+=1
    print('sil',' '.join(o))
