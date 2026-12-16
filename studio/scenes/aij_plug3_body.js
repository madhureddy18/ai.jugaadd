/* @maddiee.makess — 5 free Claude Code plugins v3: screen-recording style demos per plugin (memory across sessions, context squeeze, project scan, CLAUDE.md cleanup, pattern->skill), save-this beat, comment->DM. FDE dark studio. */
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

    const rng = K.rng(210);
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

    const WT = {"five": ["hook", 1.538], "plugins": ["hook", 2.269], "double": ["hook", 3.5], "memn": ["mem", 1.038], "forgets": ["mem", 2.269], "memory": ["mem", 4.269], "headn": ["head", 1.058], "squeeze": ["head", 2.077], "fewer": ["head", 5.538], "setupn": ["setup", 0.942], "official": ["setup", 2.981], "scans": ["setup", 4.423], "skills": ["setup", 6.577], "hooks": ["setup", 7.288], "tools": ["setup", 7.885], "mdn": ["md", 1.49], "off2": ["md", 3.298], "clean": ["md", 5.837], "obsn": ["obs", 1.26], "watches": ["obs", 2.413], "suggests": ["obs", 3.683], "want": ["cta", 0.096], "comment": ["cta", 2.365], "send": ["cta", 3.654], "fol": ["follow", 0.221], "savew": ["save", 0.0]}; const tw = {}; Object.keys(WT).forEach(k => tw[k] = B(WT[k][0]) + WT[k][1]); window.__TW = tw;
    const CUT = { mem: tw.memn + 1.2, head: tw.headn + 1.2, setup: tw.official + 0.9, md: tw.off2 + 0.8, obs: tw.obsn + 1.2 }; window.__CUT = CUT;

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

      CUBES.forEach((c, i) => { c.m.position.set(c.x + 0.05 * Math.sin(t * c.sp + c.ph), c.y + 0.09 * Math.sin(t * c.sp * 1.3 + c.ph), c.z); c.m.rotation.set(t * 0.3 * c.sp + c.ph, t * 0.45 * c.sp, 0.2); });
      const LEAN = { hook: 0.12, save: 0.16, mem: 0.06, head: 0.08, setup: 0.05, md: 0.07, obs: 0.06, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.06;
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
    const PLAN = [[0, 'solo'], [C.save, 'solo2'], [C.mem, 'solo'], [C.head, 'solo2'], [C.setup, 'solo'], [C.md, 'solo2'], [C.obs, 'solo'], [C.cta, 'solo2']];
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

      const T = tw, CU = window.__CUT;
      const MONO = '"DejaVu Sans Mono", monospace';
      const term = (x, y, w, hh, title, lines, extra) => macWin(x, y, w, hh, title, true, (ww, h2) => { h.fillStyle = '#14151c'; h.fillRect(0, 0, ww, h2);
          lines.forEach(([s, col, sz], i) => { if (s == null) return; TX(s, 34, 46 + i * 52, sz || 28, col || '#d7dbe6', 500, 'left', 1, MONO); }); if (extra) extra(ww, h2); });
      const blurCmd = (x, y, w) => { h.save(); h.filter = 'blur(9px)'; rr(x, y - 16, w, 32, 8, 'rgba(255,211,74,0.85)'); h.restore(); };
      const titleCard = (n, name, tag, tagCol, a, t0) => { if (a <= 0) return; h.save(); h.globalAlpha = a; const k = pop(t, t0, 0.4);
          scaleAt(540, 420, 0.6 + 0.4 * k, () => { h.save(); h.shadowColor = RED; h.shadowBlur = 50; rr(430, 220, 220, 220, 50, RED); h.restore(); TX('#' + n, 540, 335, 140, W, 900, 'center'); });
          TX(name, 540, 560, 76, W, 900, 'center', fin(t, t0 + 0.15, 0.25)); if (t > t0 + 0.35) stamp(tag, 540, 670, 38, tagCol, t0 + 0.35, -0.04); h.restore(); };
      const fullDemo = (a, b) => { if (t < a || t >= b) return 0; const A = 1 - pr(t, b - 0.12, b); desk(A); return A; };
      const NAMES = { mem: [1, 'Claude Mem', 'FREE · OPEN SOURCE', Y], head: [2, 'Headroom', 'FREE · OPEN SOURCE', Y], setup: [3, 'Claude Code Setup', 'OFFICIAL · ANTHROPIC', GRN], md: [4, 'CLAUDE.md Management', 'OFFICIAL · ANTHROPIC', GRN], obs: [5, 'Task Observer', 'FREE · OPEN SOURCE', Y] };
      // ============ HOOK ============
      { const a = 0, b = C.save, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A;
          TX('5 FREE', 540, 230, 120, W, 900, 'center', fin(t, T.five - 0.15, 0.2)); TX('CLAUDE CODE PLUGINS', 540, 330, 56, Y, 900, 'center', fin(t, T.plugins - 0.15, 0.25));
          for (let i = 0; i < 5; i++) { const t0 = T.plugins + i * 0.09; if (t < t0) continue; const k = pop(t, t0, 0.35); const x = 130 + i * 205, y = 470 + (1 - k) * 80; h.save(); h.globalAlpha *= Math.min(1, (t - t0) * 6); shadowBox(x - 80, y - 90, 160, 180, 22, '#16171f', 30); h.strokeStyle = '#2c2f3c'; h.lineWidth = 2; h.beginPath(); h.roundRect(x - 80, y - 90, 160, 180, 22); h.stroke(); TX(String(i + 1), x, y - 20, 70, W, 900, 'center'); TX('🔒', x, y + 50, 40, W, 400, 'center'); h.restore(); }
          if (t > T.double - 0.15) stamp('2× THE WORK', 540, 700, 70, RED, T.double - 0.15, -0.07);
          h.restore(); } }
      // ============ SAVE ============
      { const a = C.save, b = C.mem, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a + 0.05, 0.45);
          scaleAt(540, 420, 0.5 + 0.5 * k, () => { const fill = pr(t, a + 0.5, a + 0.9); h.save(); h.translate(540, 420); h.shadowColor = Y; h.shadowBlur = 40 * fill; h.beginPath(); h.moveTo(-90, -130); h.lineTo(90, -130); h.lineTo(90, 130); h.lineTo(0, 60); h.lineTo(-90, 130); h.closePath(); h.lineWidth = 16; h.lineJoin = 'round'; h.strokeStyle = W; h.stroke(); h.globalAlpha *= fill; h.fillStyle = Y; h.fill(); h.restore(); });
          TX('SAVE THIS', 540, 660, 96, W, 900, 'center', fin(t, a + 0.25, 0.25)); TX("you'll need it", 540, 750, 44, Y, 700, 'center', fin(t, a + 0.6, 0.25)); ripple(540, 420, t - a - 0.9);
          h.restore(); glitch(a); } }
      // ============ title cards (Maddie visible) ============
      ['mem', 'head', 'setup', 'md', 'obs'].forEach(id => { const [n, nm, tag, tc] = NAMES[id]; const a = C[id], b = CU[id]; titleCard(n, nm, tag, tc, win2(a, b), a + 0.05); if (t >= a && t < a + 0.2) glitch(a); });
      // ============ #1 Claude Mem: session 1 -> closed -> session 2 remembers ============
      { const a = CU.mem, b = C.head, A = fullDemo(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const tm = T.memory;
          TX(t < tm - 0.3 ? 'Without memory' : 'With Claude Mem', 540, 250, 60, t < tm - 0.3 ? MUTE : W, 900, 'center');
          const k1 = pop(t, a, 0.35); const closeK = eo(pr(t, a + 1.0, a + 1.4));
          if (closeK < 1) scaleAt(540, 620, (0.8 + 0.2 * k1) * (1 - 0.5 * closeK), () => { h.save(); h.globalAlpha *= 1 - closeK; term(110, 360, 860, 500, 'Session 1 · Monday', [['> my stack is FastAPI + Postgres', ORG], ['✓ got it', GRN], ['> use pnpm, not npm', ORG], ['✓ noted', GRN]]); h.restore(); });
          if (closeK > 0.5 && t < tm - 0.3) TX('session closed… 💨', 540, 620, 46, MUTE, 700, 'center', fin(t, a + 1.3, 0.2));
          if (t > tm - 0.3) { const k2 = pop(t, tm - 0.3, 0.35); scaleAt(540, 700, 0.8 + 0.2 * k2, () => term(110, 400, 860, 560, 'Session 2 · Tuesday', [['> add a login page', ORG], [typed('✻ Using your FastAPI + Postgres', tm + 0.1, 40), '#ffb46b'], [typed('  stack and pnpm, like last time.', tm + 0.9, 40), '#ffb46b'], [t > tm + 1.6 ? '✓ remembered from Session 1' : null, GRN]]));
            ['FastAPI', 'Postgres', 'pnpm'].forEach((s, i) => { const t0 = tm - 0.1 + i * 0.15; if (t < t0) return; const kk = eo(pr(t, t0, t0 + 0.5)); chip('🧠 ' + s, 220 + i * 320, 1080 - 120 * Math.sin(kk * Math.PI) + (1 - kk) * 100, 34, '#2a1b3a', '#d9b8ff', Math.min(1, (t - t0) * 5), 1, 800); }); }
          h.restore(); glitch(a); } }
      // ============ #2 Headroom: context gets squeezed before sending ============
      { const a = CU.head, b = C.setup, A = fullDemo(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const ts = Math.max(T.squeeze, a + 0.4), k = eo(pr(t, ts, ts + 1.2));
          TX('What Claude reads', 540, 250, 54, W, 900, 'center');
          scaleAt(540, 640, pop(t, a, 0.35) * 0.2 + 0.8, () => macWin(110, 330, 860, 620, 'context → model', true, (w, hh) => { h.fillStyle = '#14151c'; h.fillRect(0, 0, w, hh);
            const rows = 9; for (let i = 0; i < rows; i++) { const keep = i % 3 === 0; const sh = keep ? 1 : 1 - k; const y = 30 + i * 60 * (keep ? 1 : 1) ; if (sh <= 0.02 && !keep) continue; const yy = 30 + (keep ? (i / 3) * 60 * (1 + 2 * (1 - k)) : i * 60) ; h.save(); h.globalAlpha *= keep ? 1 : sh; TX(['{"user": {"id": 4821, "name": "Asha",', '  "logs": ["GET /api/users 200 12ms",', '   "GET /api/users 200 11ms",', '  "error": "timeout at db.query()",', '   "GET /api/users 200 13ms",', '   "GET /api/users 200 12ms",', '  "fix": "add index on users.email"}',  '   "GET /api/users 200 12ms",', '   "GET /api/users 200 11ms"]'][i], 34, keep ? 46 + (i / 3) * 60 : 46 + i * 60, 26, keep ? '#d7dbe6' : '#6f768a', 500, 'left', 1, MONO); h.restore(); } }));
          // token bar
          const bw = 860 * (1 - 0.45 * k); rr(110, 1000, 860, 40, 20, '#22242e'); rr(110, 1000, bw, 40, 20, k > 0.95 ? GRN : RED); TX('tokens sent', 110, 970, 28, MUTE, 600);
          if (t > T.fewer - 0.2) stamp('SAME WORK · FEWER TOKENS', 540, 1150, 52, GRN, T.fewer - 0.2, -0.05);
          // the clamp
          const cy = 330 + 300 * (1 - Math.abs(Math.cos(Math.min(1, pr(t, ts - 0.3, ts + 0.3)) * Math.PI * 0.5))); if (t > ts - 0.4 && t < ts + 1.3) { rr(80, 300 + 280 * eo(pr(t, ts - 0.3, ts + 0.4)) - 30, 920, 26, 10, Y); }
          h.restore(); glitch(a); } }
      // ============ #3 Claude Code Setup: install -> scan -> recommendations ============
      { const a = CU.setup, b = C.md, A = fullDemo(a, b); if (A > 0) { h.save(); h.globalAlpha = A; TX('Scans your project', 540, 250, 58, W, 900, 'center');
          const ts = Math.max(T.scans - 0.3, a + 0.6), sk = pr(t, ts, ts + 1.4);
          scaleAt(540, 700, 0.8 + 0.2 * pop(t, a, 0.35), () => term(90, 340, 900, 760, 'claude · my-app', [['> /plugin install', ORG], [t > a + 0.5 ? '✓ installed · OFFICIAL' : null, GRN], [t > ts ? '✻ scanning ' + ['src/', 'api/', 'tests/', 'package.json', 'Dockerfile'][Math.min(4, Math.floor(sk * 5))] + '  ' + '▮'.repeat(Math.floor(sk * 12)) : null, '#ffb46b'], [t > ts + 1.4 ? 'Recommended for this project:' : null, W]],
            (w, hh) => { blurCmd(330, 46, 360); const recs = [['Skill  · test-runner', T.skills], ['Hook   · format on save', T.hooks], ['MCP    · GitHub', T.tools], ['Agent  · code reviewer', T.tools + 0.2]]; recs.forEach(([s, tt], i) => { if (t < tt - 0.1) return; const kk = pop(t, tt - 0.1, 0.3); h.save(); h.globalAlpha *= Math.min(1, (t - tt + 0.1) * 6); rr(34, 240 + i * 100, (w - 68) * kk, 80, 14, 'rgba(47,227,154,0.12)'); TX('✓ ' + s, 60, 280 + i * 100, 34, GRN, 700, 'left', 1, MONO); h.restore(); }); }));
          h.restore(); glitch(a); } }
      // ============ #4 CLAUDE.md Management: outdated lines get fixed ============
      { const a = CU.md, b = C.obs, A = fullDemo(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const tc = T.clean - 0.4, k = eo(pr(t, tc, tc + 0.8));
          TX(k < 1 ? 'Your CLAUDE.md, before' : 'Clean & up to date ✓', 540, 250, 56, k < 1 ? MUTE : GRN, 900, 'center');
          scaleAt(540, 700, 0.8 + 0.2 * pop(t, a, 0.35), () => macWin(110, 340, 860, 760, 'CLAUDE.md', false, (w, hh) => { h.fillStyle = '#fbfbfd'; h.fillRect(0, 0, w, hh);
            const L = [['# Project', '# Project', 0], ['uses React 17', 'uses React 19', 1], ['run tests: npm test', 'run tests: pnpm test', 1], ['TODO fix this later??', '', 2], ['api in /old-api', 'api in /src/api', 1], ['## Style', '## Style', 0], ['tabs?? spaces??', '2 spaces, no semicolons', 1]];
            L.forEach(([o, n, kind], i) => { const y = 50 + i * 92; if (kind === 0) { TX(o, 40, y, 36, INK, 800); return; } if (kind === 2) { h.save(); h.globalAlpha *= 1 - k; TX(o, 40, y, 32, RED, 500); h.restore(); h.save(); h.globalAlpha *= (1 - k); h.fillStyle = RED; h.fillRect(40, y, 400 * Math.min(1, k * 3), 4); h.restore(); return; }
              const sw = Math.min(1, k * 2); if (sw < 1) { TX(o, 40, y, 32, '#9aa1b2', 500); h.fillStyle = RED; h.fillRect(40, y, 380 * sw, 4); } else { TX(n, 40, y, 32, INK, 600); TX('✓', w - 70, y, 34, GRN, 900, 'center'); } }); }));
          h.restore(); glitch(a); } }
      // ============ #5 Task Observer: notices a pattern -> suggests a skill ============
      { const a = CU.obs, b = C.cta, A = fullDemo(a, b); if (A > 0) { h.save(); h.globalAlpha = A; TX('Watches how you work', 540, 250, 56, W, 900, 'center');
          scaleAt(540, 640, 0.8 + 0.2 * pop(t, a, 0.35), () => term(110, 340, 860, 560, 'claude · my-app', [['> install deps', ORG], ['✻ npm install …', '#ffb46b'], [t > a + 0.5 ? '> no, use pnpm' : null, RED], [t > a + 0.9 ? '> add lint step' : null, ORG], [t > a + 1.2 ? '✻ npm run lint …' : null, '#ffb46b'], [t > a + 1.5 ? '> I said pnpm!!' : null, RED]]));
          // eye
          const ex = 540, ey = 1020; h.save(); h.globalAlpha *= fin(t, T.watches - 0.3, 0.3); h.fillStyle = W; h.beginPath(); h.ellipse(ex, ey, 90, 50 * (1 - 0.9 * Math.max(0, 1 - Math.abs(((t * 0.8) % 1) - 0.5) * 25)), 0, 0, 7); h.fill(); h.fillStyle = '#3d8bff'; h.beginPath(); h.arc(ex + 30 * Math.sin(t * 2), ey, 32, 0, 7); h.fill(); h.fillStyle = '#05070f'; h.beginPath(); h.arc(ex + 32 * Math.sin(t * 2), ey, 14, 0, 7); h.fill(); h.restore();
          if (t > T.suggests - 0.2) { const kk = eo(pr(t, T.suggests - 0.2, T.suggests + 0.2)); h.save(); h.translate(0, (1 - kk) * 200); h.globalAlpha *= kk; shadowBox(110, 1130, 860, 200, 28, '#14231c', 50, 'rgba(47,227,154,0.5)'); h.strokeStyle = GRN; h.lineWidth = 3; h.beginPath(); h.roundRect(110, 1130, 860, 200, 28); h.stroke();
            TX('👁 Pattern noticed: you always use pnpm', 150, 1185, 32, W, 700); TX('New skill suggested:  use-pnpm  ✓', 150, 1255, 36, GRN, 900); h.restore(); }
          h.restore(); glitch(a); } }
      // ============ CTA: comment -> DM ============
      { const a = C.cta, b = C.follow, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const k = pop(t, a, 0.4);
          scaleAt(540, 330, 0.8 + 0.2 * k, () => { shadowBox(120, 250, 840, 150, 75, '#16171f', 40); h.strokeStyle = '#2c2f3c'; h.lineWidth = 2; h.beginPath(); h.roundRect(120, 250, 840, 150, 75); h.stroke();
            h.fillStyle = '#ff5fa2'; h.beginPath(); h.arc(200, 325, 40, 0, 7); h.fill(); TX('Add a comment…', 270, 325, 30, MUTE, 500, 'left', t < T.comment - 0.2 ? 1 : 0);
            TX(typed('PLUGIN', T.comment - 0.2, 12), 270, 325, 50, W, 900); const sent = t > T.comment + 0.6; rr(800, 290, 120, 70, 35, sent ? GRN : ORG); TX(sent ? '✓' : 'Post', 860, 326, 28, W, 800, 'center'); });
          const tn = T.comment + 1.0; if (t > tn) { const kk = eo(pr(t, tn, tn + 0.35)); h.save(); h.translate(0, (1 - kk) * -260); h.globalAlpha *= kk; shadowBox(90, 450, 900, 330, 34, 'rgba(32,34,44,0.97)', 50);
              h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(170, 530, 44, 0, 7); h.fill(); TX('M', 170, 532, 40, INK, 900, 'center'); TX('maddiee.makess', 240, 505, 32, W, 800); TX('now', 940, 505, 24, MUTE, 600, 'right');
              TX('All 5 plugins + install commands 👇', 240, 555, 30, '#d7dbe6', 500); for (let i = 0; i < 4; i++) { h.save(); h.filter = 'blur(8px)'; TX('/plugin install xxxxxxxxxx', 240, 610 + i * 42, 26, '#ffd34a', 600, 'left', 1, MONO); h.restore(); } h.restore(); }
          TX('or send this reel to my DMs 📩', 540, 850, 34, Y, 700, 'center', fin(t, T.send - 0.1, 0.3));
          h.restore(); glitch(a); } }
      if (t >= C.follow) { const a = fin(t, C.follow, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 420, pop(t, C.follow + 0.05, 0.4), () => { shadowBox(150, 290, 780, 260, 36, '#16171f', 40);
          TX('maddiee.makess', 540, 350, 48, W, 900, 'center'); TX('free AI tools, every week', 540, 400, 28, MUTE, 600, 'center'); const pressed = t > T.fol + 0.7; rr(300, 440, 480, 84, 24, pressed ? '#2c2f3c' : RED); TX(pressed ? 'Following ✓' : 'Follow', 540, 483, 42, W, 900, 'center'); });
        h.restore(); glitch(C.follow); }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.save, C.mem, C.head, C.setup, C.md, C.obs, C.cta, C.follow];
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

    const T_ = tw, CU = window.__CUT;
    sfx.push(['whoosh', T_.five - 0.2, 0.35], ['thud', T_.five, 0.5]); for (let i = 0; i < 5; i++) sfx.push(['tick', T_.plugins + i * 0.09, 0.4]); sfx.push(['bass', T_.double - 0.1, 0.7], ['thud', T_.double - 0.1, 0.6]);
    sfx.push(['zap', C.save, 0.3], ['pop', C.save + 0.1, 0.4], ['chime', C.save + 0.9, 0.35]);
    ['mem', 'head', 'setup', 'md', 'obs'].forEach(id => sfx.push(['zap', C[id], 0.25], ['thud', C[id] + 0.1, 0.45], ['whoosh', CU[id], 0.3], ['zap', CU[id], 0.2]));
    sfx.push(['whoosh', CU.mem + 1.0, 0.25], ['chime', T_.memory, 0.3]); for (let i = 0; i < 3; i++) sfx.push(['pop', T_.memory - 0.1 + i * 0.15, 0.3]);
    sfx.push(['thud', Math.max(T_.squeeze, CU.head + 0.4), 0.6], ['kaching', T_.fewer - 0.1, 0.3]);
    sfx.push(['riser', T_.scans - 0.3, 0.2]); ['skills', 'hooks', 'tools'].forEach(k => sfx.push(['pop', T_[k], 0.4]));
    sfx.push(['scratch', T_.clean - 0.4, 0.3], ['ding', T_.clean + 0.4, 0.3]);
    sfx.push(['buzz', CU.obs + 1.5, 0.15], ['chime', T_.suggests - 0.1, 0.35]);
    sfx.push(['zap', C.cta, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['tick', T_.comment - 0.2 + i * 0.08, 0.2]); sfx.push(['ding', T_.comment + 1.0, 0.35], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.7, 0.5], ['ding', T_.fol + 0.75, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
