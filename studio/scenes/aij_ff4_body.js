/* @maddiee.makess — Freefall v4 premium repo-focused: direct topic, price slash, stars, how-it-works (real demo + talk), Mail sends itself, apps/forms/files, any OS/AI, comment->DM. FDE dark studio. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x0b0c12, fog: [9, 40], fov: 36, bloom: false },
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

    const rng = K.rng(816);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Dark creator studio with red accents: near-black walls, glossy floor, red neon lines, floating glossy cubes (animated in ACT)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ color: 0x0b0d1a, roughness: 0.35, metalness: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallM = new THREE.MeshStandardMaterial({ color: 0x0f1224, roughness: 0.85 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), wallM); back.position.set(0, 2.5, -2.2); back.receiveShadow = true; S.add(back);
    // wall panels (subtle grid)
    for (let i = -4; i <= 4; i++) rbox(0.02, 4.6, 0.02, SM(0x20202a, 0.6), i * 0.6, 2.4, -2.18, 0.005);
    for (let j = 0; j < 7; j++) rbox(6, 0.015, 0.02, SM(0x1d1d26, 0.6), 0, 0.5 + j * 0.6, -2.18, 0.005);
    // red neon lines
    const neonM = new THREE.MeshBasicMaterial({ color: 0x3df5ff, toneMapped: false });
    [[-1.6, 2.9], [1.5, 2.6]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.025, 0.025), neonM); n.position.set(x, y, -2.15); S.add(n); });
    [[-2.4], [2.4]].forEach(([x]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.2, 0.025), neonM); n.position.set(x, 1.9, -2.15); S.add(n); });
    const rl1 = new THREE.PointLight(0x3df5ff, 1.6, 4, 1.6); rl1.position.set(-1.6, 2.6, -1.6); S.add(rl1);
    const rl2 = new THREE.PointLight(0x3df5ff, 1.3, 4, 1.6); rl2.position.set(1.5, 2.4, -1.6); S.add(rl2);
    // floating glossy cubes (like the reference): red, coral, white-grey
    const CUBES = [];
    [[-1.25, 2.55, -1.2, 0x7c5cff, 0.16], [1.15, 2.85, -1.4, 0x3df5ff, 0.13], [0.95, 1.75, -0.4, 0x7c5cff, 0.1], [-1.05, 1.5, -0.3, 0xe9e6ee, 0.09], [0.55, 3.1, -1.7, 0x8c8a96, 0.12], [-0.6, 3.05, -1.5, 0x7c5cff, 0.08], [1.4, 1.2, -0.9, 0xff6a2b, 0.11], [-1.5, 1.05, -1.0, 0x7c5cff, 0.12]].forEach(([x, y, z, c, s], i) => {
      const m = rbox(s, s, s, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15 }), x, y, z, s * 0.22); CUBES.push({ m, x, y, z, ph: i * 1.7, sp: 0.4 + (i % 3) * 0.15 }); });
    // stool
    cyl(0.22, 0.22, 0.06, SM(0x2a2a33, 0.4), -0.2, 0.48, -0.95, 24); cyl(0.03, 0.03, 0.46, SM(0x55555f, 0.3, { metalness: 0.7 }), -0.2, 0.23, -0.95, 10);

    const WT = {"talk": ["hook", 1.87], "work": ["hook", 3.71], "hundred": ["price", 0.62], "free": ["price", 2.92], "stars": ["price", 3.92], "days": ["price", 6.38], "talk2": ["how", 2.03], "email": ["how", 3.03], "opens": ["watch", 0.95], "types": ["watch", 1.81], "attaches": ["watch", 2.97], "sends": ["watch", 4.17], "itself": ["watch", 5.15], "forever": ["repo", 3.41], "chatgpt": ["anyai", 1.55], "claude": ["anyai", 2.73], "gemini": ["anyai", 3.05], "deepseek": ["anyai", 3.59], "local": ["anyai", 4.65], "asks": ["safe", 1.77], "sends2": ["safe", 3.07], "deletes": ["safe", 3.71], "pays": ["safe", 4.35], "cc": ["plug", 0.88], "cursor": ["plug", 1.82], "mac": ["plug", 2.94], "windows": ["plug", 3.44], "comment": ["cta", 1.36], "fol": ["follow", 0.29]}; const tw = {}; Object.keys(WT).forEach(k => tw[k] = B(WT[k][0]) + WT[k][1]); window.__TW = tw;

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

      CUBES.forEach((c, i) => { c.m.position.y = c.y + 0.06 * Math.sin(t * 1.1 + i); c.m.rotation.set(t * 0.4 + i, t * 0.6 + i * 0.5, 0); });
      const LEAN = { hook: 0.1, price: 0.1, how: 0.06, watch: 0.05, repo: 0.1, anyai: 0.08, safe: 0.06, plug: 0.08, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.06;
      M.update(t, { talk: mT * 0.95, face: mT > 0.05 ? 'neutral' : 'smile', look: [0.03 + 0.05 * Math.sin(t * 1.7), 0.08 + 0.03 * Math.sin(t * 2.3)], type: 0, lean: LEAN + 0.03 * Math.sin(t * 1.3) });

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
    const PLAN = [[0, 'solo'], [C.price, 'solo2'], [C.how, 'solo'], [C.watch, 'solo2'], [C.repo, 'solo'], [C.anyai, 'solo2'], [C.safe, 'solo'], [C.plug, 'solo2'], [C.cta, 'solo'], [C.follow, 'solo2']];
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

      const W = '#ffffff', Y = '#ffd34a', RED = '#ff2e48', GRN = '#2fe39a', MUTE = '#8c93a6', INK = '#1d1f27', ORG = '#ff7a2f';
      const SF = '"Inter", "DejaVu Sans"';
      const TX = (s, x, y, size, col, w = 700, align = 'left', a = 1, fam = SF) => { h.save(); h.globalAlpha *= a; h.font = `${w} ${size}px ${fam}`; h.fillStyle = col; h.textAlign = align; h.textBaseline = 'middle'; h.fillText(s, x, y); h.restore(); };
      const win2 = (a, b, f = 0.18) => (t < a || t >= b) ? 0 : fin(t, a, 0.2) * (1 - pr(t, b - f, b));
      const shadowBox = (x, y, w, hh, r, fill, blur = 50, sc = 'rgba(0,0,0,0.55)') => { h.save(); h.shadowColor = sc; h.shadowBlur = blur; h.shadowOffsetY = 18; rr(x, y, w, hh, r, fill); h.restore(); };
      const macWin = (x, y, w, hh, title, dark, content) => { shadowBox(x, y, w, hh, 22, dark ? '#1e2029' : '#f6f7fb');
        h.save(); h.beginPath(); h.roundRect(x, y, w, hh, 22); h.clip(); h.fillStyle = dark ? '#262934' : '#e9ecf3'; h.fillRect(x, y, w, 58);
        ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(x + 30 + i * 28, y + 29, 9, 0, 7); h.fill(); });
        TX(title, x + w / 2, y + 30, 24, dark ? '#c9cede' : '#4b5163', 700, 'center'); h.translate(x, y + 58); content(w, hh - 58); h.restore(); };
      const cursor = (x, y, s = 1, press = 0, trail = null) => { if (trail) { const g = h.createLinearGradient(trail[0], trail[1], x, y); g.addColorStop(0, 'rgba(255,122,47,0)'); g.addColorStop(1, 'rgba(255,122,47,0.75)'); h.save(); h.strokeStyle = g; h.lineWidth = 14 * s; h.lineCap = 'round'; h.beginPath(); h.moveTo(trail[0], trail[1]); h.lineTo(x, y); h.stroke(); h.restore(); }
        h.save(); h.translate(x, y); const k = s * (1 - 0.15 * press); h.scale(k, k); h.shadowColor = 'rgba(255,122,47,0.9)'; h.shadowBlur = 24; h.beginPath(); h.moveTo(0, 0); h.lineTo(0, 46); h.lineTo(11, 35); h.lineTo(19, 53); h.lineTo(27, 50); h.lineTo(19, 32); h.lineTo(33, 32); h.closePath(); h.fillStyle = '#fff'; h.fill(); h.shadowBlur = 0; h.lineWidth = 3.5; h.strokeStyle = '#111'; h.stroke(); h.restore(); };
      const ripple = (x, y, q) => { if (q < 0 || q > 0.5) return; h.save(); h.globalAlpha = 1 - q * 2; h.strokeStyle = ORG; h.lineWidth = 5; h.beginPath(); h.arc(x, y, 18 + q * 120, 0, 7); h.stroke(); h.restore(); };
      const typed = (s, t0, cps) => s.slice(0, Math.max(0, Math.min(s.length, Math.floor((t - t0) * cps))));
      const caret = () => Math.floor(t * 2.5) % 2 ? '' : '|';
      const micPill = (cx, y, text, t0, t1, a = 1) => { if (a <= 0) return; h.save(); h.globalAlpha *= a; const w = 880; shadowBox(cx - w / 2, y, w, 96, 48, 'rgba(18,19,26,0.96)', 40);
        h.strokeStyle = 'rgba(255,122,47,0.7)'; h.lineWidth = 3; h.beginPath(); h.roundRect(cx - w / 2, y, w, 96, 48); h.stroke();
        h.fillStyle = ORG; h.beginPath(); h.arc(cx - w / 2 + 50, y + 48, 26, 0, 7); h.fill(); TX('🎙', cx - w / 2 + 50, y + 50, 26, W, 400, 'center');
        const live = t > t0 && t < t1; for (let i = 0; i < 6; i++) { const bh = live ? 10 + 26 * Math.abs(Math.sin(t * (9 + i * 1.7) + i)) : 6; rr(cx - w / 2 + 92 + i * 11, y + 48 - bh / 2, 6, bh, 3, ORG); }
        TX('"' + typed(text, t0, text.length / Math.max(0.3, t1 - t0)) + (live ? caret() : '') + '"', cx - w / 2 + 175, y + 49, 32, W, 600, 'left'); h.restore(); };
      const stamp = (s, cx, cy, size, col, t0, rot = -0.12, a = 1) => { if (t < t0) return; const k = pop(t, t0, 0.32), sc = 1 + 1.2 * (1 - k); h.save(); h.globalAlpha *= a * Math.min(1, (t - t0) * 6); h.translate(cx, cy); h.rotate(rot); h.scale(sc, sc);
        h.font = `900 ${size}px ${SF}`; const tw2 = h.measureText(s).width + size * 0.8; h.shadowColor = col; h.shadowBlur = 30; h.strokeStyle = col; h.lineWidth = 9; h.beginPath(); h.roundRect(-tw2 / 2, -size * 0.75, tw2, size * 1.5, 18); h.stroke(); h.shadowBlur = 20;
        h.fillStyle = col; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 4); h.restore(); };
      const sweep = (x, y, w, hh, t0, dur = 0.6) => { const q = pr(t, t0, t0 + dur); if (q <= 0 || q >= 1) return; h.save(); h.beginPath(); h.roundRect(x, y, w, hh, 22); h.clip(); const sx = x - 300 + (w + 600) * q; const g = h.createLinearGradient(sx - 120, 0, sx + 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); h.fillStyle = g; h.transform(1, 0, -0.3, 1, 0, 0); h.fillRect(sx - 150, y, 300, hh); h.restore(); };
      const glitch = (t0) => { const q = t - t0; if (q < 0 || q > 0.16) return; h.save(); for (let i = 0; i < 9; i++) { const yy = ((i * 211 + Math.floor(q * 60) * 97) % 1920); h.fillStyle = i % 3 === 0 ? 'rgba(255,46,72,0.55)' : i % 3 === 1 ? 'rgba(47,227,154,0.45)' : 'rgba(255,255,255,0.5)'; h.fillRect(0, yy, 1080, 8 + (i * 13) % 40); } h.globalAlpha = 0.6 * (1 - q / 0.16); h.fillStyle = '#fff'; h.fillRect(0, 0, 1080, 1920); h.restore(); };
      const desk = (a = 1) => { h.save(); h.globalAlpha *= a; const A0 = h.globalAlpha;
        const g = h.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#05060f'); g.addColorStop(0.55, '#0a0d22'); g.addColorStop(1, '#120a1f'); h.fillStyle = g; h.fillRect(0, 0, 1080, 1920);
        [[300 + 120 * Math.sin(t * 0.35), 520 + 90 * Math.cos(t * 0.27), 650, '61,245,255', 0.17], [820 + 100 * Math.cos(t * 0.3), 1100 + 120 * Math.sin(t * 0.22), 700, '255,106,43', 0.14], [540 + 160 * Math.sin(t * 0.18 + 1), 1600, 780, '140,90,255', 0.18]].forEach(([x, y, r, c, o]) => { const rg = h.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${c},${o})`); rg.addColorStop(1, `rgba(${c},0)`); h.fillStyle = rg; h.fillRect(0, 0, 1080, 1920); });
        h.save(); h.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const x = 200 + i * 340 + 60 * Math.sin(t * 0.4 + i); const gb = h.createLinearGradient(-90, 0, 90, 0); gb.addColorStop(0, 'rgba(255,255,255,0)'); gb.addColorStop(0.5, 'rgba(160,220,255,0.05)'); gb.addColorStop(1, 'rgba(255,255,255,0)'); h.save(); h.translate(x, 0); h.rotate(0.18); h.fillStyle = gb; h.fillRect(-90, -200, 180, 2400); h.restore(); } h.restore();
        h.save(); h.globalAlpha = A0 * 0.13; h.strokeStyle = '#3df5ff'; h.lineWidth = 1.5; const hy = 1400; for (let i = -12; i <= 12; i++) { h.beginPath(); h.moveTo(540 + i * 20, hy); h.lineTo(540 + i * 260, 1920); h.stroke(); } for (let j = 0; j < 10; j++) { const q = (j + (t * 0.6) % 1) / 10; const y = hy + (1920 - hy) * q * q; h.beginPath(); h.moveTo(0, y); h.lineTo(1080, y); h.stroke(); } h.restore();
        h.save(); for (let i = 0; i < 40; i++) { const px = (i * 137.5 + t * 12 * (1 + i % 3)) % 1080, py = ((i * 263 - t * 20 * (1 + i % 2)) % 1920 + 1920) % 1920; h.globalAlpha = A0 * (0.25 + 0.2 * Math.sin(t * 2 + i)); h.fillStyle = '#cfe8ff'; h.beginPath(); h.arc(px, py, 1.5 + (i % 3), 0, 7); h.fill(); } h.restore();
        const v = h.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); h.fillStyle = v; h.fillRect(0, 0, 1080, 1920); h.restore(); };
      
      const T = tw; const CY = '#3df5ff';
      const chip = (s, cx, cy, col, t0, a = 1, size = 34) => { if (t < t0) return; const k = pop(t, t0, 0.35); h.save(); h.globalAlpha *= a * Math.min(1, (t - t0) * 6); h.translate(cx, cy); h.scale(k, k); h.font = `800 ${size}px ${SF}`; const w = h.measureText(s).width + size * 1.4;
        h.shadowColor = col; h.shadowBlur = 26; rr(-w / 2, -size * 0.95, w, size * 1.9, size * 0.95, 'rgba(14,16,24,0.92)'); h.shadowBlur = 0; h.strokeStyle = col; h.lineWidth = 3; h.beginPath(); h.roundRect(-w / 2, -size * 0.95, w, size * 1.9, size * 0.95); h.stroke(); TX(s, 0, 2, size, W, 800, 'center'); h.restore(); };
      const title = (s, cx, cy, size, col, t0, a = 1) => { if (t < t0) return; const k = eo(pr(t, t0, t0 + 0.35)); h.save(); h.globalAlpha *= a * k; h.translate(cx, cy + (1 - k) * 40); h.font = `900 ${size}px ${SF}`; h.shadowColor = col; h.shadowBlur = 30 * k; h.fillStyle = col; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 0); h.restore();
        const q = pr(t, t0 + 0.2, t0 + 0.8); if (q > 0 && q < 1) { h.save(); h.globalAlpha *= a * 0.8; h.font = `900 ${size}px ${SF}`; const w = h.measureText(s).width; h.beginPath(); h.rect(cx - w / 2, cy - size * 0.6, w, size * 1.2); h.clip(); const sx = cx - w / 2 - 100 + (w + 200) * q; const g = h.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); h.fillStyle = g; h.globalCompositeOperation = 'lighter'; h.fillRect(sx - 60, cy - size, 120, size * 2); h.restore(); } };
      const mailWin = (x, y, w, hh, st) => macWin(x, y, w, hh, 'Mail', false, (W2, H2) => { rr(0, 0, 210, H2, 0, '#eef0f6'); ['Inbox', 'Sent', 'Drafts'].forEach((s, i) => TX(s, 36, 48 + i * 54, 25, i === 0 ? '#1d6cff' : '#4b5163', 600));
        for (let i = 0; i < 5; i++) { rr(228, 18 + i * 112, W2 - 246, 98, 12, i === 0 ? '#e3ecff' : '#fff'); TX(['Priya', 'Team', 'Bank', 'Mom', 'Netflix'][i], 252, 50 + i * 112, 25, INK, 700); rr(252, 76 + i * 112, 300 + (i * 70) % 220, 13, 7, '#c9cede'); } st(W2, H2); });
      // ===== 1. HOOK: SKYDIVE — talk to your computer (calendar) =====
      { const a = 0, b = C.price; if (t < b) { const A = 1 - pr(t, b - 0.12, b); desk(A); h.save(); h.globalAlpha = A; h.translate(0, 200);
          title('SKYDIVE', 540, 215, 96, W, 0.05); TX('by OpenAI · new', 540, 285, 30, MUTE, 600, 'center', fin(t, 0.4, 0.3));
          const k = pop(t, 0.25, 0.45); scaleAt(540, 650, 0.75 + 0.25 * k, () => { macWin(140, 360, 800, 560, 'Calendar', true, (w, hh) => { for (let d = 0; d < 5; d++) { TX(['MON', 'TUE', 'WED', 'THU', 'FRI'][d], 80 + d * 150, 30, 20, MUTE, 700, 'center'); h.fillStyle = '#2c303d'; h.fillRect(10 + d * 150, 50, 1, hh - 60); }
              for (let r = 0; r < 6; r++) { h.fillStyle = '#2c303d'; h.fillRect(10, 60 + r * 72, w - 20, 1); }
              const te = T.work - 0.15; if (t > te) { const kk = pop(t, te, 0.35); h.save(); h.translate(300, 230); h.scale(kk, kk); h.shadowColor = ORG; h.shadowBlur = 30; rr(-65, -34, 140, 124, 14, ORG); h.shadowBlur = 0; TX('Gym', -50, -4, 26, W, 800); TX('7:00 AM', -50, 30, 19, W, 600); h.restore(); } }); });
          sweep(140, 360, 800, 560, 0.6, 0.7);
          micPill(540, 1000, 'Add gym tomorrow at 7 AM', 0.5, T.work - 0.4, fin(t, 0.3, 0.25));
          const te = T.work - 0.15, k2 = eo(pr(t, T.talk - 0.6, te)); if (t > 0.4) { cursor(860 + (440 - 860) * k2, 1180 + (610 - 1180) * k2, 1.15, t > te && t < te + 0.12 ? 1 : 0, k2 > 0 && k2 < 1 ? [860 + (440 - 860) * (k2 - 0.15), 1180 + (610 - 1180) * (k2 - 0.15)] : null); ripple(440, 610, t - te); }
          chip('✓ done by AI', 540, 1150, GRN, te + 0.35, 1, 30);
          h.restore(); glitch(0); } }
      // ===== 2. PRICE $100 -> FREE -> 13k stars =====
      { const a = C.price, b = C.how, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const ts = T.stars - 0.2;
          if (t < ts) { const tp = T.hundred - 0.12; if (t > tp) { const k = pop(t, tp, 0.3), sc = 1 + 0.8 * (1 - k); h.save(); h.globalAlpha *= Math.min(1, (t - tp) * 6); h.translate(540, 520); h.rotate(-0.05); h.scale(sc, sc);
                shadowBox(-360, -120, 720, 240, 30, '#14070b', 60, 'rgba(255,46,72,0.7)'); h.strokeStyle = RED; h.lineWidth = 6; h.beginPath(); h.roundRect(-360, -120, 720, 240, 30); h.stroke();
                TX('OPENAI SKYDIVE', 0, -62, 32, '#ff9aa6', 800, 'center'); TX('$100 / MONTH', 0, 20, 96, RED, 900, 'center'); h.restore();
                const ks = eo(pr(t, T.free - 0.35, T.free - 0.1)); if (ks > 0) { h.save(); h.strokeStyle = W; h.lineWidth = 18; h.lineCap = 'round'; h.shadowColor = RED; h.shadowBlur = 24; h.beginPath(); h.moveTo(200, 620); h.lineTo(200 + 680 * ks, 620 - 200 * ks); h.stroke(); h.restore(); } }
            stamp('$0 · FREE', 540, 850, 120, GRN, T.free - 0.05, -0.1); chip('open-source version', 540, 1010, CY, T.free + 0.35, 1, 32); }
          else { const k = eo(pr(t, ts, T.days)); const v = 13000 * k, s = v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(Math.round(v)); const kk = pop(t, ts, 0.4);
            scaleAt(540, 330, 0.7 + 0.3 * kk, () => { shadowBox(240, 250, 600, 150, 26, '#21262d', 50); h.strokeStyle = '#3d444d'; h.lineWidth = 2; h.beginPath(); h.roundRect(240, 250, 600, 150, 26); h.stroke();
              h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = k >= 1 ? 40 : 15; TX('★', 300, 327, 66, '#e3b341', 400, 'center'); h.restore(); TX('Star', 390, 327, 46, '#e6edf3', 700); h.fillStyle = '#3d444d'; h.fillRect(530, 270, 2, 110); TX(s, 685, 327, 72, '#e6edf3', 900, 'center'); });
            const cx0 = 120, cy0 = 860, cw = 840, chh = 360; h.strokeStyle = 'rgba(255,255,255,0.12)'; h.lineWidth = 2; for (let i = 0; i <= 4; i++) { h.beginPath(); h.moveTo(cx0, cy0 - i * chh / 4); h.lineTo(cx0 + cw, cy0 - i * chh / 4); h.stroke(); }
            TX('day 1', cx0, cy0 + 40, 26, MUTE, 600); TX('day 3', cx0 + cw, cy0 + 40, 26, MUTE, 600, 'right');
            const pts = 60, lim = Math.floor(pts * k); h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = 25; h.strokeStyle = '#ffd34a'; h.lineWidth = 8; h.lineJoin = 'round'; h.beginPath();
            for (let i = 0; i <= lim; i++) { const u = i / pts, val = Math.pow(u, 2.2); const x = cx0 + cw * u, y = cy0 - chh * val; i ? h.lineTo(x, y) : h.moveTo(x, y); } h.stroke(); h.restore();
            if (lim > 0) { const u = lim / pts; h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(cx0 + cw * u, cy0 - chh * Math.pow(u, 2.2), 12, 0, 7); h.fill(); }
            stamp('IN 3 DAYS', 540, 990, 56, Y, T.days, -0.05); glitch(ts); }
          h.restore(); glitch(a); } }
      // ===== 3. HOW IT WORKS: real demo, then you talk =====
      { const a = C.how, b = C.watch, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; desk(1); h.translate(0, 220); title('HOW IT WORKS', 540, 230, 80, CY, a + 0.02);
          const te = T.email - 0.25; if (t < te) { const k = pop(t, a + 0.1, 0.35); scaleAt(540, 840, 0.8 + 0.2 * k, () => { shadowBox(180, 380, 720, 780, 22, '#f6f7fb'); h.save(); h.beginPath(); h.roundRect(180, 380, 720, 780, 22); h.clip(); h.fillStyle = '#e9ecf3'; h.fillRect(180, 380, 720, 60);
                ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(210 + i * 28, 410, 9, 0, 7); h.fill(); }); TX('REAL DEMO', 540, 411, 24, '#4b5163', 800, 'center'); h.fillStyle = '#000'; h.fillRect(180, 440, 720, 720); h.restore(); });
              chip('1 · open it', 330, 1235, ORG, a + 0.9, 1, 30); chip('2 · just talk', 750, 1235, CY, T.talk2 - 0.2, 1, 30); }
          else { const k = pop(t, te, 0.4); h.save(); h.globalAlpha *= Math.min(1, (t - te) * 6); scaleAt(540, 700, 0.85 + 0.15 * k, () => {
                h.save(); h.shadowColor = ORG; h.shadowBlur = 60; h.fillStyle = ORG; h.beginPath(); h.arc(540, 560, 110 + 10 * Math.sin(t * 9), 0, 7); h.fill(); h.restore(); TX('🎙', 540, 566, 100, W, 400, 'center');
                for (let i = 0; i < 3; i++) { const q = ((t - te) * 0.9 + i / 3) % 1; h.save(); h.globalAlpha *= (1 - q) * 0.6; h.strokeStyle = ORG; h.lineWidth = 4; h.beginPath(); h.arc(540, 560, 120 + q * 220, 0, 7); h.stroke(); h.restore(); } });
              const txt = typed('"Email Rahul the report"', te + 0.15, 22); shadowBox(110, 860, 860, 150, 40, 'rgba(255,255,255,0.97)', 50); TX(txt + caret(), 540, 937, 52, INK, 800, 'center'); h.restore(); }
          h.restore(); glitch(a); glitch(te); } }
      // ===== 4. WATCH: Mail opens, types, attaches, sends =====
      { const a = C.watch, b = C.repo, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; desk(1); h.translate(0, 230); const to = T.opens - 0.2, ty = T.types - 0.1, tat = T.attaches - 0.05, tsd = T.sends + 0.05;
          chip('🎙 "Email Rahul the report"', 540, 225, ORG, a, 1, 30);
          // dock
          const dk = 1 - eo(pr(t, to + 0.25, to + 0.6)); if (dk > 0) { h.save(); h.globalAlpha *= dk; shadowBox(170, 1150, 740, 150, 40, 'rgba(255,255,255,0.22)', 40); ['#3d8bff', '#ffd34a', '#ff5fa2', '#2fe39a', '#a77bff'].forEach((c, i) => { const isMail = i === 0, bo = isMail ? Math.abs(Math.sin(pr(t, to - 0.3, to + 0.2) * Math.PI * 2)) * 40 : 0; rr(205 + i * 140, 1170 - bo, 110, 110, 26, c); if (isMail) TX('✉', 260, 1226 - bo, 60, W, 400, 'center'); }); h.restore(); }
          const kw = eo(pr(t, to, to + 0.4)); if (kw > 0) { h.save(); const sx = 260 + (540 - 260) * kw, sy = 1225 + (760 - 1225) * kw, sc = 0.12 + 0.88 * kw; const fly = eo(pr(t, tsd + 0.45, tsd + 0.8)); h.translate(sx, sy - fly * 1400); h.scale(sc, sc); h.rotate(-fly * 0.15); h.translate(-540, -760);
              mailWin(60, 330, 960, 880, (w, hh) => { const kc = eo(pr(t, to + 0.35, to + 0.6)); if (kc <= 0) return; h.save(); h.globalAlpha *= kc; h.translate(0, (1 - kc) * 50); shadowBox(100, 30, w - 140, 760, 18, '#ffffff', 60, 'rgba(0,0,0,0.35)');
                TX('New Message', 130, 72, 30, INK, 800); h.fillStyle = '#dfe3ec'; h.fillRect(130, 104, w - 200, 2); TX('To:', 130, 142, 28, MUTE, 600); TX(typed('Rahul', ty, 12), 185, 142, 28, INK, 700);
                h.fillRect(130, 176, w - 200, 2); TX('Subject:', 130, 214, 28, MUTE, 600); TX(typed('Q3 Report', ty + 0.4, 18), 248, 214, 28, INK, 700); h.fillRect(130, 248, w - 200, 2);
                const body = 'Hi Rahul, here is the report you asked for. Thanks!'; const sb = typed(body, ty + 0.85, 30); const l1 = sb.slice(0, 27), l2 = sb.slice(27); const ed = t < tat;
                TX(l1 + (sb.length <= 27 && ed ? caret() : ''), 130, 300, 32, INK, 500); TX(l2 + (sb.length > 27 && ed ? caret() : ''), 130, 348, 32, INK, 500);
                if (t > tat) { const kf = pop(t, tat, 0.35); h.save(); h.translate(320, 470 + (1 - eo(pr(t, tat, tat + 0.3))) * -300); h.scale(kf, kf); h.shadowColor = RED; h.shadowBlur = 20; rr(-190, -55, 380, 110, 18, '#fff1f1'); h.shadowBlur = 0; h.strokeStyle = '#ffb3b3'; h.lineWidth = 3; h.beginPath(); h.roundRect(-190, -55, 380, 110, 18); h.stroke(); rr(-170, -38, 62, 76, 8, RED); TX('PDF', -139, 0, 20, W, 900, 'center'); TX('report.pdf', -90, -12, 30, INK, 800); TX('2.4 MB', -90, 22, 22, MUTE, 600); h.restore(); TX('📎', w - 200, 142, 36, MUTE, 400, 'center'); }
                const sent = t > tsd; rr(w - 290, 660, 190, 74, 16, sent ? GRN : '#1d6cff'); TX(sent ? 'Sent ✓' : 'Send', w - 195, 698, 32, W, 800, 'center'); h.restore(); });
              h.restore(); }
          // ghost cursor: dock -> To -> clip -> send
          const PP = [[260, 1225], [560, 620], [800, 620], [905, 1000]], TT = [to - 0.7, ty - 0.1, tat - 0.1, tsd - 0.05]; let i = 0; while (i < 3 && t > TT[i + 1] - 0.45) i++;
          const k3 = i === 0 ? eo(pr(t, a + 0.2, TT[0])) : eo(pr(t, TT[i] - 0.45, TT[i])); const P0 = i === 0 ? [700, 1450] : PP[i - 1], P1 = PP[i]; const cx = P0[0] + (P1[0] - P0[0]) * k3, cy = P0[1] + (P1[1] - P0[1]) * k3;
          if (t < tsd + 0.5) { cursor(cx, cy, 1.2, TT.some(x => t > x && t < x + 0.12) ? 1 : 0, k3 > 0.05 && k3 < 0.95 ? [cx - (P1[0] - P0[0]) * 0.18, cy - (P1[1] - P0[1]) * 0.18] : null); TT.forEach((x, j) => ripple(PP[j][0], PP[j][1], t - x)); }
          if (t > tsd + 0.6) { h.save(); h.globalAlpha *= fin(t, tsd + 0.6, 0.25); stamp('SENT ✓', 540, 700, 150, GRN, tsd + 0.65, -0.1); TX('by itself.', 540, 900, 64, W, 900, 'center', fin(t, T.itself - 0.1, 0.25)); TX('0 clicks from you', 540, 990, 34, MUTE, 600, 'center', fin(t, T.itself + 0.2, 0.25)); h.restore(); }
          // step labels
          [['opens Mail', T.opens], ['types', T.types], ['attaches', T.attaches], ['sends', T.sends]].forEach(([s, tt], j) => { if (t > tt - 0.1 && t < tsd + 0.6) { const on = j === [T.opens, T.types, T.attaches, T.sends].filter(x => t > x - 0.1).length - 1; chip(s, 150 + j * 260, 1310, on ? CY : '#3a3f52', tt - 0.1, 1, 26); } });
          h.restore(); glitch(a); glitch(tsd + 0.6); } }
      // glass card helper
      const glass = (x, y, w, hh, r = 28, tint = 'rgba(22,26,44,0.78)', edge = 'rgba(255,255,255,0.14)') => { shadowBox(x, y, w, hh, r, tint, 60, 'rgba(0,0,0,0.6)'); h.save(); const gg = h.createLinearGradient(x, y, x, y + hh); gg.addColorStop(0, 'rgba(255,255,255,0.10)'); gg.addColorStop(0.4, 'rgba(255,255,255,0)'); h.fillStyle = gg; h.beginPath(); h.roundRect(x, y, w, hh, r); h.fill(); h.strokeStyle = edge; h.lineWidth = 2; h.stroke(); h.restore(); };
      const tilt = (cx, cy, t0, f) => { const k = eo(pr(t, t0, t0 + 0.55)); h.save(); h.translate(cx, cy); h.transform(1, 0, (1 - k) * -0.18, 1, 0, 0); const sc = 0.82 + 0.18 * k; h.scale(sc, sc * (0.9 + 0.1 * k)); h.translate(-cx, -cy); f(); h.restore(); };
      // ===== 5. REPO: open source, free forever =====
      { const a = C.repo, b = C.anyai, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A;
          tilt(540, 470, a, () => { glass(70, 230, 940, 520, 30, 'rgba(13,17,23,0.94)', 'rgba(61,245,255,0.35)');
            // code scroll inside
            h.save(); h.beginPath(); h.roundRect(70, 470, 940, 280, 0); h.clip(); const off = ((t - a) * 60) % 44; for (let i = 0; i < 9; i++) { const y = 490 + i * 44 - off, w1 = 120 + (i * 97) % 380, c1 = ['#ff7b72', '#79c0ff', '#d2a8ff', '#7ee787'][i % 4]; rr(110, y, 40, 14, 7, '#30363d'); rr(165, y, w1, 14, 7, c1); rr(185 + w1, y, 90 + (i * 53) % 200, 14, 7, '#8b949e'); } h.restore();
            h.fillStyle = 'rgba(13,17,23,0.9)'; h.fillRect(72, 232, 936, 230); TX('⌂', 115, 300, 40, '#e6edf3', 400); h.save(); h.filter = 'blur(13px)'; TX('walidxxxxxxxxx / freexxxx', 165, 298, 42, '#58a6ff', 800); h.restore();
            TX('Talk, it clicks. Voice + screen agent.', 115, 380, 32, '#e6edf3', 500);
            chip('MIT LICENSE', 270, 430, GRN, a + 0.4, 1, 26); chip('★ 13.6k', 540, 430, '#e3b341', a + 0.55, 1, 26); chip('OPEN SOURCE', 800, 430, CY, a + 0.7, 1, 26); });
          sweep(70, 230, 940, 520, a + 0.5, 0.7);
          stamp('FREE FOREVER', 540, 900, 96, GRN, T.forever - 0.1, -0.07);
          h.restore(); glitch(a); } }
      // ===== 6. ANY AI + local =====
      { const a = C.anyai, b = C.safe, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; title('ANY AI', 540, 240, 100, W, a);
          const loc = T.local - 0.15; const orb = (x, y, s, col, t0, k2 = 1) => { if (t < t0) return; const k = pop(t, t0, 0.35); h.save(); h.translate(x, y); h.scale(k * k2, k * k2); h.shadowColor = col; h.shadowBlur = 40; rr(-120, -46, 240, 92, 46, 'rgba(14,16,28,0.95)'); h.shadowBlur = 0; h.strokeStyle = col; h.lineWidth = 3; h.beginPath(); h.roundRect(-120, -46, 240, 92, 46); h.stroke(); TX(s, 0, 2, 36, W, 800, 'center'); h.restore(); };
          const L1 = [['ChatGPT', T.chatgpt, '#7ee787'], ['Claude', T.claude, ORG], ['Gemini', T.gemini, '#79c0ff'], ['DeepSeek', T.deepseek, '#a77bff']];
          const shrink = 1 - 0.25 * eo(pr(t, loc, loc + 0.4)), lift = -120 * eo(pr(t, loc, loc + 0.4));
          L1.forEach(([n, tt, col], i) => { const ang = -2.4 + i * 1.6 + 0.25 * Math.sin(t * 0.8); orb(540 + Math.cos(ang) * 300 * shrink, 560 + lift + Math.sin(ang) * 150 * shrink, n, col, tt - 0.12, shrink); });
          if (t > loc) { const k = pop(t, loc, 0.45); h.save(); h.translate(540, 820); h.scale(k, k); glass(-260, -150, 520, 300, 30, 'rgba(10,30,26,0.92)', 'rgba(47,227,154,0.6)'); rr(-180, -95, 360, 200, 14, '#0b1512'); h.strokeStyle = GRN; h.lineWidth = 4; h.beginPath(); h.roundRect(-180, -95, 360, 200, 14); h.stroke(); rr(-220, 105, 440, 18, 9, '#2a3a36');
              h.save(); h.shadowColor = GRN; h.shadowBlur = 30; TX('🔒', 0, -10, 90, W, 400, 'center'); h.restore(); h.restore(); chip('LOCAL AI · stays on your laptop', 540, 1040, GRN, loc + 0.35, 1, 30); }
          h.restore(); glitch(a); } }
      // ===== 7. SAFE: never reads passwords, asks first =====
      { const a = C.safe, b = C.plug, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const ta = T.asks - 0.15;
          tilt(540, 420, a, () => { glass(130, 250, 820, 330, 28); TX('Password', 180, 315, 28, MUTE, 600); rr(180, 345, 720, 90, 16, '#0d1020'); h.strokeStyle = 'rgba(255,255,255,0.15)'; h.lineWidth = 2; h.beginPath(); h.roundRect(180, 345, 720, 90, 16); h.stroke();
            TX('••••••••••••', 215, 392, 46, W, 900); const ks = pop(t, a + 0.5, 0.4); if (t > a + 0.5) { h.save(); h.translate(830, 300); h.scale(ks, ks); h.shadowColor = GRN; h.shadowBlur = 30; TX('🛡', 0, 0, 80, W, 400, 'center'); h.restore(); }
            chip('AI never reads it', 540, 510, GRN, a + 0.7, 1, 28); });
          if (t > ta) { const k = pop(t, ta, 0.4); h.save(); h.translate(540, 820); h.scale(k, k); glass(-360, -170, 720, 340, 28, 'rgba(26,28,40,0.96)');
              TX('Freefall wants to:', -310, -110, 30, MUTE, 600); const acts = [['Send', T.sends2], ['Delete', T.deletes], ['Pay', T.pays]]; let ai = 0; acts.forEach(([s2, tt], i) => { if (t > tt - 0.15) ai = i; });
              TX(acts[ai][0] + ' this?', -310, -45, 56, W, 900); const pressed = t > acts[ai][1] + 0.25; rr(-310, 40, 300, 90, 20, '#2c2f3c'); TX('Deny', -160, 86, 32, W, 700, 'center'); rr(10, 40, 300, 90, 20, pressed ? GRN : '#1d6cff'); TX(pressed ? 'You decide ✓' : 'Allow', 160, 86, 30, W, 800, 'center'); h.restore();
              chip('asks you first', 540, 1060, CY, ta + 0.3, 1, 30); }
          h.restore(); glitch(a); } }
      // ===== 8. PLUG: Claude Code + Cursor, Mac + Windows =====
      { const a = C.plug, b = C.cta, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const tm = T.mac - 0.15;
          if (t < tm) { const ka = pop(t, a + 0.05, 0.4); h.save(); h.translate(540, 560); h.scale(ka, ka); h.shadowColor = ORG; h.shadowBlur = 70; h.fillStyle = ORG; h.beginPath(); h.arc(0, 0, 95, 0, 7); h.fill(); h.restore(); TX('🪂', 540, 566, 80, W, 400, 'center', ka);
            [['Claude Code', T.cc, 250, 300, ORG], ['Cursor', T.cursor, 830, 300, '#e6edf3'], ['Codex', T.cursor + 0.25, 540, 860, '#7ee787']].forEach(([n, tt, x, y, col]) => { if (t < tt - 0.15) return; const q = eo(pr(t, tt - 0.15, tt + 0.25)); h.save(); h.strokeStyle = col; h.globalAlpha *= 0.7; h.lineWidth = 4; h.setLineDash([12, 10]); h.lineDashOffset = -t * 60; h.beginPath(); h.moveTo(540, 560); h.lineTo(540 + (x - 540) * q, 560 + (y - 560) * q); h.stroke(); h.restore(); chip(n, x, y, col, tt - 0.15, 1, 34); });
            TX('plugs into your tools (MCP)', 540, 1010, 30, MUTE, 600, 'center', fin(t, T.cc, 0.3)); }
          else { title('WORKS ON', 540, 330, 70, MUTE, tm); chip(' Mac', 330, 560, W, tm, 1, 64); chip('⊞ Windows', 750, 560, CY, T.windows - 0.15, 1, 64); glitch(tm); }
          h.restore(); glitch(a); } }
      // ===== 7. CTA =====

      { const a = C.cta, b = C.follow, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a, 0.4);
          scaleAt(540, 330, 0.8 + 0.2 * k, () => { shadowBox(120, 250, 840, 150, 75, '#16171f', 40); h.strokeStyle = '#2c2f3c'; h.lineWidth = 2; h.beginPath(); h.roundRect(120, 250, 840, 150, 75); h.stroke();
            h.fillStyle = '#ff5fa2'; h.beginPath(); h.arc(200, 325, 40, 0, 7); h.fill(); TX('Add a comment…', 270, 325, 30, MUTE, 500, 'left', t < T.comment - 0.2 ? 1 : 0);
            TX(typed('FREEFALL', T.comment - 0.2, 14), 270, 325, 50, W, 900); const sent = t > T.comment + 0.6; rr(800, 290, 120, 70, 35, sent ? GRN : ORG); TX(sent ? '✓' : 'Post', 860, 326, 28, W, 800, 'center'); });
          const tn = T.comment + 1.0; if (t > tn) { const kk = eo(pr(t, tn, tn + 0.35)); h.save(); h.translate(0, (1 - kk) * -260); h.globalAlpha *= kk; shadowBox(90, 450, 900, 210, 34, 'rgba(32,34,44,0.97)', 50);
              h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(170, 530, 44, 0, 7); h.fill(); TX('M', 170, 532, 40, INK, 900, 'center'); TX('maddiee.makess', 240, 505, 32, W, 800); TX('now', 940, 505, 24, MUTE, 600, 'right');
              TX("Here's Freefall 🪂 link + setup 👇", 240, 555, 30, '#d7dbe6', 500); h.save(); h.filter = 'blur(9px)'; TX('github.com/xxxxxxxx/xxxxxxxx', 240, 605, 28, '#58a6ff', 700); h.restore(); h.restore(); }
          TX('or send this reel to my DMs 📩', 540, 740, 34, Y, 700, 'center', fin(t, T.comment + 1.6, 0.3));
          h.restore(); glitch(a); } }
      
      // ===== 8. FOLLOW =====

      if (t >= C.follow) { const a = fin(t, C.follow, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 420, pop(t, C.follow + 0.05, 0.4), () => { shadowBox(150, 290, 780, 260, 36, '#16171f', 40);
          TX('maddiee.makess', 540, 350, 48, W, 900, 'center'); TX('free AI tools, every week', 540, 400, 28, MUTE, 600, 'center'); const pressed = t > T.fol + 0.7; rr(300, 440, 480, 84, 24, pressed ? '#2c2f3c' : RED); TX(pressed ? 'Following ✓' : 'Follow', 540, 483, 42, W, 900, 'center'); });
        h.restore(); glitch(C.follow); }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.price, C.how, C.watch, C.repo, C.anyai, C.safe, C.plug, C.cta, C.follow];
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

    const T_ = tw;
    sfx.push(['whoosh', 0.05, 0.3], ['thud', 0.1, 0.4], ['riser', T_.talk - 0.5, 0.15], ['tick', T_.work - 0.15, 0.5], ['pop', T_.work - 0.1, 0.45], ['chime', T_.work + 0.2, 0.25]);
    sfx.push(['zap', C.price, 0.3], ['thud', T_.hundred - 0.1, 0.6], ['bass', T_.hundred - 0.1, 0.5], ['scratch', T_.free - 0.35, 0.35], ['kaching', T_.free, 0.4], ['zap', T_.stars - 0.2, 0.3], ['riser', T_.stars - 0.2, 0.2], ['ding', T_.days, 0.35]);
    sfx.push(['zap', C.how, 0.3], ['whoosh', C.how, 0.3], ['pop', T_.talk2 - 0.2, 0.35], ['zap', T_.email - 0.25, 0.3], ['boing', T_.email - 0.2, 0.25]); for (let i = 0; i < 10; i++) sfx.push(['tick', T_.email - 0.1 + i * 0.1, 0.15]);
    sfx.push(['zap', C.watch, 0.3], ['boing', T_.opens - 0.3, 0.3], ['whoosh', T_.opens - 0.2, 0.35]); for (let i = 0; i < 18; i++) sfx.push(['tick', T_.types + i * 0.07, 0.14]); sfx.push(['whoosh', T_.attaches - 0.05, 0.3], ['pop', T_.attaches + 0.1, 0.45], ['tick', T_.sends + 0.05, 0.5], ['whoosh', T_.sends + 0.5, 0.4], ['thud', T_.sends + 0.65, 0.5], ['ding', T_.sends + 0.7, 0.4]);
    sfx.push(['zap', C.repo, 0.3], ['whoosh', C.repo, 0.35], ['pop', C.repo + 0.5, 0.3], ['pop', C.repo + 0.65, 0.3], ['pop', C.repo + 0.8, 0.3], ['thud', T_.forever - 0.1, 0.55], ['kaching', T_.forever, 0.35]);
    sfx.push(['zap', C.anyai, 0.3]); ['chatgpt', 'claude', 'gemini', 'deepseek'].forEach(k => sfx.push(['pop', T_[k] - 0.12, 0.4])); sfx.push(['whoosh', T_.local - 0.15, 0.3], ['chime', T_.local + 0.1, 0.3]);
    sfx.push(['zap', C.safe, 0.3], ['whoosh', C.safe, 0.3], ['pop', C.safe + 0.5, 0.4], ['whoosh', T_.asks - 0.15, 0.3], ['tick', T_.sends2 + 0.25, 0.4], ['tick', T_.deletes + 0.25, 0.4], ['tick', T_.pays + 0.25, 0.4]);
    sfx.push(['zap', C.plug, 0.3], ['bass', C.plug + 0.05, 0.4], ['pop', T_.cc - 0.15, 0.4], ['pop', T_.cursor - 0.15, 0.4], ['pop', T_.cursor + 0.1, 0.35], ['zap', T_.mac - 0.15, 0.3], ['thud', T_.mac - 0.15, 0.45], ['thud', T_.windows - 0.15, 0.45]);
    sfx.push(['zap', C.cta, 0.3]); for (let i = 0; i < 8; i++) sfx.push(['tick', T_.comment - 0.2 + i * 0.07, 0.2]); sfx.push(['ding', T_.comment + 1.0, 0.35], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.7, 0.5], ['ding', T_.fol + 0.75, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
