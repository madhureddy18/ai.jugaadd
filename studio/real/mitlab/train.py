# MIT 6.S191 Lab 1 Part 2 (PyTorch), TODOs filled in, default settings, on CPU. (c) MIT Introduction to Deep Learning, introtodeeplearning.com
import re,os,time,json,numpy as np,torch,torch.nn as nn
torch.set_num_threads(2);torch.manual_seed(7);np.random.seed(7)
text=open('repo/mitdeeplearning/data/irish.abc').read()
import regex
songs=[s[1] for s in regex.findall("(^|\n\n)(.*?)\n\n",text,overlapped=True,flags=regex.DOTALL)]
J="\n\n".join(songs);vocab=sorted(set(J));c2i={u:i for i,u in enumerate(vocab)};i2c=np.array(vocab);V=np.array([c2i[c] for c in J])
class LSTMModel(nn.Module):
    def __init__(s,v,e,h):super().__init__();s.hidden_size=h;s.embedding=nn.Embedding(v,e);s.lstm=nn.LSTM(e,h,batch_first=True);s.fc=nn.Linear(h,v)
    def forward(s,x,state=None,return_state=False):o,state=s.lstm(s.embedding(x),state);o=s.fc(o);return (o,state) if return_state else o
def gen(m,start='X',n=1000,seed=0):
    m.eval();g=torch.Generator().manual_seed(seed);x=torch.tensor([[c2i[c] for c in start]]);st=None;o=[]
    with torch.no_grad():
        for i in range(n):p,st=m(x,st,True);k=torch.multinomial(torch.softmax(p[0,-1:],-1),1,generator=g);x=k.view(1,1);o.append(str(i2c[k.item()]))
    return start+''.join(o)
if __name__=='__main__':
    print(len(songs),'songs',len(vocab),'chars',len(V));m=LSTMModel(len(vocab),256,1024);opt=torch.optim.Adam(m.parameters(),lr=5e-3);ce=nn.CrossEntropyLoss();H=[];S={};t0=time.time()
    for it in range(3001):
        if it in(0,10,50,100,200,400,800,1500,2200,3000):S[it]=[gen(m,'X',700,k) for k in range(2)];json.dump(S,open('samples.json','w'));torch.save(m.state_dict(),f'ck_{it}.pt');print(it,round(time.time()-t0),H[-1:] and round(H[-1],3),flush=True)
        if it==3000:break
        idx=np.random.choice(len(V)-1-100,8);x=torch.tensor(np.stack([V[i:i+100] for i in idx]));y=torch.tensor(np.stack([V[i+1:i+101] for i in idx]))
        m.train();opt.zero_grad();l=ce(m(x).reshape(-1,len(vocab)),y.reshape(-1));l.backward();opt.step();H.append(l.item())
        if it%100==0:json.dump(H,open('loss.json','w'))
    json.dump(H,open('loss.json','w'));print('DONE',round(time.time()-t0))
