import * as T from 'three';
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion();
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
// ---- shader patches: soft skin (coloured terminator), hair streaks, stubble
const WRAP=(w)=>s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',T.ShaderChunk.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/,`float rNL = dot( geometryNormal, directLight.direction ); float dotNL = saturate(rNL); vec3 wq = vec3(${w}); vec3 dW = clamp((vec3(rNL)+wq)/(1.0+wq),0.0,1.0); vec3 irradiance = dW*dW*(3.0-2.0*dW)*0.5*directLight.color + dW*0.5*directLight.color;`));};
export async function load(base='/mad/'){
  const J=await (await fetch(base+'m2.json')).json(),B=await (await fetch(base+'m2.bin')).arrayBuffer();
  const f32=a=>new Float32Array(B,a[0],a[1]),u32=a=>new Uint32Array(B,a[0],a[1]),u16=a=>new Uint16Array(B,a[0],a[1]);
  const tl=new T.TextureLoader(),tx=async(n,srgb=1)=>{const t=await tl.loadAsync(base+'tex/'+n);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  const X={};for(const n of['skin.jpg','cloth.jpg','shoes.jpg','eye.png','brow.png','lash.png','teeth.png','tongue.png'])X[n]=await tx(n);for(const n of['cloth_n.jpg','cloth_ao.jpg'])X[n]=await tx(n,0);
  const P=o=>new T.MeshPhysicalMaterial(o),M={};
  M.body=P({map:X['skin.jpg'],roughness:.52,specularIntensity:.55,sheen:.25,sheenRoughness:.6,sheenColor:new T.Color(1,.55,.4)});
  M.cloth=P({map:X['cloth.jpg'],normalMap:X['cloth_n.jpg'],aoMap:X['cloth_ao.jpg'],roughness:.92,specularIntensity:.25,sheen:.6,sheenRoughness:.7,sheenColor:new T.Color(.35,.45,.8),side:2});
  M.shoes=P({map:X['shoes.jpg'],roughness:.55,side:2});
  M.hair=P({color:new T.Color('#3a1f10'),roughness:.55,specularIntensity:.45,side:0});
  M.eyes=P({map:X['eye.png'],roughness:.25,clearcoat:1,clearcoatRoughness:.03,transparent:false,alphaTest:.35});
  M.brows=P({map:X['brow.png'],color:new T.Color('#3a2214'),transparent:true,depthWrite:false,roughness:.8,side:2});
  M.lash=P({map:X['lash.png'],color:0x120a08,transparent:true,depthWrite:false,roughness:.8,side:2});
  M.teeth=P({map:X['teeth.png'],color:new T.Color(1.7,1.62,1.5),emissive:new T.Color(.10,.095,.085),roughness:.25,clearcoat:.4,transparent:false,alphaTest:.3,side:2});M.tongue=P({map:X['tongue.png'],roughness:.4,side:2});
  const U={uH:{value:V(0,0,0)},uBeard:{value:.75},uT:{value:0},uWind:{value:0},uLag:{value:V()}};
  // rest-space varying for stubble + fabric + hair
  const rest=(m,frag,wrap,vx='',lim=0)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aR; varying vec3 vR; varying vec2 vU2; uniform float uT,uWind; uniform vec3 uLag,uH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aR; vU2=uv;'+vx);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vR; varying vec2 vU2; uniform vec3 uH; uniform float uBeard; float h31(vec3 p){p=fract(p*.3183+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <map_fragment>','#include <map_fragment>\n'+frag);if(frag.includes('fold('))s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_pars_fragment>',`#include <clipping_planes_pars_fragment>
 float fold(vec3 p){ float side=smoothstep(.5,2.3,abs(p.x)); vec3 q=vec3(p.x*.9+p.z*.5,p.y*1.25-abs(p.x)*.85*side,p.z*.8); float a=n3(q*vec3(1.0,1.7,1.0)+3.7),b=n3(q*vec3(1.9,3.3,1.9)+9.1); float r=a,r2=b; float w=mix(.55,1.0,max(side,smoothstep(2.4,0.0,p.y)));return (r*.72+r2*.26)*w; }`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(vR.y>-.9){ float fh=fold(vR)*.27; vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition); vec3 R1=cross(sY,normal),R2=cross(normal,sX); float dt=dot(sX,R1)*faceDirection; vec3 gr=sign(dt)*(dFdx(fh)*R1+dFdy(fh)*R2); vec3 nn=abs(dt)*normal-gr; float ln=length(nn); if(ln>1e-14) normal=normalize(mix(normal,nn/ln,.9)); }`);if(lim)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=min(outgoingLight,vec3('+lim+'));\n#include <opaque_fragment>');if(wrap)WRAP(wrap)(s);};m.customProgramCacheKey=()=>frag+wrap+vx;};
  rest(M.body,`diffuseColor.rgb=mix(vec3(.80,.462,.262),diffuseColor.rgb*vec3(1.0,.9,.8),.10);`,'0.42,0.16,0.10');
  rest(M.cloth,'float fb=n3(vR*vec3(60.0,60.0,60.0))*.5+n3(vR*26.0)*.5; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.86); diffuseColor.rgb*=.80+.30*fb; diffuseColor.rgb*=mix(1.0,.84+.30*fold(vR),step(-.9,vR.y));','0.12,0.12,0.16','float he=smoothstep(2.2,-.6,aR.y)*step(-.9,aR.y)+smoothstep(2.2,2.9,abs(aR.x))*step(3.2,aR.y); transformed+=normal*(uWind*he*.16*sin(uT*31.0+aR.y*3.2+aR.x*2.1)+he*.03*sin(uT*2.3+aR.y*2.0)); transformed.y+=he*uLag.y*.5*step(aR.y,3.0);');
  rest(M.hair,'float st=n3(vec3(vR.x*46.0,vR.y*9.0,vR.z*12.0))*.6+n3(vec3(vR.x*120.0,vR.y*14.0,vR.z*30.0))*.4; diffuseColor.rgb*=.70+.62*st;','0.25,0.2,0.18','float hm=smoothstep(.55,1.9,aR.y-uH.y)+smoothstep(.2,-1.6,aR.z-uH.z)*.5; transformed+=hm*(uLag+uWind*vec3(.10*sin(uT*23.0+aR.x*5.0+aR.z*3.0),.05*sin(uT*29.0+aR.x*4.0),.06*sin(uT*19.0+aR.x*6.0)-.18));',.62);
  // bones
  const bones=[],bi={},rest0={};J.bones.forEach((b,i)=>{const o=new T.Bone();o.name=b.name;bi[b.name]=o;bones.push(o);rest0[b.name]={h:V(...b.head),t:V(...b.tail),p:b.parent};});
  J.bones.forEach(b=>{const o=bi[b.name];if(b.parent){bi[b.parent].add(o);o.position.copy(rest0[b.name].h).sub(rest0[b.parent].h);}else o.position.copy(rest0[b.name].h);o.userData.p0=o.position.clone();});
  U.uH.value.copy(rest0.eyeL.h.clone().add(rest0.eyeR.h).multiplyScalar(.5));const root=bi.root,G=new T.Group(),I=new T.Group();G.add(I);I.add(root);root.updateMatrixWorld(true);const sk=new T.Skeleton(bones);
  const meshes=[];
  for(const e of J.meshes){const w=f32(e.pos),map=u32(e.map),n=map.length,pos=new Float32Array(n*3),nor=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)pos[i*3+k]=w[map[i]*3+k];
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(f32(e.uv),2));g.setAttribute('skinIndex',new T.BufferAttribute(u16(e.si),4));g.setAttribute('skinWeight',new T.BufferAttribute(f32(e.sw),4));g.setAttribute('aR',new T.BufferAttribute(pos.slice(),3));g.setIndex(new T.BufferAttribute(u32(e.tri),1));
    if(e.name==='eyes'){const si=g.attributes.skinIndex.array.slice(),L=bones.indexOf(bi.eyeL),R=bones.indexOf(bi.eyeR);for(let i=0;i<n;i++)si[i*4]=pos[i*3]>0?L:R;const sw=g.attributes.skinWeight.array.slice();for(let i=0;i<n;i++){sw[i*4]=1;sw[i*4+1]=sw[i*4+2]=sw[i*4+3]=0}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));}
    const m=new T.SkinnedMesh(g,M[e.name]);m.frustumCulled=false;m.castShadow=!['lash','brows','teeth','tongue','eyes'].includes(e.name);m.receiveShadow=true;m.name=e.name;I.add(m);m.bind(sk,new T.Matrix4());
    const mo={};for(const k in e.morph)mo[k]=[u32(e.morph[k][0]),f32(e.morph[k][1])];
    const tri=u32(e.tri),wt=new Uint32Array(tri.length);for(let i=0;i<tri.length;i++)wt[i]=map[tri[i]];
    meshes.push({name:e.name,m,g,w0:w,w:w.slice(),map,mo,wt,wn:new Float32Array(w.length),first:1});}
  
  const norms=q=>{const{w,wt,wn,map}=q;wn.fill(0);for(let i=0;i<wt.length;i+=3){const a=wt[i]*3,b=wt[i+1]*3,c=wt[i+2]*3,ux=w[b]-w[a],uy=w[b+1]-w[a+1],uz=w[b+2]-w[a+2],vx=w[c]-w[a],vy=w[c+1]-w[a+1],vz=w[c+2]-w[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;wn[a]+=x;wn[a+1]+=y;wn[a+2]+=z;wn[b]+=x;wn[b+1]+=y;wn[b+2]+=z;wn[c]+=x;wn[c+1]+=y;wn[c+2]+=z;}
    const N=q.g.attributes.normal.array;for(let i=0;i<map.length;i++){const j=map[i]*3,l=1/(Math.hypot(wn[j],wn[j+1],wn[j+2])||1);N[i*3]=wn[j]*l;N[i*3+1]=wn[j+1]*l;N[i*3+2]=wn[j+2]*l;}q.g.attributes.normal.needsUpdate=true;};
  const morph=o=>{for(const q of meshes){const ks=Object.keys(q.mo).filter(k=>o[k]&&Math.abs(o[k])>.002);if(!ks.length&&q.clean&&!q.first)continue;q.w.set(q.w0);for(const k of ks){const[a,d]=q.mo[k],s=o[k];for(let i=0;i<a.length;i++){const j=a[i]*3;q.w[j]+=d[i*3]*s;q.w[j+1]+=d[i*3+1]*s;q.w[j+2]+=d[i*3+2]*s;}}
      const P=q.g.attributes.position.array;for(let i=0;i<q.map.length;i++){const j=q.map[i]*3;P[i*3]=q.w[j];P[i*3+1]=q.w[j+1];P[i*3+2]=q.w[j+2];}q.g.attributes.position.needsUpdate=true;norms(q);q.clean=!ks.length;q.first=0;}};
  // ---- his original head
  const TY=await(await fetch(base+'toy.json')).json(),HK=8.9,HD=new T.Group();bi.head.add(HD);HD.scale.setScalar(HK);HD.position.set(0,6.42-rest0.head.h.y,.12-rest0.head.h.z);
  const geo=o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(o.p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(o.n),3));g.setIndex(o.i);return g};
  const sk2=P({color:0xffffff,roughness:.5,specularIntensity:.5,sheen:.2,sheenRoughness:.6,sheenColor:new T.Color(1,.55,.4)}),hr2=P({color:new T.Color(0x3a2418),roughness:.5,specularIntensity:.55}),dk=P({color:0x140b09,roughness:.12,clearcoat:1,clearcoatRoughness:.04}),bw=P({color:0x24170f,roughness:.7}),mo=P({color:0x5a1c1a,roughness:.5}),tg=P({color:0xd9606a,roughness:.45}),wt=new T.MeshBasicMaterial({color:0xffffff}),th=P({color:0xffffff,roughness:.3});
  sk2.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSP=position-vec3(0.,.24,0.);');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vSP; float hsh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}').replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.rgb=vec3(.80,.462,.262); { float y=vSP.y,ax=abs(vSP.x),z=vSP.z; float jaw=1.0-smoothstep(-.158,-.106,y-smoothstep(.1,.2,ax)*.09); float must=1.0-smoothstep(.55,1.0,length(vec2(vSP.x/.072,(y+.0955)/.0135))); float lip=1.0-smoothstep(0.,1.,length(vec2(vSP.x/.062,(y+.13)/.02))); float m=max(jaw,must*.62)*(1.0-lip)*smoothstep(-.06,.06,z); vec3 c=vSP*560.0; float sp=step(.45,hsh(floor(c)))*.75+.25*hsh(floor(c*.5+7.0)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.060,.038,.030),m*(.44+.44*sp)); }`);WRAP('0.42,0.16,0.10')(q)};
  hr2.onBeforeCompile=q=>WRAP('0.25,0.2,0.18')(q);
  const ad=(g,m,x,y,z,p=HD,c=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!c;o.receiveShadow=true;p.add(o);return o};const SG=(r,a=40,b=28)=>new T.SphereGeometry(r,a,b);
  ad(geo(TY.skin),sk2,0,0,0);ad(geo(TY.hair),hr2,0,0,0);
  const EY=[-1,1].map(q=>{const e=new T.Group();e.position.set(q*.095,.25,.2);HD.add(e);ad(SG(.04),dk,0,0,0,e,0).scale.set(.85,1.1,.45);ad(SG(.011,16,12),wt,.012,.016,.0165,e,0);return e});
  const BR=[-1,1].map(q=>{const g=new T.CapsuleGeometry(.0112,.066,10,20);g.rotateZ(Math.PI/2);const o=ad(g,bw,q*.1,.313,.203,HD,0);o.scale.z=.9;return o});
  const MG=new T.Group();MG.position.set(0,.11,.2);HD.add(MG);const MO=ad(SG(.05),mo,0,0,0,MG,0),TN=ad(SG(.03),tg,0,-.012,.006,MG,0),SM=ad(new T.TorusGeometry(.045,.0085,14,40,Math.PI),mo,0,.03,.004,MG,0);SM.rotation.z=Math.PI;SM.scale.set(1.05,.62,1);SM.position.y=.016;
  const face=o=>{const v=n=>o[n]||0,bl=Math.min(1,v('blink'));EY.forEach(e=>e.scale.set(1+.15*v('wide'),(1+.2*v('wide'))*(1-.9*bl),1));BR.forEach((b,i)=>{const q=i?1:-1;b.position.y=.313+.016*v('up')+(i?v('upL'):v('upR'))*.02;b.rotation.z=q*(.06*v('up')-.18*v('worry')+.16*v('frown'))});const op=v('open'),wd=v('wd');const tk=op>.05;SM.visible=!tk&&v('smile')>.3;MO.visible=!SM.visible;MO.scale.set(tk?.62+.30*wd+.10*op:.5,tk?.10+.46*op:.1,.3);TN.visible=op>.45;TN.scale.set(.75,.28+.2*op,.3);};
  face({smile:1});
  return{face,HD,J,G,I,M,U,bones,b:bi,r:rest0,meshes,morph,X};
}
// ---- pose: everything in body space, so it reads the same however the body floats
const mkB=(d,n)=>{const x=d.clone().normalize(),z=n.clone().addScaledVector(x,-n.dot(x)).normalize(),y=z.clone().cross(x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));};
export function posing(R){const b=R.b,r=R.r,E=(x,y,z)=>Q().setFromEuler(new T.Euler(x,y,z,'YXZ'));const W={};
  const wq=n=>{const o=b[n];const q=Q();let p=o;const st=[];while(p&&p.isBone){st.push(p);p=p.parent}for(let i=st.length-1;i>=0;i--)q.multiply(st[i].quaternion);return q},wp=n=>{const st=[];let p=b[n];while(p&&p.isBone){st.push(p);p=p.parent}const q=Q(),v=V();for(let i=st.length-1;i>=0;i--){v.add(st[i].position.clone().applyQuaternion(q));q.multiply(st[i].quaternion)}return v};
  const setW=(n,q)=>{const pn=r[n].p;const p=pn?wq(pn):Q();b[n].quaternion.copy(p.invert().multiply(q))};
  const len=(a,c)=>r[a].h.distanceTo(r[c].h);
  const ik2=(A,B,la,lb,pole)=>{const D=B.clone().sub(A);let l=D.length();const mx=(la+lb)*.9985,mn=Math.abs(la-lb)*1.05+.2;const ll=cl(l,mn,mx);D.multiplyScalar(1/(l||1));const x=(la*la-lb*lb+ll*ll)/(2*ll),h=Math.sqrt(Math.max(0,la*la-x*x)),p=pole.clone().addScaledVector(D,-pole.dot(D)).normalize();return[A.clone().addScaledVector(D,x).addScaledVector(p,h),A.clone().addScaledVector(D,ll)]};
  const FN={};for(const s of['L','R']){const sg=s==='L'?1:-1,w=r['wrist.'+s].h,mid=r['finger3-1.'+s].h,ix=r['finger2-1.'+s].h,pk=r['finger5-1.'+s].h;const d=mid.clone().sub(w).normalize(),side=ix.clone().sub(pk).normalize(),pn=d.clone().cross(side).multiplyScalar(sg).normalize();FN[s]={d,pn,side,sg};}
  // o: root{p,q}, spine[x,y,z], chest, neck, head [pitch,yaw,roll], shL/shR, armL/armR {t:Vector3, pole, dir, palm, f:[curl x5], sp}, legL/legR {t,pole,foot}
  return function pose(o){for(const k in b){b[k].quaternion.identity();b[k].position.copy(b[k].userData.p0)}
    const sp=o.spine||[0,0,0],ch=o.chest||[0,0,0],nk=o.neck||[0,0,0],hd=o.head||[0,0,0];
    if(o.hip)b.root.position.add(V(...o.hip));if(o.pel)b.root.quaternion.copy(E(...o.pel));
    for(const n of['spine05','spine04','spine03'])b[n].quaternion.copy(E(sp[0]/3,sp[1]/3,sp[2]/3));for(const n of['spine02','spine01'])b[n].quaternion.copy(E(ch[0]/2,ch[1]/2,ch[2]/2));
    b.neck01.quaternion.copy(E(nk[0]*.5+hd[0]*.18,nk[1]*.5+hd[1]*.2,nk[2]*.5+hd[2]*.2));b.neck02.quaternion.copy(E(nk[0]*.5+hd[0]*.17,nk[1]*.5+hd[1]*.2,nk[2]*.5+hd[2]*.2));b.head.quaternion.copy(E(hd[0]*.65,hd[1]*.6,hd[2]*.6));
    const br=o.breath||0;b.spine02.position.z+=br*.05;b.spine01.position.y+=br*.04;
    for(const s of['L','R']){const sg=s==='L'?1:-1,a=o['arm'+s];if(!a)continue;const c=a.cl||[0,0];b['clavicle.'+s].quaternion.copy(E(0,-sg*c[1],sg*c[0]));
      const A=wp('upperarm01.'+s),la=len('upperarm01.'+s,'lowerarm01.'+s),lb=len('lowerarm01.'+s,'wrist.'+s);const cq=a.world?Q():wq('spine01');let t=a.world?a.t.clone():a.t.clone().applyQuaternion(cq).add(wp('spine01'));const pole=(a.pole||V(sg*.6,-1,-.5)).clone().applyQuaternion(cq);
      const[el,wr]=ik2(A,t,la,lb,pole);const n1=el.clone().sub(A).cross(wr.clone().sub(el));if(n1.length()<1e-3)n1.copy(pole).cross(wr.clone().sub(A));n1.normalize();
      const r0=r['upperarm01.'+s].h,r1=r['lowerarm01.'+s].h,r2=r['wrist.'+s].h,n0=r1.clone().sub(r0).cross(r2.clone().sub(r1)).normalize();
      const qU=mkB(el.clone().sub(A),n1).multiply(mkB(r1.clone().sub(r0),n0).invert()),qF=mkB(wr.clone().sub(el),n1).multiply(mkB(r2.clone().sub(r1),n0).invert());
      setW('upperarm01.'+s,qU);
      // hand
      const F=FN[s];let dir=(a.dir||wr.clone().sub(el).normalize().applyQuaternion(cq.clone().invert())).clone().applyQuaternion(cq).normalize(),pal=(a.palm||V(0,-1,0)).clone().applyQuaternion(cq);
      const qH=mkB(dir,pal).multiply(mkB(F.d,F.pn).invert());
      // forearm: share the hand's twist
      const ax=wr.clone().sub(el).normalize(),rel=qH.clone().multiply(qF.clone().invert()),tw=2*Math.atan2(V(rel.x,rel.y,rel.z).dot(ax),rel.w);const tt=((tw+Math.PI*3)%(Math.PI*2))-Math.PI;
      setW('lowerarm01.'+s,Q().setFromAxisAngle(ax,tt*.3).multiply(qF));setW('lowerarm02.'+s,Q().setFromAxisAngle(ax,tt*.72).multiply(qF));setW('wrist.'+s,qH);
      W['tip'+s]=()=>{const q=wq('finger2-3.'+s),p=wp('finger2-3.'+s);return r['finger2-3.'+s].t.clone().sub(r['finger2-3.'+s].h).applyQuaternion(q).add(p)};const f=a.f||[.25,.3,.35,.4,.45],sprd=a.sp||0;for(let i=1;i<=5;i++)for(let j=1;j<=3;j++){const n=`finger${i}-${j}.${s}`;const u=f[i-1];let ax2=F.side.clone().multiplyScalar(-F.sg).normalize(),an;if(i===1){const td=r['finger1-3.'+s].h.clone().sub(r['finger1-1.'+s].h).normalize();ax2=td.clone().cross(F.pn).normalize();an=u*(j===1?.45:.75)}else an=u*(j===1?1.25:j===2?1.6:1.1);
        if(i>1){const td=r[`finger${i}-2.${s}`].h.clone().sub(r[`finger${i}-1.${s}`].h).normalize();ax2=td.clone().cross(F.pn).normalize()}
        const q=Q().setFromAxisAngle(ax2,an);if(j===1&&i>1)q.premultiply(Q().setFromAxisAngle(F.pn,(i-3)*sprd*.18*F.sg*-1));if(j===1&&i===1&&a.th)q.premultiply(Q().setFromAxisAngle(F.pn,a.th*F.sg));b[n].quaternion.copy(q)}
      W['h'+s]=wr;}
    for(const s of['L','R']){const sg=s==='L'?1:-1,l=o['leg'+s];if(!l)continue;const A=wp('upperleg01.'+s),la=len('upperleg01.'+s,'lowerleg01.'+s),lb=len('lowerleg01.'+s,'foot.'+s),rt=wq('root');let t=l.t.clone();if(l.local)t.applyQuaternion(rt).add(wp('root'));const pole=(l.pole||V(sg*.15,0,1)).clone();if(l.local)pole.applyQuaternion(rt);
      const[kn,an]=ik2(A,t,la,lb,pole),n1=kn.clone().sub(A).cross(an.clone().sub(kn)).normalize(),r0=r['upperleg01.'+s].h,r1=r['lowerleg01.'+s].h,r2=r['foot.'+s].h;let n0=V(1,0,0);const nn=n1.length()>.5?n1:V(1,0,0);
      // knee axis = +x at rest
      const dU=kn.clone().sub(A),dL=an.clone().sub(kn);const flip=nn.clone();setW('upperleg01.'+s,mkB(dU,flip).multiply(mkB(r1.clone().sub(r0),n0).invert()));setW('lowerleg01.'+s,mkB(dL,flip).multiply(mkB(r2.clone().sub(r1),n0).invert()));
      const fo=l.foot||[0,sg*.15,0],fq=E(...fo);if(l.local)fq.premultiply(rt);setW('foot.'+s,fq);if(l.toe)b['toe1-1.'+s].quaternion.copy(E(l.toe,0,0));}
    // gaze: o.look = Vector3 in body space, or eye [yaw,pitch]
    const ey=o.eye||[0,0];for(const s of['L','R'])b['eye'+s].quaternion.copy(E(ey[1],ey[0]+(o.verge||0)*(s==='L'?-1:1),0));
    return{wp,wq,W};};
}
