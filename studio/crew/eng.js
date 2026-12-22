/* engine: HDR accumulation motion blur, planar wet reflections, DOF, bloom + anamorphic streak, grade */
window.ENG = (K, G) => { const T3 = THREE, R = K.renderer, S = K.scene, W = 1080, H = 1920;
  R.toneMapping = T3.NoToneMapping; R.autoClear = true; R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFShadowMap; R.shadowMap.autoUpdate = false;
  const rt = (w, h, o = {}) => new T3.WebGLRenderTarget(w, h, Object.assign({ type: T3.HalfFloatType, depthBuffer: false }, o));
  const FW = 826, FH = 1468, main = rt(W, H, { depthBuffer: true, depthTexture: new T3.DepthTexture(W, H) }), fast = rt(FW, FH, { depthBuffer: true, depthTexture: new T3.DepthTexture(FW, FH) }), acc = rt(W, H), dof = rt(W / 2, H / 2);
  const q = [rt(270, 480), rt(270, 480)], e = [rt(68, 120), rt(68, 120)], s = [rt(270, 480), rt(270, 480)], mir = rt(405, 720, { depthBuffer: true });
  const cam2 = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc2 = new T3.Scene(), quad = new T3.Mesh(new T3.PlaneGeometry(2, 2)); quad.frustumCulled = false; sc2.add(quad);
  const vs = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const mat = (fs, u, o = {}) => new T3.ShaderMaterial(Object.assign({ vertexShader: vs, fragmentShader: 'varying vec2 v;\n' + fs, uniforms: u, depthTest: false, depthWrite: false }, o));
  const add = mat('uniform sampler2D a; uniform float k; void main(){ gl_FragColor = vec4(min(texture2D(a, v).rgb, vec3(24.0)) * k, 1.0); }', { a: { value: null }, k: { value: 1 } }, { blending: T3.CustomBlending, blendSrc: T3.OneFactor, blendDst: T3.OneFactor, blendEquation: T3.AddEquation, transparent: true });
  const bright = mat('uniform sampler2D a; uniform vec2 px; uniform float th; void main(){ vec3 c = vec3(0.0); for (int i=0;i<4;i++) for (int j=0;j<4;j++) c += texture2D(a, v + (vec2(float(i),float(j)) - 1.5) * px).rgb; c /= 16.0; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(th, th * 2.2, m), 1.0); }', { a: { value: null }, px: { value: new T3.Vector2(1 / W, 1 / H) }, th: { value: 1.0 } });
  const blur = mat('uniform sampler2D a; uniform vec2 d; void main(){ vec3 c = texture2D(a, v).rgb * 0.227; c += (texture2D(a, v + d*1.385).rgb + texture2D(a, v - d*1.385).rgb) * 0.316; c += (texture2D(a, v + d*3.231).rgb + texture2D(a, v - d*3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }', { a: { value: null }, d: { value: new T3.Vector2() } });
  const DU = { a: { value: null }, dp: { value: main.depthTexture }, nr: { value: 0.1 }, fr: { value: 200 }, fd: { value: 5 }, ap: { value: 0 } };
  const coc = 'uniform sampler2D dp; uniform float nr, fr, fd, ap; float lin(vec2 u){ float z = texture2D(dp, u).r * 2.0 - 1.0; return 2.0*nr*fr/(fr+nr-z*(fr-nr)); } float coc(vec2 u){ float d = lin(u); return clamp(ap * (d - fd) / d, -1.0, 1.0); }\n';
  const dofM = mat('uniform sampler2D a;\n' + coc + 'void main(){ float c0 = abs(coc(v)); vec3 c = vec3(0.0); float w = 0.0; for (int i=0;i<26;i++){ float r = sqrt((float(i)+0.5)/26.0), th = float(i)*2.39996; vec2 o = r*vec2(cos(th), sin(th))*vec2(0.026, 0.026*0.5625); vec2 u = v + o; float cc = abs(coc(u)); float k = smoothstep(r*0.85-0.08, r*0.85+0.08, max(cc, c0*step(lin(v)-0.05, lin(u)))) + 0.0005; vec3 q = min(texture2D(a, u).rgb, vec3(6.0)); k *= 1.0 + 0.6*max(q.r, max(q.g, q.b)); c += q*k; w += k; } gl_FragColor = vec4(c/w, 1.0); }', DU);
  const FU = Object.assign({ b1: { value: null }, b2: { value: null }, st: { value: null }, dfx: { value: dof.texture }, t: { value: 0 }, bl: { value: 0.7 }, ca: { value: 0 }, fl: { value: new T3.Vector3() }, ex: { value: 1 }, sat: { value: 1.08 }, vhs: { value: 0 }, tint: { value: new T3.Vector3(1, 1, 1) }, rb: { value: 0 }, vg: { value: 0.5 } }, { a: { value: null }, dp: DU.dp, nr: DU.nr, fr: DU.fr, fd: DU.fd, ap: DU.ap });
  const fin = mat('uniform sampler2D a, b1, b2, st, dfx; uniform float t, bl, ca, ex, sat, vhs, rb, vg; uniform vec3 fl, tint;\n' + coc + `
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 smp(vec2 u){ vec3 c = texture2D(a, u).rgb; if (ap > 0.0) { float k = smoothstep(0.06, 0.22, abs(coc(u))); c = mix(c, texture2D(dfx, u).rgb, k); } return c; }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    void main(){ vec2 u = v; if (vhs > 0.0) { float l = floor(v.y*90.0); u.x += (h(vec2(l, floor(t*30.0))) - 0.5) * 0.05 * vhs * step(0.72, h(vec2(l*1.7, floor(t*24.0)))); u.x += 0.012*vhs*sin(v.y*30.0 + t*50.0); float bar = fract(v.y*1.3 + t*2.7); u.x += 0.09*vhs*smoothstep(0.93,1.0,bar); }
      vec2 d = u - 0.5; vec3 c;
      if (rb > 0.0) { c = vec3(0.0); for (int i=0;i<10;i++) c += smp(0.5 + d*(1.0 - rb*float(i)/10.0*dot(d,d)*4.0)); c /= 10.0; } else c = smp(u);
      if (ca > 0.0) { c.r = mix(c.r, smp(u + d*ca).r, 1.0); c.b = mix(c.b, smp(u - d*ca).b, 1.0); }
      c += (texture2D(b1, u).rgb * 0.55 + texture2D(b2, u).rgb * 0.85) * bl + texture2D(st, u).rgb * vec3(0.35, 0.7, 1.0) * bl * 0.55;
      c *= ex * tint; float vv = 1.0 - vg * smoothstep(0.18, 0.95, dot(d*vec2(1.25,1.0), d*vec2(1.25,1.0))*2.6); c *= vv;
      c = aces(c); float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l), c, sat); c = mix(c, c*vec3(0.93,1.01,1.09), (1.0-smoothstep(0.0,0.35,l))*0.7); c = mix(c, c*vec3(1.05,1.0,0.94), smoothstep(0.5,1.0,l)*0.6);
      c = pow(max(c, 0.0), vec3(1.0/2.2)); c = mix(c, vec3(1.0), 0.0) + fl; c += (h(v*vec2(1080.0,1920.0)+fract(t)*91.0) - 0.5) * 0.028; if (vhs > 0.0) c *= 1.0 - 0.16*vhs*step(0.5, fract(v.y*320.0));
      gl_FragColor = vec4(c, 1.0); }`, FU);
  const pass = (m, dst, tex) => { if (tex) m.uniforms.a.value = tex; quad.material = m; R.setRenderTarget(dst); R.render(sc2, cam2); };
  // planar mirror
  const vc = new T3.PerspectiveCamera(), tm = new T3.Matrix4(), v3 = new T3.Vector3(), tg = new T3.Vector3(), up = new T3.Vector3();
  G.mirU.tMir.value = mir.texture; G.mirU.mMir.value = tm;
  const mirror = cam => { cam.updateMatrixWorld(); v3.setFromMatrixPosition(cam.matrixWorld); tg.set(0, 0, -1).applyQuaternion(cam.quaternion).add(v3); up.set(0, 1, 0).applyQuaternion(cam.quaternion); vc.position.set(v3.x, -v3.y, v3.z); vc.up.set(-up.x, up.y, -up.z); vc.up.set(up.x, -up.y, up.z).negate(); vc.lookAt(tg.x, -tg.y, tg.z); vc.fov = Math.min(120, cam.fov * 1.22); vc.aspect = cam.aspect; vc.near = cam.near; vc.far = cam.far; vc.updateProjectionMatrix(); vc.updateMatrixWorld(); vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
    tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse); G.noMirror.forEach(o => { o.userData.vv = o.visible; o.visible = false; }); R.setRenderTarget(mir); R.render(S, vc); G.noMirror.forEach(o => o.visible = o.userData.vv); };
  const frame = (t, N, shutter, step, fx) => { const cam = K.cam; R.setRenderTarget(acc); R.setClearColor(0x000000, 1); R.clear();
    for (let k = 0; k < N; k++) { step(t + (N > 1 ? (k / N) * shutter : 0)); R.setClearColor(G.bg, 1); if (k === 0) { R.shadowMap.needsUpdate = true; mirror(cam); } else if (N <= 3) R.shadowMap.needsUpdate = true;
      const tgt = N >= 4 ? fast : main, tw = tgt.width, th = tgt.height; if (N > 1) cam.setViewOffset(tw, th, N === 2 ? (k ? .25 : -.25) : ((k * .618) % 1) - .5, N === 2 ? (k ? -.25 : .25) : ((k + .5) / N) - .5, tw, th); R.setRenderTarget(tgt); R.render(S, cam); if (N > 1) cam.clearViewOffset(); R.autoClear = false; add.uniforms.k.value = 1 / N; pass(add, acc, tgt.texture); R.autoClear = true; DU.dp.value = tgt.depthTexture; }
    DU.nr.value = cam.near; DU.fr.value = cam.far; DU.fd.value = fx.focus || 5; DU.ap.value = fx.ap || 0; if (fx.ap) pass(dofM, dof, acc.texture);
    bright.uniforms.th.value = 1.25; pass(bright, q[0], acc.texture); pass(blur, s[0], q[0].texture);
    let a = s[0].texture; for (const w of [2, 5, 11, 20]) { blur.uniforms.d.value.set(w / 270, 0); const o = a === s[0].texture ? s[1] : s[0]; pass(blur, o, a); a = o.texture; } FU.st.value = a;
    let b = q[0].texture; for (const [x, y] of [[1, 0], [0, 1], [2, 0], [0, 2]]) { blur.uniforms.d.value.set(x / 270, y / 480); const o = b === q[0].texture ? q[1] : q[0]; pass(blur, o, b); b = o.texture; } FU.b1.value = b;
    blur.uniforms.d.value.set(1.5 / 270, 1.5 / 480); pass(blur, e[0], b); let c = e[0].texture; for (const [x, y] of [[1, 0], [0, 1], [2, 0], [0, 2]]) { blur.uniforms.d.value.set(x / 68, y / 120); const o = c === e[0].texture ? e[1] : e[0]; pass(blur, o, c); c = o.texture; } FU.b2.value = c;
    FU.t.value = t; FU.ca.value = fx.ca || 0; FU.fl.value.setScalar(fx.flash || 0); FU.ex.value = fx.ex ?? 1; FU.sat.value = fx.sat ?? 1.1; FU.vhs.value = fx.vhs || 0; FU.rb.value = fx.rb || 0; FU.bl.value = fx.bloom ?? 0.7; FU.vg.value = fx.vg ?? 0.55; FU.tint.value.set(...(fx.tint || [1, 1, 1])); pass(fin, null, acc.texture); };
  return { frame }; };
