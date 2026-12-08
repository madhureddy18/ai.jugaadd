/* @maddiee.makess series B — Sanchar Saathi CEIR: block a lost/stolen phone on every network. Rooftop-at-dusk set; network control-room explainer. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x16202c, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(135);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Rooftop terrace at dusk: parapet, black water tank, clothesline, string lights, tulsi pot, city behind
    const skyT = K.canvasTex(64, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#123a52'); g.addColorStop(0.32, '#2f7f8f'); g.addColorStop(0.47, '#f08a6a'); g.addColorStop(0.53, '#ffc58a'); g.addColorStop(0.6, '#3a2a3a'); g.addColorStop(1, '#1a1420'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(15, 32, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); S.add(sky);
    const tileT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#a8968a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(60,40,30,${Math.random() * 0.08})`; x.fillRect(Math.random() * w, Math.random() * h, 3, 3); } x.strokeStyle = 'rgba(70,50,40,0.35)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    tileT.wrapS = tileT.wrapT = THREE.RepeatWrapping; tileT.repeat.set(6, 5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: tileT, roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const parM = SM(0xe0a27c, 0.85), capM = SM(0xf3e6d6, 0.7);
    rbox(7, 0.95, 0.18, parM, 0.3, 0.475, -1.78, 0.02); rbox(7, 0.06, 0.26, capM, 0.3, 0.98, -1.78, 0.02);
    rbox(0.18, 0.95, 4, parM, -1.75, 0.475, 0.2, 0.02); rbox(0.26, 0.06, 4, capM, -1.75, 0.98, 0.2, 0.02);
    // city skyline behind the parapet, lit windows
    const winT = K.canvasTex(64, 128, (x, w, h) => { x.fillStyle = '#20303f'; x.fillRect(0, 0, w, h); for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) { x.fillStyle = Math.random() < 0.45 ? '#ffd08a' : '#2a3e52'; x.fillRect(6 + c * 14, 6 + r * 10, 8, 6); } });
    const winM = new THREE.MeshStandardMaterial({ map: winT, emissive: 0xffffff, emissiveMap: winT, emissiveIntensity: 0.55, roughness: 0.9 });
    for (let i = 0; i < 16; i++) { const bw = 0.7 + rng() * 0.9, bh = 1.2 + rng() * 3.2; const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.8), winM); b.position.set(-5 + i * 0.75 + rng() * 0.3, bh / 2 - 0.6, -5.5 - rng() * 3); S.add(b); }
    // black water tank on a stand (right)
    const tankM = SM(0x1d1f24, 0.55); rbox(0.8, 0.5, 0.8, SM(0x8a7a6e, 0.8), 1.55, 0.25, -1.35, 0.02);
    const tank = cyl(0.36, 0.38, 0.9, tankM, 1.55, 0.95, -1.35, 28); for (let i = 0; i < 4; i++) cyl(0.385, 0.385, 0.03, SM(0x2a2c33, 0.5), 1.55, 0.6 + i * 0.22, -1.35, 28); cyl(0.12, 0.12, 0.08, tankM, 1.55, 1.44, -1.35, 16);
    // blue drum the bot hovers over
    const drumM = SM(0x2a6fd6, 0.45); cyl(0.2, 0.2, RY, drumM, 0.4, RY / 2, -0.8, 28); [0.2, 0.45, 0.7].forEach(y => cyl(0.205, 0.205, 0.025, SM(0x1f58b0, 0.45), 0.4, y, -0.8, 28)); cyl(0.17, 0.17, 0.01, SM(0x1f58b0, 0.5), 0.4, RY + 0.002, -0.8, 28);
    // white plastic chair for Maddie
    const plM = SM(0xf2f2ee, 0.35);
    rbox(0.5, 0.05, 0.48, plM, -0.2, 0.5, -0.95, 0.03); rbox(0.5, 0.55, 0.05, plM, -0.2, 0.8, -1.2, 0.04); [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].forEach(([dx, dz]) => { const l = cyl(0.025, 0.03, 0.5, plM, -0.2 + dx, 0.25, -0.95 + dz, 8); l.rotation.z = dx * 0.25; });
    // tulsi pot (left)
    cyl(0.2, 0.15, 0.35, SM(0xb5502e, 0.8), -1.15, 0.175, -1.35, 20); const potTop = cyl(0.21, 0.21, 0.04, SM(0xc96a40, 0.8), -1.15, 0.36, -1.35, 20);
    for (let i = 0; i < 26; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), SM(0x3f8a3a, 0.7)); lf.scale.set(1, 0.5, 1.6); lf.position.set(-1.15 + (rng() - 0.5) * 0.3, 0.45 + rng() * 0.4, -1.35 + (rng() - 0.5) * 0.3); lf.rotation.set(rng() * 3, rng() * 3, 0); S.add(lf); }
    // clothesline with three cloths
    const rope = cyl(0.006, 0.006, 3.4, SM(0xdddddd, 0.6), 0.1, 2.0, -1.55, 6); rope.rotation.z = Math.PI / 2;
    const cloths = [[-1.25, 0xe8505b, 0.42], [0.95, 0xf5c242, 0.36], [1.3, 0x2fbfa8, 0.5]].map(([x, c, hh]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.32, hh, 4, 6), SM(c, 0.85, { side: THREE.DoubleSide })); m.position.set(x, 2.0 - hh / 2, -1.55); m.castShadow = true; S.add(m); return m; });
    // string lights
    const bulbs = []; for (let i = 0; i < 22; i++) { const u = i / 21, x = -1.7 + u * 3.6, y = 2.35 - Math.sin(u * Math.PI) * 0.25; const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), BM([0xffd27a, 0xff8a6a, 0x9ff0e0][i % 3])); b.position.set(x, y, -1.65); S.add(b); bulbs.push(b); }
    const strL = new THREE.PointLight(0xffc27a, 1.4, 3.2, 1.4); strL.position.set(0, 2.1, -1.3); S.add(strL);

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

    const hemi = new THREE.HemisphereLight(0x8fd8d0, 0x4a3028, 0.7); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffb27a, 1.25); key.position.set(2.2, 2.2, 1.6); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xe8fff8, 0.55); front.position.set(-0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0xff7a6a, 0.7); rimC.position.set(-2.2, 1.8, -2.6); S.add(rimC);

    // ================= EXPLAINER WORLD =================

    // ===== the network control room (x = NX): wall of blocked phones, complaint + SIM, the big phone, towers =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04101c'); g.addColorStop(0.5, '#0b2a3a'); g.addColorStop(1, '#020810'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const gridT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#071a24'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(60,220,200,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } });
    gridT.wrapS = gridT.wrapT = THREE.RepeatWrapping; gridT.repeat.set(5, 5);
    const gFloor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.MeshStandardMaterial({ map: gridT, roughness: 0.6, emissive: 0xffffff, emissiveMap: gridT, emissiveIntensity: 0.25 })); gFloor.rotation.x = -Math.PI / 2; W.add(gFloor);
    // (1) wall of phones: 11 x 14, they go red (blocked), about 1 in 5 then go green (back to owners)
    const COLS = 11, ROWS = 14, NPH = COLS * ROWS;
    const wallG = new THREE.Group(); W.add(wallG);
    const phI = new THREE.InstancedMesh(new RB(0.085, 0.15, 0.016, 2, 0.012), new THREE.MeshStandardMaterial({ roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.0 }), NPH); wallG.add(phI);
    const scrI = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.072, 0.13), new THREE.MeshBasicMaterial({ toneMapped: false }), NPH); wallG.add(scrI);
    const ord = [...Array(NPH).keys()].map(i => [i, rng()]).sort((a, b) => a[1] - b[1]).map(a => a[0]); const rank = []; ord.forEach((i, r) => rank[i] = r);
    const back = [...Array(NPH).keys()].map(() => rng() < 0.2);
    const cOff = new THREE.Color(0x24384f), cRed = new THREE.Color(0xff3b4a), cGrn = new THREE.Color(0x2fe08a), cBody = new THREE.Color(0x1a1d24);
    for (let i = 0; i < NPH; i++) { const c = i % COLS, r = Math.floor(i / COLS); dummy.position.set((c - (COLS - 1) / 2) * 0.12, 0.14 + r * 0.168, -1); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); phI.setMatrixAt(i, dummy.matrix); phI.setColorAt(i, cBody); dummy.position.z += 0.0085; dummy.updateMatrix(); scrI.setMatrixAt(i, dummy.matrix); scrI.setColorAt(i, cOff); }
    // (2) the police complaint + the new SIM
    const propsG = new THREE.Group(); W.add(propsG);
    const firT = K.canvasTex(360, 480, (x, w, h) => { x.fillStyle = '#f7f3e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b3a6b'; x.fillRect(0, 0, w, 70); x.fillStyle = '#fff'; x.font = '800 30px sans-serif'; x.textAlign = 'center'; x.fillText('POLICE COMPLAINT', w / 2, 46);
      x.fillStyle = '#222'; x.textAlign = 'left'; x.font = '700 24px sans-serif'; x.fillText('Lost / stolen mobile', 28, 120); x.font = '500 20px sans-serif'; ['Complaint no.  ____________', 'Date  __ / __ / ____', 'Phone model  __________', 'IMEI  _______________'].forEach((s, i) => x.fillText(s, 28, 175 + i * 52));
      x.strokeStyle = '#c0392b'; x.lineWidth = 6; x.beginPath(); x.arc(270, 410, 46, 0, 7); x.stroke(); x.fillStyle = '#c0392b'; x.font = '800 18px sans-serif'; x.textAlign = 'center'; x.fillText('FILED', 270, 416); });
    const fir = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.72), new THREE.MeshStandardMaterial({ map: firT, color: 0xcfcac0, roughness: 1, side: THREE.DoubleSide })); fir.castShadow = true; propsG.add(fir);
    const simT = K.canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#ff7a3d'; x.fillRect(0, 0, w, h); x.fillStyle = '#e6b84a'; x.beginPath(); x.roundRect(30, 45, 80, 64, 10); x.fill(); x.strokeStyle = '#9a7420'; x.lineWidth = 3; x.strokeRect(50, 45, 40, 64); x.beginPath(); x.moveTo(30, 77); x.lineTo(110, 77); x.stroke(); x.fillStyle = '#fff'; x.font = '800 30px sans-serif'; x.fillText('NEW SIM', 125, 70); x.font = '600 20px sans-serif'; x.fillText('same number', 125, 104); });
    const sim = new THREE.Mesh(new RB(0.3, 0.19, 0.012, 2, 0.02), [SM(0xff7a3d, 0.5), SM(0xff7a3d, 0.5), SM(0xff7a3d, 0.5), SM(0xff7a3d, 0.5), new THREE.MeshStandardMaterial({ map: simT, roughness: 0.5 }), SM(0xff7a3d, 0.5)]); propsG.add(sim);
    sim.geometry.clearGroups && 0;
    const simMat = new THREE.MeshStandardMaterial({ map: simT, roughness: 0.5 }); sim.material = simMat;
    // (3) the big phone, its screen redrawn per step
    const bigG = new THREE.Group(); bigG.position.set(0, 1.2, -0.5); W.add(bigG);
    rbox(0.52, 1.02, 0.05, SM(0x15171d, 0.3, { metalness: 0.4 }), 0, 0, 0, 0.06, bigG);
    const SW = 360, SH = 720, sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d'); const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 0.94), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false })); scr.position.z = 0.0255; bigG.add(scr);
    const bigL = new THREE.PointLight(0x8fe8ff, 1.5, 2.5, 1.5); bigL.position.set(0, 0, 0.6); bigG.add(bigL);
    const rRect = (x, y, w, hh, r, f) => { sx.fillStyle = f; sx.beginPath(); sx.roundRect(x, y, w, hh, r); sx.fill(); };
    const st = (s, x, y, size, col, w = 700, al = 'left') => { sx.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; sx.fillStyle = col; sx.textAlign = al; sx.textBaseline = 'middle'; sx.fillText(s, x, y); };
    let scrState = '';
    const drawScr = (state, k) => { const key = state + Math.round(k * 20); if (key === scrState) return; scrState = key;
      sx.fillStyle = '#eef3f8'; sx.fillRect(0, 0, SW, SH); rRect(0, 0, SW, 92, 0, '#123a6b'); st('Sanchar Saathi', 24, 40, 28, '#fff', 800); st('sancharsaathi.gov.in · CEIR', 24, 72, 16, '#a9c6ee', 600);
      if (state === 'form') {
        rRect(20, 118, 320, 64, 14, '#d92f3a'); st('Block Stolen/Lost Mobile', 180, 150, 22, '#fff', 800, 'center');
        if (k > 0.15) { sx.strokeStyle = '#ffd34a'; sx.lineWidth = 5; sx.beginPath(); sx.roundRect(14, 112, 332, 76, 18); sx.stroke(); }
        const f = [['Mobile number', '98••••••21'], ['IMEI (from the box)', '86••••••••••42'], ['Police complaint no.', '0427/2026'], ['ID proof', 'uploaded ✓']];
        f.forEach(([lab, val], i) => { const y = 214 + i * 86; st(lab, 24, y, 17, '#4a5a70', 700); rRect(20, y + 14, 320, 46, 10, '#fff'); sx.strokeStyle = i === 1 && k > 0.4 ? '#d92f3a' : '#c8d3e0'; sx.lineWidth = i === 1 && k > 0.4 ? 4 : 2; sx.beginPath(); sx.roundRect(20, y + 14, 320, 46, 10); sx.stroke(); const show = k > 0.3 + i * 0.12; if (show) st(val, 34, y + 38, 20, '#14213d', 600); });
        rRect(20, 570, 320, 60, 14, k > 0.85 ? '#0b8f68' : '#7a8aa0'); st(k > 0.85 ? 'OTP ✓  Submitted' : 'Get OTP', 180, 600, 22, '#fff', 800, 'center');
      } else if (state === 'blocked') {
        rRect(20, 130, 320, 300, 24, '#ffe8ea'); sx.strokeStyle = '#d92f3a'; sx.lineWidth = 12; sx.beginPath(); sx.arc(180, 250, 70, 0, 7); sx.stroke(); sx.beginPath(); sx.moveTo(131, 299); sx.lineTo(229, 201); sx.stroke();
        st('BLOCKED', 180, 370, 40, '#d92f3a', 900, 'center'); st('on every network in India', 180, 405, 17, '#7a2a30', 700, 'center');
        st('Request ID', 24, 480, 18, '#4a5a70', 700); rRect(20, 495, 320, 52, 10, '#fff'); st('1234 5678 9012 3456 78', 34, 521, 20, '#14213d', 700);
      } else {
        st('Request ID (18 digits)', 24, 140, 18, '#4a5a70', 700); rRect(20, 156, 320, 56, 10, '#fff'); sx.strokeStyle = k > 0.1 ? '#ffd34a' : '#c8d3e0'; sx.lineWidth = k > 0.1 ? 5 : 2; sx.beginPath(); sx.roundRect(20, 156, 320, 56, 10); sx.stroke(); st('1234 5678 9012 3456 78', 34, 184, 20, '#14213d', 700);
        st('Mobile number', 24, 250, 18, '#4a5a70', 700); rRect(20, 266, 320, 52, 10, '#fff'); st('98••••••21', 34, 292, 20, '#14213d', 600);
        rRect(20, 350, 320, 64, 14, '#0b8f68'); st('Un-Block Found Mobile', 180, 382, 22, '#fff', 800, 'center');
        if (k > 0.55) { rRect(20, 440, 320, 120, 20, '#e3f6ee'); st('✓', 60, 500, 46, '#0b8f68', 900, 'center'); st('Phone unblocked', 100, 488, 21, '#0b5a43', 800); st('works again', 100, 518, 17, '#3a7a63', 600); }
      }
      sTex.needsUpdate = true; };
    // (4) towers around the phone
    const towG = new THREE.Group(); W.add(towG); const PHW = V(NX, 1.2, -0.5);
    const latM = new THREE.MeshStandardMaterial({ color: 0x9fb3c8, roughness: 0.4, metalness: 0.5, wireframe: true });
    const beams = [-2.5, -2.0, -1.57, -1.14, -0.64].map((a, i) => { const tg = new THREE.Group(); tg.position.set(Math.cos(a) * 0.95, 0, -0.5 + Math.sin(a) * 0.95 - 0.1); towG.add(tg);
      const lat = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.09, 1.7, 4, 6), latM); lat.position.y = 0.85; tg.add(lat);
      [0, 2.1, 4.2].forEach(r => { const p = rbox(0.04, 0.16, 0.02, SM(0xe6ecf2, 0.4), Math.cos(r) * 0.05, 1.62, Math.sin(r) * 0.05, 0.005, tg); p.rotation.y = -r; });
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), BM(0xff5050)); tip.position.y = 1.74; tg.add(tip);
      const bm = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 1).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ color: 0x2fe08a, transparent: true, opacity: 0.85, toneMapped: false })); towG.add(bm);
      const top = V(tg.position.x, 1.6, tg.position.z); bm.position.copy(top); const tw = V(NX + top.x, top.y, top.z); bm.lookAt(PHW.x - NX + NX, PHW.y, PHW.z); bm.scale.z = tw.distanceTo(PHW);
      return bm; });
    // fix beam orientation in world space (group is offset by NX)
    beams.forEach(bm => { const wp = V(NX + bm.position.x, bm.position.y, bm.position.z); const m = new THREE.Matrix4().lookAt(wp, PHW, V(0, 1, 0)); bm.quaternion.setFromRotationMatrix(m); bm.rotateY(Math.PI); });
    const simIn = new THREE.Mesh(new RB(0.12, 0.08, 0.008, 2, 0.01), simMat); towG.add(simIn);
    const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffd34a, transparent: true, toneMapped: false })); r.position.set(0, 1.2, -0.5); towG.add(r); return r; });
    const wKey = new THREE.SpotLight(0xffffff, 7, 9, 0.55, 0.5, 1.2); wKey.position.set(NX + 0.9, 3.4, 2.6); wKey.target.position.set(NX, 1.1, -0.5); S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0x2fbfa8, 2.5, 7, 1.3); wFill.position.set(NX - 2, 1.6, 1); S.add(wFill);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'worried', how: 'shock', back: 'neutral', nobody: 'shock' };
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

      bulbs.forEach((b, i) => b.material.color.setHex([0xffd27a, 0xff8a6a, 0x9ff0e0][i % 3]).multiplyScalar(0.75 + 0.25 * Math.sin(t * 3 + i)));
      cloths.forEach((c, i) => c.rotation.y = Math.sin(t * 1.3 + i) * 0.12);
      // (1) the wall
      const inWall = t >= C.num - 0.2 && t < C.how + 0.2; wallG.visible = inWall;
      if (inWall) { const d0 = B('num') + 0.2, d1 = B('num') + (E('num') - B('num')) * 0.5, g0 = d1 + 0.2, g1 = E('num');
        const qr = cl((t - d0) / (d1 - d0)), qg = cl((t - g0) / (g1 - g0));
        for (let i = 0; i < NPH; i++) { const red = rank[i] / NPH < qr; const grn = back[i] && rank[i] / NPH < qg * 1.0 && red; scrI.setColorAt(i, grn ? cGrn : red ? cRed : cOff); }
        scrI.instanceColor.needsUpdate = true; }
      // (2) complaint + SIM
      const inProps = t >= C.s1 && t < C.s2; propsG.visible = inProps;
      if (inProps) { const a = eb(pr(t, C.s1 + 0.3, C.s1 + 0.8)), b2 = eb(pr(t, B('s1') + (E('s1') - B('s1')) * 0.6, B('s1') + (E('s1') - B('s1')) * 0.6 + 0.5));
        fir.position.set(-0.08, 1.32, -0.3); fir.rotation.set(0, 0.25 + Math.sin(t * 0.8) * 0.06, -0.06); fir.scale.setScalar(Math.max(0.001, a));
        sim.position.set(0.13, 0.9, 0.08); sim.rotation.set(-0.2, -0.35 + Math.sin(t * 1.1) * 0.1, 0.12); sim.scale.setScalar(Math.max(0.001, b2)); }
      // (3) big phone + (4) towers
      const inPh = (t >= C.s2 && t < C.back) || (t >= C.s3 && t < C.nobody); bigG.visible = inPh;
      if (t < C.dead) drawScr('form', pr(t, C.s2 + 0.2, E('s2') - 0.2)); else if (t < C.back) drawScr('blocked', 0); else drawScr('unblock', pr(t, C.s3 + 0.2, E('s3') - 0.3));
      bigG.rotation.y = Math.sin(t * 0.7) * 0.05; bigG.position.y = 1.2 + Math.sin(t * 1.2) * 0.01;
      const inTow = t >= C.dead && t < C.back; towG.visible = inTow;
      if (inTow) { const tA = B('dead') + (E('dead') - B('dead')) * 0.55;
        beams.forEach((bm, i) => { const red = t >= C.dead + 0.4 + i * 0.22; bm.material.color.setHex(red ? 0xff3b4a : 0x2fe08a); bm.material.opacity = red ? 0.35 + 0.15 * Math.sin(t * 9 + i) : 0.85; });
        const q = ez(pr(t, tA - 0.6, tA)); simIn.position.set(lerp(0.6, 0, q), lerp(1.9, 1.2, q), -0.45); simIn.rotation.set(0, 0, q * 3); simIn.visible = t < tA + 0.05;
        rings.forEach((r, i) => { const p = ((t - tA) * 0.8 + i / 3) % 1; const on = t >= tA; r.scale.setScalar(on ? 0.4 + p * 3.2 : 0.001); r.material.opacity = on ? (1 - p) * 0.9 : 0; }); }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      wall: [P([NX, 1.3, 3.0], [NX, 1.28, -1], 44), P([NX, 1.28, 2.6], [NX, 1.28, -1], 44)],
      props: [P([NX + 0.15, 1.2, 1.9], [NX, 1.15, -0.2], 40), P([NX + 0.05, 1.18, 1.65], [NX, 1.15, -0.2], 40)],
      phone: [P([NX + 0.08, 1.27, 1.65], [NX, 1.27, -0.5], 40), P([NX + 0.02, 1.27, 1.5], [NX, 1.27, -0.5], 40)],
      towers: [P([NX + 0.3, 2.0, 2.9], [NX, 1.0, -0.6], 46), P([NX + 0.1, 1.85, 2.6], [NX, 1.0, -0.6], 46)],

    };
    const PLAN = [[0, 'two'], [1.7, 'mad'], [C.num, 'wall'], [C.how, 'mad'], [C.s1, 'robo'], [C.s1 + 1.7, 'props'], [C.s2, 'phone'], [C.dead, 'towers'], [C.back, 'two'], [C.s3, 'phone'], [C.nobody, 'mad'], [C.cta, 'cta']];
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

      label(t, 0.35, C.num, "📵 Dad's phone: stolen", 'rgba(150,30,40,0.92)');
      if (t >= B('num') + 0.2 && t < C.how) { chip('🔒 50,48,516 phones blocked', 540, 230, 40, DARK, '#ff8a8a', fin(t, B('num') + 0.2, 0.3), pop(t, B('num') + 0.2, 0.35));
        const g0 = B('num') + (E('num') - B('num')) * 0.5; if (t >= g0) chip('✅ 10,25,928 back to owners', 540, 322, 40, DARK, '#7ff0b0', fin(t, g0, 0.3), pop(t, g0, 0.35));
        chip('Source: DoT via PIB · 29 Apr 2026', 540, 400, 24, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.6, 0.3), 1, 600); }
      label(t, C.s1 + 0.2, C.s2, '🇮🇳 sancharsaathi.gov.in · free', '#123a6b');
      if (t >= C.s1 + 1.7 && t < C.s2) chip('1️⃣ Police complaint + new SIM', 540, 320, 38, DARK, '#ffd34a', fin(t, C.s1 + 1.7, 0.3), pop(t, C.s1 + 1.7, 0.35));
      label(t, C.s2 + 0.1, C.dead, '2️⃣ Block lost phone → IMEI', DARK, '#ffd34a', 200);
      if (t >= C.dead + 1.4 && t < C.back) stamp('BLOCKED ON EVERY NETWORK', 540, 250, 40, '#ff5a64', C.dead + 1.4, t, -0.05, 'rgba(10,14,40,0.95)');
      { const tA = B('dead') + (E('dead') - B('dead')) * 0.55; if (t >= tA && t < C.back) stamp('📍 TRACED', 540, 360, 44, '#ffd34a', tA, t, 0.05, 'rgba(10,14,40,0.95)'); }
      label(t, C.s3 + 0.1, C.nobody, '3️⃣ Save the Request ID → unblock', DARK, '#7ff0b0', 200);
      endCard(t, '📵 Lost phone? Block it free', 'sancharsaathi.gov.in · Comment BLOCK', '📤 Send to someone who lost a phone');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.s1, C.s2, C.dead, C.s3, C.cta];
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

    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.3 + i * 0.35, 0.18]);
    sfx.push(['boing', C.how, 0.2], ['whoosh', C.s1, 0.25], ['pop', C.s1 + 2.0, 0.25], ['pop', B('s1') + (E('s1') - B('s1')) * 0.6, 0.25], ['whoosh', C.s2, 0.3], ['chime', E('s2') - 0.4, 0.3]);
    sfx.push(['whoosh', C.dead, 0.3], ['bass', C.dead + 1.4, 0.35], ['chime', B('dead') + (E('dead') - B('dead')) * 0.55, 0.35], ['whoosh', C.s3, 0.3], ['chime', E('s3') - 0.4, 0.3], ['boing', C.nobody, 0.2], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
