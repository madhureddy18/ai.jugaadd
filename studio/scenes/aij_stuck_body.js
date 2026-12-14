/* @maddiee.makess — Stuck at 200 views? Genuine fixes: Account Status, the 3 ranking signals (Mosseri), trial reels. Dim bedroom studio at night (navy walls, flickering pink neon '200', purple LED strip, posters, ring light, bed edge, white desk). */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x0d1022, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(482);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Dim bedroom studio at night: navy walls, pink neon "200" sign that flickers, purple LED strip, posters, ring light, bed edge, desk for the bot, stool for Maddie
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#3a3f52'; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.04})`; x.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(0.9, 40), SM(0x6a4fd8, 0.95)); rug.rotation.x = -Math.PI / 2; rug.position.set(0.1, 0.004, -0.6); rug.receiveShadow = true; S.add(rug);
    const wallM = new THREE.MeshStandardMaterial({ color: 0x1c2444, roughness: 0.92 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // purple LED strip along the ceiling line
    rbox(6, 0.03, 0.03, BM(0xb36bff), 0, 3.05, -1.92, 0.01); const led = new THREE.PointLight(0xb36bff, 1.2, 4, 1.5); led.position.set(0, 2.9, -1.6); S.add(led);
    // neon "200" sign (pink) — flickers in ACT
    const neonT = K.canvasTex(512, 220, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '900 170px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#ff4fa8'; x.shadowBlur = 30; x.strokeStyle = '#ff9bd0'; x.lineWidth = 10; x.strokeText('200', w / 2, h / 2 + 6); x.fillStyle = 'rgba(255,79,168,0.25)'; x.fillText('200', w / 2, h / 2 + 6); });
    const NEON = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.47), new THREE.MeshBasicMaterial({ map: neonT, transparent: true, toneMapped: false })); NEON.position.set(-0.55, 2.5, -1.93); S.add(NEON);
    const NEONL = new THREE.PointLight(0xff4fa8, 1.3, 3, 1.6); NEONL.position.set(-0.55, 2.4, -1.6); S.add(NEONL);
    // posters on the side wall
    [[0.2, 0xffd34a, '▶'], [1.0, 0x4ff0ff, '❤']].forEach(([pz, col, g]) => { const pt = K.canvasTex(200, 280, (x, w, h) => { x.fillStyle = '#' + col.toString(16).padStart(6, '0'); x.fillRect(0, 0, w, h); x.fillStyle = '#10142a'; x.font = '900 150px sans-serif'; x.textAlign = 'center'; x.fillText(g, w / 2, 190); });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.58), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.8 })); p.position.set(-1.93, 1.9, pz); p.rotation.y = Math.PI / 2; S.add(p); });
    // ring light on a stand behind Maddie's right
    { const g = new THREE.Group(); g.position.set(-1.15, 0, -1.3); S.add(g); cyl(0.012, 0.012, 1.55, SM(0x222226, 0.3, { metalness: 0.7 }), 0, 0.78, 0, 8, g);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 10, 40), new THREE.MeshBasicMaterial({ color: 0xfff6e6, toneMapped: false })); ring.position.y = 1.6; ring.rotation.y = 0.6; g.add(ring);
      const rl = new THREE.PointLight(0xfff1dd, 0.9, 3, 1.6); rl.position.set(0.15, 1.6, 0.25); g.add(rl); }
    // bed edge on the right with a blanket
    rbox(1.2, 0.32, 1.6, SM(0x2b2f45, 0.9), 1.7, 0.16, 0.2, 0.04); rbox(1.22, 0.08, 1.2, SM(0x4f7bd8, 0.95), 1.7, 0.36, 0.35, 0.04);
    // stool for Maddie (seat ~0.5)
    cyl(0.22, 0.22, 0.06, SM(0xe0e0e8, 0.5), -0.2, 0.48, -0.95, 24); cyl(0.03, 0.03, 0.46, SM(0x2a2a30, 0.3, { metalness: 0.7 }), -0.2, 0.23, -0.95, 10);
    cyl(0.2, 0.22, 0.02, SM(0x2a2a30, 0.3, { metalness: 0.7 }), -0.2, 0.01, -0.95, 24);
    // desk under the bot, with a phone stand + a mug
    const wd = SM(0xf2f2f6, 0.45); rbox(0.86, 0.05, 0.5, wd, 0.45, RY - 0.32, -0.8, 0.01); [[0.06, -0.6], [0.84, -0.6], [0.06, -1.0], [0.84, -1.0]].forEach(([lx, lz]) => cyl(0.018, 0.018, RY - 0.34, SM(0x2a2a30, 0.3, { metalness: 0.7 }), lx, (RY - 0.34) / 2, lz, 8));
    { const ph = rbox(0.09, 0.17, 0.01, SM(0x111114, 0.3), 0.72, RY - 0.2, -0.88, 0.01); ph.rotation.x = -0.25; const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.15), BM(0x6fd8ff)); scr.position.set(0.72, RY - 0.2, -0.874); scr.rotation.x = -0.25; S.add(scr); }
    cyl(0.035, 0.032, 0.08, SM(0xff6f91, 0.5), 0.2, RY - 0.255, -0.66, 16);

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


    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { ask: 'worried', wow: 'shock', cta: 'neutral' };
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

      { const fl = (Math.sin(t * 23) > 0.93 || (t % 4.1) < 0.08) ? 0.35 : 1; NEON.material.opacity = fl; NEONL.intensity = 1.3 * fl; }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],


    };
    const PLAN = [[0, 'mad'], [C.not, 'robo'], [C.status, 'two'], [C.green, 'robo'], [C.signals, 'two'], [C.wow, 'mad'], [C.trial, 'robo'], [C.cta, 'cta'], [C.send, 'two']];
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

      const DK = '#0a0e28', W = '#ffffff', Y = '#ffd34a', G = '#3ee07a', RD = '#ff4f6a';
      label(t, 0.3, C.not, '📉 stuck at 200 views?', DK, '#ff9bd0');
      label(t, C.not + 0.05, C.status, '🔍 check one real setting', DK, Y);
      // phone-style Account Status card: the Recommendations row flips from red ✗ to green ✓
      if (t >= C.status && t < C.green) { const a = fin(t, C.status, 0.25) * (1 - pr(t, C.green - 0.15, C.green)), sc = pop(t, C.status, 0.4), flip = pr(t, B('status') + (E('status') - B('status')) * 0.62, B('status') + (E('status') - B('status')) * 0.62 + 0.3);
        scaleAt(540, 960, sc, () => { h.save(); h.globalAlpha = a; h.shadowColor = 'rgba(0,0,0,0.55)'; h.shadowBlur = 40; rr(210, 560, 660, 860, 60, '#0d0f16'); h.shadowBlur = 0; rr(236, 590, 608, 800, 44, '#161a26');
          ft('Settings › Account Status', 540, 660, 36, '#9aa4c8', 700, 'center'); ft('Account Status', 540, 730, 52, W, 900, 'center');
          [['Removed content', true], ['Features you can\'t use', true], ['Can\'t be recommended', null]].forEach(([s, ok], i) => { const y = 840 + i * 150; rr(266, y - 55, 548, 110, 26, '#1f2433'); ft(s, 296, y, 34, W, 700, 'left');
            const good = ok === true || flip > 0.5; h.save(); const k = ok === null ? 1 + 0.25 * Math.sin(Math.PI * flip) : 1; scaleAt(760, y, k, () => { h.fillStyle = good ? G : RD; h.beginPath(); h.arc(760, y, 30, 0, 7); h.fill(); ft(good ? '✓' : '✗', 760, y + 2, 38, '#0a0e28', 900, 'center'); }); h.restore(); });
          ft(flip > 0.5 ? 'fixed → eligible again ✅' : 'some posts can\'t be recommended', 540, 1290, 32, flip > 0.5 ? G : RD, 800, 'center'); h.restore(); }); }
      label(t, C.green + 0.05, C.signals, '✅ all green → fix the reel', '#1f9a6a');
      // three ranking meters: watch time, likes, sends (sends glows)
      if (t >= C.signals && t < C.wow) { const a = fin(t, C.signals, 0.25) * (1 - pr(t, C.wow - 0.15, C.wow)), sc = pop(t, C.signals, 0.4), b0 = B('signals'), dd = E('signals') - b0;
        scaleAt(540, 900, sc, () => { h.save(); h.globalAlpha = a; h.shadowColor = 'rgba(0,0,0,0.5)'; h.shadowBlur = 40; rr(130, 560, 820, 720, 44, DK); h.shadowBlur = 0;
          ft('What decides your reach', 540, 640, 46, W, 900, 'center');
          [['⏱', 'Watch time', '#6fd8ff', 0.30], ['❤️', 'Likes', '#ff6f91', 0.42], ['📤', 'Sends', Y, 0.55]].forEach(([ic, s, col, at], i) => { const y = 760 + i * 150, f = ez(pr(t, b0 + dd * at, b0 + dd * at + 0.6)), glow = i === 2 && t > b0 + dd * 0.72;
            ft(ic, 200, y + 4, 54, W, 700, 'center'); ft(s, 250, y - 32, 34, W, 800, 'left'); rr(250, y, 620, 38, 19, '#262c48');
            h.save(); if (glow) { h.shadowColor = col; h.shadowBlur = 30 + 12 * Math.sin(t * 9); } rr(250, y, 620 * f * (glow ? 1 : 0.8), 38, 19, col); h.restore(); if (glow) ft('new people', 870, y - 32, 30, Y, 800, 'right'); });
          ft('— Adam Mosseri, head of Instagram', 540, 1230, 30, '#9aa4c8', 700, 'center'); h.restore(); }); }
      label(t, C.wow + 0.05, C.trial, '📤 sends = reach new people', DK, Y);
      // trial reels: 3 cards, 2 fade out, winner rises with a trophy
      if (t >= C.trial && t < C.cta) { const a = fin(t, C.trial, 0.25) * (1 - pr(t, C.cta - 0.15, C.cta)), b0 = B('trial'), dd = E('trial') - b0, pick = pr(t, b0 + dd * 0.55, b0 + dd * 0.55 + 0.6);
        h.save(); h.globalAlpha = a; chip('🧪 trial reels: strangers see it first', 540, 560, 36, DK, W, 1, pop(t, C.trial, 0.35), 800);
        ['A', 'B', 'C'].forEach((n, i) => { const x = 210 + i * 330, win = i === 2, al = win ? 1 : 1 - 0.75 * pick, dy = win ? -120 * eb(pick) : 0, sc2 = pop(t, C.trial + 0.1 + i * 0.12, 0.35) * (win ? 1 + 0.12 * pick : 1);
          scaleAt(x, 900 + dy, sc2, () => { h.save(); h.globalAlpha *= al; rr(x - 130, 700 + dy, 260, 400, 30, win ? '#2a2058' : '#1c2140'); h.lineWidth = 6; h.strokeStyle = win && pick > 0.3 ? Y : '#3a4270'; h.beginPath(); h.roundRect(x - 130, 700 + dy, 260, 400, 30); h.stroke();
            ft('▶', x, 860 + dy, 90, W, 900, 'center'); ft('hook ' + n, x, 1050 + dy, 40, W, 800, 'center'); if (win && pick > 0.3) ft('🏆', x, 660 + dy, 80, W, 800, 'center'); h.restore(); }); });
        if (pick > 0.5) ft('winner → share to followers', 540, 1250, 36, Y, 800, 'center'); h.restore(); }
      endCard(t, '📋 Stuck-at-200 checklist', 'Comment STUCK 👇', "📤 Send to your friend who's stuck too");

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.not, C.status, C.green, C.signals, C.wow, C.trial, C.cta];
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

    sfx.push(['whoosh', C.not, 0.25], ['whoosh', C.status, 0.3], ['ding', B('status') + (E('status') - B('status')) * 0.62, 0.3], ['whoosh', C.signals, 0.3], ['ding', B('signals') + (E('signals') - B('signals')) * 0.72, 0.25], ['boing', C.wow, 0.25], ['whoosh', C.trial, 0.3], ['chime', B('trial') + (E('trial') - B('trial')) * 0.55, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.35]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
