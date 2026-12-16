/* @maddiee.makess — Freefall v2: screen-recording style demos (Mail typing itself, calendar, apps/forms/files), GitHub star counter, model picker, comment->DM. FDE dark studio. Real Freefall demo clip overlaid in post. */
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

    const rng = K.rng(985);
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

    const WT = {"hundred": ["hook", 0.981], "free1": ["hook", 4.106], "skydive": ["talk", 0.413], "talk1": ["talk", 1.75], "controls": ["talk", 2.519], "pro": ["pro", 0.99], "minimum": ["pro", 3.144], "free2": ["free", 0.779], "stars": ["stars", 0.279], "two": ["stars", 3.067], "clicks": ["demo", 0.885], "apps": ["demo", 2.01], "forms": ["demo", 2.798], "files": ["demo", 3.644], "anyai": ["any", 0.548], "chatgpt": ["any", 1.904], "claude": ["any", 2.981], "gemini": ["any", 3.365], "laptop": ["any", 6.087], "comment": ["cta", 1.683], "fol": ["follow", 0.317]}; const tw = {}; Object.keys(WT).forEach(k => tw[k] = B(WT[k][0]) + WT[k][1]); window.__TW = tw;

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
      const LEAN = { hook: 0.1, talk: 0.06, pro: 0.08, free: 0.12, stars: 0.12, demo: 0.05, any: 0.07, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.06;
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
    const PLAN = [[0, 'solo'], [C.talk, 'solo2'], [C.pro, 'solo'], [C.free, 'solo2'], [C.stars, 'solo'], [C.demo, 'solo2'], [C.any, 'solo'], [C.cta, 'solo2']];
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
      const desk = (a = 1) => { h.save(); h.globalAlpha *= a; const g = h.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0b0c12'); g.addColorStop(1, '#151826'); h.fillStyle = g; h.fillRect(0, 0, 1080, 1920);
        const r = h.createRadialGradient(540, 900, 50, 540, 900, 900); r.addColorStop(0, 'rgba(255,46,72,0.18)'); r.addColorStop(1, 'rgba(255,46,72,0)'); h.fillStyle = r; h.fillRect(0, 0, 1080, 1920);
        h.globalAlpha *= 0.06; h.strokeStyle = '#fff'; h.lineWidth = 1; for (let x = 0; x < 1080; x += 60) { h.beginPath(); h.moveTo(x, 0); h.lineTo(x, 1920); h.stroke(); } for (let y = 0; y < 1920; y += 60) { h.beginPath(); h.moveTo(0, y); h.lineTo(1080, y); h.stroke(); } h.restore(); };
      const T = tw;
      // ============ 1. HOOK: Mail demo, you talk -> it types ============
      { const a = 0, b = C.talk; if (t < b) { const A = 1 - pr(t, b - 0.12, b); desk(A);
          h.save(); h.globalAlpha = A; const zoom = 1 + 0.05 * pr(t, 0, b); h.translate(540, 900); h.scale(zoom, zoom); h.translate(-540, -900);
          const tCompose = 1.15, tSend = 3.55;
          macWin(70, 420, 940, 980, 'Mail', false, (w, hh) => { rr(0, 0, 230, hh, 0, '#eef0f6'); ['Inbox', 'Sent', 'Drafts'].forEach((s, i) => TX(s, 40, 50 + i * 56, 26, i === 0 ? '#1d6cff' : '#4b5163', 600));
            for (let i = 0; i < 6; i++) { rr(250, 20 + i * 118, w - 270, 104, 12, i === 0 ? '#e3ecff' : '#fff'); TX(['Sarah', 'Team', 'Rahul', 'Bank', 'Mom', 'Netflix'][i], 275, 52 + i * 118, 26, INK, 700); rr(275, 78 + i * 118, 380 + (i * 70) % 220, 14, 7, '#c9cede'); }
            const k = eo(pr(t, tCompose, tCompose + 0.35)); if (k > 0) { h.save(); h.globalAlpha *= k; h.translate(0, (1 - k) * 60); shadowBox(120, 40, w - 160, 620, 18, '#ffffff', 60, 'rgba(0,0,0,0.35)');
              TX('New Message', 150, 80, 28, INK, 800); h.fillStyle = '#dfe3ec'; h.fillRect(150, 110, w - 220, 2); TX('To:', 150, 145, 26, MUTE, 600); TX(typed('Sarah', tCompose + 0.3, 14), 205, 145, 26, INK, 600);
              h.fillRect(150, 175, w - 220, 2); TX('Subject:', 150, 210, 26, MUTE, 600); TX(typed('Running late', tCompose + 0.65, 22), 260, 210, 26, INK, 600); h.fillRect(150, 240, w - 220, 2);
              const body = 'Hey Sarah! Running 10 minutes late, be there soon 🙏'; const tb = tCompose + 1.2; const sb = typed(body, tb, 26); const l1 = sb.slice(0, 30), l2 = sb.slice(30);
              TX(l1 + (sb.length <= 30 && t < tSend ? caret() : ''), 150, 290, 30, INK, 500); TX(l2 + (sb.length > 30 && t < tSend ? caret() : ''), 150, 335, 30, INK, 500);
              const sent = t > tSend; rr(w - 240, 560, 170, 64, 14, sent ? GRN : '#1d6cff'); TX(sent ? 'Sent ✓' : 'Send', w - 155, 593, 28, W, 800, 'center'); h.restore(); } });
          sweep(70, 420, 940, 980, 0.3, 0.7);
          // cursor path: start -> compose btn -> body -> send
          const P0 = [820, 1500], P1 = [900, 520], P2 = [520, 830], P3 = [880, 1080]; let cx, cy, trail = null;
          if (t < tCompose) { const k = eo(pr(t, 0.4, tCompose - 0.05)); cx = P0[0] + (P1[0] - P0[0]) * k; cy = P0[1] + (P1[1] - P0[1]) * k; trail = k > 0 && k < 1 ? [cx - (P1[0] - P0[0]) * 0.15, cy - (P1[1] - P0[1]) * 0.15] : null; }
          else if (t < tSend - 0.5) { const k = eo(pr(t, tCompose + 0.1, tCompose + 0.5)); cx = P1[0] + (P2[0] - P1[0]) * k; cy = P1[1] + (P2[1] - P1[1]) * k; }
          else { const k = eo(pr(t, tSend - 0.5, tSend - 0.05)); cx = P2[0] + (P3[0] - P2[0]) * k; cy = P2[1] + (P3[1] - P2[1]) * k; trail = k > 0 && k < 1 ? [cx - (P3[0] - P2[0]) * 0.2, cy - (P3[1] - P2[1]) * 0.2] : null; }
          rr(870, 432, 120, 36, 10, 'rgba(29,108,255,0.12)'); TX('✎ New', 930, 451, 22, '#1d6cff', 700, 'center');
          ripple(P1[0], P1[1], t - tCompose); ripple(P3[0], P3[1], t - tSend);
          cursor(cx, cy, 1.25, (t > tCompose - 0.05 && t < tCompose + 0.1) || (t > tSend - 0.05 && t < tSend + 0.1) ? 1 : 0, trail);
          h.restore();
          micPill(540, 270, 'Email Sarah: running 10 minutes late', 0.35, 1.3, A * fin(t, 0.2, 0.3));
          // price slam + slash + FREE
          const tp = T.hundred - 0.12; if (t > tp) { const k = pop(t, tp, 0.3), sc = 1 + 0.8 * (1 - k); h.save(); h.globalAlpha = A * Math.min(1, (t - tp) * 6); h.translate(540, 1560); h.rotate(-0.06); h.scale(sc, sc);
              shadowBox(-330, -95, 660, 190, 26, '#14070b', 50, 'rgba(255,46,72,0.6)'); h.strokeStyle = RED; h.lineWidth = 6; h.beginPath(); h.roundRect(-330, -95, 660, 190, 26); h.stroke();
              TX('OPENAI SKYDIVE', 0, -48, 30, '#ff9aa6', 800, 'center'); TX('$100 / MONTH', 0, 20, 84, RED, 900, 'center'); h.restore();
              const ks = eo(pr(t, T.free1 - 0.3, T.free1 - 0.08)); if (ks > 0) { h.save(); h.globalAlpha = A; h.strokeStyle = W; h.lineWidth = 16; h.lineCap = 'round'; h.shadowColor = RED; h.shadowBlur = 20; h.beginPath(); h.moveTo(230, 1640); h.lineTo(230 + 620 * ks, 1640 - 160 * ks); h.stroke(); h.restore(); } }
          stamp('FREE', 560, 1290, 170, GRN, T.free1 - 0.05, -0.14, A);
          glitch(0); } }
      // ============ 2. TALK: calendar mini-demo above Maddie ============
      { const a = C.talk, b = C.pro, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a, 0.4); scaleAt(540, 560, 0.7 + 0.3 * k, () => {
            TX('SKYDIVE', 540, 245, 64, W, 900, 'center'); TX('by OpenAI · launched this week', 540, 300, 28, MUTE, 600, 'center');
            macWin(150, 360, 780, 520, 'Calendar', true, (w, hh) => { for (let d = 0; d < 5; d++) { TX(['MON', 'TUE', 'WED', 'THU', 'FRI'][d], 70 + d * 145, 30, 20, MUTE, 700, 'center'); h.fillStyle = '#2c303d'; h.fillRect(10 + d * 145, 50, 1, hh - 60); }
              for (let r = 0; r < 6; r++) { h.fillStyle = '#2c303d'; h.fillRect(10, 60 + r * 70, w - 20, 1); }
              const te = T.controls - 0.1; if (t > te) { const kk = pop(t, te, 0.35); h.save(); h.translate(230 + 60, 200 + 30); h.scale(kk, kk); rr(-60, -30, 135, 120, 12, ORG); TX('Gym', -48, -2, 24, W, 800); TX('7:00 AM', -48, 30, 18, W, 600); h.restore(); } });
            micPill(540, 900, 'Add gym tomorrow at 7 AM', T.talk1 - 0.1, T.controls - 0.3, 1);
            const te = T.controls - 0.1; const k2 = eo(pr(t, T.talk1, te)); cursor(820 + (510 - 820) * k2, 860 + (640 - 860) * k2, 1.05, t > te && t < te + 0.12 ? 1 : 0); ripple(510, 640, t - te); });
          h.restore(); glitch(a); } }
      // ============ 3. PRO plans ============
      { const a = C.pro, b = C.free, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; TX('Skydive is only on', 540, 255, 40, W, 800, 'center');
          [['Pro', '$100', '/mo'], ['Pro', '$200', '/mo'], ['Pro', '$500', '/mo']].forEach(([n, p, m], i) => { const t0 = T.pro - 0.25 + i * 0.12, k = pop(t, t0, 0.4); if (t < t0) return; const x = 60 + i * 330, y = 320 + (1 - k) * 120;
            h.save(); h.globalAlpha *= Math.min(1, (t - t0) * 5); const hot = i === 0 && t > T.minimum - 0.15; shadowBox(x, y, 300, 330, 24, hot ? '#200a10' : '#16171f', 40, hot ? 'rgba(255,46,72,0.8)' : 'rgba(0,0,0,0.5)');
            h.strokeStyle = hot ? RED : '#2c2f3c'; h.lineWidth = hot ? 5 : 2; h.beginPath(); h.roundRect(x, y, 300, 330, 24); h.stroke();
            TX('🔒 ' + n + ' ' + p.slice(1), x + 150, y + 50, 26, MUTE, 700, 'center'); TX(p, x + 150, y + 140, 84, hot ? RED : W, 900, 'center'); TX(m, x + 150, y + 205, 28, MUTE, 600, 'center'); TX('✓ Skydive', x + 150, y + 275, 26, GRN, 700, 'center'); h.restore(); });
          if (t > T.minimum - 0.15) stamp('MINIMUM', 210, 720, 50, RED, T.minimum - 0.15, -0.1);
          h.restore(); glitch(a); } }
      // ============ 4. FREE repo card (name blurred) ============
      { const a = C.free, b = C.stars, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a + 0.05, 0.45); scaleAt(540, 480, 0.75 + 0.25 * k, () => {
            shadowBox(80, 250, 920, 470, 24, '#0d1117', 60); h.strokeStyle = '#30363d'; h.lineWidth = 2; h.beginPath(); h.roundRect(80, 250, 920, 470, 24); h.stroke();
            TX('⌂', 125, 320, 40, '#e6edf3', 400); h.save(); h.filter = 'blur(13px)'; TX('walidxxxxxxxxx / freexxxx', 175, 318, 42, '#58a6ff', 800); h.restore();
            rr(175, 355, 150, 40, 20, 'rgba(0,0,0,0)'); h.strokeStyle = '#30363d'; h.beginPath(); h.roundRect(175, 352, 110, 40, 20); h.stroke(); TX('Public', 230, 373, 22, '#8b949e', 600, 'center'); TX('MIT license', 305, 373, 22, '#8b949e', 600);
            TX('Talk, it clicks. Voice + screen agent', 125, 470, 34, '#e6edf3', 500); TX('that works with any model.', 125, 518, 34, '#e6edf3', 500);
            rr(125, 600, 210, 64, 14, '#21262d'); TX('☆ Star', 230, 633, 30, '#e6edf3', 700, 'center'); rr(355, 600, 210, 64, 14, '#21262d'); TX('⑂ Fork', 460, 633, 30, '#e6edf3', 700, 'center'); });
          sweep(80, 250, 920, 470, a + 0.3, 0.6);
          stamp('FREE · OPEN SOURCE', 540, 830, 64, GRN, T.free2 - 0.08, -0.06);
          h.restore(); glitch(a); } }
      // ============ 5. STARS counter + growth line ============
      { const a = C.stars, b = C.demo, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = eo(pr(t, T.stars - 0.3, T.two + 0.4)); const v = 10800 * k;
          const s = v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(Math.round(v)); const kk = pop(t, a, 0.4);
          scaleAt(540, 330, 0.7 + 0.3 * kk, () => { shadowBox(240, 250, 600, 150, 26, '#21262d', 50); h.strokeStyle = '#3d444d'; h.lineWidth = 2; h.beginPath(); h.roundRect(240, 250, 600, 150, 26); h.stroke();
            h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = k >= 1 ? 40 : 15; TX('★', 300, 327, 66, '#e3b341', 400, 'center'); h.restore(); TX('Star', 390, 327, 46, '#e6edf3', 700); h.fillStyle = '#3d444d'; h.fillRect(530, 270, 2, 110); TX(s, 685, 327, 72, '#e6edf3', 900, 'center'); });
          // growth chart
          const cx0 = 120, cy0 = 860, cw = 840, chh = 360; h.strokeStyle = 'rgba(255,255,255,0.12)'; h.lineWidth = 2; for (let i = 0; i <= 4; i++) { h.beginPath(); h.moveTo(cx0, cy0 - i * chh / 4); h.lineTo(cx0 + cw, cy0 - i * chh / 4); h.stroke(); }
          TX('Dec 15', cx0, cy0 + 40, 26, MUTE, 600); TX('Dec 16', cx0 + cw, cy0 + 40, 26, MUTE, 600, 'right'); TX('repo created', cx0, cy0 + 75, 20, MUTE, 500);
          const pts = 60, lim = Math.floor(pts * k); h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = 25; h.strokeStyle = '#ffd34a'; h.lineWidth = 8; h.lineJoin = 'round'; h.beginPath();
          for (let i = 0; i <= lim; i++) { const u = i / pts, val = Math.pow(u, 2.2); const x = cx0 + cw * u, y = cy0 - chh * val; i ? h.lineTo(x, y) : h.moveTo(x, y); } h.stroke(); h.restore();
          if (lim > 0) { const u = lim / pts; h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(cx0 + cw * u, cy0 - chh * Math.pow(u, 2.2), 12, 0, 7); h.fill(); }
          if (k >= 1) stamp('IN UNDER 2 DAYS', 540, 960, 46, Y, T.two + 0.4, -0.05);
          h.restore(); glitch(a); } }
      // ============ 6. DEMO: real Freefall clip (overlaid in post) + montage ============
      { const a = C.demo, b = C.any; if (t >= a && t < b) { const A = 1 - pr(t, b - 0.12, b); h.save(); h.globalAlpha = A; desk(1);
          const tg = a + 2.35; // real clip window until tg
          if (t < tg) { const k = pop(t, a, 0.35); scaleAt(540, 1000, 0.8 + 0.2 * k, () => { shadowBox(90, 470, 900, 960, 22, '#f6f7fb'); h.save(); h.beginPath(); h.roundRect(90, 470, 900, 960, 22); h.clip(); h.fillStyle = '#e9ecf3'; h.fillRect(90, 470, 900, 60);
              ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(120 + i * 28, 500, 9, 0, 7); h.fill(); }); TX('REAL DEMO', 540, 501, 24, '#4b5163', 800, 'center'); h.fillStyle = '#000'; h.fillRect(90, 530, 900, 900); h.restore(); });
            TX('You talk.', 300, 330, 76, W, 900, 'center', fin(t, a + 0.1, 0.3)); TX('It clicks.', 780, 330, 76, ORG, 900, 'center', fin(t, T.clicks - 0.1, 0.3)); }
          else { // montage: apps / forms / files
            const items = [['Open apps', T.apps], ['Fill forms', T.forms], ['Find files', T.files]]; let idx = 0; items.forEach(([s, tt], i) => { if (t > tt - 0.35) idx = i; });
            const t0 = items[idx][1] - 0.35, kk = pop(t, t0, 0.3);
            TX(items[idx][0], 540, 300, 84, W, 900, 'center', Math.min(1, (t - t0) * 6)); TX('✓', 540, 395, 60, GRN, 900, 'center', fin(t, t0 + 0.4, 0.2));
            scaleAt(540, 960, 0.85 + 0.15 * kk, () => { macWin(110, 500, 860, 900, ['Launchpad', 'Sign up', 'Finder'][idx], false, (w, hh) => {
              if (idx === 0) { for (let i = 0; i < 12; i++) { const x = 60 + (i % 4) * 195, y = 50 + Math.floor(i / 4) * 230; const hit = i === 5; const s2 = hit ? 1 + 0.15 * pop(t, t0 + 0.35, 0.3) : 1; h.save(); h.translate(x + 70, y + 70); h.scale(s2, s2); rr(-70, -70, 140, 140, 32, ['#ff7a45', '#4fd1ff', '#ffd34a', '#7cff9e', '#ff5fa2', '#a77bff', '#3d8bff', '#ff3b4a', '#2fe39a', '#ffb02e', '#6ad1ff', '#c06bff'][i]); h.restore(); TX(['Mail', 'Maps', 'Notes', 'Music', 'Photos', 'Slack', 'Chrome', 'Calendar', 'Spotify', 'Files', 'Zoom', 'Figma'][i], x + 70, y + 170, 22, INK, 600, 'center'); }
                const tc = t0 + 0.35, k3 = eo(pr(t, t0, tc)); cursor(700 - 270 * k3, 700 - 380 * k3, 1.2, t > tc && t < tc + 0.12 ? 1 : 0); ripple(430, 320, t - tc); }
              if (idx === 1) { [['Name', 'Madhu Reddy'], ['Email', 'madhu@gmail.com'], ['Phone', '+91 98xxx xxxxx'], ['City', 'Hyderabad']].forEach(([l, v], i) => { TX(l, 60, 60 + i * 150, 26, MUTE, 600); h.strokeStyle = '#b9c2d3'; h.lineWidth = 3; h.strokeRect(60, 85 + i * 150, w - 120, 64); TX(typed(v, t0 + 0.15 + i * 0.12, 40), 80, 118 + i * 150, 30, INK, 600); }); }
              if (idx === 2) { rr(60, 30, w - 120, 64, 32, '#eef0f6'); TX('🔍 ' + typed('invoice december', t0 + 0.1, 30) + caret(), 90, 63, 30, INK, 600); for (let i = 0; i < 6; i++) { const hit = i === 2 && t > t0 + 0.6; rr(60, 130 + i * 110, w - 120, 90, 14, hit ? '#ffe7d6' : '#fff'); rr(80, 150 + i * 110, 50, 50, 8, hit ? ORG : '#c9d2e3'); TX(['report_q3.pdf', 'photos_goa.zip', 'invoice_december.pdf', 'resume_v4.docx', 'notes.txt', 'budget.xlsx'][i], 150, 176 + i * 110, 30, INK, hit ? 800 : 500); } } }); });
            if (t > T.files + 0.55) { h.save(); h.globalAlpha *= fin(t, T.files + 0.55, 0.25); rr(0, 0, 1080, 1920, 0, 'rgba(8,9,13,0.78)'); stamp('NO MOUSE', 540, 860, 90, RED, T.files + 0.6, -0.08); stamp('NO KEYBOARD', 540, 1060, 90, RED, T.files + 0.95, 0.06); h.restore(); } }
          h.restore(); glitch(a); glitch(T.apps - 0.35); } }
      // ============ 7. ANY AI: model picker ============
      { const a = C.any, b = C.cta, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a, 0.4); TX('Works with ANY AI', 540, 250, 56, W, 900, 'center', fin(t, a, 0.3));
          scaleAt(540, 560, 0.8 + 0.2 * k, () => { macWin(170, 320, 740, 560, 'Settings · Model', true, (w, hh) => {
            const opts = [['ChatGPT', 'OpenAI', T.chatgpt], ['Claude', 'Anthropic', T.claude], ['Gemini', 'Google', T.gemini], ['Local model', 'runs on your laptop · FREE', T.laptop - 0.4]]; let sel = -1; opts.forEach((o, i) => { if (t > o[2] - 0.1) sel = i; });
            opts.forEach(([n, s, tt], i) => { const on = i === sel, y = 30 + i * 118; rr(30, y, w - 60, 100, 16, on ? (i === 3 ? 'rgba(47,227,154,0.18)' : 'rgba(255,122,47,0.16)') : '#262934'); if (on) { h.strokeStyle = i === 3 ? GRN : ORG; h.lineWidth = 3; h.beginPath(); h.roundRect(30, y, w - 60, 100, 16); h.stroke(); }
              TX(n, 70, y + 38, 34, W, 800); TX(s, 70, y + 74, 22, i === 3 ? GRN : MUTE, 600); if (on) TX('✓', w - 80, y + 52, 40, i === 3 ? GRN : ORG, 900, 'center'); }); }); });
          if (t > T.laptop) stamp('FREE', 870, 830, 70, GRN, T.laptop, 0.12);
          h.restore(); glitch(a); } }
      // ============ 8. CTA: comment -> DM arrives ============
      { const a = C.cta, b = C.follow, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a, 0.4);
          scaleAt(540, 330, 0.8 + 0.2 * k, () => { shadowBox(120, 250, 840, 150, 75, '#16171f', 40); h.strokeStyle = '#2c2f3c'; h.lineWidth = 2; h.beginPath(); h.roundRect(120, 250, 840, 150, 75); h.stroke();
            h.fillStyle = '#ff5fa2'; h.beginPath(); h.arc(200, 325, 40, 0, 7); h.fill(); TX('Add a comment…', 270, 325, 30, MUTE, 500, 'left', t < T.comment - 0.2 ? 1 : 0);
            TX(typed('FREEFALL', T.comment - 0.2, 14), 270, 325, 50, W, 900); const sent = t > T.comment + 0.6; rr(800, 290, 120, 70, 35, sent ? GRN : ORG); TX(sent ? '✓' : 'Post', 860, 326, 28, W, 800, 'center'); });
          const tn = T.comment + 1.0; if (t > tn) { const kk = eo(pr(t, tn, tn + 0.35)); h.save(); h.translate(0, (1 - kk) * -260); h.globalAlpha *= kk; shadowBox(90, 450, 900, 210, 34, 'rgba(32,34,44,0.97)', 50);
              h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(170, 530, 44, 0, 7); h.fill(); TX('M', 170, 532, 40, INK, 900, 'center'); TX('maddiee.makess', 240, 505, 32, W, 800); TX('now', 940, 505, 24, MUTE, 600, 'right');
              TX("Here's Freefall 🪂 link + setup 👇", 240, 555, 30, '#d7dbe6', 500); h.save(); h.filter = 'blur(9px)'; TX('github.com/xxxxxxxx/xxxxxxxx', 240, 605, 28, '#58a6ff', 700); h.restore(); h.restore(); }
          TX('or send this reel to my DMs 📩', 540, 740, 34, Y, 700, 'center', fin(t, T.comment + 1.6, 0.3));
          h.restore(); glitch(a); } }
      // ============ 9. FOLLOW ============
      if (t >= C.follow) { const a = fin(t, C.follow, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 420, pop(t, C.follow + 0.05, 0.4), () => { shadowBox(150, 290, 780, 260, 36, '#16171f', 40);
          TX('maddiee.makess', 540, 350, 48, W, 900, 'center'); TX('free AI tools, every week', 540, 400, 28, MUTE, 600, 'center'); const pressed = t > T.fol + 0.7; rr(300, 440, 480, 84, 24, pressed ? '#2c2f3c' : RED); TX(pressed ? 'Following ✓' : 'Follow', 540, 483, 42, W, 900, 'center'); });
        h.restore(); glitch(C.follow); }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.talk, C.pro, C.free, C.stars, C.demo, C.any, C.cta, C.follow];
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
    sfx.push(['whoosh', 0.3, 0.3], ['tick', 1.15, 0.5], ['pop', 1.5, 0.3]); for (let i = 0; i < 10; i++) sfx.push(['tick', 2.35 + i * 0.12, 0.18]); sfx.push(['ding', 3.55, 0.35]);
    sfx.push(['thud', T_.hundred, 0.6], ['bass', T_.hundred, 0.5], ['scratch', T_.free1 - 0.3, 0.35], ['kaching', T_.free1, 0.35]);
    sfx.push(['zap', C.talk, 0.3], ['whoosh', C.talk, 0.3], ['tick', T_.controls - 0.1, 0.5], ['pop', T_.controls, 0.4]);
    sfx.push(['zap', C.pro, 0.3]); [0, 1, 2].forEach(i => sfx.push(['thud', T_.pro - 0.15 + i * 0.12, 0.35])); sfx.push(['buzz', T_.minimum - 0.1, 0.18]);
    sfx.push(['zap', C.free, 0.3], ['whoosh', C.free + 0.05, 0.3], ['thud', T_.free2, 0.5], ['chime', T_.free2 + 0.05, 0.3]);
    sfx.push(['zap', C.stars, 0.3], ['riser', T_.stars - 0.3, 0.25], ['kaching', T_.two + 0.4, 0.35]);
    sfx.push(['zap', C.demo, 0.3], ['whoosh', C.demo, 0.3]); ['apps', 'forms', 'files'].forEach(k => sfx.push(['whoosh', T_[k] - 0.35, 0.25], ['tick', T_[k], 0.5])); sfx.push(['thud', T_.files + 0.6, 0.5], ['thud', T_.files + 0.95, 0.5]);
    sfx.push(['zap', C.any, 0.3]); ['chatgpt', 'claude', 'gemini'].forEach(k => sfx.push(['tick', T_[k] - 0.1, 0.5])); sfx.push(['chime', T_.laptop, 0.3]);
    sfx.push(['zap', C.cta, 0.3]); for (let i = 0; i < 8; i++) sfx.push(['tick', T_.comment - 0.2 + i * 0.07, 0.2]); sfx.push(['ding', T_.comment + 1.0, 0.35], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.7, 0.5], ['ding', T_.fol + 0.75, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
