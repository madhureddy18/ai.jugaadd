/* @maddiee.makess series A Day 1 — Claude builds a form photo resizer (paisamap.online/photo-kb/). Railway platform at dawn; butter-sky/terracotta build yard. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x2a2a30, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(961);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Railway platform at dawn: maroon-and-cream station wall, yellow station board, steel bench, LED train board, tea cart, trunk + suitcase under the bot
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#9a968e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { x.fillStyle = ['#85817a', '#b0aca3', '#76726b', '#a6a199'][i % 4]; x.globalAlpha = 0.5; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.globalAlpha = 1; x.strokeStyle = 'rgba(50,48,44,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    // yellow tactile strip near the camera side
    const tact = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.3), SM(0xf2c230, 0.6)); tact.rotation.x = -Math.PI / 2; tact.position.set(0, 0.003, 1.2); S.add(tact);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#efe3c6'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a2b22'; x.fillRect(0, h * 0.66, w, h * 0.34); x.fillStyle = '#f2c230'; x.fillRect(0, h * 0.655, w, 4); for (let i = 0; i < 140; i++) { x.fillStyle = `rgba(80,50,20,${Math.random() * 0.06})`; x.fillRect(Math.random() * w, Math.random() * h, 4, 7); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // station name board (yellow, black letters) on two posts
    const boardT = K.canvasTex(1024, 300, (x, w, h) => { x.fillStyle = '#f5c518'; x.fillRect(0, 0, w, h); x.strokeStyle = '#111'; x.lineWidth = 12; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = '#111'; x.font = '900 118px sans-serif'; x.textAlign = 'center'; x.fillText('FORM NAGAR JN.', w / 2, 150); x.font = '700 40px sans-serif'; x.fillText('PLATFORM 1  ·  EXAM SPECIAL', w / 2, 238); });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.58), new THREE.MeshStandardMaterial({ map: boardT, roughness: 0.6 })); board.position.set(0.2, 2.32, -1.9); S.add(board);
    [-0.75, 1.15].forEach(px => rbox(0.05, 0.4, 0.05, SM(0x222222, 0.5), px, 2.7, -1.91, 0.01));
    // LED train board (orange text)
    const ledT = K.canvasTex(512, 160, (x, w, h) => { x.fillStyle = '#121212'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff9a2e'; x.font = '700 40px monospace'; x.fillText('12627  EXAM EXP', 18, 58); x.fillText('06:10   PF 1  ON TIME', 18, 120); });
    const led = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.3), new THREE.MeshBasicMaterial({ map: ledT, toneMapped: false })); led.position.set(-1.25, 2.05, -1.9); S.add(led);
    rbox(1.02, 0.36, 0.06, SM(0x2a2a2a, 0.5), -1.25, 2.05, -1.93, 0.02);
    // green steel pillar + hanging railway clock
    const grn = SM(0x2f6b4a, 0.45, { metalness: 0.3 }); rbox(0.16, 3.4, 0.16, grn, 1.55, 1.7, -1.6, 0.02);
    const clockT = K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.strokeStyle = '#111'; x.lineWidth = 7; x.stroke(); x.lineWidth = 5; x.beginPath(); x.moveTo(64, 64); x.lineTo(64, 24); x.moveTo(64, 64); x.lineTo(84, 80); x.stroke(); });
    const clockG = new THREE.Group(); clockG.position.set(1.55, 2.6, -1.4); S.add(clockG); cyl(0.2, 0.2, 0.08, SM(0x1a1a1a, 0.4), 0, 0, 0, 32, clockG).rotation.x = Math.PI / 2;
    const clockF = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), new THREE.MeshStandardMaterial({ map: clockT, roughness: 0.4 })); clockF.position.z = 0.045; clockG.add(clockF);
    // tea cart (left back): wooden box on wheels with a steel kettle and glasses
    const teaG = new THREE.Group(); teaG.position.set(-1.25, 0, -1.5); S.add(teaG);
    rbox(0.8, 0.6, 0.45, SM(0x8a5a32, 0.7), 0, 0.5, 0, 0.02, teaG); rbox(0.84, 0.04, 0.5, SM(0x5e3a1e, 0.6), 0, 0.82, 0, 0.01, teaG);
    [-0.3, 0.3].forEach(wx => { const wh = cyl(0.12, 0.12, 0.04, SM(0x222222, 0.6), wx, 0.14, 0.24, 18, teaG); wh.rotation.x = Math.PI / 2; });
    const stl = SM(0xc9ccd0, 0.25, { metalness: 0.8 }); cyl(0.09, 0.11, 0.2, stl, -0.18, 0.94, 0, 20, teaG); const sp = cyl(0.015, 0.02, 0.14, stl, -0.06, 0.98, 0, 8, teaG); sp.rotation.z = -1.0;
    for (let i = 0; i < 4; i++) cyl(0.03, 0.025, 0.07, new THREE.MeshStandardMaterial({ color: 0xfff6e0, transparent: true, opacity: 0.7, roughness: 0.1 }), 0.1 + i * 0.07, 0.88, 0.05, 12, teaG);
    const signTea = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.16), new THREE.MeshStandardMaterial({ map: K.canvasTex(256, 70, (x, w, h) => { x.fillStyle = '#c0392b'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 44px sans-serif'; x.textAlign = 'center'; x.fillText('CHAI ₹10', w / 2, 50); }) })); signTea.position.set(0, 0.62, 0.231); teaG.add(signTea);
    // steel station bench for Maddie (seat ~0.5)
    const bench = SM(0x6f7c86, 0.35, { metalness: 0.6 });
    for (let i = 0; i < 5; i++) rbox(0.9, 0.025, 0.07, bench, -0.2, 0.5, -1.12 + i * 0.085, 0.01);
    for (let i = 0; i < 4; i++) { const b = rbox(0.9, 0.06, 0.02, bench, -0.2, 0.62 + i * 0.1, -1.24, 0.01); b.rotation.x = -0.12; }
    [-0.58, 0.18].forEach(bx => { rbox(0.04, 0.5, 0.04, bench, bx, 0.25, -0.82, 0.01); rbox(0.04, 0.9, 0.04, bench, bx, 0.45, -1.22, 0.01); });
    // steel trunk + suitcase under the bot
    rbox(0.56, RY - 0.38, 0.38, SM(0x2e5aa8, 0.4, { metalness: 0.4 }), 0.4, (RY - 0.38) / 2, -0.8, 0.02);
    rbox(0.58, 0.03, 0.4, SM(0xc9ccd0, 0.3, { metalness: 0.7 }), 0.4, RY - 0.38, -0.8, 0.01);
    rbox(0.42, 0.32, 0.18, SM(0xb5452f, 0.5), 0.4, RY - 0.21, -0.8, 0.03);
    rbox(0.14, 0.03, 0.03, SM(0x222222, 0.5), 0.4, RY - 0.035, -0.8, 0.01);
    // a few pigeons? no: a water bottle + newspaper on the bench
    cyl(0.03, 0.03, 0.2, new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.6, roughness: 0.1 }), 0.12, 0.61, -1.0, 14);
    const np = rbox(0.24, 0.01, 0.32, SM(0xeeeae0, 0.9), -0.55, 0.52, -1.0, 0.002); np.rotation.y = 0.3;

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

    const hemi = new THREE.HemisphereLight(0xcfe0ff, 0x4a3a2a, 0.8); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffc48a, 1.3); key.position.set(-2.6, 1.8, 1.6); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xeaf0ff, 0.55); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x7aa8ff, 0.6); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);
    const tubeL = new THREE.PointLight(0xfff0d8, 1.0, 4, 1.4); tubeL.position.set(0.3, 2.9, -1.0); S.add(tubeL);

    // ================= EXPLAINER WORLD =================

    // ===== the build yard (x = NX): butter-yellow → sky-blue dome, terracotta disc, a form train, code blocks that become the tool =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7cc4f2'); g.addColorStop(0.42, '#cfe9f7'); g.addColorStop(0.52, '#fff1c4'); g.addColorStop(1, '#f3cf86'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), SM(0xd9875f, 0.6)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), SM(0xe9c48c, 0.9)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; ground.receiveShadow = true; W.add(ground);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.03, 8, 96), BM(0x2fd39a)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    const drawPhoto = (x, w, h, bg = '#d8cdb5') => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = '#2f5aa8'; x.beginPath(); x.ellipse(w / 2, h * 1.02, w * 0.45, h * 0.32, 0, 0, 7); x.fill(); x.fillStyle = '#c98b62'; x.fillRect(w * 0.43, h * 0.58, w * 0.14, h * 0.14); x.beginPath(); x.ellipse(w / 2, h * 0.45, w * 0.2, h * 0.2, 0, 0, 7); x.fill(); x.fillStyle = '#1d1712'; x.beginPath(); x.ellipse(w / 2, h * 0.31, w * 0.21, h * 0.1, 0, Math.PI, 0); x.fill(); x.fillRect(w * 0.42, h * 0.44, w * 0.04, h * 0.02); x.fillRect(w * 0.54, h * 0.44, w * 0.04, h * 0.02); x.fillStyle = '#8a4a3a'; x.fillRect(w * 0.46, h * 0.53, w * 0.08, h * 0.012); };
    // (1) the form train: application cards gliding along a rail track into the distance
    const trk = new THREE.Group(); W.add(trk); trk.rotation.y = 0.5;
    const railM = SM(0x8b9097, 0.3, { metalness: 0.7 }); [-0.3, 0.3].forEach(rx => rbox(0.04, 0.04, 40, railM, rx, 0.02, -16, 0.01, trk));
    const slI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.03, 0.12), SM(0x6a4a32, 0.8), 80); for (let i = 0; i < 80; i++) { dummy.position.set(0, 0.0, 3 - i * 0.5); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); slI.setMatrixAt(i, dummy.matrix); } trk.add(slI);
    const formT = K.canvasTex(160, 220, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#b5452f'; x.fillRect(0, 0, w, 26); x.fillStyle = '#fff'; x.font = '800 14px sans-serif'; x.fillText('RECRUITMENT FORM', 8, 18); x.save(); x.translate(96, 38); drawPhoto(x, 52, 64); x.restore(); x.strokeStyle = '#b5452f'; x.lineWidth = 2; x.strokeRect(96, 38, 52, 64); x.fillStyle = '#9aa0b4'; for (let i = 0; i < 10; i++) x.fillRect(10, 44 + i * 16, i < 4 ? 76 : 138, 5); });
    const NF = 150; const formI = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.47), new THREE.MeshStandardMaterial({ map: formT, roughness: 0.8, side: THREE.DoubleSide }), NF); formI.castShadow = true; trk.add(formI);
    // (2) the big phone that the code blocks build
    const phG = new THREE.Group(); phG.position.set(0, 1.12, -0.4); W.add(phG);
    const body = rbox(1.04, 2.04, 0.09, SM(0x1d2a24, 0.3, { metalness: 0.4 }), 0, 0, -0.05, 0.12, phG);
    const PW = 540, PH = 1080, pc = document.createElement('canvas'); pc.width = PW; pc.height = PH; const px = pc.getContext('2d'); const pTex = new THREE.CanvasTexture(pc); pTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.92), new THREE.MeshBasicMaterial({ map: pTex, color: 0xcdd2cf, toneMapped: false, transparent: true })); scr.position.z = 0.0; phG.add(scr);
    const phLt = new THREE.PointLight(0xc8ffe6, 1.4, 3, 1.5); phLt.position.set(0, 0, 0.8); phG.add(phLt);
    // code tiles: 6 × 12 blocks that fly in and click into the screen
    const codeT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#10261d'; x.fillRect(0, 0, w, h); const cs = ['#2fd39a', '#ffd34a', '#7cc4f2', '#ff8a6a', '#e8f4ee']; for (let r = 0; r < 9; r++) { let cx = 14 + (r % 3) * 14; for (let k = 0; k < 3; k++) { const ww = 20 + ((r * 7 + k * 13) % 50); x.fillStyle = cs[(r + k) % 5]; x.fillRect(cx, 18 + r * 26, ww, 11); cx += ww + 10; } } });
    const TX = 6, TY = 12, NT = TX * TY, TS = 0.16;
    const tileI = new THREE.InstancedMesh(new RB(TS * 0.94, TS * 0.94, 0.06, 2, 0.015), new THREE.MeshStandardMaterial({ map: codeT, roughness: 0.4, emissive: 0x2fd39a, emissiveIntensity: 0.08 }), NT); tileI.castShadow = true; W.add(tileI);
    const tl = [...Array(NT).keys()].map(i => { const cx2 = i % TX, cy2 = (i / TX) | 0; const a = rng() * Math.PI * 2, r = 1.6 + rng() * 1.4;
      return { tx: (cx2 - (TX - 1) / 2) * TS, ty: 1.12 + ((TY - 1) / 2 - cy2) * TS, fx: Math.cos(a) * r, fy: 0.3 + rng() * 2.6, fz: Math.sin(a) * r * 0.6 + 0.6, rx: rng() * 6, ry: rng() * 6, d: rng() }; });
    // three floating feature props around the phone (b2): a crop frame, a white paint roller, a quality dial
    const featG = new THREE.Group(); W.add(featG);
    const crop = new THREE.Group(); crop.position.set(-0.95, 1.75, 0.1); featG.add(crop); const cM = BM(0xffd34a);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx2, sy2]) => { rbox(0.16, 0.035, 0.035, cM, sx2 * 0.14, sy2 * 0.18, 0, 0.01, crop); rbox(0.035, 0.16, 0.035, cM, sx2 * 0.2, sy2 * 0.12, 0, 0.01, crop); });
    const roller = new THREE.Group(); roller.position.set(0.95, 1.4, 0.15); featG.add(roller);
    const rl = cyl(0.09, 0.09, 0.34, SM(0xffffff, 0.9), 0, 0, 0, 20, roller); rl.rotation.z = Math.PI / 2; rbox(0.03, 0.3, 0.03, SM(0x888888, 0.3, { metalness: 0.6 }), 0, -0.22, 0, 0.01, roller); rbox(0.05, 0.2, 0.05, SM(0xb5452f, 0.5), 0, -0.45, 0, 0.02, roller);
    const dial = new THREE.Group(); dial.position.set(-0.9, 0.65, 0.2); featG.add(dial);
    cyl(0.2, 0.2, 0.06, SM(0xfff1c4, 0.4), 0, 0, 0, 32, dial).rotation.x = Math.PI / 2; const needle = rbox(0.03, 0.17, 0.03, SM(0xe5484d, 0.4), 0, 0.07, 0.05, 0.01, dial);
    const dTx = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.1), new THREE.MeshBasicMaterial({ map: K.canvasTex(192, 64, (x, w, h) => { x.fillStyle = '#10261d'; x.font = '900 40px sans-serif'; x.textAlign = 'center'; x.fillText('KB', w / 2, 46); }), transparent: true })); dTx.position.set(0, -0.08, 0.036); dial.add(dTx);
    // (3) the padlock that closes over the phone (safe beat)
    const lockG = new THREE.Group(); lockG.position.set(0, 2.45, -0.2); W.add(lockG);
    rbox(0.62, 0.5, 0.22, SM(0xf5c518, 0.3, { metalness: 0.5 }), 0, 0, 0, 0.06, lockG);
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 32, Math.PI), SM(0xc9ccd0, 0.2, { metalness: 0.9 })); lockG.add(shackle);
    const kh = cyl(0.05, 0.05, 0.03, SM(0x10261d, 0.5), 0, 0.02, 0.115, 16, lockG); kh.rotation.x = Math.PI / 2;
    const wKey = new THREE.SpotLight(0xffffff, 8, 12, 0.65, 0.5, 1.2); wKey.position.set(NX + 1.6, 4.0, 3.0); wKey.target.position.set(NX, 1.0, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xffe0a0, 2.0, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.4); S.add(wFill);
    // ----- phone screen states -----
    const pr2 = (x, y, w, hh, r, f) => { px.fillStyle = f; px.beginPath(); px.roundRect(x, y, w, hh, r); px.fill(); };
    const pt = (s, x, y, size, col, w = 700, al = 'left') => { px.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; px.fillStyle = col; px.textAlign = al; px.textBaseline = 'middle'; px.fillText(s, x, y); };
    const phC = document.createElement('canvas'); phC.width = 300; phC.height = 380; drawPhoto(phC.getContext('2d'), 300, 380);
    const phW = document.createElement('canvas'); phW.width = 300; phW.height = 380; drawPhoto(phW.getContext('2d'), 300, 380, '#ffffff');
    let pState = '';
    const top = (url) => { px.fillStyle = '#f2f7f3'; px.fillRect(0, 0, PW, PH); pr2(0, 0, PW, 74, 0, '#e3eee7'); pr2(24, 18, PW - 48, 40, 20, '#fff'); pt('🔒 ' + url, PW / 2, 39, 20, '#10261d', 700, 'center'); };
    const drawPh = (state, k) => { const key = state + Math.round(k * 40); if (key === pState) return; pState = key;
      if (state === 'code') { px.fillStyle = '#0f1f19'; px.fillRect(0, 0, PW, PH); const L2 = ['<input type="file">', 'const W=200, H=230;', 'crop(photo, W, H);', 'whiten(background);', 'for (q of quality)', '  if (size <= 50*KB)', '    return jpg;', 'download(file);', '// nothing uploaded', 'saveAs("photo.jpg")'];
        const n = Math.floor(k * L2.length * 1.2); const cs = ['#2fd39a', '#ffd34a', '#7cc4f2', '#ff8a6a']; L2.slice(0, n).forEach((s, i) => { pt(String(i + 1).padStart(2, ' '), 26, 120 + i * 78, 22, '#4c6b5d', 600); pt(s, 70, 120 + i * 78, 27, cs[i % 4], 700); }); }
      else if (state === 'feat' || state === 'live') { top(state === 'live' ? 'paisamap.online/photo-kb' : 'building…');
        pt('Form photo in the', 36, 140, 40, '#10261d', 800); pt('exact size.', 36, 190, 40, '#0b8f68', 800);
        const F2 = [['✂️', 'Crop to the form box'], ['⬜', 'Whiten the background'], ['🎯', 'Auto quality → exact KB']];
        F2.forEach(([e, s], i) => { const a = state === 'live' ? 1 : Math.min(1, Math.max(0, k * 3.4 - i)); if (a <= 0) return; px.globalAlpha = a; pr2(36, 270 + i * 140, PW - 72, 112, 26, '#fff'); pt(e, 90, 326 + i * 140, 44, '#000', 400, 'center'); pt(s, 140, 326 + i * 140, 27, '#10261d', 700); px.globalAlpha = 1; });
        pr2(36, 720, PW - 72, 70, 20, '#e3f4ea'); pt('🔒 Nothing leaves your phone', PW / 2, 755, 24, '#0b8f68', 700, 'center');
        if (state === 'live') { pr2(36, 840, PW - 72, 96, 48, '#0b8f68'); pt('LIVE ✓  free', PW / 2, 888, 36, '#fff', 800, 'center'); } }
      else if (state === 'preset') { top('paisamap.online/photo-kb'); pt('What does your form ask for?', 36, 130, 28, '#10261d', 800);
        [['Bank exam photo', '200 × 230 px · 20–50 KB'], ['Bank exam signature', '140 × 60 px · 10–20 KB'], ['Custom size', 'your numbers']].forEach(([a, b], i) => { const on = i === 0 && k > 0.35; pr2(36, 180 + i * 150, PW - 72, 126, 24, on ? '#e3f4ea' : '#fff'); if (on) { px.strokeStyle = '#0b8f68'; px.lineWidth = 6; px.beginPath(); px.roundRect(36, 180 + i * 150, PW - 72, 126, 24); px.stroke(); } pt(a, 64, 225 + i * 150, 28, '#10261d', 800); pt(b, 64, 268 + i * 150, 23, '#0b8f68', 700); });
        if (k > 0.35) { px.fillStyle = 'rgba(255,211,74,0.9)'; px.beginPath(); px.arc(430, 245, 26 + 6 * Math.sin(k * 20), 0, 7); px.fill(); } }
      else if (state === 'fit' || state === 'done') { top('paisamap.online/photo-kb'); const dn = state === 'done';
        pt(dn ? 'Your file' : 'Drag to fit the box', 36, 128, 32, '#10261d', 800);
        const bx = 95, by = 170, bw = 350, bh = 402; const off = dn ? 0 : (1 - Math.min(1, k * 1.4)) * 60;
        px.save(); px.beginPath(); px.rect(bx, by, bw, bh); px.clip(); const wk = dn ? Math.min(1, k * 2.2) : 0;
        px.drawImage(phC, bx - 30 + off, by - 20 + off * 0.5, bw + 60, bh + 50); if (wk > 0) { px.globalAlpha = wk; px.drawImage(phW, bx - 30, by - 20, bw + 60, bh + 50); px.globalAlpha = 1; } px.restore();
        px.strokeStyle = '#0b8f68'; px.lineWidth = 6; px.strokeRect(bx, by, bw, bh);
        if (!dn) { px.save(); px.setLineDash([12, 10]); px.strokeStyle = 'rgba(255,255,255,0.9)'; px.lineWidth = 4; px.beginPath(); px.ellipse(PW / 2, by + bh * 0.42, bw * 0.25, bh * 0.27, 0, 0, 7); px.stroke(); px.restore(); px.font = '64px sans-serif'; px.textAlign = 'center'; px.fillText('👆', PW / 2 + 60 + off, by + bh * 0.75 + off * 0.3); pt('200 × 230 px', PW / 2, 620, 30, '#0b8f68', 800, 'center'); }
        else { const kb = k < 0.6 ? 4096 - (4096 - 29) * (k / 0.6) ** 0.5 : 29; const ok = k >= 0.6; pt(ok ? '29.0 KB' : (kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb.toFixed(0) + ' KB'), PW / 2, 640, 64, ok ? '#0b8f68' : '#e5484d', 800, 'center');
          if (ok) { ['✓ 200 × 230 px exactly', '✓ Inside 20–50 KB', '✓ JPG, white background'].forEach((s, i) => pt(s, 70, 720 + i * 50, 27, '#10261d', 700)); pr2(36, 890, PW - 72, 96, 48, '#0b8f68'); pt('⬇ Download photo.jpg', PW / 2, 938, 30, '#fff', 800, 'center'); } } }
      pTex.needsUpdate = true; };

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'worried', ask: 'neutral', use1: 'neutral', wow: 'shock' };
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

      // (1) form train during the big number
      const inTr = t >= C.num - 0.2 && t < C.ask; trk.visible = inTr;
      if (inTr) { for (let i = 0; i < NF; i++) { const z = ((i * 0.55 + (t - C.num) * 3.2) % (NF * 0.55)); const zz = 3 - z * 0.9 + 1.5; const q = ez(cl((t - C.num - i * 0.012) / 0.4));
          dummy.position.set(Math.sin(i * 1.7) * 0.05, 0.3 + (1 - q) * 1.5, zz - 0.0); dummy.rotation.set(0, 0, Math.sin(t * 3 + i) * 0.04); dummy.scale.setScalar(q < 0.01 || zz > 3.2 ? 0.0001 : 1); dummy.updateMatrix(); formI.setMatrixAt(i, dummy.matrix); }
        formI.instanceMatrix.needsUpdate = true; }
      // (2) build: tiles fly in during b1 and click into place; the screen takes over at b2
      const b1m = B('b1') + 0.2, b1e = E('b1');
      const inBuild = t >= C.b1 && t < C.use1 + 0.01 || (t >= C.use1 && t < C.cta);
      phG.visible = inBuild || (t >= C.safe && t < C.cta);
      const tilesOn = t >= C.b1 && t < C.b2 + 0.5; tileI.visible = tilesOn;
      if (tilesOn) { for (let i = 0; i < NT; i++) { const f = tl[i], t0 = b1m + f.d * (b1e - b1m - 0.7), q = ez(cl((t - t0) / 0.6)), fade = cl((t - C.b2) / 0.4);
          dummy.position.set(lerp(f.fx, f.tx, q), lerp(f.fy, f.ty, q), lerp(f.fz, -0.32, q) + fade * 0.0); dummy.rotation.set((1 - q) * f.rx, (1 - q) * f.ry, 0); dummy.scale.setScalar(Math.max(0.0001, (q < 0.01 ? 0.0001 : 1) * (1 - fade))); dummy.updateMatrix(); tileI.setMatrixAt(i, dummy.matrix); }
        tileI.instanceMatrix.needsUpdate = true; }
      scr.material.opacity = t < C.b2 ? 0.0 + cl((t - b1e + 0.6) / 0.6) : 1;
      if (t < C.b2) drawPh('code', pr(t, b1e - 0.6, C.b2 + 0.3));
      else if (t < C.live) drawPh('feat', pr(t, C.b2 + 0.1, E('b2') - 0.3));
      else if (t < C.use1) drawPh('live', 1);
      else if (t < C.use2) drawPh('preset', pr(t, C.use1 + 0.2, E('use1')));
      else if (t < E('use2') - 0.5) drawPh('fit', pr(t, C.use2 + 0.1, E('use2') - 0.6));
      else drawPh('done', pr(t, E('use2') - 0.5, E('use2') + 0.9));
      phG.rotation.y = Math.sin(t * 0.7) * 0.06; phG.position.y = 1.12 + Math.sin(t * 1.4) * 0.015;
      const inFeat = t >= C.b2 && t < C.live + 0.2; featG.visible = inFeat;
      if (inFeat) { const k1 = eb(pr(t, C.b2 + 0.3, C.b2 + 0.7)), k2 = eb(pr(t, C.b2 + 1.2, C.b2 + 1.6)), k3 = eb(pr(t, C.b2 + 2.4, C.b2 + 2.8));
        crop.scale.setScalar(Math.max(0.001, k1)); crop.rotation.z = Math.sin(t * 2) * 0.1; roller.scale.setScalar(Math.max(0.001, k2)); roller.position.y = 1.4 + Math.sin(t * 3) * 0.15; rl.rotation.x = t * 6;
        dial.scale.setScalar(Math.max(0.001, k3)); needle.rotation.z = -Math.sin(t * 2.5) * 1.1; }
      // (3) lock
      const inLock = t >= C.safe && t < C.cta; lockG.visible = inLock;
      if (inLock) { const k = eo(pr(t, C.safe + 0.1, C.safe + 0.7)); lockG.position.y = lerp(3.4, 2.45, k); const sh2 = eb(pr(t, C.safe + 0.9, C.safe + 1.2)); shackle.position.y = 0.25 + (1 - sh2) * 0.14; lockG.rotation.y = Math.sin(t) * 0.15; }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      train: [P([NX + 1.6, 1.4, 4.4], [NX - 0.6, 0.6, -2.5], 46), P([NX + 1.3, 1.2, 3.9], [NX - 0.8, 0.5, -3.0], 46)],
      build: [P([NX + 0.5, 1.5, 3.6], [NX, 1.2, -0.4], 44), P([NX + 0.2, 1.35, 3.1], [NX, 1.15, -0.4], 44)],
      phone: [P([NX + 0.08, 1.38, 2.75], [NX, 1.36, -0.4], 40), P([NX + 0.03, 1.36, 2.5], [NX, 1.34, -0.4], 40)],
      lock: [P([NX + 0.3, 1.7, 3.9], [NX, 1.55, -0.4], 46), P([NX + 0.15, 1.65, 3.5], [NX, 1.55, -0.4], 46)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'train'], [C.ask, 'mad'], [C.b1, 'robo'], [B('b1') + 0.9, 'build'], [C.live, 'phone'], [C.use1, 'mad'], [B('use1') + 1.2, 'phone'], [B('wow') + 0.9, 'mad'], [C.safe, 'lock'], [C.cta, 'cta']];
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

      if (t < C.num) { chip('Day 1', 540, 150, 34, '#0b8f68', '#fff', fin(t, 0.3, 0.3), pop(t, 0.3, 0.35)); label(t, 0.5, C.num, '❌ Rejected: photo size wrong', 'rgba(150,30,40,0.92)', '#fff', 240); }
      if (t >= B('num') + 0.1 && t < C.ask) { chip('🚆 About 4.5 crore candidates', 540, 230, 42, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('sat railway exams in 2024 + 2025', 540, 320, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: Ministry of Railways via PIB · 29 Jul 2026', 540, 395, 24, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.b1 + 0.2, C.b2, '🛠️ Claude is building it…', '#0b8f68', '#fff', 150);
      label(t, C.b2 + 0.1, C.live, '✂️ crop · ⬜ white bg · 🎯 exact KB', DARK, '#ffd34a', 150);
      if (t >= C.live && t < C.use1) stamp('LIVE · FREE', 540, 140, 60, '#2fd39a', C.live + 0.15, t, -0.06, 'rgba(10,14,40,0.95)');
      label(t, B('use1') + 1.2, C.use2, '🏦 Bank form: 200×230 px · 20–50 KB', DARK, '#ffd34a', 130);
      label(t, C.use2 + 0.1, E('use2') - 0.5, '👆 Preset → photo → drag to fit', DARK, '#fff', 130);
      label(t, E('use2') - 0.5, C.wow + 0.2, '🎯 finding the right quality…', DARK, '#7fe0c0', 130);
      if (t >= C.wow + 0.2 && t < C.safe) stamp('✓ 200×230 · 29 KB', 540, 260, 52, '#7fe0c0', C.wow + 0.2, t, -0.06, 'rgba(10,14,40,0.95)');
      label(t, C.safe + 0.1, C.cta, '🔒 Photo never leaves your phone', DARK, '#7fe0c0', 140);
      endCard(t, '📸 Exact size photo, free', 'Comment SIZE → I DM you the link', '📤 Send to a friend filling forms');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.b1, C.live, C.use1, C.safe, C.cta];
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

    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.3 + i * 0.4, 0.15]);
    sfx.push(['boing', C.ask, 0.2], ['whoosh', C.b1, 0.25]); for (let i = 0; i < 8; i++) sfx.push(['pop', B('b1') + 0.9 + i * 0.25, 0.12]);
    sfx.push(['pop', C.b2 + 0.3, 0.25], ['pop', C.b2 + 1.2, 0.25], ['pop', C.b2 + 2.4, 0.25], ['chime', C.live + 0.15, 0.4], ['whoosh', C.use1, 0.25], ['pop', B('use1') + 1.6, 0.25], ['whoosh', C.use2, 0.25]);
    sfx.push(['chime', E('use2') + 0.1, 0.35], ['chime', C.wow + 0.2, 0.35], ['whoosh', C.safe, 0.3], ['bass', C.safe + 1.0, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
