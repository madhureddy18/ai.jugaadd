/* @maddiee.makess series B — LocalSend (free, open source): send photos Android to iPhone/laptop over Wi-Fi, no cable, no internet. College canteen at lunch (powder blue + lime, chalk menu, red fridge, steel table with chai); coral-sky teal-stage world: globe of 400 tiny phones, two phones joined by a Wi-Fi arc, 200 photos flying across. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x2a4a5a, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(376);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // College canteen at lunchtime: powder-blue walls over a lime-green dado, chalk menu board, steel table under the bot with chai glasses + a phone, green plastic chair for Maddie, big glass-door cold-drink fridge, serving counter with a samosa tray, wall fan, sunny window
    const floorT = K.canvasTex(256, 256, (x, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 2 ? '#e9e4d6' : '#7a8f8a'; x.fillRect(c * 32, r * 32, 32, 32); } for (let i = 0; i < 1200; i++) { x.fillStyle = 'rgba(40,40,30,0.08)'; x.fillRect(Math.random() * w, Math.random() * h, 3, 3); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#9fd0e8'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8d46a'; x.fillRect(0, h * 0.72, w, h * 0.28); x.fillStyle = '#2f7a4a'; x.fillRect(0, h * 0.715, w, 3); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(20,60,90,${Math.random() * 0.07})`; x.fillRect(Math.random() * w, Math.random() * h * 0.7, 5, 7); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.9 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // chalk menu board (wooden frame)
    const menuT = K.canvasTex(320, 220, (x, w, h) => { x.fillStyle = '#23302a'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.font = '800 30px sans-serif'; x.textAlign = 'center'; x.fillText('CANTEEN', w / 2, 38); x.font = '700 22px sans-serif'; x.textAlign = 'left'; [['Chai', '₹10'], ['Samosa', '₹15'], ['Vada pav', '₹20'], ['Maggi', '₹30'], ['Cold drink', '₹20']].forEach(([a, b], i) => { x.fillStyle = ['#fff', '#ffe36a', '#9ff0c0', '#ffb0c8', '#fff'][i]; x.fillText(a, 30, 76 + i * 30); x.textAlign = 'right'; x.fillText(b, w - 30, 76 + i * 30); x.textAlign = 'left'; }); });
    rbox(0.9, 0.66, 0.04, SM(0x8a5a2a, 0.6), 0.62, 2.25, -1.93, 0.01);
    const menu = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.58), new THREE.MeshStandardMaterial({ map: menuT, roughness: 0.9 })); menu.position.set(0.62, 2.25, -1.905); S.add(menu);
    // sunny window on the left wall
    const winG = new THREE.Group(); winG.position.set(-1.93, 1.75, -0.4); winG.rotation.y = Math.PI / 2; S.add(winG);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.9), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fd6ff'); g.addColorStop(1, '#e8f8ff'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#5aa84a'; x.beginPath(); x.ellipse(48, h, 30, 22, 0, 0, 7); x.fill(); }), toneMapped: false })); sky.position.z = 0.005; winG.add(sky);
    const frM = SM(0xf4f4f0, 0.5); [0.47, -0.47].forEach(y0 => rbox(1.08, 0.06, 0.06, frM, 0, y0, 0.03, 0.01, winG)); [-0.52, 0, 0.52].forEach(x0 => rbox(0.06, 1.0, 0.06, frM, x0, 0, 0.03, 0.01, winG));
    const sunT = K.canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,190,0.5)'); g.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const sunP = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshBasicMaterial({ map: sunT, transparent: true, depthWrite: false })); sunP.rotation.x = -Math.PI / 2; sunP.position.set(-1.1, 0.004, -0.2); S.add(sunP);
    // glass-door cold-drink fridge (right back)
    rbox(0.7, 1.9, 0.55, SM(0xd8282e, 0.4), 1.35, 0.95, -1.65, 0.03);
    rbox(0.58, 1.5, 0.02, new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, transparent: true, opacity: 0.35 }), 1.35, 1.0, -1.365, 0.01);
    for (let r = 0; r < 4; r++) { rbox(0.56, 0.015, 0.45, SM(0xdddddd, 0.3, { metalness: 0.6 }), 1.35, 0.35 + r * 0.36, -1.65, 0.004); for (let c = 0; c < 6; c++) cyl(0.03, 0.03, 0.2, SM([0x1f8a3a, 0xe8642a, 0x1a1a1a, 0xf0c020][(r + c) % 4], 0.3), 1.12 + c * 0.09, 0.46 + r * 0.36, -1.62, 10); }
    const fl = new THREE.PointLight(0xdff4ff, 0.6, 1.5, 2); fl.position.set(1.35, 1.3, -1.3); S.add(fl);
    rbox(0.6, 0.12, 0.02, BM(0xffffff), 1.35, 1.82, -1.365, 0.01);
    // serving counter + samosa tray + steel tumblers stack
    rbox(1.2, 0.95, 0.5, SM(0xf0ede4, 0.6), 0.2, 0.475, -1.65, 0.02); rbox(1.24, 0.04, 0.54, SM(0x3a4a5a, 0.4), 0.2, 0.97, -1.65, 0.01);
    rbox(0.4, 0.03, 0.28, SM(0xc8ccd2, 0.25, { metalness: 0.85 }), -0.05, 1.0, -1.6, 0.01);
    for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.06, 3), SM(0xd89a3a, 0.7)); s.rotation.x = Math.PI / 2; s.position.set(-0.19 + (i % 4) * 0.09, 1.04, -1.66 + Math.floor(i / 4) * 0.09); S.add(s); }
    for (let i = 0; i < 4; i++) cyl(0.035, 0.03, 0.08, SM(0xc8ccd2, 0.2, { metalness: 0.9 }), 0.5, 1.03 + i * 0.07, -1.6, 14);
    // wall fan (right of menu)
    const wf = new THREE.Group(); wf.position.set(-0.75, 2.55, -1.85); S.add(wf); cyl(0.05, 0.05, 0.12, SM(0xf4f4f0, 0.4), 0, 0, 0.05, 14, wf).rotation.x = Math.PI / 2;
    const wfb = new THREE.Group(); wfb.position.z = 0.13; wf.add(wfb); [0, 2.09, 4.19].forEach(a => { const b = rbox(0.24, 0.07, 0.008, SM(0x7ac8e8, 0.4), Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0, 0.02, wfb); b.rotation.z = a; });
    const wfc = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.008, 6, 32), SM(0xf4f4f0, 0.4)); wfc.position.z = 0.14; wf.add(wfc); wf.traverse(o => { o.castShadow = false; });
    // steel table under the bot with 2 chai glasses + a phone
    const stl = SM(0xc8ccd2, 0.2, { metalness: 0.85 });
    rbox(0.7, 0.03, 0.5, stl, 0.42, RY - 0.32, -0.8, 0.01); [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]].forEach(([dx, dz]) => cyl(0.015, 0.015, RY - 0.33, stl, 0.42 + dx, (RY - 0.33) / 2, -0.8 + dz, 8));
    const glassM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35 }); const chaiM = SM(0xb8742e, 0.4);
    [[0.2, -0.7], [0.3, -0.92]].forEach(([gx, gz]) => { cyl(0.032, 0.026, 0.09, glassM, gx, RY - 0.26, gz, 14); cyl(0.029, 0.025, 0.06, chaiM, gx, RY - 0.275, gz, 14); });
    rbox(0.08, 0.008, 0.16, SM(0xf2f2f2, 0.3), 0.62, RY - 0.3, -0.72, 0.01);
    // green plastic chair for Maddie (seat ~0.5)
    const pc = SM(0x2fa860, 0.45);
    rbox(0.46, 0.04, 0.44, pc, -0.2, 0.48, -0.95, 0.03); const bk = rbox(0.46, 0.42, 0.03, pc, -0.2, 0.74, -1.18, 0.03); bk.rotation.x = -0.12;
    [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(([dx, dz]) => rbox(0.04, 0.47, 0.04, pc, -0.2 + dx, 0.235, -0.95 + dz, 0.01));
    // college bag on the floor
    rbox(0.32, 0.4, 0.16, SM(0x2a3a8a, 0.7), -0.75, 0.2, -0.55, 0.06);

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

    const hemi = new THREE.HemisphereLight(0xf4fbff, 0x5a6a50, 0.85); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0d0, 1.5); key.position.set(-2.8, 2.6, 0.8); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2fbff, 0.55); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0xc8f0ff, 0.45); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);

    // ================= EXPLAINER WORLD =================

    // ===== the transfer world (x = NX): coral-to-peach sky, deep teal stage, a globe of 400 tiny phones, two phones joined by a Wi-Fi arc, photos flying across =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff8a6a'); g.addColorStop(0.5, '#ffc49a'); g.addColorStop(1, '#ffe6c8'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), SM(0x0f5a5a, 0.45)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.03, 8, 96), BM(0xfff2d0)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    // (1) globe of tiny phones
    const NG = 400, gloG = new THREE.Group(); gloG.position.set(0, 1.6, -0.6); W.add(gloG);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.75, 40, 24), SM(0x13a39a, 0.4, { emissive: 0x0a5a55, emissiveIntensity: 0.5 })); gloG.add(core);
    const tinyT = K.canvasTex(48, 96, (x, w, h) => { x.fillStyle = '#14181f'; x.beginPath(); x.roundRect(0, 0, w, h, 8); x.fill(); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6fe8ff'); g.addColorStop(1, '#ffd36a'); x.fillStyle = g; x.beginPath(); x.roundRect(4, 6, w - 8, h - 12, 5); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(24, 30); x.lineTo(24, 58); x.stroke(); x.fillRect(21, 28, 6, 26); x.beginPath(); x.moveTo(12, 50); x.lineTo(36, 50); x.lineTo(24, 66); x.fill(); });
    const gI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.14, 0.01), new THREE.MeshBasicMaterial({ map: tinyT, toneMapped: false }), NG); gloG.add(gI);
    const gT = [...Array(NG).keys()].map(i => { const y = 1 - (i + 0.5) / NG * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); });
    // (2) two phones on pedestals, screens redrawn per step
    const mkPhone = (x0, ry, bodyC, pedC) => { const g = new THREE.Group(); g.position.set(x0, 0, -0.3); g.rotation.y = ry; W.add(g);
      cyl(0.36, 0.42, 0.3, SM(pedC, 0.35, { metalness: 0.3 }), 0, 0.15, 0, 40, g); rbox(0.74, 1.48, 0.06, SM(bodyC, 0.25, { metalness: 0.4 }), 0, 1.06, 0, 0.08, g);
      const c = document.createElement('canvas'); c.width = 400; c.height = 800; const x = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.32), new THREE.MeshBasicMaterial({ map: tx, color: 0xd6d6d6, toneMapped: false })); s.position.set(0, 1.06, 0.032); g.add(s);
      return { g, x, tx, st: '' }; };
    const PA = mkPhone(-0.56, 0.3, 0x1f2a24, 0xffffff), PB = mkPhone(0.56, -0.3, 0xe8e8ec, 0xffffff);
    const RR = (x, X, Y, w, hh, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(X, Y, w, hh, r); x.fill(); };
    const TX = (x, s, X, Y, size, col, w = 700, al = 'left') => { x.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; x.fillStyle = col; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(s, X, Y); };
    const PH = [...Array(12).keys()].map(i => ['#ff9a6a', '#6ad0ff', '#ffd36a', '#9ae87a', '#d08aff', '#ff6a9a'][i % 6]);
    const draw = (P, who, state, k) => { const key = state + Math.round(k * 24); if (key === P.st) return; P.st = key; const x = P.x, Wd = 400;
      x.fillStyle = '#f4f7f6'; x.fillRect(0, 0, Wd, 800); TX(x, '9:41', 24, 22, 18, '#333', 700); TX(x, who === 'A' ? 'Android' : 'iPhone', 376, 22, 16, '#777', 700, 'right');
      if (state === 'store') {
        RR(x, 20, 60, 360, 60, 30, '#e8eceb'); TX(x, '🔍 localsend', 50, 90, 22, '#444', 700);
        RR(x, 30, 160, 110, 110, 26, '#13a39a'); TX(x, '⇄', 85, 216, 60, '#fff', 900, 'center');
        TX(x, 'LocalSend', 160, 190, 30, '#14201e', 900); TX(x, 'Free · open source', 160, 230, 18, '#5a6a68', 700);
        const done = k > 0.85; RR(x, 30, 300, 340, 64, 32, done ? '#e8eceb' : '#13a39a'); TX(x, done ? 'Open' : (k > 0.3 ? `Installing… ${Math.round(cl((k - 0.3) / 0.55) * 100)}%` : 'Install'), 200, 333, 24, done ? '#13a39a' : '#fff', 800, 'center');
      } else if (state === 'wifi') {
        TX(x, 'Wi-Fi', 30, 80, 34, '#14201e', 900); RR(x, 20, 120, 360, 80, 18, '#fff'); TX(x, '📶  Hostel_WiFi', 44, 160, 24, '#14201e', 800); TX(x, k > 0.2 ? '✓' : '', 350, 160, 30, '#13a39a', 900, 'center');
        if (k > 0.45) { x.globalAlpha = cl((k - 0.45) * 4); RR(x, 20, 230, 360, 110, 18, '#e8fbf6'); TX(x, 'Same network', 44, 268, 22, '#0d6a5a', 800); TX(x, 'Internet not needed', 44, 306, 20, '#0d6a5a', 700); x.globalAlpha = 1; }
      } else if (state === 'open' || state === 'accept' || state === 'recv' || state === 'done') {
        RR(x, 0, 44, Wd, 90, 0, '#13a39a'); TX(x, 'LocalSend', 200, 89, 30, '#fff', 900, 'center');
        if (state === 'open') { x.strokeStyle = '#13a39a'; x.lineWidth = 6; for (let i = 0; i < 3; i++) { x.globalAlpha = 1 - ((k * 2 + i / 3) % 1); x.beginPath(); x.arc(200, 330, 40 + ((k * 2 + i / 3) % 1) * 110, 0, 7); x.stroke(); } x.globalAlpha = 1; RR(x, 150, 280, 100, 100, 50, '#13a39a'); TX(x, '⇄', 200, 332, 46, '#fff', 900, 'center'); TX(x, who === 'A' ? "Maddie's Android" : "Friend's iPhone", 200, 520, 26, '#14201e', 800, 'center'); TX(x, 'Ready to receive', 200, 560, 20, '#5a6a68', 700, 'center'); }
        else if (state === 'accept') { RR(x, 30, 220, 340, 300, 24, '#fff'); TX(x, "Maddie's Android", 200, 270, 24, '#14201e', 800, 'center'); TX(x, 'wants to send 200 files', 200, 310, 20, '#5a6a68', 700, 'center'); RR(x, 60, 400, 130, 60, 30, '#e8eceb'); TX(x, 'Decline', 125, 431, 20, '#555', 800, 'center'); RR(x, 210, 400, 130, 60, 30, k > 0.5 ? '#0d6a5a' : '#13a39a'); TX(x, 'Accept', 275, 431, 22, '#fff', 800, 'center'); }
        else { const n = state === 'done' ? 200 : Math.round(cl(k) * 200); TX(x, (state === 'done' ? '✓ ' : '') + `Received ${n} / 200`, 30, 175, 24, '#14201e', 800); RR(x, 30, 205, 340, 16, 8, '#e0e6e4'); RR(x, 30, 205, 340 * n / 200, 16, 8, '#13a39a');
          for (let i = 0; i < 12; i++) { if (i / 12 > n / 200 + 0.01) break; RR(x, 22 + (i % 3) * 122, 250 + Math.floor(i / 3) * 122, 112, 112, 10, PH[i]); x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.arc(52 + (i % 3) * 122, 280 + Math.floor(i / 3) * 122, 12, 0, 7); x.fill(); } }
      } else if (state === 'pick' || state === 'sending' || state === 'sent') {
        RR(x, 0, 44, Wd, 90, 0, '#13a39a'); TX(x, 'Send', 200, 89, 30, '#fff', 900, 'center');
        if (state === 'pick') { const sel = Math.round(cl(k / 0.55) * 200); for (let i = 0; i < 12; i++) { RR(x, 22 + (i % 3) * 122, 150 + Math.floor(i / 3) * 112, 112, 102, 10, PH[i]); if (i / 12 < sel / 200) { RR(x, 92 + (i % 3) * 122, 158 + Math.floor(i / 3) * 112, 34, 34, 17, '#13a39a'); TX(x, '✓', 109 + (i % 3) * 122, 176 + Math.floor(i / 3) * 112, 20, '#fff', 900, 'center'); } }
          TX(x, `${sel} photos selected`, 30, 618, 22, '#14201e', 800); TX(x, 'Nearby devices', 30, 660, 18, '#5a6a68', 700); const on = k > 0.75; RR(x, 20, 682, 360, 80, 18, on ? '#13a39a' : '#fff'); TX(x, "📱 Friend's iPhone", 44, 722, 24, on ? '#fff' : '#14201e', 800);
          if (k > 0.72 && k < 0.95) { x.globalAlpha = 1 - (k - 0.72) / 0.23; x.fillStyle = 'rgba(19,163,154,0.5)'; x.beginPath(); x.arc(200, 722, 20 + (k - 0.72) * 300, 0, 7); x.fill(); x.globalAlpha = 1; } }
        else { const n = state === 'sent' ? 200 : Math.round(cl(k) * 200); TX(x, "To: Friend's iPhone", 30, 190, 24, '#14201e', 800); RR(x, 30, 240, 340, 22, 11, '#e0e6e4'); RR(x, 30, 240, 340 * n / 200, 22, 11, '#13a39a'); TX(x, state === 'sent' ? '✓ Sent 200 photos' : `Sending ${n} / 200`, 200, 310, 26, state === 'sent' ? '#0d6a5a' : '#14201e', 800, 'center'); TX(x, 'Original quality', 200, 350, 20, '#5a6a68', 700, 'center'); }
      }
      P.tx.needsUpdate = true; };
    // (3) Wi-Fi arc between the phones + rings + 200 flying photos
    const arcM = new THREE.MeshBasicMaterial({ color: 0x7ff0e0, toneMapped: false, transparent: true, opacity: 0.9 });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.018, 8, 64, Math.PI), arcM); arc.position.set(0, 1.75, -0.3); arc.scale.y = 0.8; W.add(arc);
    const wifiG = new THREE.Group(); wifiG.position.set(0, 2.42, -0.3); W.add(wifiG);
    const wifiR = [0.14, 0.26, 0.38].map((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 32, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true })); m.rotation.z = Math.PI / 4; wifiG.add(m); return m; }); sph(0.04, BM(0xffffff), 0, 0, 0, wifiG);
    const NF = 200, fI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.11, 0.008), new THREE.MeshBasicMaterial({ toneMapped: false }), NF); W.add(fI);
    const fc = new THREE.Color(); for (let i = 0; i < NF; i++) { fc.set(PH[i % 12]); fI.setColorAt(i, fc); }
    const fT = [...Array(NF).keys()].map(() => ({ jy: (rng() - 0.5) * 0.25, jz: (rng() - 0.5) * 0.3, sp: rng() * 6 }));
    const wKey = new THREE.SpotLight(0xfff6e8, 8, 12, 0.7, 0.5, 1.2); wKey.position.set(NX + 1.0, 4.0, 3.2); wKey.target.position.set(NX, 1.0, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0x6ff0e0, 1.6, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.2); S.add(wFill);
    const wWarm = new THREE.PointLight(0xffa070, 1.4, 6, 1.4); wWarm.position.set(NX + 2.2, 1.6, 0.8); S.add(wWarm);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'worried', shock: 'shock' };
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

      wfb.rotation.z = t * 9;
      // (1) globe of phones during the number line
      const inG = t >= C.num - 0.2 && t < C.s1; gloG.visible = inG;
      if (inG) { const d0 = B('num') - 0.6, d1 = B('num') + (E('num') - B('num')) * 0.65;
        for (let i = 0; i < NG; i++) { const ti = d0 + (i / NG) * (d1 - d0), q = ez(cl((t - ti) / 0.45)), v = gT[i], R = 0.85 + (1 - q) * 1.6;
          dummy.position.set(v.x * R, v.y * R, v.z * R); dummy.lookAt(v.x * 3, v.y * 3, v.z * 3); dummy.scale.setScalar(q < 0.01 ? 0.0001 : 1); dummy.updateMatrix(); gI.setMatrixAt(i, dummy.matrix); }
        gI.instanceMatrix.needsUpdate = true; gloG.rotation.y = t * 0.35; core.scale.setScalar(Math.max(0.001, eb(pr(t, C.num - 0.1, C.num + 0.5)))); }
      // (2) the two phones
      const inP = t >= C.s1 && t < C.cta; PA.g.visible = PB.g.visible = inP;
      const s1a = B('s1') + (E('s1') - B('s1')) * 0.3, wm = B('wow') + (E('wow') - B('wow')) * 0.75;
      if (t < C.s2) { const k = pr(t, s1a, E('s1')); draw(PA, 'A', 'store', k); draw(PB, 'B', 'store', pr(t, s1a + 0.3, E('s1'))); }
      else if (t < C.ok) { const k = pr(t, C.s2 + 0.1, E('s2')); draw(PA, 'A', 'wifi', k); draw(PB, 'B', 'wifi', k); }
      else if (t < C.s3) { draw(PA, 'A', 'open', (t * 0.5) % 1); draw(PB, 'B', 'open', (t * 0.5 + 0.3) % 1); }
      else if (t < C.wow) { draw(PA, 'A', 'pick', pr(t, C.s3 + 0.2, E('s3'))); draw(PB, 'B', 'open', (t * 0.5 + 0.3) % 1); }
      else if (t < wm) { const k = pr(t, C.wow + 0.5, wm); draw(PA, 'A', 'sending', k); if (t < C.wow + 0.5) draw(PB, 'B', 'accept', pr(t, C.wow, C.wow + 0.5)); else draw(PB, 'B', 'recv', k); }
      else { draw(PA, 'A', 'sent', 1); draw(PB, 'B', 'done', 1); }
      PA.g.position.y = Math.sin(t * 1.3) * 0.02; PB.g.position.y = Math.sin(t * 1.3 + 1) * 0.02;
      // (3) arc + wifi from step two; photos fly during wow
      arc.visible = wifiG.visible = t >= C.s2 + 0.3 && t < C.cta; arc.scale.x = ez(pr(t, C.s2 + 0.3, C.s2 + 1.0)) + 0.001;
      wifiR.forEach((m, i) => { m.material.opacity = 0.35 + 0.65 * (Math.sin(t * 6 - i * 1.2) * 0.5 + 0.5); });
      const fly = t >= C.wow + 0.5 && t < wm + 1.0; fI.visible = fly;
      if (fly) { const t0 = C.wow + 0.5, t1 = wm;
        for (let i = 0; i < NF; i++) { const ti = t0 + (i / NF) * (t1 - t0 - 0.6), q = cl((t - ti) / 0.6), f = fT[i], a = Math.PI * (1 - q);
          dummy.position.set(Math.cos(a) * 0.56, 1.75 + Math.sin(a) * 0.62 + f.jy, -0.3 + f.jz); dummy.rotation.set(0, 0, q * f.sp); dummy.scale.setScalar(q <= 0 || q >= 1 ? 0.0001 : 1); dummy.updateMatrix(); fI.setMatrixAt(i, dummy.matrix); }
        fI.instanceMatrix.needsUpdate = true; }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      globe: [P([NX + 0.3, 1.9, 4.2], [NX, 1.6, -0.6], 46), P([NX + 0.1, 1.8, 3.7], [NX, 1.6, -0.6], 46)],
      duo: [P([NX + 0.05, 1.35, 3.6], [NX, 1.25, -0.3], 52), P([NX + 0.0, 1.33, 3.3], [NX, 1.25, -0.3], 52)],
      phA: [P([NX - 0.3, 1.12, 1.95], [NX - 0.56, 1.06, -0.3], 40), P([NX - 0.35, 1.1, 1.75], [NX - 0.56, 1.06, -0.3], 40)],
      phB: [P([NX + 0.3, 1.12, 1.95], [NX + 0.56, 1.06, -0.3], 40), P([NX + 0.35, 1.1, 1.75], [NX + 0.56, 1.06, -0.3], 40)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'globe'], [C.shock, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.3, 'duo'], [C.s2, 'duo'], [C.ok, 'mad'], [C.s3, 'phA'], [C.wow, 'duo'], [B('wow') + (E('wow') - B('wow')) * 0.75, 'phB'], [C.safe, 'robo'], [C.cta, 'cta']];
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

      const s1a = B('s1') + (E('s1') - B('s1')) * 0.3;
      label(t, 0.35, C.num, '📸 200 photos · Android → iPhone · no cable', 'rgba(150,60,20,0.92)');
      if (t >= B('num') + 0.1 && t < C.s1) { chip('35 million+ downloads', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('LocalSend · free · open source', 540, 325, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: localsend.org · checked 14 Dec 2026', 540, 400, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.s1 + 0.1, C.s2, '1️⃣ Install LocalSend on both', DARK, '#ffd34a', 230);
      label(t, C.s2 + 0.1, C.ok, '2️⃣ Same Wi-Fi · no internet needed', DARK, '#7ff0e0', 230);
      label(t, C.s3 + 0.1, C.wow, "3️⃣ Send → pick photos → tap friend's phone", DARK, '#ffd34a', 230);
      label(t, C.wow + 0.1, C.safe, '✅ Full quality · any phone or laptop', DARK, '#7ff0e0', 230);
      label(t, C.safe + 0.1, C.cta, '🔓 Open source · no ads · no account', DARK, '#ffd34a', 230);
      endCard(t, '📲 Android ⇄ iPhone, free', 'Link in the first comment 👇', '📤 Send to your iPhone friend');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.shock, C.s1, C.ok, C.s3, C.wow, C.safe, C.cta];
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

    const wm = B('wow') + (E('wow') - B('wow')) * 0.75;
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.2 + i * 0.35, 0.15]);
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.25], ['pop', E('s1') - 0.3, 0.3], ['whoosh', C.s2, 0.3], ['chime', C.s2 + 1.0, 0.25], ['whoosh', C.ok, 0.25]);
    sfx.push(['whoosh', C.s3, 0.3], ['pop', E('s3') - 0.4, 0.3], ['whoosh', C.wow, 0.3], ['whoosh', C.wow + 0.8, 0.2], ['chime', wm, 0.4], ['whoosh', C.safe, 0.25], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
