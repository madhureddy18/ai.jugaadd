/* @maddiee.makess — Maddie solo: the FDE job + Anthropic's free FDE course path (course names blurred/locked, sent by DM). Dark creator studio with red neon accents and floating glossy cubes; motion-graphics cards above Maddie. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x0c0c12, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
  lines: window.JR_LINES,

  build(K, T) {
    const L = T.lines, N = L.length;
    const IX = id => { const i = window.SCENE.lines.findIndex(l => l.id === id); if (i < 0) throw new Error('no line ' + id); return i; };
    const B = id => L[typeof id === 'number' ? id : IX(id)].t, E = id => L[typeof id === 'number' ? id : IX(id)].end;
    const D = E(N - 1) + 1.9;
    const cl = K.clamp, eo = K.easeOut, ei = K.easeIn, pr = K.prog, eb = K.easeBack, lerp = K.lerp, ez = K.ease;
    const S = K.scene, SM = (c, r = 0.7, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, o));
    const BM = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
    const RB = window.RoundedBoxGeometry;
    const rbox = (w, h, d, m, x, y, z, rad = 0.02, parent = S) => { const o = new THREE.Mesh(new RB(w, h, d, 3, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
    const cyl = (rt, rb, h, m, x, y, z, seg = 20, parent = S) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
    const sph = (r, m, x, y, z, parent = S) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    const rng = K.rng(478);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Dark creator studio with red accents: near-black walls, glossy floor, red neon lines, floating glossy cubes (animated in ACT)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ color: 0x101016, roughness: 0.35, metalness: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallM = new THREE.MeshStandardMaterial({ color: 0x15151d, roughness: 0.85 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), wallM); back.position.set(0, 2.5, -2.2); back.receiveShadow = true; S.add(back);
    // wall panels (subtle grid)
    for (let i = -4; i <= 4; i++) rbox(0.02, 4.6, 0.02, SM(0x20202a, 0.6), i * 0.6, 2.4, -2.18, 0.005);
    for (let j = 0; j < 7; j++) rbox(6, 0.015, 0.02, SM(0x1d1d26, 0.6), 0, 0.5 + j * 0.6, -2.18, 0.005);
    // red neon lines
    const neonM = new THREE.MeshBasicMaterial({ color: 0xff2e48, toneMapped: false });
    [[-1.6, 2.9], [1.5, 2.6]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.025, 0.025), neonM); n.position.set(x, y, -2.15); S.add(n); });
    [[-2.4], [2.4]].forEach(([x]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.2, 0.025), neonM); n.position.set(x, 1.9, -2.15); S.add(n); });
    const rl1 = new THREE.PointLight(0xff2e48, 1.6, 4, 1.6); rl1.position.set(-1.6, 2.6, -1.6); S.add(rl1);
    const rl2 = new THREE.PointLight(0xff2e48, 1.3, 4, 1.6); rl2.position.set(1.5, 2.4, -1.6); S.add(rl2);
    // floating glossy cubes (like the reference): red, coral, white-grey
    const CUBES = [];
    [[-1.25, 2.55, -1.2, 0xff3b4f, 0.16], [1.15, 2.85, -1.4, 0xff6f61, 0.13], [0.95, 1.75, -0.4, 0xff3b4f, 0.1], [-1.05, 1.5, -0.3, 0xe9e6ee, 0.09], [0.55, 3.1, -1.7, 0x8c8a96, 0.12], [-0.6, 3.05, -1.5, 0xff3b4f, 0.08], [1.4, 1.2, -0.9, 0xff8a7a, 0.11], [-1.5, 1.05, -1.0, 0xff3b4f, 0.12]].forEach(([x, y, z, c, s], i) => {
      const m = rbox(s, s, s, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15 }), x, y, z, s * 0.22); CUBES.push({ m, x, y, z, ph: i * 1.7, sp: 0.4 + (i % 3) * 0.15 }); });
    // stool
    cyl(0.22, 0.22, 0.06, SM(0x2a2a33, 0.4), -0.2, 0.48, -0.95, 24); cyl(0.03, 0.03, 0.46, SM(0x55555f, 0.3, { metalness: 0.7 }), -0.2, 0.23, -0.95, 10);

    // ================= CHARACTERS =================
    const M = K.makeToyMaddie({ seatY: 0.56, shirt: 0x2f3e5c, pants: 0x7a8aa6 }); M.g.position.set(-0.2, 0, -0.95); S.add(M.g);
    M.head.traverse(o => { if (o.geometry && o.geometry.type === 'CircleGeometry') o.visible = false; });     // no blush dots
    // his phone (right hand), screen glowing PaisaMap mint
    const ph = new THREE.Group(); M.arms[1].hand.add(ph); ph.position.set(-0.05, 0.035, 0.03); ph.rotation.set(-1.05, 0.25, 0);
    rbox(0.085, 0.165, 0.012, SM(0x1b1d24, 0.3, { metalness: 0.3 }), 0, 0.06, 0, 0.012, ph);
    const phScr = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.152), new THREE.MeshBasicMaterial({ color: 0xbfe3d0, toneMapped: false })); phScr.position.set(0, 0.06, -0.0065); phScr.rotation.y = Math.PI; ph.add(phScr);
    const phL = new THREE.PointLight(0x9ff0cc, 0.0, 0.9, 1.6); S.add(phL);
    const R = (() => {   // the hover-bot with headphones (same design as every reel), floating above the books on the nightstand; no hands
      const g = new THREE.Group(); g.position.set(0.4, RY, -0.8); g.rotation.y = -0.6; S.add(g);
      const lift = new THREE.Group(); lift.position.y = 0.25; g.add(lift); lift.scale.setScalar(0.56);
      const head = new THREE.Group(); lift.add(head);
      const shellM = SM(0xd9d1c4, 0.55), orM = SM(0xe8692f, 0.5), visorM = SM(0x141a2e, 0.15, { metalness: 0.4 });
      const shell = sph(0.27, shellM, 0, 0, 0, head); shell.scale.set(1, 0.9, 0.92); shell.geometry = new THREE.SphereGeometry(0.27, 40, 28);
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.272, 40, 20, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), orM); belly.scale.set(1, 0.9, 0.92); head.add(belly);
      const visor = new THREE.Mesh(new THREE.SphereGeometry(0.255, 40, 24, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.3, Math.PI * 0.32), visorM); visor.scale.set(1.02, 0.92, 0.96); head.add(visor);
      const FW = 256, FH = 128, fc = document.createElement('canvas'); fc.width = FW; fc.height = FH; const fx = fc.getContext('2d');
      const fTex = new THREE.CanvasTexture(fc); fTex.colorSpace = THREE.SRGBColorSpace;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshBasicMaterial({ map: fTex, transparent: true, toneMapped: false })); face.position.set(0, 0.02, 0.247); head.add(face);
      const drawFace = (mood, talk, blink) => { fx.clearRect(0, 0, FW, FH); fx.fillStyle = '#ffb36b'; fx.strokeStyle = '#ffb36b'; fx.lineCap = 'round'; fx.lineWidth = 14; fx.shadowColor = '#ff8a3d'; fx.shadowBlur = 14;
        [76, 180].forEach(cx => { if (blink) { fx.beginPath(); fx.moveTo(cx - 20, 52); fx.lineTo(cx + 20, 52); fx.stroke(); }
          else if (mood === 'happy') { fx.beginPath(); fx.arc(cx, 62, 20, Math.PI * 1.1, Math.PI * 1.9); fx.stroke(); }
          else if (mood === 'flat') { fx.beginPath(); fx.moveTo(cx - 20, 50); fx.lineTo(cx + 20, 50); fx.stroke(); }
          else { fx.beginPath(); fx.ellipse(cx, 50, 15, 21, 0, 0, 7); fx.fill(); fx.fillStyle = 'rgba(255,255,255,0.8)'; fx.beginPath(); fx.arc(cx + 5, 42, 5, 0, 7); fx.fill(); fx.fillStyle = '#ffb36b'; } });
        const o = K.clamp(talk); fx.lineWidth = 9; if (o > 0.08) { fx.beginPath(); fx.ellipse(128, 100, 16, 4 + o * 12, 0, 0, 7); fx.fill(); } else { fx.beginPath(); fx.arc(128, 88, 12, Math.PI * 0.15, Math.PI * 0.85); fx.stroke(); }
        fTex.needsUpdate = true; };
      const hpM = SM(0x2f5fd0, 0.35), hpD = SM(0x1b2f6e, 0.4);
      head.add(new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.03, 12, 40, Math.PI), hpM));
      const band2 = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.018, 8, 40, Math.PI), SM(0xdfe8ff, 0.4)); band2.scale.set(0.97, 0.97, 1); head.add(band2);
      [-1, 1].forEach(sx => { const cup = new THREE.Group(); cup.position.set(sx * 0.29, -0.02, 0); head.add(cup);
        const c1 = cyl(0.1, 0.1, 0.09, hpM, 0, 0, 0, 28, cup); c1.rotation.z = Math.PI / 2; const c2 = cyl(0.075, 0.075, 0.1, hpD, sx * 0.012, 0, 0, 28, cup); c2.rotation.z = Math.PI / 2;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 28), SM(0xdfe8ff, 0.4)); ring.rotation.y = Math.PI / 2; ring.position.x = sx * 0.046; cup.add(ring); });
      const ringTex = K.canvasTex(128, 128, (x, w, h) => { const gr = x.createRadialGradient(64, 64, 10, 64, 64, 62); gr.addColorStop(0, 'rgba(120,220,255,0.9)'); gr.addColorStop(0.5, 'rgba(90,180,255,0.35)'); gr.addColorStop(1, 'rgba(90,180,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
      const thr = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, toneMapped: false })); thr.rotation.x = Math.PI / 2; thr.position.y = -0.27; lift.add(thr);
      const shTex = K.canvasTex(128, 128, (x, w, h) => { const gr = x.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(10,10,30,0.5)'); gr.addColorStop(1, 'rgba(10,10,30,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.004; g.add(shadow);
      const glowL = new THREE.PointLight(0xffa060, 0.0, 1.0, 2); lift.add(glowL);
      const noteTex = K.canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#ffd34a'; x.font = '900 52px "DejaVu Sans"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('♪', 32, 34); });
      const notes = [0, 1].map(() => { const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex, transparent: true, depthWrite: false })); n.scale.setScalar(0.08); lift.add(n); return n; });
      const r = { g, head };
      r.update = (t, { talk = 0, look = [0, 0], mood = 'calm' } = {}) => {
        const bob = Math.sin(t * 2.4) * 0.015; lift.position.y = 0.25 + bob;
        head.rotation.set(look[1] + Math.sin(t * 2.4 + 1) * 0.03, look[0] + Math.sin(t * 0.8) * 0.05, Math.sin(t * 1.7) * 0.04);
        const blink = ((t + 1.3) % 3.4) < 0.11;
        drawFace(mood === 'smile' ? 'happy' : mood === 'flat' ? 'flat' : 'open', talk * 1.3, blink && mood !== 'smile');
        thr.material.opacity = 0.7 + 0.3 * Math.sin(t * 20); thr.scale.setScalar(1 + 0.1 * Math.sin(t * 13)); shadow.scale.setScalar(1 - bob * 2);
        glowL.intensity = 0.15 + talk * 0.5;
        notes.forEach((n, i) => { const p = ((t * 0.45 + i * 0.5) % 1); n.position.set(-0.05 + i * 0.1, 0.3 + p * 0.25, 0); n.material.opacity = Math.sin(p * Math.PI) * 0.85; });
      };
      return r;
    })();
    // a short beard (fuller than reel 18): a thin shell over the skull, speckles only on the jaw, chin and a faint moustache
    (() => { const skull = M.head.children.find(o => o.isMesh && Math.abs(o.position.y - 0.24) < 1e-3 && Math.abs(o.position.x) < 1e-3);
      if (!skull) return; const sh = new THREE.Mesh(skull.geometry, new THREE.MeshStandardMaterial({ color: 0x2a1c15, roughness: 0.9, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      sh.position.copy(skull.position); sh.scale.setScalar(1.012);
      sh.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSP = position;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSP;\nfloat hsh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }')
          .replace('#include <alphatest_fragment>', `
            float y = vSP.y, ax = abs(vSP.x), z = vSP.z;
            float jaw = 1.0 - smoothstep(-0.152, -0.112, y - smoothstep(0.1, 0.2, ax) * 0.09);        // chin + jaw, rising along the sides
            float must = 1.0 - smoothstep(0.55, 1.0, length(vec2(vSP.x / 0.072, (y + 0.0955) / 0.0135)));   // soft rounded moustache
            float lip = 1.0 - smoothstep(0.0, 1.0, length(vec2(vSP.x / 0.062, (y + 0.13) / 0.02)));   // keep the mouth clear
            float m = max(jaw, must * 0.62) * (1.0 - lip) * smoothstep(-0.06, 0.06, z);
            float sp = step(0.4, hsh(floor(vSP * 600.0)));
            diffuseColor.a = m * (0.24 + 0.6 * sp);
            #include <alphatest_fragment>`); };
      M.head.add(sh); })();

    // ================= LIGHT =================

    const hemi = new THREE.HemisphereLight(0xc8d8ff, 0x3a2a4a, 0.55); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e0, 1.05); key.position.set(1.8, 2.8, 2.0); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2f6ff, 0.5); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);

    // ================= EXPLAINER WORLD =================

    // Maddie solo: hide the hover-bot
    S.children.filter(o => o.isGroup && Math.abs(o.position.x - 0.4) < 1e-3 && Math.abs(o.rotation.y + 0.6) < 1e-3).forEach(o => o.visible = false);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = {};
    const curLine = t => { let c = L[0]; for (const l of L) if (t >= l.t - 0.1) c = l; return c; };
    const acting = t => {
      const mT = K.voice('maddie', t), rT = K.voice('claude', t) * 0.6;
      const k = last < 0 ? 1 : cl((t - last) * 4); last = t;
      const cur = curLine(t), end = t >= C.cta;
      let face = 'neutral', mL = toR, lean = 0;
      if (cur.who === 'maddie') { face = FACE[cur.id] || 'neutral'; mL = (face === 'shock' || face === 'worried') ? toCam : toR; lean = face === 'shock' ? -0.1 : face === 'worried' ? 0.15 : 0; }
      if (end) { face = 'smile'; mL = toCam; }
      if (face === 'smile' && mT > 0.05) face = 'neutral';
      mYaw = sm(mYaw, mL[0], k); mPitch = sm(mPitch, mL[1], k);
      M.update(t, { talk: mT * 0.95, face, look: [mYaw, mPitch], type: 0, lean });
      phL.intensity = 0; ph.visible = false;
      const rL = cur.who === 'claude' || end ? [0.25, 0.03] : [-0.2, 0.05];
      rYaw = sm(rYaw, rL[0], k); rPitch = sm(rPitch, rL[1], k);
      R.update(t, { talk: rT, look: [rYaw, rPitch], mood: end ? 'smile' : 'calm' });

      CUBES.forEach(c => { c.m.position.set(c.x + 0.05 * Math.sin(t * c.sp + c.ph), c.y + 0.09 * Math.sin(t * c.sp * 1.3 + c.ph), c.z); c.m.rotation.set(t * 0.3 * c.sp + c.ph, t * 0.45 * c.sp, 0.2); });
      // Maddie talks to the camera the whole reel
      M.update(t, { talk: mT * 0.95, face: cur.id === 'money' ? 'worried' : (mT > 0.05 ? 'neutral' : 'smile'), look: [0.03, 0.02], type: 0, lean: cur.id === 'cta' ? 0.12 : 0.04 });

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      solo: [P([-0.05, 1.42, 2.75], [-0.2, 1.98, -0.95], 34), P([-0.08, 1.42, 2.5], [-0.2, 1.98, -0.95], 34)],
      solo2: [P([-0.5, 1.48, 2.6], [-0.2, 2.0, -0.95], 34), P([-0.45, 1.48, 2.35], [-0.2, 2.0, -0.95], 34)],

    };
    const PLAN = [[0, 'solo'], [C.name, 'solo2'], [C.what, 'solo'], [C.bank, 'solo2'], [C.hard, 'solo'], [C.money, 'solo2'], [C.path, 'solo'], [C.exam, 'solo2'], [C.cta, 'solo'], [C.send, 'solo2']];
    const plan = PLAN.map((p, i) => [p[0], i + 1 < PLAN.length ? PLAN[i + 1][0] : D + 5, sh[p[1]], p[1]]).filter(p => p[1] > p[0]);
    const smooth = k => k * k * (3 - 2 * k);
    const lift = (p, dy) => ({ pos: [p.pos[0], p.pos[1] + dy, p.pos[2]], look: [p.look[0], p.look[1] + dy, p.look[2]], fov: p.fov });
    const DYS = { mad: 0.085, robo: 0.035, two: 0.05, cta: 0.03 };
    plan.forEach(p => { if (DYS[p[3]]) p[2] = [lift(p[2][0], DYS[p[3]]), lift(p[2][1], DYS[p[3]])]; });
    const SHAKE = plan.filter(p => p[3] === 'mad' && L.some(l => l.who === 'maddie' && FACE[l.id] === 'shock' && Math.abs(B(l.id) - 0.1 - p[0]) < 0.3)).map(p => p[0]);
    const shots = plan.map(([a, b, s]) => ({ t: [a, b], from: s[0], to: s[1], fov: s[0].fov, ease: smooth, shake: SHAKE.includes(a) ? (t => 0.006 * Math.exp(-(t - a) * 6)) : null }));
    const curFov = t => { const p = plan.find(([a, b]) => t >= a && t < b) || plan[plan.length - 1]; const k = smooth(cl((t - p[0]) / (p[1] - p[0]))); return lerp(p[2][0].fov, p[2][1].fov, k); };
    // ================= HUD =================
    S.add(K.cam);
    const HW = 1080, HH = 1920, hc = document.createElement('canvas'); hc.width = HW; hc.height = HH; const h = hc.getContext('2d');
    const hTex = new THREE.CanvasTexture(hc); hTex.colorSpace = THREE.SRGBColorSpace;
    const hud = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
    hud.renderOrder = 1000; K.cam.add(hud);
    // PaisaMap Fresh Mint palette
    const GRN = '#0b8f68', MINT = '#f2f7f3', MINT2 = '#e3eee7', BAR = '#9fd0b8', INKD = '#10261d', FOG = '#5b7366', RED = '#e5484d', GOLD = '#f5a524', WH = '#f6faf8';
    const FR = '"Fredoka Light", "Inter Display"';
    const F = (s, w = 400, fam = '"Inter", "DejaVu Sans"') => `${w} ${s}px ${fam}`;
    const txt = (s, x, y, size, col, w = 400, align = 'left', a = 1, fam) => { if (a <= 0) return; h.save(); h.globalAlpha *= a; h.font = F(size, w, fam); h.fillStyle = col; h.textAlign = align; h.textBaseline = 'middle'; h.fillText(s, x, y); h.restore(); };
    const ft = (s, x, y, size, col, w = 700, align = 'left', a = 1) => txt(s, x, y, size, col, w, align, a, FR);
    const fin = (t, t0, d = 0.4) => eo(pr(t, t0, t0 + d));
    const pop = (t, t0, d = 0.4) => eb(pr(t, t0, t0 + d));
    const rr = (x, y, w, hh, r, fill) => { h.fillStyle = fill; h.beginPath(); h.roundRect(x, y, w, hh, r); h.fill(); };
    const wcard = (x, y, w, hh, r = 34, glow = 'rgba(80,230,170,0.75)') => { h.save(); h.shadowColor = glow; h.shadowBlur = 44; rr(x, y, w, hh, r, 'rgba(240,247,243,0.97)'); h.restore(); h.strokeStyle = 'rgba(11,143,104,0.35)'; h.lineWidth = 3; h.beginPath(); h.roundRect(x, y, w, hh, r); h.stroke(); };
    const chip = (s, x, y, size, bg, fg, a = 1, sc = 1, w = 800) => { if (a <= 0) return; h.save(); h.globalAlpha *= a; h.font = F(size, w, FR); const tw = h.measureText(s).width + size * 1.3, th = size * 1.8;
      h.translate(x, y); h.scale(sc, sc); h.fillStyle = bg; h.beginPath(); h.roundRect(-tw / 2, -th / 2, tw, th, th / 2); h.fill(); h.fillStyle = fg; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 3); h.restore(); };
    const scaleAt = (x, y, s, fn) => { h.save(); h.translate(x, y); h.scale(s, s); h.translate(-x, -y); fn(); h.restore(); };
    const stamp = (s, x, y, size, col, t0, t, rot = -0.12, bg = null) => { const k = pop(t, t0, 0.3); if (k <= 0) return; h.save(); h.translate(x, y); h.rotate(rot); const sc = lerp(2.2, 1, k); h.scale(sc, sc); h.globalAlpha *= cl(k * 2);
      h.font = F(size, 700, FR); const w = h.measureText(s).width + size; if (bg) rr(-w / 2, -size * 0.85, w, size * 1.7, 14, bg); h.strokeStyle = col; h.lineWidth = 7; h.beginPath(); h.roundRect(-w / 2, -size * 0.85, w, size * 1.7, 14); h.stroke();
      h.fillStyle = col; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 4); h.restore(); };
    const inr = n => Math.round(n).toLocaleString('en-IN');
    const pin = (x, y, s, col = GRN) => { h.save(); h.translate(x, y); h.scale(s, s); h.fillStyle = col; h.beginPath(); h.moveTo(0, 22); h.bezierCurveTo(-4, 14, -14, 6, -14, -4); h.arc(0, -4, 14, Math.PI, 0); h.bezierCurveTo(14, 6, 4, 14, 0, 22); h.fill(); h.fillStyle = WH; h.beginPath(); h.arc(0, -4, 5.5, 0, 7); h.fill(); h.restore(); };

    const DARK = 'rgba(10,14,40,0.92)';
    const label = (t, t0, t1, s, bg = DARK, fg = '#fff', y = 230) => { if (t < t0 || t >= t1) return; chip(s, 540, y, 38, bg, fg, fin(t, t0, 0.25) * (1 - pr(t, t1 - 0.2, t1)), pop(t, t0, 0.35), 800); };
    const endCard = (t, l1, l2, btn) => { if (t < C.cta) return; const a = pop(t, C.cta + 0.05, 0.45); scaleAt(540, 430, a, () => { h.save(); h.shadowColor = 'rgba(111,216,255,0.9)'; h.shadowBlur = 40; rr(140, 270, 800, 330, 40, DARK); h.restore();
        ft(l1, 540, 350, 50, '#fff', 700, 'center'); ft(l2, 540, 412, 40, '#ffd34a', 700, 'center');
        const pl = 1 + 0.05 * Math.sin(t * 7); scaleAt(540, 520, pl, () => { rr(170, 480, 740, 84, 42, '#ffd34a'); ft(btn, 540, 524, 36, '#1a1206', 800, 'center'); }); }); };
    const drawBeats = t => {

      const W = '#ffffff', RED = '#ff3b4f', GRN = '#36e27a', Y = '#ffd34a', MUTE = '#9a9aae', ORG = '#ff7a45', PANEL = 'rgba(16,16,24,0.94)';
      const lt = (id, f) => B(id) + (E(id) - B(id)) * f;
      const win = (a, b, fade = 0.18) => (t < a || t >= b) ? 0 : fin(t, a, 0.22) * (1 - pr(t, b - fade, b));
      const glowT = (s, x, y, size, col, w = 900, blur = 30) => { h.save(); h.shadowColor = col; h.shadowBlur = blur; ft(s, x, y, size, col, w, 'center'); h.restore(); };
      const panel = (x, y, w, hh, r = 30, stroke = 'rgba(255,59,79,0.55)') => { h.save(); h.shadowColor = 'rgba(0,0,0,0.6)'; h.shadowBlur = 40; rr(x, y, w, hh, r, PANEL); h.restore(); h.save(); h.lineWidth = 3; h.strokeStyle = stroke; h.beginPath(); h.roundRect(x, y, w, hh, r); h.stroke(); h.restore(); };
      const blurBar = (x, y, w, hh = 22) => { h.save(); h.filter = 'blur(6px)'; rr(x, y, w, hh, 10, 'rgba(220,220,235,0.55)'); h.restore(); };
      const stamp = (s, x, y, size, col, t0, rot = -0.12) => { if (t < t0) return; const k = pr(t, t0, t0 + 0.22), sc = 2.2 - 1.2 * eo(k); h.save(); h.translate(x, y); h.rotate(rot); h.scale(sc, sc); h.globalAlpha *= Math.min(1, k * 2); h.lineWidth = 8; h.strokeStyle = col; h.font = F(size, 900, FR); const tw = h.measureText(s).width; h.beginPath(); h.roundRect(-tw / 2 - 30, -size * 0.75, tw + 60, size * 1.5, 18); h.stroke(); ft(s, 0, 4, size, col, 900, 'center'); h.restore(); };
      const person = (x, y, s, col) => { h.fillStyle = col; h.beginPath(); h.arc(x, y - s * 1.1, s * 0.55, 0, 7); h.fill(); rr(x - s * 0.6, y - s * 0.45, s * 1.2, s * 1.2, s * 0.4, col); };
      const grid = i => [215 + (i % 3) * 325, 600 + Math.floor(i / 3) * 135];
      const courseCard = (i, t0, freeAt) => { const [x, y] = grid(i); if (t < t0) return; scaleAt(x, y, pop(t, t0, 0.3), () => { panel(x - 150, y - 52, 300, 104, 20, 'rgba(255,255,255,0.18)'); h.fillStyle = RED; h.beginPath(); h.arc(x - 112, y, 22, 0, 7); h.fill(); ft(String(i + 1), x - 112, y + 2, 26, W, 900, 'center');
        blurBar(x - 78, y - 22, 150); blurBar(x - 78, y + 8, 100, 16); ft('🔒', x + 118, y - 18, 30, W, 700, 'center'); if (t > freeAt) chip('FREE', x + 108, y + 28, 20, GRN, '#06210f', 1, pop(t, freeAt, 0.25), 900); }); };

      // 1 — HOOK: 11 FREE courses fan in, then the $200K–$300K counter with cash rain
      { const a = win(C.hook, C.name), sw = lt('hook', 0.42); if (a > 0) { h.save(); h.globalAlpha = a;
        if (t < sw + 0.25) { const fa = 1 - pr(t, sw, sw + 0.25); h.save(); h.globalAlpha *= fa;
          scaleAt(540, 470, pop(t, C.hook + 0.05, 0.35), () => { glowT('11 courses', 400, 470, 76, W, 900, 20); chip('FREE', 770, 470, 58, GRN, '#06210f', 1, 1, 900); });
          for (let i = 0; i < 11; i++) courseCard(i, C.hook + 0.1 + i * 0.06, C.hook + 0.5 + i * 0.03); h.restore(); }
        if (t >= sw) { const fb = fin(t, sw, 0.25); h.save(); h.globalAlpha *= fb;
          for (let i = 0; i < 24; i++) { const sx = (i * 197) % 1080, sp = 260 + (i * 53) % 220, y = -120 + ((t - sw) * sp + i * 137) % 1500, rot = Math.sin(t * 2 + i) * 0.6 + i;
            h.save(); h.translate(sx, y); h.rotate(rot); h.globalAlpha *= 0.85; rr(-55, -26, 110, 52, 6, '#2f9e5a'); rr(-47, -18, 94, 36, 4, '#56c47f'); ft('$', 0, 2, 30, '#1d6b3b', 900, 'center'); h.restore(); }
          const k1 = ez(pr(t, sw, lt('hook', 0.7))); scaleAt(540, 640, pop(t, sw, 0.35), () => glowT('$' + (Math.round(200000 * k1 / 1000) * 1000).toLocaleString('en-US'), 540, 640, 150, GRN, 900, 40));
          if (t > lt('hook', 0.68)) { ft('to', 540, 760, 50, W, 800, 'center'); const k2 = ez(pr(t, lt('hook', 0.7), lt('hook', 0.92))); scaleAt(540, 880, pop(t, lt('hook', 0.7), 0.35), () => glowT('$' + (Math.round(300000 * k2 / 1000) * 1000).toLocaleString('en-US'), 540, 880, 150, GRN, 900, 40)); }
          if (t > lt('hook', 0.9)) ft('per year', 540, 990, 44, MUTE, 800, 'center');
          chip('🎓 11 free courses', 540, 1090, 40, RED, W, 1, pop(t, sw + 0.1, 0.35), 900); h.restore(); }
        h.restore(); } }

      // 2+3 — JOB TITLE card: ??? then FORWARD / DEPLOYED / ENGINEER slam in, = FDE
      { const a = win(C.name, C.what); if (a > 0) { h.save(); h.globalAlpha = a; scaleAt(540, 800, pop(t, C.name, 0.4), () => { panel(170, 520, 740, 620, 34);
        ft('J O B   T I T L E', 540, 600, 34, MUTE, 800, 'center');
        if (t < lt('title', 0.25)) ft('?  ?  ?', 540, 830, 120, RED, 900, 'center');
        ['FORWARD', 'DEPLOYED', 'ENGINEER'].forEach((w, i) => { const t0 = lt('title', 0.25 + i * 0.13); if (t < t0) return; const k = pr(t, t0, t0 + 0.18), sc = 2 - eo(k);
          scaleAt(540, 720 + i * 120, sc, () => { h.save(); h.globalAlpha *= Math.min(1, k * 2.5); h.font = F(104, 900, FR); const tw = h.measureText(w).width, x0 = 540 - tw / 2; ft(w[0], x0, 720 + i * 120, 104, RED, 900, 'left'); ft(w.slice(1), x0 + h.measureText(w[0]).width, 720 + i * 120, 104, W, 900, 'left'); h.restore(); }); });
        if (t > lt('title', 0.78)) chip('= FDE', 540, 1080, 56, RED, W, 1, pop(t, lt('title', 0.78), 0.35), 900); }); h.restore(); } }

      // 4 — WHAT: company bought Claude, team confused (?), then YOU walk in → it works
      { const a = win(C.what, C.bank); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 760, pop(t, C.what, 0.4), () => { panel(150, 470, 780, 620, 34, 'rgba(255,122,69,0.55)'); ft('🏢 A COMPANY', 540, 545, 40, W, 900, 'center');
          rr(390, 600, 300, 190, 16, '#22222c'); rr(404, 614, 272, 162, 10, '#0c0c12'); h.save(); h.translate(540, 695); h.rotate(t * 1.2); h.strokeStyle = ORG; h.lineWidth = 12; h.lineCap = 'round'; for (let i = 0; i < 6; i++) { h.rotate(Math.PI / 3); h.beginPath(); h.moveTo(0, 10); h.lineTo(0, 52); h.stroke(); } h.restore();
          chip('Claude ✅ bought', 540, 830, 30, '#2a2a36', W, 1, 1, 800);
          const fixed = t > lt('what', 0.62);
          [300, 420, 660, 780].forEach((x, i) => { person(x, 980, 30, fixed ? '#7fd0a0' : '#8a8aa0'); ft(fixed ? '🙂' : '?', x, 920 - 40 * Math.abs(Math.sin(t * 3 + i)) * (fixed ? 0 : 0.4), fixed ? 34 : 48, fixed ? GRN : RED, 900, 'center'); });
          if (fixed) { const k = eo(pr(t, lt('what', 0.62), lt('what', 0.62) + 0.6)), x = 1000 - 460 * k; person(x, 980, 40, '#2f3e5c'); ft('YOU', x, 1050, 30, Y, 900, 'center');
            if (t > lt('what', 0.82)) chip('✅ it works', 540, 1060, 40, GRN, '#06210f', 1, pop(t, lt('what', 0.82), 0.3), 900); } }); h.restore(); } }

      // 5 — BANK example: chat answers a loan question, then connect → test → launch → LIVE
      { const a = win(C.bank, C.hard); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 740, pop(t, C.bank, 0.4), () => { panel(170, 470, 740, 560, 34, 'rgba(111,216,255,0.5)'); ft('🏦 BANK · customer chat', 540, 540, 38, W, 900, 'center');
          if (t > lt('bank', 0.25)) { const k = pop(t, lt('bank', 0.25), 0.3); scaleAt(770, 640, k, () => { rr(560, 600, 320, 80, 30, '#2b6cff'); ft('Loan status? 🤔', 720, 642, 32, W, 800, 'center'); }); }
          if (t > lt('bank', 0.4)) { const k = pop(t, lt('bank', 0.4), 0.3); scaleAt(400, 770, k, () => { rr(200, 710, 460, 130, 30, '#2a2a36'); ft('✳ Claude', 230, 745, 26, ORG, 900, 'left'); ft('Approved ✅ 1 document', 230, 790, 30, W, 800, 'left'); ft('still needed: salary slip', 230, 825, 26, MUTE, 700, 'left'); }); }
          [['🔌 connect', 0.5], ['🧪 test', 0.68], ['🚀 launch', 0.84]].forEach(([s, f], i) => { const on = t > lt('bank', f); chip(s, 300 + i * 240, 930, 34, on ? RED : '#2a2a36', W, 1, on ? pop(t, lt('bank', f), 0.3) : 1, 900); }); });
        stamp('LIVE ✅', 540, 1110, 70, GRN, lt('bank', 0.92), -0.08); h.restore(); } }

      // 6 — HARD TO FIND: a grey crowd, one glowing person, magnifier
      { const a = win(C.hard, C.money); if (a > 0) { h.save(); h.globalAlpha = a; const k = ez(pr(t, C.hard, C.hard + 0.6));
        for (let i = 0; i < 60; i++) { const x = 150 + (i % 12) * 70, y = 700 + Math.floor(i / 12) * 90; if (i / 60 > k) continue; person(x, y, 18, i === 29 ? RED : 'rgba(140,140,160,0.7)'); }
        const gx = 150 + (29 % 12) * 70, gy = 700 + Math.floor(29 / 12) * 90; if (t > lt('hard', 0.5)) { const kk = pr(t, lt('hard', 0.5), lt('hard', 0.5) + 0.4); h.save(); h.shadowColor = RED; h.shadowBlur = 30; h.strokeStyle = W; h.lineWidth = 8; h.beginPath(); h.arc(gx, gy - 12, 46 * eb(kk), 0, 7); h.stroke(); h.beginPath(); h.moveTo(gx + 33, gy + 21); h.lineTo(gx + 33 + 50 * kk, gy + 21 + 50 * kk); h.stroke(); h.restore(); }
        chip('🔎 very hard to find', 540, 560, 48, PANEL, Y, 1, pop(t, C.hard + 0.1, 0.35), 900); h.restore(); } }

      // 7 — MONEY: $100M stamp → 10,000 engineers crowd → by 2027
      { const a = win(C.money, C.path); if (a > 0) { h.save(); h.globalAlpha = a;
        const s0 = lt('money', 0.28); if (t >= s0) { const k = pr(t, s0, s0 + 0.25), sc = 2.4 - 1.4 * eo(k), sh = t < s0 + 0.5 ? Math.sin(t * 90) * 8 * (1 - pr(t, s0 + 0.25, s0 + 0.5)) : 0;
          scaleAt(540 + sh, 600, sc, () => { h.save(); h.globalAlpha *= Math.min(1, k * 2); h.shadowColor = RED; h.shadowBlur = 40; rr(290, 510, 500, 180, 22, RED); h.restore(); ft('$100M', 540 + sh, 605, 130, W, 900, 'center'); }); }
        const c0 = lt('money', 0.55); if (t >= c0) { const k = ez(pr(t, c0, c0 + 1.4)), n = Math.floor(240 * k);
          for (let i = 0; i < n; i++) person(150 + (i % 20) * 41, 820 + Math.floor(i / 20) * 28, 9, i % 9 === 0 ? RED : 'rgba(210,210,225,0.85)');
          ft(Math.round(10000 * k).toLocaleString('en-US') + ' engineers', 540, 1180, 64, W, 900, 'center'); }
        if (t > lt('money', 0.85)) chip('🗓 by end of 2027', 540, 1260, 40, RED, W, 1, pop(t, lt('money', 0.85), 0.35), 900);
        h.restore(); } }

      // 8 — PATH: from "good at / mistakes" to Claude Code, MCP, AI agents (line draws through checkpoints)
      { const a = win(C.path, C.exam); if (a > 0) { h.save(); h.globalAlpha = a;
        chip('🎓 the 11 courses, step by step', 540, 470, 38, PANEL, W, 1, pop(t, C.path, 0.35), 800);
        const pts = [[210, 1180], [430, 1080], [300, 930], [560, 860], [780, 960], [820, 760], [600, 660], [860, 580]], st = [[0, '✅ good at', 0.18], [2, '⚠️ mistakes', 0.36], [4, 'Claude Code', 0.62], [5, 'MCP', 0.74], [7, '🤖 AI agents', 0.88]];
        const k = pr(t, C.path + 0.2, lt('path', 0.9)), segs = pts.length - 1, upto = ez(k) * segs;
        h.save(); h.strokeStyle = RED; h.lineWidth = 10; h.lineCap = 'round'; h.shadowColor = RED; h.shadowBlur = 20; h.beginPath(); h.moveTo(...pts[0]);
        for (let i = 0; i < segs; i++) { if (i + 1 <= upto) h.lineTo(...pts[i + 1]); else if (i < upto) { const f = upto - i; h.lineTo(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f); } } h.stroke(); h.restore();
        pts.forEach(([x, y], i) => { const on = upto >= i; h.fillStyle = on ? RED : '#3a3a48'; h.beginPath(); h.arc(x, y, on ? 18 : 12, 0, 7); h.fill(); });
        st.forEach(([i, s, f]) => { if (t < lt('path', f)) return; const [x, y] = pts[i], big = i === 7; scaleAt(x, y - 52, pop(t, lt('path', f), 0.3), () => { if (big) { h.save(); h.shadowColor = Y; h.shadowBlur = 30; chip(s, Math.min(x, 840), y - 52, 42, Y, '#1a1400', 1, 1, 900); h.restore(); } else chip(s, x, y - 52, 32, PANEL, W, 1, 1, 800); }); });
        h.restore(); } }

      // 9 — EXAM: certificate + EXAM READY + what it tests
      { const a = win(C.exam, C.cta); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 780, pop(t, C.exam, 0.4), () => { panel(160, 500, 760, 540, 30, 'rgba(255,211,74,0.6)');
          ft('🏅', 540, 590, 80, W, 700, 'center'); ft('CLAUDE CERTIFIED', 540, 690, 54, Y, 900, 'center'); ft('Developer', 540, 755, 44, W, 800, 'center');
          blurBar(300, 815, 480); blurBar(340, 860, 400); blurBar(380, 905, 320); });
        stamp('EXAM READY', 560, 930, 96, RED, lt('exam', 0.38));
        [['🛠 building with Claude', 0.66], ['🔧 tools', 0.82], ['🤖 agents', 0.9]].forEach(([s, f], i) => { if (t > lt('exam', f)) chip(s, [330, 650, 830][i], 1110, 34, PANEL, W, 1, pop(t, lt('exam', f), 0.3), 800); });
        h.restore(); } }

      // 10 — CTA
      { const a = win(C.cta, C.send); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 600, pop(t, C.cta + 0.05, 0.4), () => { h.save(); h.shadowColor = RED; h.shadowBlur = 40; rr(150, 500, 780, 200, 40, RED); h.restore(); ft('💬 Comment', 540, 565, 56, W, 900, 'center'); ft('FDE', 540, 650, 90, W, 900, 'center'); });
        if (t > lt('cta', 0.55)) { ft('or', 540, 780, 44, MUTE, 800, 'center'); scaleAt(540, 900, pop(t, lt('cta', 0.58), 0.4), () => { panel(150, 820, 780, 170, 40, 'rgba(255,255,255,0.4)'); ft('📤 send this reel to my DMs', 540, 905, 50, W, 900, 'center'); }); }
        if (t > lt('cta', 0.85)) chip('🔒 all 11 links + exam details → DM', 540, 1080, 36, PANEL, GRN, 1, pop(t, lt('cta', 0.85), 0.3), 800);
        h.restore(); } }

      // 11 — FOLLOW card
      { if (t >= C.send) { const a = fin(t, C.send, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 760, pop(t, C.send + 0.05, 0.4), () => { panel(130, 560, 820, 400, 36, 'rgba(255,255,255,0.25)');
          h.fillStyle = '#2f3e5c'; h.beginPath(); h.arc(250, 680, 70, 0, 7); h.fill(); ft('🧑🏻', 250, 685, 80, W, 700, 'center');
          ft('maddiee.makess', 350, 655, 54, W, 900, 'left'); ft('Free AI courses · tools · tips', 350, 715, 34, MUTE, 700, 'left');
          const pressed = t > lt('send', 0.5), k = pressed ? pr(t, lt('send', 0.5), lt('send', 0.5) + 0.2) : 0, sc = 1 - 0.12 * Math.sin(Math.PI * k);
          scaleAt(540, 860, sc, () => { rr(170, 815, 740, 92, 24, pressed ? '#2a2a36' : RED); ft(pressed ? 'Following ✓' : 'Follow', 540, 862, 46, W, 900, 'center'); }); }); h.restore(); } }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.name, C.what, C.bank, C.hard, C.money, C.path, C.exam, C.cta, C.send];
    const flash = t => { let a = 0; cuts.forEach(c => { const d = t - c; if (d >= 0 && d < 0.15) a = Math.max(a, 1 - d / 0.15); }); return a; };
    const hudDraw = t => {
      h.clearRect(0, 0, HW, HH); h.globalAlpha = 1; h.drawImage(vig, 0, 0);
      drawBeats(t);
      const f = flash(t); if (f > 0) { h.fillStyle = `rgba(255,255,255,${f * 0.35})`; h.fillRect(0, 0, HW, HH); }
      const fi = 1 - pr(t, 0, 0.25); if (fi > 0) { h.fillStyle = `rgba(0,0,0,${fi})`; h.fillRect(0, 0, HW, HH); }
      h.fillStyle = 'rgba(255,255,255,0.14)'; h.fillRect(0, 0, HW, 6); const gg = h.createLinearGradient(0, 0, HW, 0); gg.addColorStop(0, '#6fd8ff'); gg.addColorStop(1, '#ffd34a'); h.fillStyle = gg; h.fillRect(0, 0, HW * cl(t / D), 6);
      hTex.needsUpdate = true; };
    const placeHud = t => { const visH = 2 * Math.tan(curFov(t) * Math.PI / 360); hud.scale.set(visH * HW / HH, visH, 1); hud.position.set(0, 0, -1); };
    const update = t => { K.shoot(t, shots); K.cam.updateMatrixWorld(true); acting(t); placeHud(t); hudDraw(t); };
    const sfx = [];

    const at = (id, f) => B(id) + (E(id) - B(id)) * f;
    sfx.push(['whoosh', C.hook + 0.05, 0.3], ['chime', at('hook', 0.45), 0.3], ['whoosh', C.name, 0.3], ['boing', at('title', 0.25), 0.25], ['ding', at('title', 0.78), 0.25],
      ['whoosh', C.what, 0.3], ['chime', at('what', 0.82), 0.25], ['whoosh', C.bank, 0.3], ['ding', at('bank', 0.5), 0.2], ['ding', at('bank', 0.68), 0.2], ['ding', at('bank', 0.84), 0.2], ['chime', at('bank', 0.92), 0.3],
      ['whoosh', C.hard, 0.3], ['ding', at('hard', 0.5), 0.25], ['whoosh', C.money, 0.3], ['boing', at('money', 0.28), 0.35], ['chime', at('money', 0.55), 0.25],
      ['whoosh', C.path, 0.25], ['chime', at('path', 0.88), 0.3], ['whoosh', C.exam, 0.3], ['boing', at('exam', 0.38), 0.35], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.4, 0.35], ['ding', at('send', 0.5), 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 1530, capSize: 66 };
  },
};
