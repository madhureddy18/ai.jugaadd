# What does a small open AI model guess as the next word? Prints real probabilities.
import torch,sys
from transformers import AutoModelForCausalLM,AutoTokenizer
P=["Twinkle, twinkle, little","Twinkle twinkle little","My favourite food is","My favourite food in the world is","I love to eat","I am from Hyderabad. It is Sunday. My favourite food is","I'm from Hyderabad and it's Sunday lunch. My favourite food is","I am from Hyderabad, it is Sunday, and my favourite food is","The capital of India is","Good morning, how are","My best friend's name is","Once upon a"]
for name in sys.argv[1:]:
    tk=AutoTokenizer.from_pretrained(name);m=AutoModelForCausalLM.from_pretrained(name,torch_dtype=torch.float32).eval();print('#####',name,sum(p.numel() for p in m.parameters())//10**6,'M')
    for p in P:
        ids=tk(p,return_tensors='pt').input_ids
        with torch.no_grad():
            pr=torch.softmax(m(ids).logits[0,-1].float(),-1);top=torch.topk(pr,10);out=[]
            for q,i in zip(top.values,top.indices):   # finish the word if it is split in pieces
                s=ids.clone();w=torch.cat([s,i.view(1,1)],1);pp=float(q)
                for _ in range(3):
                    r=torch.softmax(m(w).logits[0,-1].float(),-1);v,j=torch.max(r,-1);t=tk.decode([int(j)])
                    if not t or not t[0].isalpha() or t[0]==' ':break
                    pp*=float(v);w=torch.cat([w,j.view(1,1)],1)
                out.append(f'{tk.decode(w[0,ids.shape[1]:]).strip()!r} {100*pp:.1f}%')
        print(repr(p),'->',', '.join(out),flush=True)
