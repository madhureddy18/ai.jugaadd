// little AI robots that grow up. same output as show3.js (left colour, right alpha)
import*as T from'three';import{RoundedBoxGeometry as RB}from'three/addons/geometries/RoundedBoxGeometry.js';import{stage}from'./stage_b.js';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),ez=x=>x*x*x*(x*(x*6-15)+10),eo=x=>1-Math.pow(1-cl(x),3),lerp=(a,b,k)=>a+(b-a)*k,back=x=>{x=cl(x);const s=1.7,y=x-1;return x<=0?0:1+(s+1)*y*y*y+s*y*y},V=(x,y,z)=>new T.Vector3(x,y,z),{sin,cos,abs,PI}=Math;
let G;const TM={};
const M=(c,r=.35,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:o.m||0,clearcoat:o.cc??.6,clearcoatRoughness:.25,envMapIntensity:o.e||1,...(o.em?{emissive:o.em,emissiveIntensity:o.ei||1}:{})});
function mesh(g,m,p,par,s){const o=new T.Mesh(g,m);o.position.copy(p||V(0,0,0));if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;par.add(o);return o}
const tube=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,r,12,false);
class Bot{
 constructor(col='#2bbfb0',acc='#ff7a59'){
  const g=this.g=new T.Group(),b=this.b=new T.Group();g.add(b);this.m=M(col,.32);this.a=M(acc,.35);this.w=M('#f3ede2',.38);this.d=M('#12182b',.12,{cc:1});this.k=M('#2a3145',.5);
  // body
  const pf=[[0,.55],[.42,.56],[.66,.72],[.76,1.05],[.72,1.42],[.52,1.68],[.2,1.78],[0,1.78]].map(p=>new T.Vector2(...p));mesh(new T.LatheGeometry(new T.SplineCurve(pf).getPoints(40),48),this.m,null,b);
  this.belly=mesh(new T.SphereGeometry(.44,40,24),this.w,V(0,1.12,.36),b,[1.12,1.12,1.0]);this.led=mesh(new T.SphereGeometry(.085,24,16),M('#ffd23f',.3,{em:'#ffb020',ei:1.2}),V(0,1.44,.76),b,[1,1,.5]);
  mesh(new T.CylinderGeometry(.24,.28,.22,32),this.k,V(0,1.83,0),b);
  // head
  const h=this.h=new T.Group();h.position.set(0,1.92,0);b.add(h);this.hw=mesh(new RB(2.05,1.56,1.46,8,.52),this.m,V(0,.80,0),h);mesh(new RB(1.72,1.22,.5,8,.24),this.w,V(0,.80,.55),h);
  this.cv=document.createElement('canvas');this.cv.width=512;this.cv.height=360;this.x=this.cv.getContext('2d');this.tx=new T.CanvasTexture(this.cv);this.tx.colorSpace=T.SRGBColorSpace;this.tx.anisotropy=4;
  const sg=new RB(1.50,1.02,.34,8,.16),p=sg.attributes.position,uv=sg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+.75)/1.5,(p.getY(i)+.51)/1.02);
  this.scr=mesh(sg,new T.MeshPhysicalMaterial({color:'#070b16',roughness:.10,clearcoat:1,clearcoatRoughness:.05,emissiveMap:this.tx,emissive:'#ffffff',emissiveIntensity:1.25}),V(0,.80,.70),h);
  for(const s of[-1,1]){const e=mesh(new T.CylinderGeometry(.30,.30,.20,40),this.a,V(s*1.08,.80,0),h);e.rotation.z=PI/2;const f=mesh(new T.CylinderGeometry(.17,.17,.24,32),this.w,V(s*1.10,.80,0),h);f.rotation.z=PI/2}
  this.ant=new T.Group();this.ant.position.set(0,1.56,0);h.add(this.ant);mesh(new T.CylinderGeometry(.04,.05,.34,16),this.k,V(0,.16,0),this.ant);mesh(new T.SphereGeometry(.13,28,20),this.a,V(0,.40,0),this.ant);
  // limbs, rebuilt every frame
  this.arm=[0,1].map(()=>{const o=mesh(new T.BufferGeometry(),this.k,null,b);const H=new T.Group();b.add(H);mesh(new T.SphereGeometry(.21,28,20),this.w,null,H);H.f=[mesh(new T.SphereGeometry(.10,16,12),this.w,V(0,.20,.02),H,[.8,1.3,.8]),mesh(new T.SphereGeometry(.10,16,12),this.w,V(.13,.15,.02),H,[.8,1.3,.8]),mesh(new T.SphereGeometry(.10,16,12),this.w,V(-.17,.04,.08),H,[1.2,.8,.8])];return{o,H}});
  this.leg=[0,1].map(()=>{const o=mesh(new T.BufferGeometry(),this.k,null,g);const F=mesh(new RB(.50,.30,.72,6,.14),this.a,null,g);return{o,F}});
  this.x_=new T.Group();h.add(this.x_);this.y_=new T.Group();b.add(this.y_);this.acc()}
 acc(){const h=this.x_,b=this.y_,A=this.A={};const G_=(p,n)=>{const q=new T.Group();p.add(q);q.visible=false;A[n]=q;return q};let q;
  q=G_(h,'paci');mesh(new T.CylinderGeometry(.24,.24,.07,36),M('#ff6b8a',.3),V(0,.50,.92),q).rotation.x=PI/2;mesh(new T.TorusGeometry(.13,.04,12,32),M('#ffd23f',.3),V(0,.44,1.02),q);
  q=G_(b,'bib');mesh(new T.CylinderGeometry(.50,.50,.05,48,1),M('#ffffff',.8,{cc:0}),V(0,1.42,.60),q,[1,1,1.05]).rotation.x=1.22;mesh(new T.CylinderGeometry(.42,.42,.055,48),M('#ff9fb2',.8,{cc:0}),V(0,1.42,.607),q,[1,1,1.05]).rotation.x=1.22;
  q=G_(h,'glas');for(const s of[-1,1]){mesh(new T.TorusGeometry(.36,.05,16,48),M('#ffd23f',.25,{m:.3}),V(s*.40,.84,.98),q)}mesh(new T.CylinderGeometry(.035,.035,.12,12),M('#ffd23f',.25),V(0,.86,.99),q).rotation.z=PI/2;
  q=G_(b,'tie');mesh(new T.ConeGeometry(.13,.16,4),M('#e5262b',.6,{cc:.1}),V(0,1.60,.70),q,[1,-1,.5]);const tg=new T.Shape();tg.moveTo(-.07,0);tg.lineTo(.07,0);tg.lineTo(.17,-.58);tg.lineTo(0,-.76);tg.lineTo(-.17,-.58);const t=mesh(new T.ExtrudeGeometry(tg,{depth:.04,bevelSize:.012,bevelThickness:.012}),M('#e5262b',.6,{cc:.1}),V(0,1.56,.80),q);
  q=G_(b,'bow');for(const s of[-1,1]){const c=mesh(new T.ConeGeometry(.17,.30,24),M('#15161c',.4),V(s*.16,1.66,.70),q,[1,1,.6]);c.rotation.z=s*PI/2}mesh(new T.SphereGeometry(.075,20,14),M('#15161c',.4),V(0,1.66,.74),q);
  q=G_(h,'cap');const c1=mesh(new T.SphereGeometry(.98,48,24,0,PI*2,0,PI*.5),M('#e5262b',.75,{cc:.1}),V(0,1.36,-.05),q,[1.02,.62,.86]);mesh(new RB(1.35,.09,.80,5,.045),M('#b81a20',.75,{cc:.1}),V(0,1.38,-.98),q);mesh(new T.SphereGeometry(.08,16,12),M('#ffffff',.6),V(0,1.97,-.05),q);
  q=G_(h,'phon');const ar=new T.TorusGeometry(1.10,.075,16,64,PI);mesh(ar,M('#15161c',.4),V(0,.86,0),q,[1.05,1,1]);for(const s of[-1,1]){const e=mesh(new T.CylinderGeometry(.42,.42,.26,40),M('#15161c',.4),V(s*1.22,.80,0),q);e.rotation.z=PI/2;const f=mesh(new T.CylinderGeometry(.30,.30,.30,40),M('#ffd23f',.35),V(s*1.22,.80,0),q);f.rotation.z=PI/2}
  q=G_(h,'veil');const vp=[];const vg=new T.SphereGeometry(1.42,56,30,PI*.0,PI,0,PI*.66);const vm=new T.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.42,roughness:.9,side:2,depthWrite:false});const ve=mesh(vg,vm,V(0,.62,-.10),q,[1.0,1.10,1.0]);ve.rotation.y=PI;ve.castShadow=false;for(let i=0;i<9;i++){const a=PI*(.12+.76*i/8);mesh(new T.SphereGeometry(.15,18,14),M(['#ff8fa8','#fff3e6','#ffc2cf'][i%3],.7,{cc:.1}),V(cos(a)*.92,1.42+sin(a)*.26,.22),q)}
  q=G_(h,'hat');mesh(new T.CylinderGeometry(.52,.50,.62,48),M('#15161c',.4),V(0,1.90,0),q);mesh(new T.CylinderGeometry(.82,.82,.06,48),M('#15161c',.4),V(0,1.60,0),q);mesh(new T.CylinderGeometry(.525,.515,.14,48),M('#e5262b',.5),V(0,1.70,0),q)}
 face(f){const x=this.x,W=512,H=360;x.fillStyle='#070b16';x.fillRect(0,0,W,H);const c=f.col||'#7ff5ff';x.strokeStyle=x.fillStyle=c;x.lineCap='round';x.lineJoin='round';x.shadowColor=c;x.shadowBlur=22;x.lineWidth=20;const [lx,ly]=f.look||[0,0],bl=f.blink||0,ey=150+ly*30,ex=108;
  for(const s of[-1,1]){const X=256+s*ex+lx*34;const k=f.eye||'open';if(k==='happy'){x.beginPath();x.arc(X,ey+16,40,PI*1.12,PI*1.88);x.stroke()}else if(k==='heart'){x.save();x.translate(X,ey);x.scale(1.5,1.5);x.fillStyle=x.shadowColor='#ff5b7f';x.beginPath();x.moveTo(0,28);x.bezierCurveTo(-46,-6,-26,-40,0,-16);x.bezierCurveTo(26,-40,46,-6,0,28);x.fill();x.restore()}else if(k==='sly'){x.save();x.beginPath();x.rect(X-50,ey-6,100,60);x.clip();x.beginPath();x.ellipse(X,ey,34,42,0,0,7);x.fill();x.restore();x.beginPath();x.moveTo(X-42,ey-12-s*8);x.lineTo(X+42,ey-12+s*8);x.stroke()}else if(k==='sad'){x.beginPath();x.ellipse(X,ey+8,28,34*(1-bl),0,0,7);x.fill();x.beginPath();x.moveTo(X-36,ey-50-s*15);x.lineTo(X+36,ey-50+s*15);x.lineWidth=13;x.stroke();x.lineWidth=20}else if(k==='x'){x.beginPath();x.moveTo(X-28,ey-28);x.lineTo(X+28,ey+28);x.moveTo(X+28,ey-28);x.lineTo(X-28,ey+28);x.stroke()}else if(k==='shut'){x.beginPath();x.arc(X,ey-20,38,PI*.14,PI*.86);x.stroke()}else{const r=k==='wow'?48:34,ry=(k==='wow'?56:44)*(1-.94*bl);x.beginPath();x.ellipse(X,ey,r,Math.max(5,ry),0,0,7);x.fill();if(bl<.5){x.shadowBlur=0;x.fillStyle='#070b16';x.beginPath();x.arc(X+lx*8+4,ey+4,r*.42,0,7);x.fill();x.fillStyle='#ffffff';x.beginPath();x.arc(X+13,ey-16,r*.24,0,7);x.fill();x.fillStyle=c;x.shadowBlur=22}}}
  const mx=256+lx*22,my=262+ly*20,o=f.open||0,m=f.mouth||'smile';if(m==='none'){}else if(o>.08||m==='o'){const q=m==='o'?Math.max(.6,o):o;x.beginPath();x.ellipse(mx,my,34+18*q,10+36*q,0,0,7);x.fill();x.shadowBlur=0;x.fillStyle='#ff6b8a';x.beginPath();x.ellipse(mx,my+16*q+4,20+8*q,14*q,0,0,7);x.fill()}else if(m==='grin'){x.beginPath();x.arc(mx,my-22,54,PI*.10,PI*.90);x.closePath();x.fill()}else if(m==='flat'){x.beginPath();x.moveTo(mx-36,my);x.lineTo(mx+36,my);x.stroke()}else if(m==='frown'){x.beginPath();x.arc(mx,my+44,44,PI*1.2,PI*1.8);x.stroke()}else if(m==='smirk'){x.beginPath();x.moveTo(mx-34,my+4);x.quadraticCurveTo(mx+10,my+18,mx+42,my-16);x.stroke()}else{x.beginPath();x.arc(mx,my-26,44,PI*.18,PI*.82);x.stroke()}
  x.shadowBlur=0;if(f.cheek){x.fillStyle='rgba(255,107,138,.55)';for(const s of[-1,1]){x.beginPath();x.ellipse(256+s*190,238,32,20,0,0,7);x.fill()}}this.tx.needsUpdate=true}
 // p: {x,y,s,yaw,lean,pitch,hop,sq, head:[p,y,r], L:[x,y,z], R:[x,y,z], feet:[[x,y,z],[..]], face, acc:[..], sit}
 set(p,t){const g=this.g,sd=p.seed||0;g.visible=p.s>0;if(p.s<=0)return;g.position.set(p.x,p.y+(p.hop||0),p.z||0);g.scale.setScalar(p.s);g.rotation.set(p.pitch||0,p.yaw||0,p.roll||0);const br=.012*sin(t*3.1+sd*2),sq=(p.sq||0)+br;const sit=p.sit?-.42:0;this.b.position.y=sit;this.b.scale.set(1-sq*.5,1+sq,1-sq*.5);this.b.rotation.set(p.bend||0,0,p.lean||0);
  const hd=p.head||[0,0,0],hs=p.hs||1;this.h.rotation.set(hd[0]+.03*sin(t*1.9+sd),hd[1]+.04*sin(t*1.3+sd*3),hd[2]+.03*sin(t*1.6+sd*5));this.h.scale.setScalar(hs);this.ant.rotation.z=.18*sin(t*7+sd)*(.3+abs(p.vx||0))+.06*sin(t*3+sd);
  for(const i of[0,1]){const s=i?1:-1,T_=(i?p.R:p.L)||[s*1.02,.72,.25];const a=V(s*.66,1.42,.02),e=V(...T_);const mid=a.clone().lerp(e,.5).add(V(s*.22,-.16,-.06));const A=this.arm[i];A.o.geometry.dispose();A.o.geometry=tube([a,mid,e],.095);A.H.position.copy(e);const d=e.clone().sub(mid).normalize();A.H.quaternion.setFromUnitVectors(V(0,1,0),d);A.H.scale.x=s*(p.hz||1);A.H.scale.y=A.H.scale.z=p.hz||1;
   const F=(p.feet||[])[i]||[s*.34,.15,.10];const L=this.leg[i];const q=V(s*.30,.72+sit+.02,0),f=V(F[0],F[1],F[2]);L.o.geometry.dispose();L.o.geometry=tube([q,q.clone().lerp(V(f.x,f.y+.14,f.z-.1),.5).add(V(s*.05,0,.05)),V(f.x,f.y+.10,f.z-.10)],.12);L.F.position.copy(f);L.F.rotation.set(p.sit?-1.1:(F[3]||0),s*.12,0)}
  for(const k in this.A)this.A[k].visible=(p.acc||[]).includes(k);this.led.visible=!(p.acc||[]).some(k=>k==='tie'||k==='bib');
  const bk=p.noblink?0:(()=>{const c=(t+sd*1.7)%2.7;return c<.14?sin(c/.14*PI):0})();this.face({blink:bk,...(p.face||{})})}
}
const PX=(x,y,z=0)=>({x:(x-540)/100,y:(960-y)/100,z});
const talk=(t,a,b)=>t<a||t>b?0:.18+.62*abs(sin(t*17)*sin(t*7.3+1));
let D={};const C=n=>D.cues[n];
const wv=(t,s=1)=>[s*1.35,2.0+.10*sin(t*13),.35+.0*t];
const S={};
S.kit={T,V,Bot};
const props={};function prop(n,f){if(!props[n]){const g=new T.Group();f(g);G.S.add(g);props[n]=g}props[n].visible=true;props[n].userData.on=cur;return props[n]}
let cur=0;const B=[];const COL=[['#2bbfb0','#ff7a59'],['#ff8f6b','#ffd23f'],['#7c8cff','#ffd23f'],['#ffc23f','#e5524a'],['#ff7fa3','#5fd0ff'],['#63c86b','#ffb03a']];
const BK={};function bot(i,c){const k=i+'_'+c;if(!BK[k]){BK[k]=new Bot(...COL[(c??0)%COL.length]);G.S.add(BK[k].g);B.push(BK[k])}return BK[k]}
export{T,V,Bot,PX,talk,wv,prop,bot,mesh,M,RB,cl,pr,ez,eo,lerp,back,sin,cos,abs,PI,C};
let SH={};
export async function boot(){G=await stage();G.cam.position.set(0,0,60);G.cam.fov=2*Math.atan(9.6/60)*180/PI;G.cam.updateProjectionMatrix();G.cam.lookAt(0,0,0);D=await(await fetch('/mad/evolve.json')).json().catch(()=>({cues:{}}));SH=(await import('./bshots.js')).SH}
function light(o){const{L,env}=G;env(o.env);L.key.position.set(...(o.kp||[-7,9,20]));L.key.color.set(...o.key);L.key.intensity=o.ki;L.rim.color.set(...o.rim);L.rim.intensity=o.ri;L.rim.position.set(13,9,-13);L.rim2.color.set(...o.rim2);L.rim2.intensity=o.r2;L.rim2.position.set(-13,7,-12)}
export function grab(id,t,N){const s=SH[id];return G.render(t,N,1/70,tt=>{cur++;for(const b of B)if(b)b.g.visible=false;for(const k in props)props[k].visible=false;light(s.light);const P=s.f(tt)||[];P.forEach((p,i)=>bot(i+(s.off||0),p.c??i).set({seed:i,...p},tt));const h=P[0];window.META={hd:h?[540+h.x*100,960-(h.y+2.7*h.s)*100]:[540,960],b:P.map(p=>[540+p.x*100,960-p.y*100,p.s])};return{ex:1.05}})}
