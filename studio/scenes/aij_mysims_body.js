/* @maddiee.makess series B — Sanchar Saathi 'Know Mobile Connections in Your Name' (free, DoT). Night mobile/SIM/recharge shop (mustard + red walls, poster wall, half-up shutter onto a neon street, bulb-border shop board, glass counter); plum night world with a SIM swirl, phone on a saffron pedestal, ID card wired to 3 SIMs (unknown one turns red and gets cut). */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x1a1030, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(721);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Small mobile + SIM + recharge shop in a market lane at night: mustard-yellow walls with a red band, poster wall of SIM/recharge posters, half-up rolling shutter onto a night street, glowing shop board with bulb border, glass display counter under the bot, steel stool for Maddie
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b9b3a6'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = ['#8f897c', '#d8d2c4', '#6e6a62', '#c4a882', '#a49e90'][i % 5]; x.globalAlpha = 0.6; x.fillRect(Math.random() * w, Math.random() * h, 2.5, 2.5); } x.globalAlpha = 1; x.strokeStyle = 'rgba(40,36,30,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#f2b632'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8282e'; x.fillRect(0, h * 0.76, w, h * 0.24); x.fillStyle = '#ffffff'; x.fillRect(0, h * 0.755, w, 3); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(90,50,0,${Math.random() * 0.08})`; x.fillRect(Math.random() * w, Math.random() * h * 0.74, 5, 7); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.9 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    // left side: the rolling shutter, half up, night street outside
    const streetM = new THREE.MeshBasicMaterial({ map: K.canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1230'); g.addColorStop(1, '#2a1a40'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const c = ['#ffcf5a', '#ff5a7a', '#5ad8ff', '#ffffff', '#8aff9a'][i % 5]; const r = 3 + Math.random() * 9; const gg = x.createRadialGradient(0, 0, 0, 0, 0, r); x.save(); x.translate(Math.random() * w, h * 0.35 + Math.random() * h * 0.5); gg.addColorStop(0, c); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); } }), toneMapped: false });
    const street = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), streetM); street.position.set(-2.2, 1.8, 0.5); street.rotation.y = Math.PI / 2; S.add(street);
    const shT = K.canvasTex(64, 256, (x, w, h) => { for (let y = 0; y < h; y += 8) { const g = x.createLinearGradient(0, y, 0, y + 8); g.addColorStop(0, '#9aa0a8'); g.addColorStop(0.5, '#c8ccd2'); g.addColorStop(1, '#6e737a'); x.fillStyle = g; x.fillRect(0, y, w, 8); } });
    const shutter = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshStandardMaterial({ map: shT, roughness: 0.5, metalness: 0.5 })); shutter.position.set(-2.15, 2.95, 0.5); shutter.rotation.y = Math.PI / 2; S.add(shutter);
    rbox(0.08, 0.12, 6, SM(0x3a3e44, 0.4, { metalness: 0.6 }), -2.12, 2.3, 0.5, 0.01);
    // poster wall: SIM / recharge / 5G posters (generic, no brands)
    const postT = K.canvasTex(512, 256, (x, w, h) => { const P0 = [['#e8242c', '#fff', 'NEW SIM'], ['#1f63d8', '#fff', '5G'], ['#18a058', '#fff', 'RECHARGE'], ['#ffd400', '#c8282e', '₹ OFFER'], ['#7a2ad8', '#fff', 'PORT IN'], ['#ff7a1a', '#fff', 'DATA'], ['#111', '#ffd400', 'SIM'], ['#e8242c', '#ffd400', 'UNLIMITED']];
      P0.forEach(([bg, fg, s], i) => { const cx = (i % 4) * 128, cy = Math.floor(i / 4) * 128; x.fillStyle = bg; x.fillRect(cx + 6, cy + 6, 116, 116); x.fillStyle = fg; x.font = `900 ${s.length > 6 ? 20 : 34}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, cx + 64, cy + 60); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(cx + 20, cy + 92, 88, 8); }); });
    const posters = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), new THREE.MeshStandardMaterial({ map: postT, roughness: 0.8 })); posters.position.set(-0.55, 2.15, -1.94); S.add(posters);
    // pegboard with hanging phone covers (right)
    rbox(0.9, 1.0, 0.03, SM(0xd8c49a, 0.9), 1.25, 1.85, -1.93, 0.01);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const col = [0xe8242c, 0x1f63d8, 0x18a058, 0xff7a1a, 0x7a2ad8, 0x111111][(r * 4 + c) % 6]; rbox(0.13, 0.24, 0.015, SM(col, 0.4), 0.92 + c * 0.22, 2.2 - r * 0.32, -1.9, 0.03); cyl(0.006, 0.006, 0.06, SM(0xaaaaaa, 0.3, { metalness: 0.8 }), 0.92 + c * 0.22, 2.35 - r * 0.32, -1.89, 6); }
    // glowing shop board with a bulb border, top of the back wall
    const boardT = K.canvasTex(512, 96, (x, w, h) => { x.fillStyle = '#c8282e'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd400'; x.font = '900 48px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAI MOBILES', w / 2, 40); x.fillStyle = '#fff'; x.font = '800 22px sans-serif'; x.fillText('SIM · RECHARGE · REPAIR', w / 2, 78); });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.36), new THREE.MeshBasicMaterial({ map: boardT, toneMapped: false })); board.position.set(0.1, 2.95, -1.92); S.add(board);
    const bulbs = []; const bulbCols = [0xffd36a, 0xff5a7a, 0x5ad8ff, 0x8aff9a];
    for (let i = 0; i < 28; i++) { const fx = i / 27; const b = sph(0.022, BM(bulbCols[i % 4]), -0.88 + fx * 1.96, i % 2 ? 2.75 : 3.15, -1.9); bulbs.push(b); }
    // tube light
    rbox(0.9, 0.035, 0.035, BM(0xf4fbff), 0.9, 3.3, -1.88, 0.015);
    // glass display counter under the bot: wooden base, glass box with phones inside
    const ctrW = SM(0x6a3e22, 0.55);
    rbox(1.0, RY - 0.5, 0.55, ctrW, 0.45, (RY - 0.5) / 2, -0.85, 0.02);
    const glassM = new THREE.MeshStandardMaterial({ color: 0xbfe8ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.25 });
    rbox(1.0, 0.16, 0.55, glassM, 0.45, RY - 0.42, -0.85, 0.01);
    rbox(1.02, 0.02, 0.57, SM(0xc8ccd2, 0.3, { metalness: 0.8 }), 0.45, RY - 0.335, -0.85, 0.005);
    for (let i = 0; i < 5; i++) { const p = rbox(0.09, 0.012, 0.17, SM(0x111318, 0.3), 0.08 + i * 0.18, RY - 0.47, -0.85, 0.01); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.15), BM([0x5ad8ff, 0xff7a9a, 0x9aff8a, 0xffd36a, 0xb48aff][i])); s.rotation.x = -Math.PI / 2; s.position.set(0.08 + i * 0.18, RY - 0.462, -0.85); S.add(s); }
    // on the counter: a calculator, a tray of SIM packets, a small receipt pad
    rbox(0.1, 0.02, 0.15, SM(0x2a2a30, 0.5), 0.12, RY - 0.315, -0.7, 0.01);
    for (let i = 0; i < 6; i++) rbox(0.05, 0.004, 0.07, SM([0xe8242c, 0x1f63d8, 0x18a058][i % 3], 0.5), 0.72 + (i % 3) * 0.06, RY - 0.32 + Math.floor(i / 3) * 0.006, -0.7 - Math.floor(i / 3) * 0.02, 0.004);
    // steel stool with red cushion for Maddie (seat ~0.5)
    const steel = SM(0xc8ccd2, 0.25, { metalness: 0.85 });
    cyl(0.2, 0.2, 0.06, SM(0xc8282e, 0.6), -0.2, 0.5, -0.95, 24);
    [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].forEach(([dx, dz]) => { const l = cyl(0.014, 0.018, 0.48, steel, -0.2 + dx, 0.24, -0.95 + dz, 8); l.rotation.set(dz * 0.6, 0, -dx * 0.6); });
    const ringS = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 6, 24), steel); ringS.rotation.x = Math.PI / 2; ringS.position.set(-0.2, 0.18, -0.95); S.add(ringS);
    // stacked cartons + a crate by the shutter
    rbox(0.4, 0.3, 0.35, SM(0xb8864e, 0.9), -1.5, 0.15, -1.6, 0.01); rbox(0.34, 0.26, 0.3, SM(0xc89a5e, 0.9), -1.48, 0.43, -1.58, 0.01);
    rbox(0.5, 0.25, 0.35, SM(0x1f63d8, 0.6), 1.4, 0.125, -1.55, 0.02);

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

    const hemi = new THREE.HemisphereLight(0xfff6e8, 0x3a2a40, 0.75); S.add(hemi);
    const key = new THREE.DirectionalLight(0xf6fbff, 1.3); key.position.set(1.6, 3.2, 1.0); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xfff0dc, 0.55); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const neonL = new THREE.PointLight(0xff4a8a, 1.3, 4, 1.5); neonL.position.set(-1.7, 1.6, 0.2); S.add(neonL);
    const neonR = new THREE.PointLight(0x4ad8ff, 0.9, 4, 1.5); neonR.position.set(1.6, 1.8, -0.3); S.add(neonR);

    // ================= EXPLAINER WORLD =================

    // ===== the "SIMs on your ID" world (x = NX): plum night, saffron + mint threads, a swirl of SIM cards, a phone on a pedestal, an ID card wired to SIMs =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12061f'); g.addColorStop(0.55, '#3a1248'); g.addColorStop(1, '#6a2a5a'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), SM(0x2a1a36, 0.45)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.03, 8, 96), BM(0xffa630)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    const simTex = (bg, label) => K.canvasTex(160, 112, (x, w, h) => { x.fillStyle = bg; x.beginPath(); x.moveTo(22, 0); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(0, h); x.lineTo(0, 22); x.closePath(); x.fill(); x.fillStyle = '#e8c060'; x.beginPath(); x.roundRect(18, 30, 56, 48, 8); x.fill(); x.strokeStyle = '#a8802a'; x.lineWidth = 2; [44, 54, 64].forEach(y => { x.beginPath(); x.moveTo(18, y); x.lineTo(74, y); x.stroke(); }); x.beginPath(); x.moveTo(46, 30); x.lineTo(46, 78); x.stroke(); if (label) { x.fillStyle = '#fff'; x.font = '900 26px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, 118, 56); } });
    // (1) swirl of SIM cards rising into a tower
    const NS = 420, cloudG = new THREE.Group(); cloudG.position.set(0, 0, -0.6); W.add(cloudG);
    const simMs = [0xe8242c, 0x1f63d8, 0x18a058, 0xff7a1a].map(c => new THREE.MeshStandardMaterial({ map: simTex('#' + c.toString(16).padStart(6, '0'), 'SIM'), roughness: 0.5 }));
    const simIs = simMs.map(m => { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.17, 0.01), m, NS / 4); im.castShadow = true; cloudG.add(im); return im; });
    const sT = [...Array(NS).keys()].map(i => { const f = i / NS; const a = i * 0.47; const r = 0.35 + 1.2 * (1 - f) * (0.6 + 0.4 * rng()); return { a, r, y: 0.15 + f * 2.9, sp: 0.4 + rng() * 0.5, rx: rng() * 6, ry: rng() * 6 }; });
    // (2) giant phone on a pedestal, screen redrawn per step
    const phG = new THREE.Group(); phG.position.set(0, 0, -0.3); W.add(phG);
    cyl(0.42, 0.5, 0.36, SM(0xffa630, 0.3, { metalness: 0.7 }), 0, 0.18, 0, 48, phG);
    rbox(0.86, 1.72, 0.07, SM(0x14181f, 0.25, { metalness: 0.4 }), 0, 1.24, 0, 0.09, phG);
    const SW = 480, SH = 960, sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d'); const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.56), new THREE.MeshBasicMaterial({ map: sTex, color: 0xcfcfcf, toneMapped: false })); scr.position.set(0, 1.24, 0.037); phG.add(scr);
    const phLt = new THREE.PointLight(0xfff2e0, 1.4, 3, 1.5); phLt.position.set(0, 1.3, 0.8); phG.add(phLt);
    const rRect = (x, y, w, hh, r, f) => { sx.fillStyle = f; sx.beginPath(); sx.roundRect(x, y, w, hh, r); sx.fill(); };
    const st = (s, x, y, size, col, w = 700, al = 'left') => { sx.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; sx.fillStyle = col; sx.textAlign = al; sx.textBaseline = 'middle'; sx.fillText(s, x, y); };
    const field = (y, lab, val, on, k = 1) => { st(lab, 40, y, 22, '#5a5a6a', 700); rRect(36, y + 18, 408, 62, 12, '#fff'); sx.strokeStyle = on ? '#ff8a1a' : '#d0d0dc'; sx.lineWidth = on ? 4 : 2; sx.beginPath(); sx.roundRect(36, y + 18, 408, 62, 12); sx.stroke(); const n = Math.round(val.length * cl(k)); st(val.slice(0, n), 56, y + 50, 26, '#1a1a2e', 700); };
    const tapDot = (x, y, k) => { if (k <= 0 || k >= 1) return; sx.globalAlpha = 1 - k; sx.fillStyle = 'rgba(255,138,26,0.55)'; sx.beginPath(); sx.arc(x, y, 20 + k * 60, 0, 7); sx.fill(); sx.globalAlpha = 1; };
    const NUMS = [['98XXX XX310', 'Network A', 'mine'], ['91XXX XX472', 'Network B', 'mine'], ['70XXX XX931', 'Network C', '??']];
    let scrState = '';
    const drawScr = (state, k) => { const key = state + Math.round(k * 30); if (key === scrState) return; scrState = key;
      sx.fillStyle = '#f6f4fa'; sx.fillRect(0, 0, SW, SH);
      rRect(0, 0, SW, 70, 0, '#2a1248'); rRect(20, 16, 440, 40, 20, '#ffffff'); st('🔒 sancharsaathi.gov.in', 240, 37, 21, '#1a1a2e', 700, 'center');
      rRect(0, 70, SW, 120, 0, '#ffe8cc'); st('Sanchar Saathi', 240, 115, 42, '#2a1248', 900, 'center'); st('Department of Telecommunications', 240, 160, 20, '#6a4a2a', 700, 'center');
      if (state === 'home') {
        const items = ['Block your lost/stolen mobile', 'Know Mobile Connections in Your Name', 'Chakshu – report fraud', 'Know your mobile handset'];
        items.forEach((s, i) => { const y = 230 + i * 120, hi = i === 1 && k > 0.55; rRect(36, y, 408, 100, 18, hi ? '#ff8a1a' : '#ffffff'); sx.strokeStyle = i === 1 ? '#ff8a1a' : '#e0dcea'; sx.lineWidth = i === 1 ? 4 : 2; sx.beginPath(); sx.roundRect(36, y, 408, 100, 18); sx.stroke();
          const words = s.split(' '); const l1 = words.slice(0, 3).join(' '), l2 = words.slice(3).join(' '); st(l1, 60, y + (l2 ? 36 : 50), 23, hi ? '#fff' : '#1a1a2e', 800); if (l2) st(l2, 60, y + 68, 23, hi ? '#fff' : '#1a1a2e', 800); });
        tapDot(240, 400, pr(k, 0.5, 0.9));
      } else if (state === 'login') {
        st('Login', 40, 240, 30, '#1a1a2e', 800);
        field(280, 'Mobile number', '98XXX XX310', k < 0.35, pr(k, 0.02, 0.3));
        field(390, 'Captcha', 'k7Qp2', k >= 0.35 && k < 0.55, pr(k, 0.35, 0.5));
        field(500, 'OTP', '• • • • • •', k >= 0.55 && k < 0.85, pr(k, 0.55, 0.8));
        rRect(36, 640, 408, 70, 35, k > 0.85 ? '#2a1248' : '#b8b0c8'); st(k > 0.9 ? '✓ Logged in' : 'Login', 240, 676, 26, '#fff', 800, 'center');
      } else if (state === 'list' || state === 'flag') {
        st('Connections in your name', 40, 240, 26, '#1a1a2e', 800);
        NUMS.forEach(([n, net], i) => { const a = cl(k * 3 - i * 0.6); if (a <= 0) return; sx.globalAlpha = a; const y = 290 + i * 150, bad = i === 2 && state === 'flag'; rRect(36, y, 408, 130, 18, bad ? '#ffe2e2' : '#ffffff'); sx.strokeStyle = bad ? '#e5484d' : '#e0dcea'; sx.lineWidth = bad ? 5 : 2; sx.beginPath(); sx.roundRect(36, y, 408, 130, 18); sx.stroke();
          st(n, 60, y + 45, 30, '#1a1a2e', 800); st(net, 60, y + 92, 22, '#6a6a7a', 700); if (bad) st('❓', 400, y + 65, 40, '#e5484d', 800, 'center'); sx.globalAlpha = 1; });
        st('Total: 3 connections', 40, 760, 22, '#6a6a7a', 700);
      } else {
        st('70XXX XX931 · Network C', 40, 240, 26, '#1a1a2e', 800);
        const opts = ['This is not my number', 'Not required', 'Required'];
        opts.forEach((s, i) => { const y = 290 + i * 100, on = i === 0 && k > 0.25; rRect(36, y, 408, 80, 16, on ? '#fff1e2' : '#ffffff'); sx.strokeStyle = on ? '#ff8a1a' : '#e0dcea'; sx.lineWidth = on ? 4 : 2; sx.beginPath(); sx.roundRect(36, y, 408, 80, 16); sx.stroke();
          sx.strokeStyle = on ? '#ff8a1a' : '#9a9aaa'; sx.lineWidth = 3; sx.beginPath(); sx.arc(76, y + 40, 14, 0, 7); sx.stroke(); if (on) { sx.fillStyle = '#ff8a1a'; sx.beginPath(); sx.arc(76, y + 40, 8, 0, 7); sx.fill(); } st(s, 104, y + 41, 23, '#1a1a2e', 800); });
        tapDot(76, 330, pr(k, 0.1, 0.4));
        rRect(36, 600, 408, 76, 38, k > 0.55 ? '#e5484d' : '#c8b8c8'); st(k > 0.7 ? '✓ Reported' : 'Report', 240, 639, 28, '#fff', 800, 'center'); tapDot(240, 639, pr(k, 0.5, 0.8));
        if (k > 0.75) { sx.globalAlpha = cl((k - 0.75) * 5); rRect(36, 710, 408, 110, 16, '#eafff2'); st('Sent for re-verification', 60, 748, 22, '#0d6a4a', 800); st('Fails → disconnected', 60, 788, 22, '#0d6a4a', 700); sx.globalAlpha = 1; }
      }
      sTex.needsUpdate = true; };
    // (3) the ID card wired to its SIMs
    const webG = new THREE.Group(); W.add(webG);
    const idG = new THREE.Group(); idG.position.set(0, 1.3, -0.6); idG.scale.setScalar(1.2); webG.add(idG);
    rbox(1.1, 0.7, 0.05, SM(0xfff6e6, 0.5), 0, 0, 0, 0.05, idG);
    const idF = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.64), new THREE.MeshBasicMaterial({ map: K.canvasTex(416, 256, (x, w, h) => { x.fillStyle = '#fff6e6'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff8a1a'; x.fillRect(0, 0, w, 40); x.fillStyle = '#fff'; x.font = '900 24px sans-serif'; x.textAlign = 'center'; x.fillText('IDENTITY CARD', w / 2, 29); x.fillStyle = '#c9d2e6'; x.fillRect(24, 62, 110, 140); x.fillStyle = '#2f3e5c'; x.beginPath(); x.arc(79, 112, 30, 0, 7); x.fill(); x.beginPath(); x.ellipse(79, 200, 50, 40, 0, Math.PI, 0); x.fill(); x.fillStyle = '#1a1a2e'; x.textAlign = 'left'; x.font = '800 24px sans-serif'; x.fillText('MADDIE', 156, 92); x.font = '700 18px sans-serif'; x.fillStyle = '#5a5a6a'; x.fillText('ID: XXXX XXXX 2291', 156, 128); x.fillText('Mobiles: 3', 156, 160); x.fillStyle = '#18a058'; x.fillRect(24, 224, 368, 10); }), toneMapped: false })); idF.position.z = 0.027; idG.add(idF);
    const SP = [[-0.72, 2.4, 0.1], [0.72, 2.5, 0.0], [0.55, 0.38, 0.6]], SC = ['#1f63d8', '#18a058', '#7a2ad8'];
    const sims = SP.map((p, i) => { const g = new THREE.Group(); g.position.set(...p); webG.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.02), new THREE.MeshStandardMaterial({ map: simTex(SC[i], ''), roughness: 0.45, emissive: 0x000000 })); m.castShadow = true; g.add(m);
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.16), new THREE.MeshBasicMaterial({ map: K.canvasTex(320, 72, (x, w, h) => { x.fillStyle = i === 2 ? '#e5484d' : '#1a1a2e'; x.beginPath(); x.roundRect(0, 0, w, h, 30); x.fill(); x.fillStyle = '#fff'; x.font = '800 30px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(NUMS[i][0] + (i === 2 ? '  ?' : '  ✓'), w / 2, h / 2 + 2); }), transparent: true, toneMapped: false })); tag.position.set(0, -0.3, 0.02); g.add(tag); return g; });
    const links = SP.map((p, i) => { const a = new THREE.Vector3(p[0] * 0.45, p[1] > 1.3 ? 1.72 : 0.88, -0.6), b = new THREE.Vector3(...p); const d = b.clone().sub(a), len = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len, 8), new THREE.MeshBasicMaterial({ color: 0x7affc8, toneMapped: false, transparent: true })); m.position.copy(a.clone().add(b).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); webG.add(m); return m; });
    const wKey = new THREE.SpotLight(0xfff0e0, 9, 12, 0.65, 0.5, 1.2); wKey.position.set(NX + 1.2, 4.0, 3.0); wKey.target.position.set(NX + 0.2, 0.9, -0.5); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xff6ab0, 1.8, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.2); S.add(wFill);
    const wGold = new THREE.PointLight(0xffb040, 1.6, 6, 1.4); wGold.position.set(NX + 2.2, 1.6, 0.8); S.add(wGold);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'worried', shock: 'shock', wow: 'worried' };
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

      bulbs.forEach((b, i) => { b.visible = ((Math.floor(t * 4) + i) % 3) !== 0; });
      // (1) SIM swirl during the number line
      const inCloud = t >= C.num - 0.2 && t < C.s1; cloudG.visible = inCloud;
      if (inCloud) { const d0 = B('num') - 1.0, d1 = B('num') + (E('num') - B('num')) * 0.6;
        for (let i = 0; i < NS; i++) { const f = sT[i], ti = d0 + (i / NS) * (d1 - d0), q = ez(cl((t - ti) / 0.5)), a = f.a + t * f.sp;
          dummy.position.set(Math.cos(a) * f.r, f.y * q + (1 - q) * -0.3, Math.sin(a) * f.r); dummy.rotation.set(f.rx + t * f.sp, f.ry + a, 0); dummy.scale.setScalar(q < 0.01 ? 0.0001 : 1); dummy.updateMatrix(); simIs[i % 4].setMatrixAt(Math.floor(i / 4), dummy.matrix); }
        simIs.forEach(im => im.instanceMatrix.needsUpdate = true); }
      // (2) phone screens
      const s4m = B('s4') + (E('s4') - B('s4')) * 0.5;
      phG.visible = (t >= C.s1 && t < C.s3) || (t >= C.s4 && t < s4m + 0.1);
      if (t < C.s2) drawScr('home', pr(t, B('s1') + (E('s1') - B('s1')) * 0.4, E('s1')));
      else if (t < C.s3) drawScr('login', pr(t, C.s2 + 0.1, E('s2')));
      else if (t < C.wow) drawScr('list', pr(t, C.s3 + 0.1, E('s3') - 0.3));
      else if (t < C.s4) drawScr('flag', 1);
      else drawScr('report', pr(t, C.s4 + 0.1, s4m));
      phG.rotation.y = Math.sin(t * 0.6) * 0.06;
      // (3) the web: ID card + 3 SIMs; the unknown one turns red, then gets cut and falls
      const inWeb = t >= C.s3 && t < C.cta; webG.visible = inWeb && !phG.visible;
      if (inWeb) { const ap = pr(t, C.s3, C.s3 + 0.9);
        idG.scale.setScalar(Math.max(0.001, eb(ap) * 1.2)); idG.rotation.y = Math.sin(t * 0.8) * 0.15;
        sims.forEach((g, i) => { const q = eb(pr(t, C.s3 + 0.3 + i * 0.35, C.s3 + 0.8 + i * 0.35)); g.scale.setScalar(Math.max(0.001, q)); g.rotation.y = Math.sin(t * 1.1 + i) * 0.25; g.position.set(...SP[i]); g.rotation.z = 0; });
        links.forEach((m, i) => { m.visible = t > C.s3 + 0.5 + i * 0.35; m.material.color.setHex(0x7affc8); m.material.opacity = 1; });
        const red = t >= C.wow; const pulse = 0.5 + 0.5 * Math.sin(t * 10);
        sims[2].children[0].material.emissive.setHex(red ? 0xe5484d : 0x000000); sims[2].children[0].material.emissiveIntensity = red ? 0.4 + 0.5 * pulse : 0;
        if (red) { links[2].material.color.setHex(0xff4a5a); }
        const tc = s4m + 0.15;
        if (t >= tc) { links[2].visible = false; const dt = t - tc; const g = sims[2]; g.position.set(SP[2][0] + dt * 0.6, SP[2][1] - 4.9 * dt * dt * 0.5, SP[2][2] + dt * 0.4); g.rotation.z = -dt * 4; g.scale.setScalar(Math.max(0.001, 1 - dt * 0.7)); }
      }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      cloud: [P([NX + 0.3, 1.8, 4.2], [NX, 1.4, -0.6], 48), P([NX + 0.1, 2.2, 3.6], [NX, 1.6, -0.6], 48)],
      phone: [P([NX + 0.05, 1.2, 2.95], [NX, 1.15, -0.3], 42), P([NX + 0.02, 1.18, 2.7], [NX, 1.15, -0.3], 42)],
      web: [P([NX + 0.1, 1.5, 5.6], [NX, 1.4, -0.3], 50), P([NX + 0.05, 1.45, 5.1], [NX, 1.4, -0.3], 50)],
      webR: [P([NX + 0.3, 1.1, 3.6], [NX + 0.3, 0.75, 0.2], 46), P([NX + 0.3, 1.05, 3.3], [NX + 0.3, 0.7, 0.2], 46)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'cloud'], [C.shock, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.35, 'phone'], [C.s3, 'web'], [C.wow, 'mad'], [B('wow') + (E('wow') - B('wow')) * 0.55, 'webR'], [C.s4, 'phone'], [B('s4') + (E('s4') - B('s4')) * 0.5, 'webR'], [C.cta, 'cta']];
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

      const s1p = B('s1') + (E('s1') - B('s1')) * 0.35, s4m = B('s4') + (E('s4') - B('s4')) * 0.5;
      label(t, 0.35, C.num, '📵 A SIM in MY name?!', 'rgba(150,20,40,0.92)');
      if (t >= B('num') + 0.1 && t < C.s1) { chip('4 crore+ requests resolved', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('people checking SIMs in their name', 540, 325, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: Ministry of Communications via AIR News · 5 Oct 2026', 540, 400, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.s1 + 0.2, s1p, '✨ Sanchar Saathi · free · by DoT', '#2a1248');
      if (t >= s1p && t < C.s2) { chip('1️⃣ sancharsaathi.gov.in', 540, 230, 38, DARK, '#ffd34a', fin(t, s1p, 0.25), pop(t, s1p, 0.35)); chip('→ Know Mobile Connections in Your Name', 540, 315, 30, DARK, '#fff', fin(t, s1p + 0.3, 0.25), 1, 700); }
      label(t, C.s2 + 0.1, C.s3, '2️⃣ Your mobile number + OTP', DARK, '#ffd34a', 230);
      label(t, C.s3 + 0.1, C.wow, '3️⃣ Every SIM on your ID, all networks', DARK, '#7affc8', 230);
      label(t, C.wow + 0.1, C.s4, "❓ Don't know a number? Don't ignore it", 'rgba(150,20,40,0.92)', '#fff', 230);
      label(t, C.s4 + 0.1, s4m, '4️⃣ "This is not my number" → Report', DARK, '#ffd34a', 230);
      label(t, s4m, C.cta, '✂️ Re-verified · cut if it fails', DARK, '#7affc8', 230);
      endCard(t, '🪪 SIMs in your name? Check free', 'Send this reel to my DMs 📩', '📤 Send to your family group');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.shock, C.s1, C.s3, C.wow, C.s4, C.cta];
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

    const s1p = B('s1') + (E('s1') - B('s1')) * 0.35, s4m = B('s4') + (E('s4') - B('s4')) * 0.5;
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.3 + i * 0.4, 0.15]);
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.25], ['whoosh', s1p, 0.25], ['pop', B('s1') + (E('s1') - B('s1')) * 0.75, 0.3], ['whoosh', C.s2, 0.3], ['pop', E('s2') - 0.2, 0.25]);
    sfx.push(['whoosh', C.s3, 0.3], ['pop', C.s3 + 0.5, 0.2], ['pop', C.s3 + 0.85, 0.2], ['pop', C.s3 + 1.2, 0.2], ['boing', C.wow, 0.25], ['whoosh', C.s4, 0.3], ['pop', s4m - 0.3, 0.3], ['whoosh', s4m, 0.3], ['chime', s4m + 0.4, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
