import json,re,sys,numpy as np,cmudict
D=cmudict.dict();VM=dict(AA='aa_02',AE='aa_ah_ax_01',AH='aa_ah_ax_01',AO='ao_03',AW='aw_09',AY='ay_11',EH='ey_eh_uh_04',EY='ey_eh_uh_04',UH='ey_eh_uh_04',ER='er_05',IH='y_iy_ih_ix_06',IY='y_iy_ih_ix_06',Y='y_iy_ih_ix_06',OW='ow_08',OY='oy_10',UW='w_uw_07',W='w_uw_07',HH='h_12',R='r_13',L='l_14',S='s_z_15',Z='s_z_15',SH='sh_ch_jh_zh_16',CH='sh_ch_jh_zh_16',JH='sh_ch_jh_zh_16',ZH='sh_ch_jh_zh_16',TH='th_dh_17',DH='th_dh_17',F='f_v_18',V='f_v_18',D='d_t_n_19',T='d_t_n_19',N='d_t_n_19',K='k_g_ng_20',G='k_g_ng_20',NG='k_g_ng_20',P='p_b_m_21',B='p_b_m_21',M='p_b_m_21')
VOW={'AA','AE','AH','AO','AW','AY','EH','EY','UH','ER','IH','IY','OW','OY','UW'}
import sys
SAY={'lakh':'lack','litres':'leaders','inverter':'in hurt her','360':'three hundred and sixty','96%':'ninety six percent','83%':'eighty three percent','84':'eighty four','2027':'twenty twenty seven','19th':'nineteenth','FUTURE':'future','SAFE':'safe','one-page':'one page','$75,000':'seventy five thousand','$100,000':'a hundred thousand','27':'twenty seven','20':'twenty','17':'seventeen','Oscar-nominated':'oscar nominated','ChatGPT':'chat g p t','AI':'a i','PROOF':'proof','NVIDIA':'en video','coders':'code is','SCHOOL':'school','MOTION':'motion','WATCH':'watch',"Claude's":'claudes'}
for k in(sys.argv[1:] or('earth','month','plane')):
    T=json.load(open(f'/home/claude/real/{k}/timing.json'));W=[w for c in T['chunks'] for w in c['w']];env=np.zeros(int(T['D']*30)+40)
    for l in T['lines']:
        i=int(l['t']*30);e=np.array(l['env']);env[i:i+len(e)]=np.maximum(env[i:i+len(e)],e[:len(env)-i])
    out=[]
    for i,w in enumerate(W):
        s=w[1];n=W[i+1][1] if i+1<len(W) else T['D'];e=min(n,s+.9)
        # stop when the voice stops
        a=int(s*30)+2;b=int(e*30)
        for q in range(a,max(a,b)):
            if env[q:q+3].max()<.10:e=q/30+.03;break
        ph=[[]]
        for x in SAY.get(w[0],w[0]).lower().split():
            x=re.sub(r"[^a-z']",'',x);q=[['EY1']] if x=='a' and w[0]=='AI' else D.get(x) or D.get(x.replace("'",''))
            if x=='claudes':q=[['K','L','AO1','D','Z']]
            if not q:print('??',x);q=[['AH0']]
            ph[0]+=q[0]
        ph=[re.sub(r'\d','',p) for p in ph[0]];ws=np.array([1.7 if p in VOW else .85 for p in ph]);ed=s+np.concatenate([[0],np.cumsum(ws)/ws.sum()])*(e-s)
        for p,u,v in zip(ph,ed,ed[1:]):out.append([VM[p],round(float(u),3),round(float(v),3)])
    hl=[[w[1],1 if w[2] else 0] for w in W]
    json.dump(dict(v=out,env=[round(float(x),3) for x in env],hl=hl,cues=T['cues'],D=T['D']),open(f'{k}.json','w'));print(k,len(out))
