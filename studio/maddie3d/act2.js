import*as T from'three';import{V,Q}from'./rig2.js';
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k,ez=x=>x*x*x*(x*(x*6-15)+10),eo=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const s=1.15,y=x-1;return x<=0?0:1+(s+1)*y*y*y+s*y*y};
export const N=(t,s)=>Math.sin(t*1.31+s*7.7)*.5+Math.sin(t*2.17+s*3.1)*.3+Math.sin(t*3.7+s*5.3)*.2;
// ---- arm library, written for his LEFT arm; mirrored for the right. targets are relative to the upper chest
const R=[.25,.3,.36,.42,.48],OPEN=[.05,.06,.08,.1,.14],IDX=[1.05,.0,1.25,1.35,1.4],FIST=[.75,1.25,1.3,1.35,1.35];
export const ARM={
 down:{t:[2.75,-3.7,1.0],pole:[.7,-.6,-1],dir:[.04,-1,.16],palm:[-1,0,.05],f:R},
 float:{t:[3.6,-2.0,2.1],pole:[1,-.8,-.7],dir:[.42,-.45,.8],palm:[-.5,-.8,-.1],f:[.2,.22,.3,.38,.46]},
 open:{t:[3.0,-1.5,3.0],pole:[1,-1.2,-.5],dir:[.55,.22,.85],palm:[-.15,1,.15],f:[.1,.12,.2,.28,.34],sp:.5},
 openHi:{t:[3.6,-.3,2.6],pole:[1,-1.2,-.4],dir:[.7,.35,.6],palm:[-.1,.8,.55],f:[.08,.1,.16,.22,.28],sp:.7},
 up:{t:[2.8,1.7,2.5],pole:[1,-1,-.2],dir:[-.02,1,.12],palm:[-.15,-.1,1],f:IDX},
 upHi:{t:[2.0,3.2,2.2],pole:[1,-.4,-.2],dir:[-.05,1,.1],palm:[0,-.1,1],f:IDX},
 wag:{t:[2.3,.7,3.2],pole:[1,-1,-.2],dir:[0,1,.15],palm:[-.1,-.1,1],f:IDX},
 side:{t:[4.7,.6,1.5],pole:[.4,-1,-.4],dir:[1,.18,.15],palm:[.05,-.35,1],f:IDX},
 sideUp:{t:[4.1,2.4,1.6],pole:[.6,-1,-.3],dir:[.75,.75,.15],palm:[-.2,.1,1],f:IDX},
 cam:{t:[1.9,.5,4.2],pole:[1,-1,-.3],dir:[-.16,.16,1],palm:[-1,-.12,-.1],f:[.35,.0,1.25,1.35,1.4]},
 dn:{t:[3.0,-1.9,3.0],pole:[1,-.3,-.4],dir:[.05,-1,.5],palm:[-.2,-.5,-1],f:IDX},
 wide:{t:[4.9,.5,1.4],pole:[.3,-1,-.6],dir:[1,.25,.25],palm:[-.15,.6,.75],f:OPEN,sp:1},
 wideUp:{t:[4.2,2.7,1.2],pole:[.6,-1,-.4],dir:[.65,.8,.1],palm:[-.4,.2,1],f:OPEN,sp:1},
 wave:{t:[3.5,2.3,1.9],pole:[1,-1,-.2],dir:[.12,1,.12],palm:[-.1,-.1,1],f:OPEN,sp:.9},
 thumb:{t:[2.3,-.2,3.6],pole:[1,-1,-.3],dir:[-.85,.1,.5],palm:[-.5,-.1,-.9],f:[-.5,1.3,1.35,1.35,1.35],th:.5},
 fist:{t:[2.5,.2,3.0],pole:[1,-1.2,-.3],dir:[-.1,1,.2],palm:[-.4,-.1,-.9],f:FIST},
 brow:{t:[1.6,3.5,2.7],pole:[1,-.4,-.1],dir:[-.95,.25,.05],palm:[.1,-1,.15],f:[.3,.12,.12,.14,.18]},
 ball:{t:[2.95,-1.0,2.9],pole:[1.3,-.8,-.4],dir:[-.22,.62,.75],palm:[-1,.0,.0],f:[.15,.2,.22,.26,.3],sp:.8},
 spin:{t:[2.6,1.5,3.0],pole:[1,-1,-.2],dir:[.02,1,.05],palm:[-.9,-.1,.4],f:IDX},
 reach:{t:[4.4,1.6,2.5],pole:[.7,-1,-.3],dir:[.8,.5,.4],palm:[.1,-.5,.9],f:[.12,.1,.18,.26,.34],sp:.8},
 fly:{t:[4.6,-.6,-1.2],pole:[.3,.3,-1],dir:[.75,-.25,-.6],palm:[-.1,-1,.1],f:[.1,.12,.14,.16,.18],sp:.4},
 flyF:{t:[2.9,5.5,.3],pole:[1,0,-.4],dir:[-.05,1,.12],palm:[-.2,-.2,1],f:FIST},
 head:{t:[1.9,3.6,.6],pole:[1.3,.2,-.1],dir:[-.45,.85,-.1],palm:[-1,-.2,-.1],f:[.3,.35,.4,.45,.5]},
 hold:{t:[2.5,-.4,3.5],pole:[1,-1,-.3],dir:[-.35,.55,.7],palm:[-.8,.3,.3],f:[.4,.5,.6,.7,.8]},
 seat:{t:[2.5,-3.7,.6],pole:[1,.1,-.9],dir:[.25,-.35,.9],palm:[0,-1,0],f:[.1,.14,.18,.2,.24]},
 knee:{t:[1.75,-2.75,3.25],pole:[1.1,.1,-.2],dir:[-.1,-.55,.85],palm:[-.1,-1,-.3],f:[.3,.5,.6,.65,.7]},
};
export const LEG={ // root-local
 stand:{t:[1.35,-6.62,.65],pole:[.12,0,1],foot:[0,.22,0]},
 step:{t:[1.5,-6.5,1.6],pole:[.15,0,1],foot:[0,.25,0]},
 float:{t:[1.25,-5.6,-.9],pole:[.2,.1,1],foot:[.75,.18,0]},
 float2:{t:[1.0,-4.6,-1.3],pole:[.25,.1,1],foot:[1.0,.1,0]},
 tuck:{t:[1.4,-3.6,.6],pole:[.35,.25,1],foot:[.5,.2,0]},
 sit:{t:[1.35,-3.3,3.3],pole:[.12,1,.5],foot:[.25,.12,0]},
 cross:{t:[-.85,-1.2,2.7],pole:[1.15,-.05,.5],foot:[.5,1.1,.5]},
 cross2:{t:[-.75,-1.0,2.2],pole:[1.2,.0,.4],foot:[.5,1.1,.5]},
 fly:{t:[.75,-6.55,-.6],pole:[.1,0,1],foot:[1.25,.05,0]},
};
const v3=(a,sg)=>V(a[0]*sg,a[1],a[2]);
const arm=(n,s)=>{const o=typeof n==='string'?ARM[n]:Object.assign({},ARM[n.b],n);const sg=s==='L'?1:-1;return{t:v3(o.t,sg),pole:v3(o.pole,sg),dir:v3(o.dir,sg),palm:v3(o.palm,sg),f:o.f,sp:o.sp||0,th:o.th||0,cl:o.cl||[cl((o.t[1]+.3)*.09,0,.35),0]}};
const leg=(n,s)=>{const o=typeof n==='string'?LEG[n]:Object.assign({},LEG[n.b],n);const sg=s==='L'?1:-1;return{t:v3(o.t,sg),pole:v3(o.pole,sg),foot:[o.foot[0],o.foot[1]*sg,o.foot[2]*sg],local:1}};
const mixA=(a,b,k,arc)=>({t:a.t.clone().lerp(b.t,k).add(V(0,arc*Math.sin(Math.PI*cl(k))*.35,arc*Math.sin(Math.PI*cl(k))*.45)),pole:a.pole.clone().lerp(b.pole,k),dir:a.dir.clone().normalize().lerp(b.dir.clone().normalize(),k).normalize(),palm:a.palm.clone().normalize().lerp(b.palm.clone().normalize(),k).normalize(),f:a.f.map((x,i)=>lerp(x,b.f[i],k)),sp:lerp(a.sp,b.sp,k),th:lerp(a.th,b.th,k),cl:[lerp(a.cl[0],b.cl[0],k),0]});
const mixL=(a,b,k)=>({t:a.t.clone().lerp(b.t,k),pole:a.pole.clone().lerp(b.pole,k),foot:a.foot.map((x,i)=>lerp(x,b.foot[i],k)),local:1});
export const track=(keys,t,mix,ease=ez)=>{let c=keys[0][1];for(let i=1;i<keys.length;i++){const[t0,v,d=.42]=keys[i];if(t<=t0)break;c=mix(c,v,ease(pr(t,t0,t0+d)))}return c};
const mA=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k)),mO=(a,b,k)=>{const o={};for(const n of new Set([...Object.keys(a),...Object.keys(b)]))o[n]=lerp(a[n]||0,b[n]||0,k);return o};
// ---- expressions
export const EX={
 calm:{mouthSmileLeft:.32,mouthSmileRight:.32,browInnerUp:.2},
 smile:{mouthSmileLeft:.75,mouthSmileRight:.75,cheekSquintLeft:.5,cheekSquintRight:.5,browInnerUp:.12,browOuterUpLeft:.25,browOuterUpRight:.25},
 grin:{mouthSmileLeft:.85,mouthSmileRight:.85,cheekSquintLeft:.6,cheekSquintRight:.6,eyeSquintLeft:.35,eyeSquintRight:.3,browInnerUp:.15,mouthUpperUpLeft:.3,mouthUpperUpRight:.3,jawOpen:.08},
 wow:{browInnerUp:.95,browOuterUpLeft:.9,browOuterUpRight:.9,eyeWideLeft:.75,eyeWideRight:.75,mouthSmileLeft:.25,mouthSmileRight:.25,jawOpen:.10},
 smug:{mouthSmileLeft:.65,mouthSmileRight:.2,browOuterUpLeft:.8,browDownRight:.35,browInnerUp:.2,eyeSquintLeft:.25,eyeSquintRight:.35},
 serious:{browDownLeft:.30,browDownRight:.30,browInnerUp:.2,eyeSquintLeft:.25,eyeSquintRight:.25,mouthSmileLeft:.08,mouthSmileRight:.08},
 ask:{browOuterUpLeft:.85,browInnerUp:.6,browDownRight:.2,mouthSmileLeft:.35,mouthSmileRight:.35,eyeWideLeft:.3,eyeWideRight:.2},
 soft:{browInnerUp:.6,mouthSmileLeft:.35,mouthSmileRight:.35,eyeWideLeft:.15,eyeWideRight:.15},
};
export const FX={calm:{smile:.45},smile:{smile:.85,up:.15},grin:{smile:1,up:.35,open:.42},wow:{up:1,wide:1,open:.35,smile:.1},smug:{smile:.8,upL:1,squint:.35,frown:.12},serious:{smile:.1,frown:.45,squint:.2},ask:{smile:.5,upL:1.1,up:.25},soft:{smile:.55,up:.55},bored:{smile:0,squint:.9,frown:.0,worry:.35},sad:{smile:0,worry:1,squint:.25},wink:{smile:1,bL:1,upR:.9},think:{smile:.2,upR:1,squint:.4}};
const VOWEL=new Set(['aa_02','aa_ah_ax_01','ao_03','aw_09','ay_11','ey_eh_uh_04','er_05','y_iy_ih_ix_06','ow_08','oy_10','w_uw_07']);
export function speech(D,t){const o={};const env=(D.env[Math.floor(t*30)]||0)*(1-(t*30%1))+(D.env[Math.floor(t*30)+1]||0)*(t*30%1);let sum=0;for(const[n,a,b]of D.v){const c=(a+b)/2-.03,h=(b-a)/2+.045;const x=Math.abs(t-c)/h;if(x>=1)continue;const w=(1-x*x)*(1-x*x)*(VOWEL.has(n)?1:n==='p_b_m_21'||n==='f_v_18'?1.35:.75);o[n]=(o[n]||0)+w;sum+=w}
 const k=sum>1?1/sum:1,g=.55+.5*cl(env*1.1);for(const n in o)o[n]*=k*g*(D.lip||1);const bil=(o['p_b_m_21']||0);o.jawOpen=(o.jawOpen||0)+cl(env-.25)*.16*(1-cl(bil*1.4))*(sum>.05?1:0);return[o,env,cl(sum)]}
