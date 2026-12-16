/* @maddiee.makess series A Day 3 — Claude builds No-Cost EMI Truth (paisamap.online/emi-truth/). Electronics showroom; fine-print world. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x10141c, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(239);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Electronics showroom at evening: glossy white floor, electric-blue back wall with a row of glowing TVs, red/yellow "NO COST EMI*" hanging danglers,
    // phone display table, a fridge + washing machine row, a card-machine on a white podium under the bot, a white showroom stool for Maddie, price tags everywhere
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#eef1f5'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,130,150,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.18, metalness: 0.05 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0d3fbf'); g.addColorStop(1, '#1a5ae8'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(0, h * 0.82, w, h * 0.18); x.fillStyle = '#ffd400'; x.fillRect(0, h * 0.815, w, 4); });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.6 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.7 })); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // TV wall: 6 screens with colourful "nature" gradients
    const tvCols = [['#ff7a59', '#ffd36a'], ['#2fd39a', '#1a7fe8'], ['#b04aff', '#ff6ab0'], ['#ffd36a', '#2fd39a'], ['#1a7fe8', '#7af0ff'], ['#ff4a6a', '#ffb06a']];
    tvCols.forEach(([a, b], i) => { const c = i % 3, r = (i / 3) | 0; const T = K.canvasTex(160, 90, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.arc(w * 0.7, h * 0.35, 14, 0, 7); x.fill(); });
      rbox(0.78, 0.46, 0.04, SM(0x111318, 0.3), -0.95 + c * 0.86, 2.0 + r * 0.56, -1.92, 0.01); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.42), new THREE.MeshBasicMaterial({ map: T, toneMapped: false })); sc.position.set(-0.95 + c * 0.86, 2.0 + r * 0.56, -1.895); S.add(sc); });
    // hanging NO COST EMI* danglers
    const dT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#e8242c'; x.beginPath(); x.arc(w / 2, h / 2, 124, 0, 7); x.fill(); x.fillStyle = '#ffd400'; x.beginPath(); x.arc(w / 2, h / 2, 108, 0, 7); x.fill(); x.fillStyle = '#e8242c'; x.font = '900 48px sans-serif'; x.textAlign = 'center'; x.fillText('NO COST', w / 2, 112); x.font = '900 66px sans-serif'; x.fillText('EMI*', w / 2, 176); });
    const dangs = []; [[-1.2, 2.95, -1.2], [0.15, 3.05, -1.0], [1.35, 2.9, -1.3], [-0.55, 3.15, -0.2]].forEach(([dx, dy, dz]) => { cyl(0.003, 0.003, 0.6, SM(0x888888, 0.5), dx, dy + 0.42, dz, 4); const d = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), new THREE.MeshStandardMaterial({ map: dT, side: THREE.DoubleSide, roughness: 0.6 })); d.position.set(dx, dy, dz); S.add(d); dangs.push(d); });
    // fridge + washing machine row (right)
    rbox(0.62, 1.75, 0.6, SM(0xd8dde4, 0.25, { metalness: 0.5 }), 1.5, 0.875, -1.5, 0.04); rbox(0.03, 0.5, 0.03, SM(0x888c94, 0.3, { metalness: 0.8 }), 1.24, 1.2, -1.19, 0.01);
    rbox(0.6, 0.85, 0.6, SM(0xf6f7f9, 0.3), 0.85, 0.425, -1.55, 0.04); const door = cyl(0.2, 0.2, 0.03, SM(0x6a8aa8, 0.1, { metalness: 0.4 }), 0.85, 0.42, -1.24, 32); door.rotation.x = Math.PI / 2;
    const tagT = K.canvasTex(128, 80, (x, w, h) => { x.fillStyle = '#ffd400'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8242c'; x.font = '900 30px sans-serif'; x.textAlign = 'center'; x.fillText('0% EMI', w / 2, 34); x.fillStyle = '#111'; x.font = '700 18px sans-serif'; x.fillText('*T&C apply', w / 2, 62); });
    [[1.5, 1.4, -1.19], [0.85, 0.95, -1.24]].forEach(([tx, ty, tz]) => { const t2 = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.16), new THREE.MeshStandardMaterial({ map: tagT, roughness: 0.6 })); t2.position.set(tx, ty, tz + 0.005); S.add(t2); });
    // phone display table (left back) with demo phones on stands
    rbox(1.0, 0.75, 0.5, SM(0xffffff, 0.3), -1.2, 0.375, -1.5, 0.03);
    for (let i = 0; i < 4; i++) { const p = rbox(0.09, 0.17, 0.012, SM(0x15171c, 0.3), -1.55 + i * 0.23, 0.87, -1.5, 0.012); p.rotation.x = -0.3; const s2 = new THREE.Mesh(new THREE.PlaneGeometry(0.078, 0.15), BM([0x7af0ff, 0xff6ab0, 0xffd36a, 0x2fd39a][i])); s2.position.set(-1.55 + i * 0.23, 0.872, -1.492); s2.rotation.x = -0.3; S.add(s2); }
    // white podium under the bot with a card machine on top
    rbox(0.6, RY - 0.42, 0.45, SM(0xffffff, 0.25), 0.4, (RY - 0.42) / 2, -0.8, 0.03);
    rbox(0.62, 0.02, 0.47, SM(0x1a5ae8, 0.4), 0.4, RY - 0.42, -0.8, 0.005);
    const pos = new THREE.Group(); pos.position.set(0.52, RY - 0.4, -0.68); pos.rotation.set(-0.25, -0.4, 0); S.add(pos);
    rbox(0.09, 0.03, 0.17, SM(0x22262e, 0.4), 0, 0.015, 0, 0.01, pos); const posS = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.05), BM(0x7af0ff)); posS.rotation.x = -Math.PI / 2; posS.position.set(0, 0.031, -0.04); pos.add(posS);
    // white showroom stool for Maddie (seat ~0.52) + a shopping bag
    cyl(0.19, 0.19, 0.05, SM(0xffffff, 0.3), -0.2, 0.5, -0.95, 28); cyl(0.03, 0.03, 0.48, SM(0xc8ccd2, 0.2, { metalness: 0.8 }), -0.2, 0.25, -0.95, 10); cyl(0.17, 0.19, 0.02, SM(0xc8ccd2, 0.2, { metalness: 0.8 }), -0.2, 0.01, -0.95, 24);
    rbox(0.26, 0.3, 0.12, SM(0xe8242c, 0.6), -0.75, 0.15, -0.7, 0.01); const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 16, Math.PI), SM(0xe8242c, 0.6)); hdl.position.set(-0.75, 0.3, -0.7); S.add(hdl);
    // ceiling light panels
    [-0.8, 0.8].forEach(lx => rbox(1.0, 0.03, 0.3, BM(0xf4fbff), lx, 3.4, -0.9, 0.01));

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

    const hemi = new THREE.HemisphereLight(0xffffff, 0x8a96b0, 0.9); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.25); key.position.set(1.4, 3.4, 1.4); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xfff4e8, 0.6); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const tvL = new THREE.PointLight(0x5a8aff, 0.9, 4, 1.5); tvL.position.set(0, 2.2, -1.4); S.add(tvL);
    const redL = new THREE.PointLight(0xff5a6a, 0.5, 3.5, 1.5); redL.position.set(-1.3, 2.6, -0.6); S.add(redL);

    // ================= EXPLAINER WORLD =================

    // ===== the fine-print world (x = NX): deep teal-black dome, hot-pink ring, glossy black disc with gold dots; a mountain of credit cards, a phone built from code tiles, discount tag / GST stamp / fee coin =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04161a'); g.addColorStop(0.5, '#0a3a40'); g.addColorStop(0.56, '#125a5e'); g.addColorStop(1, '#061e22'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const gridT = K.canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#0c1a1d'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,90,170,0.18)'; x.lineWidth = 1; for (let i = 0; i <= 32; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 16); x.lineTo(w, i * 16); x.stroke(); } x.strokeStyle = 'rgba(255,200,80,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), [new THREE.MeshStandardMaterial({ color: 0x0c1a1d, roughness: 0.3 }), new THREE.MeshStandardMaterial({ map: gridT, roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: 0x0c1a1d })]); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), SM(0x061e22, 0.9)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; W.add(ground);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.035, 8, 96), BM(0xff4aa0)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    // (1) a mountain of credit cards raining down (the "₹2 lakh crore a month" beat)
    const NC = 460; const cardG = new THREE.BoxGeometry(0.17, 0.006, 0.107);
    const cardTexs = [['#e8242c', '#ff8a5a'], ['#1a5ae8', '#7af0ff'], ['#111318', '#555a66'], ['#d4a020', '#ffe38a'], ['#7a2ad8', '#ff6ab0'], ['#0b8f68', '#7fe0c0']].map(([a, b]) => K.canvasTex(170, 107, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#e8c860'; x.fillRect(18, 38, 26, 20); x.fillStyle = 'rgba(255,255,255,0.85)'; for (let k = 0; k < 4; k++) x.fillRect(18 + k * 36, 72, 28, 8); }));
    const cardIs = cardTexs.map(tx => { const m = new THREE.InstancedMesh(cardG, [SM(0xdddddd, 0.4), SM(0xdddddd, 0.4), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.3, metalness: 0.2 }), SM(0x222222, 0.4), SM(0xdddddd, 0.4), SM(0xdddddd, 0.4)], Math.ceil(NC / 6)); m.castShadow = true; W.add(m); return m; });
    const cp = []; for (let i = 0; i < NC; i++) { const a = rng() * Math.PI * 2, rr2 = Math.sqrt(rng()); const r = rr2 * 1.35; const hgt = (1 - rr2) * (1 - rr2) * 1.3 + rng() * 0.04; cp.push({ x: Math.cos(a) * r, z: Math.sin(a) * r * 0.85, y: hgt, ry: rng() * 6, rx: (rng() - 0.5) * 0.6, rz: (rng() - 0.5) * 0.6, d: rng(), sx: (rng() - 0.5) * 2 }); }
    // (2) the big phone that the code blocks build
    const phG = new THREE.Group(); phG.position.set(0, 1.12, -0.4); W.add(phG);
    rbox(1.04, 2.04, 0.09, SM(0x1d2a24, 0.3, { metalness: 0.4 }), 0, 0, -0.05, 0.12, phG);
    const PW = 540, PH = 1080, pc = document.createElement('canvas'); pc.width = PW; pc.height = PH; const px = pc.getContext('2d'); const pTex = new THREE.CanvasTexture(pc); pTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.92), new THREE.MeshBasicMaterial({ map: pTex, color: 0xcdd2cf, toneMapped: false, transparent: true })); phG.add(scr);
    const phLt = new THREE.PointLight(0xffc8e6, 1.4, 3, 1.5); phLt.position.set(0, 0, 0.8); phG.add(phLt);
    const codeT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#10261d'; x.fillRect(0, 0, w, h); const cs = ['#2fd39a', '#ffa630', '#7cc4f2', '#ff8a6a', '#e8f4ee']; for (let r = 0; r < 9; r++) { let cx = 14 + (r % 3) * 14; for (let k = 0; k < 3; k++) { const ww = 20 + ((r * 7 + k * 13) % 50); x.fillStyle = cs[(r + k) % 5]; x.fillRect(cx, 18 + r * 26, ww, 11); cx += ww + 10; } } });
    const TX = 6, TY = 12, NT = TX * TY, TS = 0.16;
    const tileI = new THREE.InstancedMesh(new RB(TS * 0.94, TS * 0.94, 0.06, 2, 0.015), new THREE.MeshStandardMaterial({ map: codeT, roughness: 0.4, emissive: 0x2fd39a, emissiveIntensity: 0.08 }), NT); tileI.castShadow = true; W.add(tileI);
    const tl = [...Array(NT).keys()].map(i => { const cx2 = i % TX, cy2 = (i / TX) | 0; const a = rng() * Math.PI * 2, r = 1.6 + rng() * 1.4;
      return { tx: (cx2 - (TX - 1) / 2) * TS, ty: 1.12 + ((TY - 1) / 2 - cy2) * TS, fx: Math.cos(a) * r, fy: 0.3 + rng() * 2.6, fz: Math.sin(a) * r * 0.6 + 0.6, rx: rng() * 6, ry: rng() * 6, d: rng() }; });
    // (3) feature props around the phone (b2): a red discount tag "-₹2,703", a gold GST 18% stamp, a ₹299 fee coin
    const featG = new THREE.Group(); W.add(featG);
    const mkPlate = (w, h, draw) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: K.canvasTex(Math.round(w * 512), Math.round(h * 512), draw), transparent: true, side: THREE.DoubleSide, roughness: 0.5 }));
    const disc1 = new THREE.Group(); disc1.position.set(-0.78, 1.75, 0.5); featG.add(disc1);
    disc1.add(mkPlate(0.56, 0.3, (x, w, h) => { x.fillStyle = '#ffd400'; x.beginPath(); x.moveTo(40, 0); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(40, h); x.lineTo(0, h / 2); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(38, h / 2, 9, 0, 7); x.fill(); x.fillStyle = '#e8242c'; x.font = '900 46px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('-₹2,703', 160, h / 2 - 12); x.fillStyle = '#111'; x.font = '700 20px sans-serif'; x.fillText('shop discount', 160, h / 2 + 30); }));
    const stampG = new THREE.Group(); stampG.position.set(0.8, 1.55, 0.55); featG.add(stampG);
    const st = cyl(0.17, 0.17, 0.05, SM(0xb8861a, 0.5, { metalness: 0.35 }), 0, 0, 0, 36, stampG); st.rotation.x = Math.PI / 2;
    const stF = mkPlate(0.3, 0.3, (x, w, h) => { x.fillStyle = '#7a1018'; x.font = '900 40px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GST', w / 2, h / 2 - 22); x.font = '900 50px sans-serif'; x.fillText('18%', w / 2, h / 2 + 26); }); stF.position.z = 0.027; stampG.add(stF);
    const feeG = new THREE.Group(); feeG.position.set(-0.8, 0.6, 0.55); featG.add(feeG);
    const fc2 = cyl(0.16, 0.16, 0.04, SM(0xff4aa0, 0.3, { metalness: 0.3 }), 0, 0, 0, 36, feeG); fc2.rotation.x = Math.PI / 2;
    const feF = mkPlate(0.28, 0.28, (x, w, h) => { x.fillStyle = '#fff'; x.font = '900 30px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FEE', w / 2, h / 2 - 22); x.font = '900 40px sans-serif'; x.fillText('₹299', w / 2, h / 2 + 22); }); feF.position.z = 0.022; feeG.add(feF);
    // (4) the padlock that drops over the phone (safe beat), saffron + mint
    const lockG = new THREE.Group(); lockG.position.set(0, 2.45, -0.2); W.add(lockG);
    rbox(0.62, 0.5, 0.22, SM(0x2fd39a, 0.4, { metalness: 0.3 }), 0, 0, 0, 0.06, lockG);
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 32, Math.PI), SM(0xc9ccd0, 0.2, { metalness: 0.9 })); lockG.add(shackle);
    const kh = cyl(0.05, 0.05, 0.03, SM(0x10261d, 0.5), 0, 0.02, 0.115, 16, lockG); kh.rotation.x = Math.PI / 2;
    const wKey = new THREE.SpotLight(0xffffff, 8, 12, 0.7, 0.5, 1.2); wKey.position.set(NX + 1.6, 4.0, 3.0); wKey.target.position.set(NX, 1.0, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xff7ab8, 1.6, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.4); S.add(wFill);
    const wTop = new THREE.DirectionalLight(0xdfe8ff, 0.8); wTop.position.set(NX + 0.5, 5, 2); wTop.target.position.set(NX, 0, 0); S.add(wTop); S.add(wTop.target);
    // ----- phone screen states (the real Ghar Kharcha page, simplified) -----
    const pr2 = (x, y, w, hh, r, f) => { px.fillStyle = f; px.beginPath(); px.roundRect(x, y, w, hh, r); px.fill(); };
    const pt = (s, x, y, size, col, w = 700, al = 'left') => { px.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; px.fillStyle = col; px.textAlign = al; px.textBaseline = 'middle'; px.fillText(s, x, y); };
    let pState = '';
    const top = (url) => { px.fillStyle = '#f2f7f3'; px.fillRect(0, 0, PW, PH); pr2(0, 0, PW, 74, 0, '#e3eee7'); pr2(24, 18, PW - 48, 40, 20, '#fff'); pt('🔒 ' + url, PW / 2, 39, 20, '#10261d', 700, 'center'); };
    const opt = (x, y, w, hh, s, on, size = 26) => { pr2(x, y, w, hh, 18, on ? '#e3f4ea' : '#fff'); px.strokeStyle = on ? '#0b8f68' : 'rgba(16,38,29,0.15)'; px.lineWidth = on ? 5 : 2; px.beginPath(); px.roundRect(x, y, w, hh, 18); px.stroke(); pt(s, x + w / 2, y + hh / 2, size, '#10261d', 800, 'center'); };
    const drawPh = (state, k) => { const key = state + Math.round(k * 40); if (key === pState) return; pState = key;
      if (state === 'code') { px.fillStyle = '#0f1f19'; px.fillRect(0, 0, PW, PH); const L2 = ['const E = price / months;', 'loan = E * (1-(1+i)^-n) / i;', 'interest = price - loan;', 'gst = interest * 0.18;', 'fee = 299 * 1.18;', 'lost = cashDiscount;', 'extra = gst + fee + lost;', '// "no-cost"? not quite', '// nothing is sent', 'show(extra);'];
        const n = Math.floor(k * L2.length * 1.2); const cs = ['#2fd39a', '#ff6ab0', '#7cc4f2', '#ffd36a']; L2.slice(0, n).forEach((s, i) => { pt(String(i + 1).padStart(2, ' '), 22, 120 + i * 78, 22, '#4c6b5d', 600); pt(s, 62, 120 + i * 78, 25, cs[i % 4], 700); }); }
      else if (state === 'feat' || state === 'live') { top(state === 'live' ? 'paisamap.online/emi-truth' : 'building…');
        pt('Is your no-cost EMI', 36, 140, 36, '#10261d', 800); pt('really free?', 36, 188, 36, '#0b8f68', 800);
        const F2 = [['🏷️', 'Interest hidden by discount'], ['🧾', '18% GST on that interest'], ['💸', 'Fee + lost cash discount']];
        F2.forEach(([e, s], i) => { const a = state === 'live' ? 1 : Math.min(1, Math.max(0, k * 3.4 - i)); if (a <= 0) return; px.globalAlpha = a; pr2(36, 270 + i * 140, PW - 72, 112, 26, '#fff'); pt(e, 90, 326 + i * 140, 44, '#000', 400, 'center'); pt(s, 140, 326 + i * 140, 25, '#10261d', 700); px.globalAlpha = 1; });
        pr2(36, 720, PW - 72, 70, 20, '#e3f4ea'); pt('🔒 Nothing leaves your phone', PW / 2, 755, 24, '#0b8f68', 700, 'center');
        if (state === 'live') { pr2(36, 840, PW - 72, 96, 48, '#0b8f68'); pt('LIVE ✓  free', PW / 2, 888, 36, '#fff', 800, 'center'); } }
      else if (state === 'input') { top('paisamap.online/emi-truth'); const s1 = k > 0.1, s2 = k > 0.35, s3 = k > 0.55, s4 = k > 0.75;
        pr2(36, 100, PW - 72, 64, 16, '#e3eee7'); pr2(42, 106, (PW - 84) / 2, 52, 12, '#fff'); pt('No-cost EMI', 42 + (PW - 84) / 4, 132, 22, '#10261d', 800, 'center'); pt('Normal EMI', PW - 42 - (PW - 84) / 4, 132, 22, '#5b7366', 800, 'center');
        pt('Price (₹)', 36, 200, 22, '#5b7366', 700); pr2(36, 220, PW - 72, 70, 16, '#fff'); pt(s1 ? '60000' : '', 60, 255, 30, '#10261d', 800);
        pt('Months', 36, 325, 22, '#5b7366', 700); ['3', '6', '9', '12'].forEach((s, i) => opt(36 + i * 120, 345, 108, 74, s + ' mo', s2 && i === 1, 24));
        pt('Interest (% a year)', 36, 460, 22, '#5b7366', 700); pr2(36, 480, PW - 72, 70, 16, '#fff'); pt(s3 ? '16' : '', 60, 515, 30, '#10261d', 800);
        pt('Processing fee (₹)', 36, 590, 22, '#5b7366', 700); pr2(36, 610, PW - 72, 70, 16, '#fff'); pt(s4 ? '299' : '', 60, 645, 30, '#10261d', 800);
        const tapY = !s1 ? 255 : !s2 ? 382 : !s3 ? 515 : 645; const tapX = !s1 ? 200 : !s2 ? 216 : 200; px.font = '60px sans-serif'; px.textAlign = 'center'; px.fillText('👆', tapX + 20, tapY + 50); }
      else if (state === 'result') { top('paisamap.online/emi-truth'); pr2(24, 100, PW - 48, 700, 30, '#10261d'); pt('THE TRUTH ABOUT THIS "NO-COST" EMI', 50, 140, 17, '#8fe0bd', 800);
        const q = Math.min(1, k * 1.6); pt('+₹' + Math.round(839 * q).toLocaleString('en-IN'), 50, 205, 64, '#fff', 800);
        pt('extra over 6 months on ₹60,000 (1.4% more)', 50, 262, 19, '#b9cfc4', 600);
        if (k > 0.25) { pr2(50, 290, 150, 44, 12, '#e5484d'); pt('✗ Not free', 125, 312, 22, '#fff', 800, 'center'); }
        [['6 EMIs of ₹10,000', '₹60,000', '#fff'], ['Interest (hidden by discount)', '₹2,703', '#fff'], ['18% GST on that interest', '+₹487', '#ffd34a'], ['Processing fee', '+₹299', '#ffd34a'], ['18% GST on the fee', '+₹54', '#ffd34a'], ['You really pay', '₹60,839', '#fff']].forEach(([a, b, c], i) => { if (k < 0.3 + i * 0.08) return; px.fillStyle = 'rgba(255,255,255,0.15)'; px.fillRect(50, 360 + i * 66, PW - 100, 2); pt(a, 50, 393 + i * 66, 21, c, i === 5 ? 800 : 600); pt(b, PW - 50, 393 + i * 66, 22, c, 800, 'right'); });
        if (k > 0.8) { pr2(36, 840, PW - 72, 90, 45, '#0b8f68'); pt('📤 Send to someone buying on EMI', PW / 2, 885, 23, '#fff', 800, 'center'); } }
      pTex.needsUpdate = true; };

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'neutral', ask: 'shock', use1: 'neutral', wow: 'shock' };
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

      // (1) credit cards rain down and pile into a mountain during the big number
      const inCards = t >= C.num - 0.2 && t < C.ask; cardIs.forEach(m => m.visible = inCards);
      if (inCards) { const cnt = cardIs.map(() => 0); for (let i = 0; i < NC; i++) { const f = cp[i], t0 = C.num + 0.1 + f.d * 3.2, q = cl((t - t0) / 0.7), qe = q * q;
          const y = lerp(4.5, f.y, qe), x = f.x + (1 - q) * f.sx; dummy.position.set(x, q <= 0 ? -50 : y, f.z); dummy.rotation.set(f.rx + (1 - q) * 6, f.ry + (1 - q) * 3, f.rz); dummy.scale.setScalar(q <= 0 ? 0.0001 : 1); dummy.updateMatrix();
          const m = i % 6; cardIs[m].setMatrixAt(cnt[m]++, dummy.matrix); }
        cardIs.forEach(m => m.instanceMatrix.needsUpdate = true); }
      // (2) build: tiles fly in during b1 and click into place; the screen takes over at b2
      const b1m = B('b1') + 0.2, b1e = E('b1');
      phG.visible = t >= C.b1 && t < C.cta;
      dangs.forEach((d, j) => d.rotation.y = Math.sin(t * 0.9 + j * 1.7) * 0.5);
      const tilesOn = t >= C.b1 && t < C.b2 + 0.5; tileI.visible = tilesOn;
      if (tilesOn) { for (let i = 0; i < NT; i++) { const f = tl[i], t0 = b1m + f.d * (b1e - b1m - 0.7), q = ez(cl((t - t0) / 0.6)), fade = cl((t - C.b2) / 0.4);
          dummy.position.set(lerp(f.fx, f.tx, q), lerp(f.fy, f.ty, q), lerp(f.fz, -0.32, q)); dummy.rotation.set((1 - q) * f.rx, (1 - q) * f.ry, 0); dummy.scale.setScalar(Math.max(0.0001, (q < 0.01 ? 0.0001 : 1) * (1 - fade))); dummy.updateMatrix(); tileI.setMatrixAt(i, dummy.matrix); }
        tileI.instanceMatrix.needsUpdate = true; }
      scr.material.opacity = t < C.b2 ? cl((t - b1e + 0.6) / 0.6) : 1;
      if (t < C.b2) drawPh('code', pr(t, b1e - 0.6, C.b2 + 0.3));
      else if (t < C.live) drawPh('feat', pr(t, C.b2 + 0.1, E('b2') - 0.3));
      else if (t < C.use1) drawPh('live', 1);
      else if (t < C.use2) drawPh('input', pr(t, B('use1') + 0.9, E('use1')));
      else drawPh('result', pr(t, C.use2 + 0.1, E('use2')));
      phG.rotation.y = Math.sin(t * 0.7) * 0.06; phG.position.y = 1.12 + Math.sin(t * 1.4) * 0.015;
      const inFeat = t >= C.b2 && t < C.live + 0.2; featG.visible = inFeat;
      if (inFeat) { const k1 = eb(pr(t, C.b2 + 0.2, C.b2 + 0.6)), k2 = eb(pr(t, C.b2 + 1.6, C.b2 + 2.0)), k3 = eb(pr(t, C.b2 + 2.6, C.b2 + 3.0));
        disc1.scale.setScalar(Math.max(0.001, k1) * 0.9); disc1.rotation.z = Math.sin(t * 2.5) * 0.12; disc1.rotation.y = Math.sin(t * 1.2) * 0.3;
        stampG.scale.setScalar(Math.max(0.001, k2) * 0.9); stampG.position.z = 0.55 + (1 - eo(pr(t, C.b2 + 1.6, C.b2 + 1.9))) * 0.8; stampG.rotation.z = Math.sin(t * 1.5) * 0.1;
        feeG.scale.setScalar(Math.max(0.001, k3) * 0.9); feeG.rotation.y = t * 2.0; }
      // (4) lock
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

      cards: [P([NX + 2.4, 2.4, 4.0], [NX, 0.5, -0.2], 46), P([NX + 1.4, 1.6, 3.3], [NX, 0.6, -0.3], 46)],
      build: [P([NX + 0.5, 1.5, 3.6], [NX, 1.2, -0.4], 44), P([NX + 0.2, 1.35, 3.1], [NX, 1.15, -0.4], 44)],
      feat: [P([NX + 0.1, 1.35, 4.7], [NX, 1.05, -0.2], 50), P([NX, 1.3, 4.3], [NX, 1.05, -0.2], 50)],
      phone: [P([NX + 0.08, 1.38, 2.75], [NX, 1.36, -0.4], 40), P([NX + 0.03, 1.36, 2.5], [NX, 1.34, -0.4], 40)],
      lock: [P([NX + 0.3, 1.7, 3.9], [NX, 1.55, -0.4], 46), P([NX + 0.15, 1.65, 3.5], [NX, 1.55, -0.4], 46)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'cards'], [C.ask, 'mad'], [C.b1, 'robo'], [B('b1') + 0.9, 'build'], [C.b2, 'feat'], [C.live, 'phone'], [C.use1, 'mad'], [B('use1') + 1.0, 'phone'], [C.wow, 'mad'], [C.safe, 'lock'], [C.cta, 'cta']];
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

      if (t < C.num) { chip('Day 3', 540, 150, 34, '#0b8f68', '#fff', fin(t, 0.3, 0.3), pop(t, 0.3, 0.35)); label(t, 0.5, C.num, '🏷️ "No-cost EMI" = free? 🤔', 'rgba(200,30,40,0.92)', '#fff', 240); }
      if (t >= B('num') + 0.1 && t < C.ask) { chip('💳 ₹2.02 lakh crore', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('spent on credit cards in ONE month (May 2026)', 540, 320, 32, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: RBI data via Angel One', 540, 390, 24, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600);
        const rb = B('num') + (E('num') - B('num')) * 0.5; if (t >= rb) { chip('RBI: "zero percent interest is non-existent"', 540, 470, 30, 'rgba(150,20,40,0.94)', '#fff', fin(t, rb, 0.3), pop(t, rb, 0.35), 800); chip('RBI circular, 17 Sep 2013', 540, 540, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, rb + 0.3, 0.3), 1, 600); } }
      label(t, C.b1 + 0.2, C.b2, '🛠️ Claude is building it…', '#0b8f68', '#fff', 150);
      label(t, C.b2 + 0.1, C.live, '🏷️ discount · 🧾 GST 18% · 💸 fee', DARK, '#ffd34a', 150);
      if (t >= C.live && t < C.use1) stamp('LIVE · FREE', 540, 140, 60, '#2fd39a', C.live + 0.15, t, -0.06, 'rgba(10,14,40,0.95)');
      label(t, B('use1') + 1.0, C.use2, '📱 ₹60,000 · 6 months · 16% · ₹299 fee', DARK, '#ffd34a', 130);
      if (t >= C.use2 + 0.4 && t < C.wow) stamp('+₹839 extra', 540, 150, 58, '#ff6a8a', C.use2 + 0.4, t, -0.05, 'rgba(10,14,40,0.95)');
      if (t >= C.wow && t < C.safe) { stamp('"No-cost" ≠ free', 540, 230, 54, '#ffd34a', C.wow + 0.05, t, -0.05, 'rgba(10,14,40,0.95)');
        chip('GST on interest + fee + lost cash discount', 540, 330, 30, DARK, '#fff', fin(t, C.wow + 0.4, 0.3), 1, 700); }
      label(t, C.safe + 0.1, C.cta, '🔒 Nothing you type leaves your phone', DARK, '#7fe0c0', 140);
      if (t >= B('safe') + 1.4 && t < C.cta) chip('paisamap.online', 540, 225, 40, '#0b8f68', '#fff', fin(t, B('safe') + 1.4, 0.3), pop(t, B('safe') + 1.4, 0.35));
      endCard(t, '💳 No-Cost EMI Truth, free', 'Send this reel to my DMs → I send the link', '📤 Send to your EMI-loving friend');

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

    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 9; i++) sfx.push(['pop', C.num + 0.3 + i * 0.32, 0.12]);
    sfx.push(['boing', C.ask, 0.2], ['whoosh', C.b1, 0.25]); for (let i = 0; i < 8; i++) sfx.push(['pop', B('b1') + 0.9 + i * 0.25, 0.12]);
    sfx.push(['pop', C.b2 + 0.2, 0.25], ['bass', C.b2 + 1.8, 0.3], ['pop', C.b2 + 2.6, 0.25], ['chime', C.live + 0.15, 0.4], ['whoosh', C.use1, 0.25]);
    for (let i = 0; i < 4; i++) sfx.push(['pop', B('use1') + 1.2 + i * 0.5, 0.2]);
    sfx.push(['bass', C.use2 + 0.4, 0.35], ['boing', C.wow, 0.25], ['whoosh', C.safe, 0.3], ['bass', C.safe + 1.0, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('send') + 0.3, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
