/* @maddiee.makess — Maddie solo: 5 free Claude Code plugins (verified). Maddie talks, then full-screen motion-graphics cutaways show each setup (install command blurred, sent by DM). */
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

    const rng = K.rng(357);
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
      const LEAN = { hook: 0.14, mem: 0.05, head: -0.02, setup: 0.1, md: 0.02, obs: 0.12, cta: 0.16, follow: 0.06 }[cur.id] ?? 0.05;
      const LOOK = { hook: [0.03, 0.02], mem: [-0.12, 0.04], head: [0.1, 0.02], setup: [0.03, 0.06], md: [-0.08, 0.0], obs: [0.12, 0.05], cta: [0.03, 0.02], follow: [0.0, 0.03] }[cur.id] ?? [0.03, 0.02];
      M.update(t, { talk: mT * 0.95, face: mT > 0.05 ? 'neutral' : 'smile', look: [LOOK[0] + 0.03 * Math.sin(t * 1.7), LOOK[1] + 0.02 * Math.sin(t * 2.3)], type: 0, lean: LEAN + 0.03 * Math.sin(t * 1.3) });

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

      wide: [P([0.1, 1.5, 3.4], [-0.2, 1.85, -0.95], 38), P([0.0, 1.5, 3.1], [-0.2, 1.85, -0.95], 38)],

    };
    const PLAN = [[0, 'solo'], [C.mem, 'solo2'], [C.head, 'wide'], [C.setup, 'solo'], [C.md, 'solo2'], [C.obs, 'wide'], [C.cta, 'solo'], [C.follow, 'solo2']];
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

      const W = '#ffffff', RED = '#ff3b4f', GRN = '#36e27a', Y = '#ffd34a', MUTE = '#9a9aae', ORG = '#ff7a45', BLU = '#5b8cff', PANEL = 'rgba(16,16,24,0.94)';
      const lt = (id, f) => B(id) + (E(id) - B(id)) * f;
      const win = (a, b, fade = 0.18) => (t < a || t >= b) ? 0 : fin(t, a, 0.22) * (1 - pr(t, b - fade, b));
      const glowT = (s, x, y, size, col, w = 900, blur = 30) => { h.save(); h.shadowColor = col; h.shadowBlur = blur; ft(s, x, y, size, col, w, 'center'); h.restore(); };
      const panel = (x, y, w, hh, r = 30, stroke = 'rgba(255,59,79,0.55)') => { h.save(); h.shadowColor = 'rgba(0,0,0,0.6)'; h.shadowBlur = 40; rr(x, y, w, hh, r, PANEL); h.restore(); h.save(); h.lineWidth = 3; h.strokeStyle = stroke; h.beginPath(); h.roundRect(x, y, w, hh, r); h.stroke(); h.restore(); };
      const blurBar = (x, y, w, hh = 22, c = 'rgba(220,220,235,0.6)') => { h.save(); h.filter = 'blur(7px)'; rr(x, y, w, hh, 10, c); h.restore(); };
      const stamp = (s, x, y, size, col, t0, rot = -0.12) => { if (t < t0) return; const k = pr(t, t0, t0 + 0.22), sc = 2.2 - 1.2 * eo(k); h.save(); h.translate(x, y); h.rotate(rot); h.scale(sc, sc); h.globalAlpha *= Math.min(1, k * 2); h.lineWidth = 8; h.strokeStyle = col; h.font = F(size, 900, FR); const tw = h.measureText(s).width; h.beginPath(); h.roundRect(-tw / 2 - 30, -size * 0.75, tw + 60, size * 1.5, 18); h.stroke(); ft(s, 0, 4, size, col, 900, 'center'); h.restore(); };
      const check = (x, y, s, col = GRN) => { h.save(); h.strokeStyle = col; h.lineWidth = s * 0.22; h.lineCap = 'round'; h.beginPath(); h.moveTo(x - s * .5, y); h.lineTo(x - s * .15, y + s * .38); h.lineTo(x + s * .55, y - s * .42); h.stroke(); h.restore(); };
      // full-screen cutaway backdrop: Maddie leaves the frame
      const cutBG = (a, accent) => { h.save(); h.globalAlpha *= a; const g = h.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0c0b14'); g.addColorStop(1, '#170d16'); h.fillStyle = g; h.fillRect(0, 0, 1080, 1920);
        const rg = h.createRadialGradient(540, 900, 50, 540, 900, 900); rg.addColorStop(0, accent + '44'); rg.addColorStop(1, accent + '00'); h.fillStyle = rg; h.fillRect(0, 0, 1080, 1920);
        h.strokeStyle = 'rgba(255,255,255,0.05)'; h.lineWidth = 2; const o = (t * 50) % 90; for (let x = -90; x < 1170; x += 90) { h.beginPath(); h.moveTo(x + o, 0); h.lineTo(x + o, 1920); h.stroke(); } for (let y = -90; y < 2010; y += 90) { h.beginPath(); h.moveTo(0, y + o); h.lineTo(1080, y + o); h.stroke(); } h.restore(); };
      const terminal = (x, y, w, hh, cmdVis, k) => { scaleAt(x + w / 2, y + hh / 2, k, () => { panel(x, y, w, hh, 26, 'rgba(255,255,255,0.25)');
        [RED, Y, GRN].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(x + 40 + i * 34, y + 36, 11, 0, 7); h.fill(); }); ft('claude', x + w / 2, y + 38, 26, MUTE, 700, 'center');
        ft('>', x + 40, y + 110, 40, GRN, 900, 'left'); const full = '/plugin install '; const n = Math.floor(full.length * Math.min(1, cmdVis * 1.6)); ft(full.slice(0, n), x + 80, y + 110, 38, W, 700, 'left');
        if (cmdVis > 0.62) blurBar(x + 80 + 300, y + 92, Math.min(1, (cmdVis - .62) / .2) * (w - 430), 34, 'rgba(255,211,74,0.7)');
        if (cmdVis > 0.85) { ft('✓ installed · restart Claude Code', x + 40, y + 180, 30, GRN, 800, 'left'); } }); };
      const head = (n, name, x0, a, official) => { h.save(); h.globalAlpha *= a; h.save(); h.shadowColor = RED; h.shadowBlur = 30; rr(70, 170, 150, 150, 36, RED); h.restore(); ft('#' + n, 145, 248, 90, W, 900, 'center');
        ft(name, 250, 245, name.length > 15 ? 64 : 80, W, 900, 'left'); if (official) chip('✓ OFFICIAL · Anthropic', 400, 350, 34, GRN, '#06210f', 1, pop(t, x0 + 0.2, 0.3), 900); else chip('FREE · open source', 360, 350, 34, '#2a2a36', Y, 1, pop(t, x0 + 0.2, 0.3), 900); h.restore(); };
      const intro = (id, n, name) => { const a = win(B(id), lt(id, 0.3), 0.15); if (a <= 0) return; h.save(); h.globalAlpha = a;
        scaleAt(540, 420, pop(t, B(id), 0.35), () => { h.save(); h.shadowColor = RED; h.shadowBlur = 40; rr(380, 260, 320, 320, 70, RED); h.restore(); ft('#' + n, 540, 425, 200, W, 900, 'center'); });
        chip(name, 540, 680, 64, PANEL, Y, 1, pop(t, B(id) + 0.12, 0.35), 900); h.restore(); };

      // HOOK: 5 locked plugin cards fan out, "x2 work" stamp
      { const a = win(0, C.mem); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 300, pop(t, 0.3, 0.35), () => { glowT('5 FREE PLUGINS', 540, 300, 104, Y, 900, 30); });
        for (let i = 0; i < 5; i++) { const k = pop(t, 0.6 + i * 0.12, 0.35); if (!k) continue; const ang = (i - 2) * 0.16, x = 540 + (i - 2) * 175, y = 560 + Math.abs(i - 2) * 26;
          h.save(); h.translate(x, y); h.rotate(ang); h.scale(k, k); panel(-80, -110, 160, 220, 24, 'rgba(255,255,255,0.3)'); ft(String(i + 1), 0, -50, 60, RED, 900, 'center'); blurBar(-55, 10, 110, 18); blurBar(-40, 45, 80, 14); ft('🔒', 0, 90, 30, W, 700, 'center'); h.restore(); }
        stamp('2× THE WORK', 540, 820, 74, RED, lt('hook', 0.72), -0.08); h.restore(); } }

      // #1 CLAUDE MEM — notes carried from session 1 to session 2
      intro('mem', 1, 'Claude Mem');
      { const x0 = lt('mem', 0.3), a = win(x0, C.head, 0.2); if (a > 0) { cutBG(a, '#7a4dff'); h.save(); h.globalAlpha = a; head(1, 'Claude Mem', x0, 1, false);
        terminal(90, 440, 900, 240, pr(t, x0 + 0.1, x0 + 1.6), pop(t, x0 + 0.05, 0.35));
        const s1 = pop(t, x0 + 0.5, 0.35), s2 = pop(t, x0 + 0.8, 0.35);
        scaleAt(290, 1020, s1, () => { panel(110, 860, 360, 320, 28, 'rgba(255,255,255,0.25)'); ft('Session 1', 290, 905, 34, MUTE, 800, 'center'); ['your project', 'your stack', 'bug you fixed'].forEach((s, i) => chip(s, 290, 980 + i * 62, 28, '#2a2a36', W, 1, 1, 700)); });
        scaleAt(790, 1020, s2, () => { panel(610, 860, 360, 320, 28, 'rgba(54,226,122,0.6)'); ft('Session 2', 790, 905, 34, MUTE, 800, 'center'); });
        ['your project', 'your stack', 'bug you fixed'].forEach((s, i) => { const k = eo(pr(t, x0 + 1.4 + i * 0.25, x0 + 2.0 + i * 0.25)); if (k <= 0) return; const x = 290 + 500 * k, y = 980 + i * 62 - 120 * Math.sin(k * Math.PI); chip(s, x, y, 28, k >= 1 ? GRN : Y, k >= 1 ? '#06210f' : '#1a1400', 1, 1, 800); });
        if (t > x0 + 1.4) { h.save(); h.shadowColor = '#7a4dff'; h.shadowBlur = 40; h.fillStyle = '#7a4dff'; h.beginPath(); h.arc(540, 880 - 30 * Math.sin(t * 3), 46, 0, 7); h.fill(); h.restore(); ft('🧠', 540, 885 - 30 * Math.sin(t * 3), 50, W, 700, 'center'); }
        chip('remembers across every session', 540, 1290, 40, PANEL, Y, 1, pop(t, x0 + 2.2, 0.35), 800); h.restore(); } }

      // #2 HEADROOM — token bar squeezed
      intro('head', 2, 'Headroom');
      { const x0 = lt('head', 0.3), a = win(x0, C.setup, 0.2); if (a > 0) { cutBG(a, '#5b8cff'); h.save(); h.globalAlpha = a; head(2, 'Headroom', x0, 1, false);
        terminal(90, 440, 900, 240, pr(t, x0 + 0.1, x0 + 1.6), pop(t, x0 + 0.05, 0.35));
        const k = eo(pr(t, x0 + 0.9, x0 + 2.0)); ft('what Claude reads', 540, 790, 36, MUTE, 800, 'center');
        ft('BEFORE', 260, 860, 30, MUTE, 900, 'center'); rr(170, 890, 180, 420, 24, '#3a2230'); rr(170, 890, 180, 420, 24, RED);
        ft('AFTER', 820, 860, 30, MUTE, 900, 'center'); rr(730, 890, 180, 420, 24, '#20302a'); const hh2 = 420 * (1 - 0.55 * k); rr(730, 890 + 420 - hh2, 180, hh2, 24, GRN);
        // clamp
        const cy = 890 + 420 * 0.55 * k; h.save(); h.fillStyle = '#d9d9e6'; h.fillRect(700, cy - 22, 240, 22); h.fillRect(810, cy - 90, 20, 70); h.restore();
        ft('➜', 540, 1100, 90, Y, 900, 'center');
        chip('same work · fewer tokens', 540, 1400, 44, PANEL, Y, 1, pop(t, x0 + 2.0, 0.35), 800); h.restore(); } }

      // #3 CLAUDE CODE SETUP (official) — radar scans project, recommends 4 things
      intro('setup', 3, 'Claude Code Setup');
      { const x0 = lt('setup', 0.28), a = win(x0, C.md, 0.2); if (a > 0) { cutBG(a, '#36e27a'); h.save(); h.globalAlpha = a; head(3, 'Code Setup', x0, 1, true);
        terminal(90, 440, 900, 240, pr(t, x0 + 0.1, x0 + 1.5), pop(t, x0 + 0.05, 0.35));
        panel(110, 760, 420, 560, 28, 'rgba(255,255,255,0.2)'); ft('📁 your-project', 150, 810, 32, W, 800, 'left');
        ['src/', 'api/', 'tests/', 'package.json', 'README.md', 'Dockerfile'].forEach((s, i) => ft((i < 3 ? '  ▸ ' : '  · ') + s, 150, 875 + i * 62, 30, MUTE, 700, 'left'));
        const sy = 790 + ((t - x0) * 380) % 520; h.save(); h.fillStyle = 'rgba(54,226,122,0.18)'; h.fillRect(112, sy, 416, 40); h.fillStyle = GRN; h.fillRect(112, sy + 38, 416, 3); h.restore();
        [['Skills', '🧩'], ['Hooks', '🪝'], ['MCP servers', '🔌'], ['Subagents', '🤖']].forEach(([s, e], i) => { const tt = lt('setup', 0.62 + i * 0.07); if (t < tt) return; const k = pop(t, tt, 0.3);
          scaleAt(780, 820 + i * 130, k, () => { panel(580, 770 + i * 130, 400, 100, 24, 'rgba(54,226,122,0.6)'); ft(e + ' ' + s, 620, 822 + i * 130, 36, W, 800, 'left'); check(940, 820 + i * 130, 34); }); });
        chip('tells you exactly what to add', 540, 1420, 40, PANEL, Y, 1, pop(t, lt('setup', 0.9), 0.35), 800); h.restore(); } }

      // #4 CLAUDE.md MANAGEMENT (official) — messy file gets cleaned
      intro('md', 4, 'CLAUDE.md Management');
      { const x0 = lt('md', 0.32), a = win(x0, C.obs, 0.2); if (a > 0) { cutBG(a, '#ffd34a'); h.save(); h.globalAlpha = a; head(4, 'CLAUDE.md', x0, 1, true);
        terminal(90, 440, 900, 240, pr(t, x0 + 0.1, x0 + 1.4), pop(t, x0 + 0.05, 0.35));
        panel(190, 760, 700, 600, 28, 'rgba(255,211,74,0.5)'); ft('📄 CLAUDE.md', 230, 815, 36, Y, 900, 'left'); ft('the file Claude reads first', 540, 1320, 28, MUTE, 700, 'center');
        const k = pr(t, x0 + 1.1, x0 + 2.4);
        for (let i = 0; i < 7; i++) { const y = 880 + i * 58, old = (i * 37) % 3 === 0, clean = k > (i + 1) / 8;
          if (!clean) { rr(240, y, 200 + ((i * 97) % 380), 22, 8, old ? 'rgba(255,59,79,0.55)' : 'rgba(255,255,255,0.35)'); if (old) { h.strokeStyle = RED; h.lineWidth = 4; h.beginPath(); h.moveTo(232, y + 11); h.lineTo(250 + 200 + ((i * 97) % 380), y + 11); h.stroke(); } }
          else { rr(240, y, 520 - (i % 3) * 60, 22, 8, 'rgba(54,226,122,0.55)'); check(800, y + 11, 26); } }
        chip('clean & up to date', 540, 1430, 42, PANEL, Y, 1, pop(t, x0 + 2.4, 0.35), 800); h.restore(); } }

      // #5 TASK OBSERVER — an eye watches your session, logs, suggests a skill
      intro('obs', 5, 'Task Observer');
      { const x0 = lt('obs', 0.3), a = win(x0, C.cta, 0.2); if (a > 0) { cutBG(a, '#ff7a45'); h.save(); h.globalAlpha = a; head(5, 'Task Observer', x0, 1, false);
        terminal(90, 440, 900, 240, pr(t, x0 + 0.1, x0 + 1.4), pop(t, x0 + 0.05, 0.35));
        const ex = 540 + 160 * Math.sin(t * 1.6); h.save(); h.fillStyle = W; h.beginPath(); h.ellipse(540, 820, 130, 70, 0, 0, 7); h.fill(); h.fillStyle = ORG; h.beginPath(); h.arc(540 + (ex - 540) * 0.25, 820, 46, 0, 7); h.fill(); h.fillStyle = '#111'; h.beginPath(); h.arc(540 + (ex - 540) * 0.25, 820, 20, 0, 7); h.fill(); h.restore();
        panel(110, 950, 860, 120, 24, 'rgba(255,255,255,0.2)'); ft('your session', 150, 990, 28, MUTE, 700, 'left'); for (let i = 0; i < 12; i++) rr(150 + i * 66, 1020, 50, 26, 8, i * 66 < (t - x0) * 300 ? ORG : '#2a2a36');
        ['you fixed the same thing twice', 'you repeat this every day'].forEach((s, i) => { const tt = x0 + 1.0 + i * 0.5; if (t > tt) chip('📝 ' + s, 540, 1130 + i * 80, 32, '#2a2a36', W, 1, pop(t, tt, 0.3), 700); });
        if (t > x0 + 2.1) { const k = pop(t, x0 + 2.1, 0.4); scaleAt(540, 1350, k, () => { h.save(); h.shadowColor = Y; h.shadowBlur = 40; rr(220, 1290, 640, 120, 30, Y); h.restore(); ft('✨ better skill suggested', 540, 1352, 44, '#1a1400', 900, 'center'); }); }
        h.restore(); } }

      // CTA
      { const a = win(C.cta, C.follow); if (a > 0) { h.save(); h.globalAlpha = a;
        scaleAt(540, 420, pop(t, C.cta + 0.05, 0.4), () => { h.save(); h.shadowColor = RED; h.shadowBlur = 40; rr(170, 320, 740, 200, 40, RED); h.restore(); ft('💬 Comment', 540, 385, 54, W, 900, 'center'); ft('PLUGIN', 540, 470, 96, W, 900, 'center'); });
        if (t > lt('cta', 0.35)) { const k = pop(t, lt('cta', 0.35), 0.35); scaleAt(540, 760, k, () => { panel(200, 600, 680, 330, 30, 'rgba(255,255,255,0.3)');
          for (let i = 0; i < 5; i++) { ft(String(i + 1), 250, 642 + i * 60, 34, RED, 900, 'center'); blurBar(290, 628 + i * 60, 420 - (i % 2) * 90, 24); ft('🔒', 830, 640 + i * 60, 30, W, 700, 'center'); } }); }
        if (t > lt('cta', 0.72)) chip('📤 or send this reel to my DMs', 540, 1010, 44, PANEL, Y, 1, pop(t, lt('cta', 0.72), 0.35), 800);
        h.restore(); } }
      // FOLLOW
      { if (t >= C.follow) { const a = fin(t, C.follow, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 520, pop(t, C.follow + 0.05, 0.4), () => { panel(150, 380, 780, 280, 36, 'rgba(255,255,255,0.25)');
          ft('maddiee.makess', 540, 450, 50, W, 900, 'center'); ft('free AI tools · every week', 540, 505, 30, MUTE, 700, 'center');
          const pressed = t > lt('follow', 0.55); rr(300, 545, 480, 86, 24, pressed ? '#2a2a36' : RED); ft(pressed ? 'Following ✓' : 'Follow', 540, 590, 44, W, 900, 'center'); }); h.restore(); } }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.mem, C.head, C.setup, C.md, C.obs, C.cta, C.follow];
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
    sfx.push(['whoosh', 0.3, 0.3], ['chime', 0.6, 0.25], ['ding', 0.72, 0.15], ['ding', 0.84, 0.15], ['ding', 0.96, 0.15], ['ding', 1.08, 0.15], ['boing', at('hook', 0.72), 0.35]);
    ['mem', 'head', 'setup', 'md', 'obs'].forEach((id, i) => { const f0 = [0.3, 0.3, 0.28, 0.32, 0.3][i]; sfx.push(['boing', B(id), 0.3], ['whoosh', at(id, f0), 0.35], ['ding', at(id, f0) + 1.5, 0.2], ['chime', at(id, 0.9), 0.25]); });
    sfx.push(['whoosh', C.cta, 0.3], ['chime', C.cta + 0.4, 0.35], ['whoosh', at('cta', 0.72), 0.25], ['ding', at('follow', 0.55), 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