const blinkAt=(t,seed)=>{let b=0;for(let i=0;i<30;i++){const c=i*2.7+1.1*Math.sin(i*12.9+seed*4.1)+seed;const x=(t-c);if(x>-.09&&x<.17)b=Math.max(b,x<0?1+x/.09:1-x/.17)}return b*b*(3-2*b)};
// ---- one performed shot
export function perform(G,D,sh,t){const{M,cam}=G;const n=(k,d)=>sh[k]||[[0,d]];
  const armT=(s)=>{const ks=(sh['arm'+s]||[[0,'float']]).map(k=>[k[0],arm(k[1],s),k[2]||.48]);let c=ks[0][1];for(let i=1;i<ks.length;i++){const[t0,v,d]=ks[i];if(t<=t0-.12)break;const x=pr(t,t0-.12,t0-.12+d*1.55),k=ez(Math.pow(x,.88));c=mixA(c,v,k+.05*Math.sin(Math.PI*cl((x-.62)/.38))*(x<1?1:0),1)}return c};
  const legT=s=>{const ks=(sh['leg'+s]||[[0,'float']]).map(k=>[k[0],leg(k[1],s),k[2]||.6]);return track(ks,t,mixL)};
  const[lip,env,talk]=speech(D,t);const hit=D.hl.reduce((a,[x,h])=>a+(h?1:.32)*Math.exp(-Math.pow((t-x-.08)/.13,2)),0);
  const body=track(n('body',[0,0,0]),t,mA),chest=track(n('chest',[0,0,0]),t,mA),hd=track(n('head',[0,0,0]).map(k=>[k[0],k[1],k[2]||.35]),t,mA);const life=sh.life??1;
  const pl=sh.place(t);// {x,y,ppu,yaw,pitch,roll}
  cam.fov=26;const Dc=1920/(2*Math.tan(13*Math.PI/180)*pl.ppu);cam.position.set(0,0,Dc);cam.lookAt(0,0,0);cam.near=1;cam.far=Dc+60;cam.updateProjectionMatrix();
  const fl=(sh.floaty??1);const q=Q().setFromEuler(new T.Euler((pl.pitch||0)+fl*.035*N(t*.8,1),(pl.yaw||0)+fl*.05*N(t*.7,2),(pl.roll||0)+fl*.035*N(t*.75,3),'YXZ'));const piv=V(...(sh.pivot||[0,8.1,.4]));const pos=V((pl.x-540)/pl.ppu+fl*.10*N(t*.8,4),(960-pl.y)/pl.ppu+fl*.14*N(t*.9,5),0).sub(piv.applyQuaternion(q));
  M.G.position.copy(pos);M.G.quaternion.copy(q);M.G.updateMatrixWorld(true);
  const aL=armT('L'),aR=armT('R');for(const[a,s]of[[aL,7],[aR,11]]){a.t.add(V(.13*N(t*1.1,s),.14*N(t*1.2,s+1)+env*.10*life,.13*N(t,s+2)));a.dir.add(V(.06*N(t*1.3,s+3),.06*N(t*1.2,s+4),0));if(hit>.05&&a.t.y>-1.8)a.t.y-=.28*Math.max(0,Math.sin(cl(hit)*Math.PI))*life}
  if(sh.wave){const s=sh.wave;const k=pr(t,s.a,s.a+.3)*(1-pr(t,s.b-.25,s.b));const a=s.s==='L'?aL:aR;a.dir.add(V(.42*Math.sin((t-s.a)*13)*k,0,0));a.t.x+=.25*Math.sin((t-s.a)*13-.4)*k}
  if(sh.wag){const s=sh.wag;const k=pr(t,s.a,s.a+.15)*(1-pr(t,s.b-.2,s.b));const a=s.s==='L'?aL:aR;a.dir.add(V(.36*Math.sin((t-s.a)*17)*k,0,0));a.t.x+=.2*Math.sin((t-s.a)*17-.3)*k}
  if(sh.mod)sh.mod(t,{aL,aR,body,chest,hd,env,hit});
  // where to look
  const lk=sh.look||[[0,'cam']];const tg=v=>v==='cam'?V(0,.0,Dc):V((v[0]-540)/pl.ppu,(960-v[1])/pl.ppu,v[2]??6);const dirOf=v=>{const e=V(0,8.2,1.4).applyMatrix4(M.G.matrixWorld);return tg(v).sub(e).applyQuaternion(q.clone().invert()).normalize()};
  const lkK=(d,del)=>track(lk.map(k=>[k[0]+del,dirOf(k[1]),d]),t,(a,b,k)=>a.clone().lerp(b,k).normalize());const dh=lkK(.36,0),de=lkK(.12,-.04);
  const yp=d=>[Math.atan2(d.x,d.z),-Math.atan2(d.y,Math.hypot(d.x,d.z))];let[hy,hp]=yp(dh);hy=cl(hy,-1.25,1.25);hp=cl(hp,-.75,.75);const nod=.055*hit*life+.02*env;
  const by=hy*.16,H=[hp*.72+hd[0]+nod+.03*N(t*1.1,21)*life,hy*.66+hd[1]+.05*N(t*.9,22)*life,hd[2]+.045*N(t*.8,23)*life+.03*Math.sin(t*2.1)*env];
  const legL=legT('L'),legR=legT('R');if(fl){for(const[l,s]of[[legL,31],[legR,37]])l.t.add(V(.08*N(t,s),.16*N(t*1.1,s+1)*fl,.22*N(t*1.2,s+2)*fl))}
  const P=M.pose({hip:sh.hip,spine:[body[0]+.02*env,body[1]+by*.5,body[2]+.02*N(t*.9,41)*life],chest:[chest[0]+.03*hit*life,chest[1]+by*.5,chest[2]],head:H,armL:aL,armR:aR,legL,legR,breath:Math.sin(t*1.9)*.8});
  // eyes take the rest
  const hq=P.wq('head'),loc=de.clone().applyQuaternion(hq.invert());let[ey,ep]=yp(loc);const sc=.018*Math.sign(Math.sin(t*3.1+Math.sin(t*7)));M.b.eyeL.quaternion.setFromEuler(new T.Euler(cl(ep,-.38,.38),cl(ey+sc,-.55,.55)-.03,0,'YXZ'));M.b.eyeR.quaternion.setFromEuler(new T.Euler(cl(ep,-.38,.38),cl(ey+sc,-.55,.55)+.03,0,'YXZ'));
  const ex=track((sh.ex||[[0,'calm']]).map(k=>[k[0],typeof k[1]==='string'?(EX[k[1]]||EX.calm):k[1],k[2]||.26]),t,mO);const m=Object.assign({},ex);const smk=1-.25*talk;for(const k of['mouthSmileLeft','mouthSmileRight','mouthUpperUpLeft','mouthUpperUpRight'])if(m[k])m[k]*=smk;
  for(const k in lip)m[k]=(m[k]||0)*(k==='jawOpen'?1-talk:1)+lip[k];const bl=Math.max(blinkAt(t+(sh.seed||0),1.3+(sh.seed||0)%3),sh.blink?sh.blink(t):0),lid=cl(ep*.5,-.1,.25);for(const s of['Left','Right']){m['eyeBlink'+s]=cl(Math.max(bl,(m['eyeBlink'+s]||0)+lid),0,1);if(m['eyeWide'+s])m['eyeWide'+s]*=1-bl;m['browOuterUp'+s]=(m['browOuterUp'+s]||0)+.22*hit*life;}m.browInnerUp=(m.browInnerUp||0)+.25*hit*life;
  M.morph({});
  // his own simple face, driven by the words
  const g=n=>lip[n]||0,OPN={aa_02:.95,aa_ah_ax_01:.62,ao_03:.72,aw_09:.82,ay_11:.80,ey_eh_uh_04:.52,er_05:.36,y_iy_ih_ix_06:.32,ow_08:.55,oy_10:.62,w_uw_07:.26,h_12:.38,r_13:.26,l_14:.34,s_z_15:.17,sh_ch_jh_zh_16:.24,th_dh_17:.24,f_v_18:.10,d_t_n_19:.20,k_g_ng_20:.30,p_b_m_21:0},WDT={y_iy_ih_ix_06:1,ey_eh_uh_04:.7,ay_11:.6,s_z_15:.6,aa_ah_ax_01:.3,d_t_n_19:.3},RND={w_uw_07:1,ow_08:.85,oy_10:.6,ao_03:.45,sh_ch_jh_zh_16:.5,r_13:.4,aw_09:.3,er_05:.3};
  let op=0,wd=0,rn=0;for(const k in OPN){op+=g(k)*OPN[k];wd+=g(k)*(WDT[k]||0);rn+=g(k)*(RND[k]||0)}op=cl(op*(.72+.50*env)*1.05,0,1);
  const e2=track((sh.ex||[[0,'calm']]).map(k=>[k[0],typeof k[1]==='string'?FX[k[1]]:k[1],k[2]||.24]),t,mO);
  M.face({open:Math.max(op,(e2.open||0)*(1-talk)),wd,rnd:rn,smile:(e2.smile||0)*(1-.45*talk),up:(e2.up||0)+.30*hit*life,upL:e2.upL,upR:e2.upR,frown:e2.frown,worry:e2.worry,wide:e2.wide,squint:e2.squint,bL:e2.bL,bR:e2.bR,blink:bl});
  // secondary motion
  const w=sh.wind?sh.wind(t):0;M.U.uT.value=t;M.U.uWind.value=w;M.U.uLag.value.set(-.10*N(t*1.6+.2,51)*fl-(hd[1]||0)*.05,.10*fl*(.5+.5*N(t*1.3,52))+nod*.8,0);
  const sx=p=>{const q=p.applyMatrix4(M.G.matrixWorld).project(cam);return[Math.round((q.x*.5+.5)*10800)/10,Math.round((.5-q.y*.5)*19200)/10]};cam.updateMatrixWorld();window.META={tL:sx(P.W.tipL()),tR:sx(P.W.tipR()),wL:sx(P.wp('wrist.L')),wR:sx(P.wp('wrist.R')),hd:sx(V(0,8.1,.4)),rt:sx(P.wp('root'))};
  return P;}
