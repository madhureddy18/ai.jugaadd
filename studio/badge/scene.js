/* "4 free AI badges in one weekend" — colour-world studio. Badges slam onto a cyclorama and repaint the room. */
window.SCENE = { setup: { width: 1080, height: 1920, bg: 0x5b2be0, fog: null, fov: 30, bloom: false }, build(K, T) {
  const S = K.scene, R = K.renderer, W = T.cues, L = T.lines, D = T.D;
  const cl = K.clamp, pr = K.prog, eo = K.easeOut, ei = K.easeIn, ez = K.ease, eb = K.easeBack, lerp = K.lerp;
  K.shoot = () => {};
  THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float x = min(color.r, min(color.g, color.b)); float o = x < 0.08 ? x - 6.25*x*x : 0.04; color -= o; float pk = max(color.r, max(color.g, color.b)); if (pk < 0.76) return color; float d = 0.24; float np = 1.0 - d*d/(pk + d - 0.76); color *= np/pk; float g = 1.0 - 1.0/(0.15*(pk-np)+1.0); return mix(color, vec3(np), g); }`);
  R.toneMapping = THREE.CustomToneMapping; R.toneMappingExposure = 1.0;
  const ST = {}, EN = {}; L.forEach(l => { ST[l.id] = l.t; EN[l.id] = l.end; });
  // ---------- screen-space layout helpers
  const CY = 1.696, CZ = 4.85, HH = z => 2 * Math.tan(15 * Math.PI / 180) * (CZ - z);
  const at = (px, py, z) => new THREE.Vector3((px / 1080 - 0.5) * HH(z) * 9 / 16, CY + (0.5 - py / 1920) * HH(z), z);
  const sz = (px, z) => px / 1920 * HH(z);
  const SM = (c, r = 0.7, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0, envMapIntensity: 0.45 }, o));
  const RB = window.RoundedBoxGeometry;
  // ---------- studio reflections
  { const e = new THREE.Scene(); e.background = new THREE.Color(0x5a5a66);
    const pl = (w, h, i, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); e.add(m); };
    pl(5, 3, 9, [-4, 5, 4]); pl(1.2, 7, 7, [6, 1, 3]); pl(1, 6, 5, [-7, 0, 1]); pl(8, 1, 3, [0, -5, 4]); pl(3, 1, 8, [2, 6, 5]);
    S.environment = new THREE.PMREMGenerator(R).fromScene(e, 0.02).texture; }
  const key = new THREE.DirectionalLight(0xfff4e4, 2.5); key.position.set(-1.9, 4.6, 5.2); key.target.position.set(0, 1.4, -1); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 3, bottom: -2.6, near: 0.5, far: 14 }); S.add(key, key.target);
  S.add(new THREE.HemisphereLight(0xffffff, 0xb9a8c8, 1.05));
  const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(3.5, 3, -1.2); S.add(rim);
  // ---------- colour worlds: the wall repaints outward from every impact
  const WORLDS = [[-1, 0x5a28e8, null], [ST.stop, 0xe41f3f, [540, 560]], [W.google2, 0xffc400, [760, 760]], [W.openai2, 0x00876a, [760, 760]], [W.anthropic2, 0xff6326, [760, 760]], [W.ibm2, 0x1450ff, [760, 760]], [ST.total, 0xff4f9a, [540, 330]], [ST.monday, 0x5a28e8, [540, 700]], [W.comment - 0.1, 0xffc400, [540, 435]]];
  const U = { uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uC: { value: new THREE.Vector3() }, uR: { value: 99 } };
  const paint = m => { m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(position,1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform vec3 uA,uB,uC; uniform float uR;')
      .replace('#include <color_fragment>', `float dd = distance(vWP, uC); float an = atan(vWP.y-uC.y, vWP.x-uC.x);
        float e = uR + 0.07*sin(an*7.0+uR*2.0) + 0.045*sin(an*13.0-uR*3.0); float k = 1.0 - smoothstep(e-0.012, e+0.012, dd);
        float band = smoothstep(e-0.2, e-0.19, dd) * k;
        diffuseColor.rgb *= mix(uA, mix(uB, mix(uB, vec3(1.0), 0.55), band), k);`); }; return m; };
  { const pts = [[8, 0]]; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI / 2; pts.push([-1.5 - Math.sin(a), 1 - Math.cos(a)]); } pts.push([-2.5, 9]);
    const v = [], ix = []; pts.forEach(([z, y]) => v.push(-9, y, z, 9, y, z)); for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
    const m = new THREE.Mesh(g, paint(SM(0xffffff, 0.92, { side: 2, envMapIntensity: 0.12 }))); m.receiveShadow = true; S.add(m); }
  const stool = new THREE.Mesh(new RB(0.62, 0.52, 0.52, 5, 0.12), paint(SM(0xffffff, 0.8))); stool.position.set(0, 0.27, -0.03); stool.castShadow = stool.receiveShadow = true; S.add(stool);
  // ---------- Maddie
  const M = K.makeToyMaddie({ seatY: 0.56, shirt: 0x2456c9, pants: 0x232a3d, skin: 0xecb98f }); S.add(M.g);
  M.head.traverse(o => { if (o.geometry && o.geometry.type === 'CircleGeometry') o.visible = false; });
  window.__beard(M);
  const POSE = { rest: [[-0.3, 0.05, -0.1], [-0.3, 0.05, -0.1]], up: [[-0.7, 0.95, -1.25], [-0.7, 0.95, -1.25]], shrug: [[-0.2, 0.95, -0.95], [-0.2, 0.95, -0.95]], point: [[-0.3, 0.05, -0.1], [-1.5, 0.35, -1.45]],
    hold: [[-0.3, 0.05, -0.1], [-0.35, 0.95, -0.95]], fists: [[-1.0, 0.25, -1.75], [-1.0, 0.25, -1.75]], cheer: [[-2.2, 1.05, -0.7], [-2.2, 1.05, -0.7]], chin: [[-0.3, 0.05, -0.1], [-0.72, -0.22, -1.7]] };
  const ACT = [[0, 'up'], [W.free - 0.1, 'cheer'], [W.weekend + 0.3, 'fists'], [ST.stop - 0.1, 'shrug'], [ST.google, 'point'], [W.lunch - 0.25, 'hold'], [ST.openai - 0.1, 'point'], [W.twenty - 0.1, 'chin'], [W.eighty + 0.1, 'fists'], [ST.claude, 'point'], [W.zero - 0.1, 'shrug'], [ST.ibm, 'up'], [W.recruiters, 'point'], [ST.total, 'chin'], [W.oneweekend - 0.1, 'fists'], [ST.monday, 'rest'], [W.this - 0.1, 'cheer'], [ST.cta, 'point'], [W.badge + 0.5, 'up'], [ST.follow, 'fists']];
  const act = t => { let i = 0; while (i < ACT.length - 1 && t >= ACT[i + 1][0]) i++; const b = POSE[ACT[i][1]], a = POSE[ACT[Math.max(0, i - 1)][1]], k = eb(pr(t, ACT[i][0], ACT[i][0] + 0.32));
    return a.map((q, s) => q.map((v, j) => lerp(v, b[s][j], k))); };
  // sandwich for the lunch-break gag
  const lunch = new THREE.Group(); { const tri = (h, c, s = 1, r = 0.8) => { const sh = new THREE.Shape(); sh.moveTo(-0.13 * s, -0.08 * s); sh.lineTo(0.13 * s, -0.08 * s); sh.lineTo(0, 0.13 * s); sh.closePath(); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.008, bevelSegments: 3 }), SM(c, r)); m.castShadow = true; lunch.add(m); return m; };
    tri(0.035, 0xf4d9a4).position.z = 0; tri(0.012, 0x5fd13a, 1.1).position.z = 0.055; tri(0.014, 0xe5352f, 1.02).position.z = 0.085; tri(0.012, 0xffc928, 1.07).position.z = 0.115; tri(0.035, 0xf4d9a4).position.z = 0.145; }
  S.add(lunch); lunch.visible = false;
  // ---------- badges (enamel pins)
  const shapes = {
    scallop: () => { const s = new THREE.Shape(); for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, r = 0.94 + 0.06 * Math.cos(a * 12); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return s; },
    octo: () => { const s = new THREE.Shape(); for (let i = 0; i <= 200; i++) { const a = i / 200 * Math.PI * 2, q = ((a + Math.PI / 8) % (Math.PI / 4)) - Math.PI / 8, r = Math.min(0.93 / Math.cos(q), 0.985); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return s; },
    shield: () => { const s = new THREE.Shape(); s.moveTo(-0.62, 0.9); s.lineTo(0.62, 0.9); s.quadraticCurveTo(0.86, 0.9, 0.86, 0.66); s.lineTo(0.86, 0.0); s.bezierCurveTo(0.86, -0.55, 0.35, -0.82, 0, -1.0); s.bezierCurveTo(-0.35, -0.82, -0.86, -0.55, -0.86, 0.0); s.lineTo(-0.86, 0.66); s.quadraticCurveTo(-0.86, 0.9, -0.62, 0.9); return s; },
    squircle: () => { const s = new THREE.Shape(); for (let i = 0; i <= 200; i++) { const a = i / 200 * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), r = 0.9 / Math.pow(Math.pow(Math.abs(c), 4.5) + Math.pow(Math.abs(q), 4.5), 1 / 4.5); s[i ? 'lineTo' : 'moveTo'](c * r, q * r); } return s; } };
  const icons = {
    bulb: x => { x.beginPath(); x.arc(0, -20, 88, Math.PI * 0.8, Math.PI * 2.2); x.lineTo(44, 78); x.lineTo(-44, 78); x.closePath(); x.fill(); x.fillRect(-42, 92, 84, 18); x.fillRect(-28, 120, 56, 16); },
    chat: x => { x.beginPath(); x.roundRect(-120, -95, 240, 170, 50); x.fill(); x.beginPath(); x.moveTo(-60, 60); x.lineTo(-80, 128); x.lineTo(5, 66); x.fill(); x.globalCompositeOperation = 'destination-out'; [-58, 0, 58].forEach(c => { x.beginPath(); x.arc(c, -10, 17, 0, 7); x.fill(); }); x.globalCompositeOperation = 'source-over'; },
    book: x => { x.beginPath(); x.moveTo(-8, -60); x.quadraticCurveTo(-70, -105, -135, -80); x.lineTo(-135, 85); x.quadraticCurveTo(-70, 62, -8, 105); x.fill(); x.beginPath(); x.moveTo(8, -60); x.quadraticCurveTo(70, -105, 135, -80); x.lineTo(135, 85); x.quadraticCurveTo(70, 62, 8, 105); x.fill(); },
    chip: x => { x.beginPath(); x.roundRect(-78, -78, 156, 156, 24); x.fill(); for (let i = -1; i < 2; i++) for (const s of [-1, 1]) { x.fillRect(i * 46 - 10, s * 104 - 18, 20, 36); x.fillRect(s * 104 - 18, i * 46 - 10, 36, 20); } x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect(-40, -40, 80, 80, 12); x.fill(); x.globalCompositeOperation = 'source-over'; } };
  const mkBadge = ({ shape, enamel, metal, ink, name, icon, fs }) => { const g = new THREE.Group(), sh = shapes[shape]();
    const ex = (s, d, b, m, z, k) => { const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 40 }), m); o.scale.set(k, k, 1); o.position.z = z; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const mM = SM(metal, 0.2, { metalness: 1, envMapIntensity: 2.6 }); ex(sh, 0.1, 0.05, mM, -0.08, 0.95);
    ex(sh, 0.02, 0.022, SM(enamel, 0.2, { envMapIntensity: 0.7 }), 0.07, 0.83);
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'); x.translate(512, 512); x.fillStyle = ink; x.save(); x.translate(0, -165); x.scale(1.3, 1.3); icons[icon](x); x.restore();
    x.font = `900 ${fs}px "Archivo Black"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, 0, 125); x.font = '900 78px "Archivo Black"'; x.fillText('F R E E', 6, 258);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 1.66), SM(0xffffff, 0.35, { map: tx, transparent: true, envMapIntensity: 0.8 })); f.position.z = 0.118; g.add(f); S.add(g); return g; };
  const B = {
    google: mkBadge({ shape: 'scallop', enamel: 0xe60f2e, metal: 0xffcf5a, ink: '#fff', name: 'GOOGLE', icon: 'bulb', fs: 176 }),
    openai: mkBadge({ shape: 'octo', enamel: 0xf4f6f8, metal: 0xdfe6ee, ink: '#0b0f14', name: 'OPENAI', icon: 'chat', fs: 182 }),
    anthropic: mkBadge({ shape: 'shield', enamel: 0x2b1240, metal: 0xffb98a, ink: '#ffe9d2', name: 'ANTHROPIC', icon: 'book', fs: 118 }),
    ibm: mkBadge({ shape: 'squircle', enamel: 0x8fe0ff, metal: 0xeaf2ff, ink: '#04184f', name: 'IBM', icon: 'chip', fs: 235 }) };
  const NM = ['google', 'openai', 'anthropic', 'ibm'], ZW = -2.28;
  // keyframes per badge: [t, px, py, z, sizePx(half-diameter*2), ry, ease]
  const KF = { google: [], openai: [], anthropic: [], ibm: [] }, IMP = [];
  const slam = (n, t, px, py, s, spin = 1) => { KF[n].push([t - 0.42, lerp(px, 540, 0.5), py - 120, 2.6, s * 2.5, -1.0 * spin, 'cut'], [t, px, py, ZW, s, 0, 'in']); IMP.push([t, px, py, n]); };
  const P4 = [[292, 400], [788, 400], [292, 850], [788, 850]];
  NM.forEach((n, i) => { const tt = W['h_' + n]; slam(n, tt, P4[i][0], P4[i][1], 430, i % 2 ? -1 : 1);
    KF[n].push([W.free - 0.05, ...P4[i], ZW, 430, 0, 'hold'], [W.free + 0.55, P4[i][0], P4[i][1], ZW + 0.35, 400, Math.PI * 2, 'out'], [ST.stop - 0.3, P4[i][0], P4[i][1], ZW + 0.35, 400, Math.PI * 2, 'hold'], [ST.stop + 0.12, P4[i][0] * 1.6 - 324, -500, 0.5, 400, 9, 'in']); });
  KF.google[0][0] = -0.35; // already flying at frame one
  const SEC = { google: [W.google2, ST.openai], openai: [W.openai2, ST.claude], anthropic: [W.anthropic2, ST.ibm], ibm: [W.ibm2, ST.total] };
  const RAIL = i => [330 + i * 140, 215];
  NM.forEach((n, i) => { const [a, b] = SEC[n]; slam(n, a, 760, 790, 470, i % 2 ? -1 : 1); if (n === 'openai') KF[n].push([W.twenty - 0.15, 760, 790, ZW, 470, 0, 'hold'], [W.twenty + 0.2, 815, 862, ZW, 350, 0, 'io']);
    KF[n].push(n === 'openai' ? [b - 0.38, 815, 862, ZW, 350, 0, 'hold'] : [b - 0.38, 760, 790, ZW, 470, 0, 'hold'], [b + 0.02, ...RAIL(i), -0.6, 112, Math.PI * 2, 'io']);
    const t0 = ST.total + 0.05 + i * 0.07; KF[n].push([t0, ...RAIL(i), -0.6, 112, Math.PI * 2, 'hold'], [t0 + 0.45, 172 + i * 245, 800, -1.9, 226, Math.PI * 4, 'back'], [ST.monday - 0.2, 172 + i * 245, 800, -1.9, 226, Math.PI * 4, 'hold'], [ST.monday + 0.15, 172 + i * 245, -300, -1.0, 236, Math.PI * 4, 'in']);
    const tm = W.looks + i * 0.2; KF[n].push([tm - 0.001, 300 + (i % 2) * 480, -300, 1.2, 240, Math.PI * 2, 'cut'], [tm + 0.3, 362 + (i % 2) * 356, 639 + (i >> 1) * 198, -1.02, 176, 0, 'in'], [W.comment - 0.42, 362 + (i % 2) * 356, 639 + (i >> 1) * 198, -1.02, 176, 0, 'hold'], [W.comment - 0.06, 330 + (i % 2) * 420, -300, 0, 200, 3, 'in']);
    IMP.push([tm + 0.3, 362 + (i % 2) * 356, 639 + (i >> 1) * 198, 'small']);
    KF[n].push([W.links - 0.35 + i * 0.08, 190 + i * 233, 1050, -0.8, 60, 0, 'cut'], [W.links + 0.05 + i * 0.08, 190 + i * 233, 850, -0.8, 205, Math.PI * 2, 'back'], [D + 9, 190 + i * 233, 850, -0.8, 205, Math.PI * 2, 'hold']); });
  const EZ = { in: k => k * k * k, out: eo, io: ez, back: eb, hold: () => 1, cut: () => 1 };
  const placeB = (n, t) => { const g = B[n], k = KF[n]; if (t < k[0][0]) { g.visible = false; return; } let i = 0; while (i < k.length - 1 && t >= k[i + 1][0]) i++; const a = k[i], b = k[i + 1]; let q = a.slice(1, 6);
    if (b && b[6] !== 'cut') { const u = EZ[b[6]](pr(t, a[0], b[0])); if (b[6] !== 'hold') q = q.map((v, j) => lerp(v, b[j + 1], u)); }
    g.visible = q[1] > -260; const p = at(q[0], q[1], q[2]); g.position.copy(p); let s = sz(q[3], q[2]) / 2, sq = 0; IMP.forEach(m => { if (m[3] === n && t >= m[0] && t < m[0] + 0.7) sq = Math.exp(-(t - m[0]) * 8) * Math.cos((t - m[0]) * 26); });
    const settled = Math.abs(q[2] - ZW) < 0.01; g.scale.set(s * (1 + 0.16 * sq), s * (1 + 0.16 * sq), s * (1 - 0.5 * sq)); g.rotation.set(0.05 * Math.sin(t * 1.9 + s), q[4] + 0.2 * Math.sin(t * 1.5 + NM.indexOf(n)) * (settled ? 1 : 0.7), 0.05 * Math.sin(t * 1.2 + NM.indexOf(n) * 2) + 0.25 * sq);
    if (settled) g.position.z += s * 0.28; };
  // ---------- impact confetti
  const NC = 340, conf = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.02, 0.004), SM(0xffffff, 0.5), NC); conf.castShadow = true; conf.frustumCulled = false; S.add(conf);
  const rng = K.rng(77), CP = Array.from({ length: NC }, () => [rng(), rng(), rng(), rng(), rng(), rng()]), dum = new THREE.Object3D();
  { const pal = [0xffd21f, 0xff4f9a, 0x2fd6ff, 0xffffff, 0x3ef08a, 0xff6326].map(c => new THREE.Color(c)); for (let i = 0; i < NC; i++) conf.setColorAt(i, pal[i % 6]); }
  const confetti = t => { let n = 0; const evs = IMP.map(m => [m[0], m[1], m[2], m[3] === 'small' ? 12 : 44]).concat([[W.this + 0.15, 200, 1100, 85], [W.this + 0.15, 880, 1100, 85]]);
    evs.forEach((m, e) => { const dt = t - m[0]; if (dt < 0 || dt > 1.7) return; const o = at(m[1], m[2], m[3] > 60 ? -0.6 : ZW + 0.3);
      for (let i = 0; i < m[3] && n < NC; i++) { const c = CP[(i + e * 31) % NC], a = c[0] * 6.283, v = (0.7 + c[1] * 2.1), big = m[3] > 60; const vx = Math.cos(a) * v * (big ? 0.55 : 1), vy = (big ? 3.4 + c[1] * 1.8 : Math.sin(a) * v + 0.9), dr = 1 - Math.exp(-dt * 2.2);
        dum.position.set(o.x + vx * dr * 0.6 + (big ? 0 : Math.cos(a) * 0.3), o.y + vy * dr * 0.6 + (big ? 0 : Math.sin(a) * 0.3) - 1.5 * dt * dt * 0.6, o.z + (0.3 + c[2] * 1.6) * dr * 0.7); dum.rotation.set(c[3] * 6 + dt * 9 * c[4], c[4] * 6 + dt * 7, c[5] * 6); dum.scale.setScalar(cl(1.7 - dt) * (0.8 + c[5])); dum.updateMatrix(); conf.setMatrixAt(n++, dum.matrix); } });
    dum.scale.setScalar(0); dum.updateMatrix(); for (; n < NC; n++) conf.setMatrixAt(n, dum.matrix); conf.instanceMatrix.needsUpdate = true; };
  // ---------- giant block lettering painted in the room
  const block = (str, { px, py, w, h, col = '#ffffff', side = 'rgba(0,0,0,0.28)', z = -2.42 }) => { const cv = document.createElement('canvas'); cv.width = 1200; cv.height = Math.round(1200 * h / w); const x = cv.getContext('2d'); let fs = cv.height * 1.22; const F = f => x.font = `${f}px "Archivo Black"`; F(fs); const mw = x.measureText(str).width; if (mw > 1130) { fs *= 1130 / mw; F(fs); }
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const by = cv.height / 2 + fs * 0.35; x.fillStyle = side; const dep = Math.round(fs * 0.045); for (let i = dep; i > 0; i--) x.fillText(str, 600 + i, by + i); x.fillStyle = col; x.fillText(str, 600, by);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(sz(w, z), sz(h, z)), SM(0xffffff, 0.9, { map: tx, transparent: true, envMapIntensity: 0.6, depthWrite: false })); m.receiveShadow = true; m.position.copy(at(px, py, z)); m.userData.y = m.position.y; m.visible = false; S.add(m); return m; };
  const TXT = []; const say = (str, a, b, o) => TXT.push([block(str, o), a, b, o]);
  const INK = '#241400';
  say('FREE', W.free, W.all, { px: 540, py: 628, w: 860, h: 250, col: '#ffd21f', z: -1.2 });
  say('NOPE.', W.stopw + 0.32, ST.google - 0.1, { px: 540, py: 560, w: 980, h: 340 });
  say('45', W.fortyfive, W.lunch - 0.12, { px: 470, py: 500, w: 820, h: 470, col: INK }); say('MINUTES', W.fortyfive + 0.12, W.lunch - 0.12, { px: 330, py: 800, w: 480, h: 110, col: INK });
  say('1 LUNCH', W.lunch - 0.05, ST.openai - 0.08, { px: 520, py: 420, w: 940, h: 230, col: INK }); say('BREAK', W.lunch + 0.12, ST.openai - 0.08, { px: 300, py: 640, w: 470, h: 160, col: INK });
  say('70', W.seventy, W.twenty - 0.12, { px: 470, py: 500, w: 820, h: 470 }); say('MINUTES', W.seventy + 0.12, W.twenty - 0.12, { px: 330, py: 800, w: 480, h: 110 });
  say('80%', W.eighty, ST.claude - 0.08, { px: 330, py: 850, w: 520, h: 220, col: '#ffd21f' });
  say('2.5', W.twoandhalf, W.zero - 0.12, { px: 480, py: 500, w: 860, h: 430 }); say('HOURS', W.twoandhalf + 0.12, W.zero - 0.12, { px: 330, py: 800, w: 440, h: 120 });
  say('ZERO', W.zero, ST.ibm - 0.08, { px: 500, py: 420, w: 900, h: 300, col: '#ffffff' }); say('CODING', W.zero + 0.16, ST.ibm - 0.08, { px: 295, py: 650, w: 480, h: 150, col: '#ffffff' });
  say('10', W.ten, W.recruiters - 0.05, { px: 470, py: 500, w: 780, h: 470 }); say('HOURS', W.ten + 0.12, W.recruiters - 0.05, { px: 330, py: 800, w: 440, h: 120 });
  say('1 CLICK', W.recruiters + 0.05, ST.total - 0.08, { px: 540, py: 450, w: 960, h: 260 });
  const cnt = Array.from({ length: 16 }, (_, i) => block(String(i), { px: 540, py: 425, w: 760, h: 380 })); say('HOURS', W.fifteen, W.oneweekend - 0.1, { px: 540, py: 650, w: 380, h: 92, col: '#ffffff' });
  // ---------- paper certificate that gets ripped
  const cert = [0, 1].map(s => { const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 860; const x = cv.getContext('2d'); x.beginPath(); const mid = i => 600 + (i % 2 ? 34 : -30) + 14 * Math.sin(i * 2.3); if (s) { x.moveTo(1200, 0); x.lineTo(1200, 860); for (let i = 16; i >= 0; i--) x.lineTo(mid(i), i * 860 / 16); } else { x.moveTo(0, 0); x.lineTo(0, 860); for (let i = 16; i >= 0; i--) x.lineTo(mid(i), i * 860 / 16); } x.closePath(); x.clip();
    x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 1200, 860); x.strokeStyle = '#b58a2c'; x.lineWidth = 14; x.strokeRect(36, 36, 1128, 788); x.lineWidth = 4; x.strokeRect(60, 60, 1080, 740); x.textAlign = 'center'; x.fillStyle = '#2a2233'; x.font = '92px "Archivo Black"'; x.fillText('CERTIFICATE', 600, 215); x.font = '500 44px "Inter"'; x.fillText('of Very Serious AI Expertise', 600, 290); x.fillStyle = '#c9c2b4'; [380, 430, 480].forEach((y, i) => x.fillRect(300 - i * 20, y, 600 + i * 40, 14));
    x.save(); x.translate(600, 640); x.rotate(-0.06); x.fillStyle = '#e41f3f'; x.beginPath(); x.roundRect(-250, -86, 500, 172, 26); x.fill(); x.fillStyle = '#fff'; x.font = '124px "Archivo Black"'; x.fillText('$199', 0, 45); x.restore();
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(sz(860, -1.4), sz(616, -1.4), 12, 1), SM(0xffffff, 0.75, { map: tx, alphaTest: 0.5, side: 2 })); m.castShadow = true; S.add(m); return m; });
  // ---------- 20 question tiles
  const tiles = Array.from({ length: 20 }, (_, i) => { const mk = (bg, s, fg) => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 128, 128); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${s === '✓' ? 92 : 58}px "Archivo Black","DejaVu Sans"`; x.fillText(s, 64, 70); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return SM(0xffffff, 0.4, { map: tx }); };
    const ok = i < 16, sd = SM(0xe9f2ee, 0.5), q = mk('#ffffff', String(i + 1), '#00604b'), a = ok ? mk('#35e07c', '✓', '#ffffff') : mk('#d5e2dc', '–', '#8aa79c'); const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.22), [sd, sd, sd, sd, q, a]); m.castShadow = true; m.visible = false; S.add(m); return m; });
  // ---------- code tokens
  const toks = ['{ }', '</>', '();', 'def', '==', 'npm'].map((s, i) => { const m = block(s, { px: 540, py: 500, w: 260, h: 140, col: '#2b1240', side: 'rgba(0,0,0,0)', z: -1.3 }); m.castShadow = false; return m; });
  // ---------- cursor
  const cur = (() => { const s = new THREE.Shape(); [[0, 0], [0, -1], [0.24, -0.78], [0.4, -1.14], [0.58, -1.06], [0.42, -0.71], [0.72, -0.7]].forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.04, bevelSegments: 4 }), SM(0xffffff, 0.3)); const b = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.13, bevelThickness: 0.02, bevelSegments: 3 }), SM(0x11131c, 0.4)); b.position.z = -0.06; a.castShadow = b.castShadow = true; g.add(a, b); S.add(g); g.visible = false; return g; })();
  const seal = new THREE.Group(); { const g = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.22, 48), SM(0x22d46b, 0.3)); g.rotation.x = Math.PI / 2; const s = new THREE.Shape(); [[-0.55, 0.02], [-0.36, 0.22], [-0.12, -0.04], [0.4, 0.5], [0.6, 0.3], [-0.12, -0.44]].forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); const c = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), SM(0xffffff, 0.4)); c.position.z = 0.1; g.castShadow = true; seal.add(g, c); S.add(seal); seal.visible = false; }
  // ---------- calendar tiles
  const cal = ['SAT', 'SUN'].map((d, i) => { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#ff3355'; x.fillRect(0, 0, 512, 150); x.fillStyle = '#fff'; [130, 382].forEach(c => { x.beginPath(); x.arc(c, 75, 26, 0, 7); x.fill(); }); x.fillStyle = '#17131f'; x.textAlign = 'center'; x.font = '180px "Archivo Black"'; x.fillText(d, 256, 400); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const g = new THREE.Group(), bx = new THREE.Mesh(new RB(1.06, 1.06, 0.2, 4, 0.08), SM(0xffffff, 0.5)); bx.castShadow = true; const f = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98), SM(0xffffff, 0.55, { map: tx })); f.position.z = 0.102; g.add(bx, f); g.visible = false; S.add(g); return g; });
  // ---------- profile card
  const card = (() => { const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1200; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1200, 1200); const g = x.createLinearGradient(0, 0, 1200, 300); g.addColorStop(0, '#0a5fd1'); g.addColorStop(1, '#53b4ff'); x.fillStyle = g; x.fillRect(0, 0, 1200, 250);
    x.fillStyle = '#fff'; x.beginPath(); x.arc(200, 262, 142, 0, 7); x.fill(); x.save(); x.beginPath(); x.arc(200, 262, 126, 0, 7); x.clip(); if (window.IMAGES && window.IMAGES['/@scene/home/claude/badge/avatar.jpg']) x.drawImage(window.IMAGES['/@scene/home/claude/badge/avatar.jpg'], 74, 136, 252, 252); else { x.fillStyle = '#ffb700'; x.fillRect(0, 0, 400, 400); } x.restore();
    x.fillStyle = '#14141c'; x.font = '78px "Archivo Black"'; x.fillText('YOU', 370, 345); x.fillStyle = '#5b6170'; x.font = '600 44px "Inter"'; x.fillText('AI-ready. Monday, 9:00 AM.', 370, 405);
    x.fillStyle = '#14141c'; x.font = '800 50px "Inter"'; x.fillText('Licenses & certifications', 74, 510); x.strokeStyle = '#d3d8e2'; x.lineWidth = 6; x.setLineDash([18, 14]); [0, 1, 2, 3].forEach(i => { x.beginPath(); x.roundRect(120 + (i % 2) * 540, 560 + (i >> 1) * 300, 420, 260, 40); x.stroke(); });
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const o = new THREE.Group(), bx = new THREE.Mesh(new RB(1.06, 1.06, 0.09, 5, 0.04), SM(0xffffff, 0.5)); bx.castShadow = true; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), SM(0xffffff, 0.6, { map: tx })); f.position.z = 0.047; f.receiveShadow = true; o.add(bx, f); S.add(o); o.visible = false; return o; })();
  // ================================================================= per-frame
  const shakeT = IMP.filter(m => m[3] !== 'small').map(m => m[0]).concat([W.stopw + 0.2]);
  const curL = t => { let c = L[0]; for (const l of L) if (t >= l.t - 0.12) c = l; return c; };
  const update = t => {
    // room colour
    let i = 0; while (i < WORLDS.length - 1 && t >= WORLDS[i + 1][0]) i++; const w = WORLDS[i], q = WORLDS[Math.max(0, i - 1)]; U.uA.value.set(q[1]); U.uB.value.set(w[1]); if (w[2]) { U.uC.value.copy(at(w[2][0], w[2][1], -2.5)); U.uR.value = 0.15 + 7 * Math.pow(pr(t, w[0], w[0] + 0.95), 1.35); if (t > w[0] + 0.95) U.uR.value = 99; } else U.uR.value = 99;
    // camera: always drifting, punches in on each line, kicks on impacts
    const cu = curL(t), k = ez(pr(t, cu.t - 0.1, cu.end + 0.3)), dir = L.indexOf(cu) % 2 ? -1 : 1; let sx = 0, sy = 0, kick = 0; shakeT.forEach(s => { const d = t - s; if (d >= 0 && d < 0.6) { const e = Math.exp(-d * 9); sx += Math.sin(d * 70) * 0.02 * e; sy += Math.cos(d * 61) * 0.028 * e; kick += 0.16 * e; } });
    const open = 1 - eo(pr(t, 0, 0.9)); K.cam.position.set(dir * lerp(-0.13, 0.13, k) + sx, CY + 0.03 * Math.sin(t * 0.8) + sy, CZ + lerp(0.1, -0.12, k) + kick + open * 0.5); K.cam.lookAt(sx * 0.5, CY + sy * 0.4, -1.2); K.cam.rotation.z += dir * lerp(-0.008, 0.008, k) + sx * 0.3; K.cam.updateMatrixWorld();
    NM.forEach(n => placeB(n, t)); confetti(t);
    TXT.forEach(([m, a, b, o]) => { m.visible = t >= a && t < b + 0.14; if (!m.visible) return; const kk = eb(pr(t, a, a + 0.26)), x = ei(pr(t, b, b + 0.14)); m.scale.set((0.7 + 0.3 * kk) * (1 - 0.15 * x), Math.max(0.001, kk * (1 - x)), 1); m.position.y = m.userData.y - (1 - kk) * sz(o.h / 2, -2.42); });
    // count-up to 15
    { const a = ST.total + 0.45, v = Math.round(15 * eo(pr(t, a, W.fifteen + 0.1))); cnt.forEach((m, j) => { m.visible = t >= a && t < W.oneweekend - 0.05 && j === v; const p = 1 + 0.12 * Math.exp(-Math.max(0, t - W.fifteen - 0.1) * 7) * (t > W.fifteen + 0.1 ? 1 : 0); m.scale.set(p, p, 1); }); }
    // certificate
    { const a = ST.stop + 0.12, r = W.stopw + 0.2, on = t >= a && t < r + 1.1; cert.forEach((m, s) => { m.visible = on; if (!on) return; const inn = eb(pr(t, a, a + 0.4)), d = Math.max(0, t - r), sg = s ? 1 : -1; const wind = t < r ? Math.max(0, pr(t, r - 0.18, r)) : 0; const p = at(540, 640, -1.4); m.position.set(p.x + sg * (d * 1.35 + 0.0), p.y + (1 - inn) * 2 + d * 0.9 - 3.6 * d * d, -1.4 + d * 1.6 + (s ? 0.004 : 0)); m.rotation.set(d * 2.4, sg * (0.12 * wind + d * 1.7), 0.05 * Math.sin(t * 4) * (d ? 0 : 1) - sg * d * 2.6 - sg * 0.03 * wind); }); }
    // questions
    tiles.forEach((m, j) => { const c = j % 5, r = j >> 2 && Math.floor(j / 5), a = W.twenty - 0.1 + j * 0.022, f = W.score + j * 0.03, z = ST.claude - 0.1 + (j % 5) * 0.015; m.visible = t >= a && t < z + 0.3; if (!m.visible) return; const kk = eb(pr(t, a, a + 0.3)), o = ei(pr(t, z, z + 0.28)), s = sz(100, -1.9) * kk; m.position.copy(at(214 + c * 163, 322 + r * 114 - o * 900, -1.9)); m.scale.set(s, s, s); m.rotation.set(0, Math.PI * ez(pr(t, f, f + 0.32)) + 0.1 * Math.sin(t * 2 + j), 0); });
    // code tokens blown away by ZERO
    toks.forEach((m, j) => { const a = W.anthropic2 + 0.5 + j * 0.07, z = W.zero - 0.02, d = Math.max(0, t - z), an = j / 6 * 6.283 + 0.5; m.visible = t >= a && d < 0.8; if (!m.visible) return; const p = at([165, 930, 130, 915, 170, 880][j], [960, 1060, 1130, 1230, 1300, 1400][j], -0.6 + d * 3); m.position.set(p.x + Math.cos(an) * d * 5, p.y + Math.sin(an) * d * 5 + 0.03 * Math.sin(t * 2 + j), p.z); m.rotation.z = 0.15 * Math.sin(t * 1.5 + j) + d * 9 * (j % 2 ? 1 : -1); const s = eb(pr(t, a, a + 0.3)); m.scale.set(s, s, 1); });
    // cursor + verified seal
    { const a = W.recruiters + 0.1, c = W.click, b = ST.total - 0.1, ff = ST.follow; const one = t >= a && t < b + 0.3, two = t >= ff; cur.visible = one; if (one) { const u = ez(pr(t, a, c - 0.06)), o = ei(pr(t, b, b + 0.3)), dn = K.pulse(t, c - 0.06, 0.2); const p = at(lerp(1150, 800, u) + o * 700, lerp(1300, 850, u), -1.0 - dn * 0.35); cur.position.copy(p); const s = sz(170, -1); cur.scale.set(s, s, s); cur.rotation.set(-0.25 * dn, -0.35, 0.12 - 0.1 * dn); }
      seal.visible = t >= c && t < b + 0.14; if (seal.visible) { const s = sz(84, -1.7) * eb(pr(t, c, c + 0.3)) * (1 - pr(t, b, b + 0.14)); seal.position.copy(at(945, 610, -1.7)); seal.scale.setScalar(Math.max(0.001, s)); seal.rotation.set(0, (1 - eo(pr(t, c, c + 0.5))) * 6, 0.1); } }
    // weekend
    cal.forEach((m, j) => { const one = t >= W.weekend - 0.12 && t < ST.stop + 0.1, two = t >= W.oneweekend - 0.05 && t < ST.monday + 0.2, thr = false; m.visible = one || two || thr; if (!m.visible) return; const a = (thr ? W.saturday - 0.08 : two ? W.oneweekend - 0.05 : W.weekend - 0.12) + j * 0.13, b = thr ? W.comment - 0.4 : two ? ST.monday - 0.1 : ST.stop - 0.25; const kk = eb(pr(t, a, a + 0.32)), o = ei(pr(t, b, b + 0.3)); const px = thr ? 540 : two ? 345 + j * 390 : 418 + j * 244, py = thr ? 560 : two ? 470 : 628, s = sz(thr ? 440 : two ? 340 : 212, -1.4); m.position.copy(at(px, py - o * 1100, -1.4)); m.scale.setScalar(Math.max(0.001, s * kk)); m.rotation.set((1 - kk) * -1.4, 0.16 * Math.sin(t * 2 + j) + (j ? -0.12 : 0.12), (j ? 0.06 : -0.06)); });
    // profile
    { const a = ST.monday + 0.05, b = W.comment - 0.42; card.visible = t >= a && t < b + 0.35; if (card.visible) { const kk = eb(pr(t, a, a + 0.5)), o = ei(pr(t, b, b + 0.35)); card.position.copy(at(540, 580 - o * 1500 + (1 - kk) * 900, -1.2)); const s = sz(790, -1.2); card.scale.setScalar(s); card.rotation.set((1 - kk) * -0.9, 0.05 * Math.sin(t * 1.3), 0); } }
    // Maddie
    const mT = K.voice('maddie', t); const P = act(t); const ln = cu.id; const lookUp = (ln === 'hook' || ln === 'total' || ln === 'monday') ? -0.16 : -0.03; let hit = 0; shakeT.forEach(s => { const d = t - s; if (d >= 0 && d < 0.4) hit = Math.max(hit, Math.exp(-d * 8)); });
    const face = (ln === 'hook' && t < W.free) || hit > 0.35 ? 'shock' : (ln === 'stop' ? 'worried' : 'smile'); const yaw = { google: 0.2, openai: 0.17, claude: 0.2, ibm: 0.2 }[ln] || 0.06 * Math.sin(t * 1.4); const lun = t >= W.lunch - 0.25 && t < ST.openai - 0.05;
    M.update(t, { talk: mT * 1.05, face: mT > 0.05 && face === 'smile' ? 'neutral' : face, look: [lun ? 0.34 : yaw * (0.5 + 0.5 * Math.sin(t * 1.1)), (lun ? 0.12 : lookUp) + 0.03 * Math.sin(t * 2.1)], lean: 0.05 });
    if (ln === 'stop') M.head.rotation.y = 0.24 * Math.sin((t - W.stopw) * 11) * Math.exp(-Math.max(0, t - W.stopw - 0.7) * 3) * (t > W.stopw ? 1 : 0);
    M.arms.forEach((a, s) => { const p = P[s]; a.sh.rotation.x = p[0] + 0.05 * Math.sin(t * 3 + s) + mT * 0.06 * Math.sin(t * 9 + s * 2); a.sh.rotation.z = a.sx * p[1]; a.el.rotation.x = p[2] + mT * 0.1 * Math.sin(t * 7.3 + s); });
    M.g.position.y = 0.012 * Math.abs(Math.sin(t * Math.PI * 118 / 60)) - hit * 0.03; M.g.rotation.y = 0.03 * Math.sin(t * 0.9);
    lunch.visible = lun; if (lun) { M.g.updateMatrixWorld(true); const p = new THREE.Vector3(); M.arms[1].hand.getWorldPosition(p); const kk = eb(pr(t, W.lunch - 0.22, W.lunch + 0.12)); lunch.position.set(p.x + 0.12, p.y + 0.1, p.z + 0.02); lunch.scale.setScalar(Math.max(0.001, 1.15 * kk)); lunch.rotation.set(0, 0.45 + 0.1 * Math.sin(t * 3), 0.06 * Math.sin(t * 4)); }
  };
  // ================================================================= 2D overlay: captions, rail, comment, follow
  const ov = document.createElement('canvas'); ov.width = 1080; ov.height = 1920; const h = ov.getContext('2d'); h.lineJoin = 'round';
  const vg = document.createElement('canvas'); vg.width = 1080; vg.height = 1920; { const x = vg.getContext('2d'), g = x.createRadialGradient(540, 860, 620, 540, 960, 1260); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,0,30,0.30)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); const b = x.createLinearGradient(0, 1380, 0, 1920); b.addColorStop(0, 'rgba(10,0,30,0)'); b.addColorStop(1, 'rgba(10,0,30,0.38)'); x.fillStyle = b; x.fillRect(0, 1380, 1080, 540); }
  const CH = T.chunks; const HI = t => { let i = 0; while (i < WORLDS.length - 1 && t >= WORLDS[i + 1][0]) i++; return WORLDS[i][1] === 0xffc400 ? '#ffffff' : '#ffd21f'; };
  const bx = (x, y, w, hh, r, c, sh) => { h.save(); if (sh) { h.shadowColor = 'rgba(20,0,40,0.35)'; h.shadowBlur = 40; h.shadowOffsetY = 18; } h.fillStyle = c; h.beginPath(); h.roundRect(x, y, w, hh, r); h.fill(); h.restore(); };
  const tx = (s, x, y, f, c, al = 'left') => { h.font = f; h.fillStyle = c; h.textAlign = al; h.textBaseline = 'middle'; h.fillText(s, x, y); };
  const around = (x, y, k, f) => { h.save(); h.translate(x, y); h.scale(k, k); h.translate(-x, -y); f(); h.restore(); };
  const overlay = t => { h.clearRect(0, 0, 1080, 1920); h.drawImage(vg, 0, 0);
    // rail slots
    if (t > ST.google - 0.1 && t < ST.total + 0.3) { const a = pr(t, ST.google - 0.1, ST.google + 0.2) * (1 - pr(t, ST.total, ST.total + 0.3)); const idx = NM.filter(n => t >= SEC[n][1] - 0.02).length; h.save(); h.globalAlpha = a; for (let i = idx; i < 4; i++) { h.strokeStyle = 'rgba(255,255,255,0.85)'; h.lineWidth = 5; h.setLineDash([13, 10]); h.lineDashOffset = -t * 20; h.beginPath(); h.arc(330 + i * 140, 215, 47, 0, 7); h.stroke(); h.setLineDash([]); tx(String(i + 1), 330 + i * 140, 219, '40px "Archivo Black"', '#fff', 'center'); } h.restore(); }
    // time chips under the four badges
    ['45 min', '70 min', '2.5 h', '10 h'].forEach((s, i) => { const a = ST.total + 0.45 + i * 0.12; if (t < a || t > ST.monday - 0.15) return; const k = eb(pr(t, a, a + 0.25)); around(172 + i * 245, 948, k, () => { bx(172 + i * 245 - 92, 916, 184, 64, 32, '#fff', 1); tx(s, 172 + i * 245, 950, '800 36px "Inter"', '#a3104f', 'center'); }); });
    // verified pill
    if (t > W.click + 0.1 && t < ST.total - 0.05) { const k = eb(pr(t, W.click + 0.1, W.click + 0.35)); around(300, 820, k, () => { bx(80, 762, 440, 116, 58, '#fff', 1); tx('✓ VERIFIED', 300, 823, '56px "Archivo Black","DejaVu Sans"', '#0a9d48', 'center'); }); }
    // save
    if (t > W.save - 0.1 && t < W.comment - 0.12) { const k = eb(pr(t, W.save - 0.1, W.save + 0.18)); h.save(); h.translate(850, 330); h.rotate(0.1); h.scale(k * 0.95, k * 0.95); h.shadowColor = 'rgba(20,0,40,0.4)'; h.shadowBlur = 40; h.shadowOffsetY = 18; h.fillStyle = '#ffd21f'; h.beginPath(); h.moveTo(-85, -130); h.lineTo(85, -130); h.lineTo(85, 130); h.lineTo(0, 62); h.lineTo(-85, 130); h.closePath(); h.fill(); h.restore(); }
    // comment box + DM
    if (t > W.comment - 0.1 && t < ST.follow - 0.02) { const k = eb(pr(t, W.comment - 0.1, W.comment + 0.2)), up = 0; around(540, 430, k, () => { bx(90, 350, 900, 170, 85, '#fff', 1); h.fillStyle = '#ff4f9a'; h.beginPath(); h.arc(178, 435, 52, 0, 7); h.fill(); tx('😀', 178, 440, '60px "Noto Color Emoji","DejaVu Sans"', '#fff', 'center'); const n = Math.floor(cl((t - W.badge + 0.05) / 0.4) * 5), s = 'BADGE'.slice(0, n); tx(s || 'Add a comment…', 262, 440, s ? '84px "Archivo Black"' : '500 48px "Inter"', s ? '#17131f' : '#9a94a8'); const p = 1 + 0.12 * K.pulse(t, W.badge + 0.5, 0.25); around(860, 435, p, () => { bx(760, 385, 196, 100, 50, '#1450ff'); tx('Post', 858, 438, '800 46px "Inter"', '#fff', 'center'); }); });
      if (t > W.send - 0.1) { const q = eb(pr(t, W.send - 0.1, W.send + 0.2)); around(540, 640, q, () => { bx(200, 575, 680, 118, 59, '#5a28e8', 1); tx('or send me this reel  ➤', 540, 636, '800 44px "Inter","DejaVu Sans"', '#fff', 'center'); }); } }
    // follow
    if (t > ST.follow - 0.05) { const k = eb(pr(t, ST.follow - 0.05, ST.follow + 0.25)), c = W.followw + 0.65, on = t > c, p = 1 - 0.1 * K.pulse(t, c - 0.08, 0.2); around(540, 500, k * p, () => { bx(190, 400, 700, 180, 90, on ? '#17131f' : '#1450ff', 1); tx(on ? 'Following ✓' : 'Follow', 540, 494, '84px "Archivo Black","DejaVu Sans"', '#fff', 'center'); }); tx('@maddiee.makess', 540, 660, '800 50px "Inter"', INK, 'center'); }
    // captions
    const c = CH.find(c => t >= c.s && t < c.e); if (c) { const k = 0.82 + 0.18 * eb(pr(t, c.s, c.s + 0.14)); let fs = 80; const F = () => h.font = `${fs}px "Archivo Black"`; F(); let sp = fs * 0.26, ws = c.w.map(w => h.measureText(w[0]).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); if (tot > 960) { fs *= 960 / tot; F(); sp = fs * 0.26; ws = c.w.map(w => h.measureText(w[0]).width); tot = 960; }
      h.save(); h.translate(540, 1545); h.scale(k, k); let x = -tot / 2; h.textAlign = 'left'; h.textBaseline = 'middle'; c.w.forEach((w, i) => { const lit = t >= w[1] - 0.03, col = w[2] ? HI(t) : '#fff'; h.lineWidth = 20; h.strokeStyle = 'rgba(18,8,34,0.95)'; h.strokeText(w[0], x, 6); h.strokeText(w[0], x, 0); h.fillStyle = col; h.fillText(w[0], x, 0); h.globalAlpha = 1; x += ws[i] + sp; }); h.restore(); }
  };
  const out = document.createElement('canvas'); out.width = 1080; out.height = 1920; const o2 = out.getContext('2d');
  window.grab = t => { update(t); R.render(S, K.cam); overlay(t); o2.drawImage(R.domElement, 0, 0); o2.drawImage(ov, 0, 0); return out.toDataURL('image/jpeg', 0.94); };
  window.IMPACTS = IMP.map(m => [m[0], m[3]]);
  return { duration: D, update: () => {}, shots: [] };
} };
SCENE.images = ['/@scene/home/claude/badge/avatar.jpg'];
