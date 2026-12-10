/* @maddiee.makess series B — RBI UDGAM (free): find unclaimed money in old bank accounts. Grandparents' room (turquoise/red-oxide, morning sun); emerald + brass vault explainer. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x1e3a36, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(881);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Grandparents' room in an old house, late-morning sun: turquoise lime-wash walls over a cream dado, red-oxide floor, steel almirah, window with green grills, garlanded photo, side table with passbooks under the bot
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#9c3b2c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { x.fillStyle = ['#8a3326', '#b04a38', '#7a2c20', '#a8473a'][i % 4]; x.globalAlpha = 0.45; x.fillRect(Math.random() * w, Math.random() * h, 3, 3); } x.globalAlpha = 1; x.strokeStyle = 'rgba(40,10,5,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.35 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#3fb3ac'; x.fillRect(0, 0, w, h); x.fillStyle = '#f1e6cc'; x.fillRect(0, h * 0.74, w, h * 0.26); x.fillStyle = '#c0392b'; x.fillRect(0, h * 0.735, w, 3); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(20,70,70,${Math.random() * 0.08})`; x.fillRect(Math.random() * w, Math.random() * h * 0.72, 5, 7); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // window on the left wall: wooden frame, green grills, bright sky behind
    const winG = new THREE.Group(); winG.position.set(-1.93, 1.55, -0.2); winG.rotation.y = Math.PI / 2; S.add(winG);
    const skyM = new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe6ff'); g.addColorStop(1, '#fff6dc'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#6fae5a'; x.beginPath(); x.ellipse(20, h, 34, 30, 0, 0, 7); x.fill(); }), toneMapped: false });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), skyM); sky.position.z = 0.005; winG.add(sky);
    const frM = SM(0x6b4423, 0.6); [[0, 0.58, 1.02, 0.07], [0, -0.58, 1.02, 0.07]].forEach(([x0, y0, w0, h0]) => rbox(w0, h0, 0.08, frM, x0, y0, 0.03, 0.01, winG)); [-0.48, 0.48].forEach(x0 => rbox(0.07, 1.22, 0.08, frM, x0, 0, 0.03, 0.01, winG));
    const grM = SM(0x2f7a4a, 0.4, { metalness: 0.4 }); for (let i = -3; i <= 3; i++) rbox(0.018, 1.1, 0.018, grM, i * 0.12, 0, 0.05, 0.004, winG); [-0.3, 0.3].forEach(y0 => rbox(0.9, 0.018, 0.018, grM, 0, y0, 0.05, 0.004, winG));
    // sun patch on the floor from the window
    const sunT = K.canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, 'rgba(255,226,150,0.55)'); g.addColorStop(1, 'rgba(255,226,150,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const sunP = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), new THREE.MeshBasicMaterial({ map: sunT, transparent: true, depthWrite: false })); sunP.rotation.x = -Math.PI / 2; sunP.position.set(-1.0, 0.004, 0.1); S.add(sunP);
    // steel almirah (grey-green) against the back wall, left
    const alm = SM(0x8fa39a, 0.4, { metalness: 0.45 });
    rbox(0.78, 1.8, 0.5, alm, -1.3, 0.9, -1.68, 0.02); rbox(0.005, 1.7, 0.01, SM(0x4a5550, 0.5), -1.3, 0.92, -1.425, 0.002);
    [-1.34, -1.26].forEach(hx => rbox(0.02, 0.16, 0.03, SM(0xd8d8d0, 0.2, { metalness: 0.8 }), hx, 1.0, -1.415, 0.008));
    for (let i = 0; i < 3; i++) rbox(0.3 - i * 0.04, 0.12, 0.3, SM([0xd4a24c, 0x7a3b2a, 0x3a6a8a][i], 0.6), -1.3 + (i - 1) * 0.02, 1.86 + i * 0.12, -1.7, 0.02);  // old suitcases/boxes on top
    // garlanded photo frame of Thatha (generic portrait) above the table
    const frT = K.canvasTex(200, 250, (x, w, h) => { x.fillStyle = '#e9dcc0'; x.fillRect(0, 0, w, h); x.fillStyle = '#8c7a5c'; x.fillRect(0, h * 0.75, w, h * 0.25); x.fillStyle = '#c99a72'; x.beginPath(); x.ellipse(w / 2, h * 0.42, w * 0.2, h * 0.17, 0, 0, 7); x.fill(); x.fillStyle = '#f2f2f2'; x.beginPath(); x.ellipse(w / 2, h * 0.3, w * 0.21, h * 0.07, 0, Math.PI, 0); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(w / 2, h * 0.98, w * 0.42, h * 0.3, 0, 0, 7); x.fill(); x.strokeStyle = '#333'; x.lineWidth = 4; x.strokeRect(w * 0.36, h * 0.4, w * 0.11, h * 0.04); x.strokeRect(w * 0.53, h * 0.4, w * 0.11, h * 0.04); });
    rbox(0.5, 0.6, 0.04, SM(0x4a2e18, 0.5), 0.15, 2.05, -1.92, 0.01);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5), new THREE.MeshStandardMaterial({ map: frT, roughness: 0.7 })); pic.position.set(0.15, 2.05, -1.895); S.add(pic);
    const garM = [SM(0xffa21a, 0.6), SM(0xfff2e0, 0.6), SM(0xe0402a, 0.6)];
    for (let i = 0; i <= 26; i++) { const a = Math.PI * (i / 26); sph(0.028, garM[i % 3], 0.15 + Math.cos(a) * 0.27, 2.32 - Math.sin(a) * 0.62 + (i > 3 && i < 23 ? 0 : 0), -1.87); }
    // wall calendar (right)
    const calT = K.canvasTex(160, 220, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8642a'; x.fillRect(0, 0, w, 90); x.fillStyle = '#ffd34a'; x.beginPath(); x.arc(w / 2, 45, 30, 0, 7); x.fill(); x.fillStyle = '#c0392b'; x.font = '800 18px sans-serif'; x.textAlign = 'center'; x.fillText('DECEMBER', w / 2, 112); x.fillStyle = '#777'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) x.fillRect(10 + c * 20, 128 + r * 18, 12, 9); });
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.47), new THREE.MeshStandardMaterial({ map: calT, roughness: 0.9 })); cal.position.set(1.35, 1.75, -1.93); S.add(cal);
    // ceiling fan (only the downrod + blades peek at the top)
    const fanG = new THREE.Group(); fanG.position.set(0.1, 3.05, -0.6); S.add(fanG); cyl(0.015, 0.015, 0.4, SM(0x7a5a3a, 0.5), 0, 0.2, 0, 8, fanG); cyl(0.09, 0.09, 0.08, SM(0x7a5a3a, 0.5), 0, 0, 0, 20, fanG);
    const blades = new THREE.Group(); fanG.add(blades); [0, 2.09, 4.19].forEach(a => { const b = rbox(0.6, 0.012, 0.1, SM(0x8a6a48, 0.5), Math.cos(a) * 0.36, -0.02, Math.sin(a) * 0.36, 0.005, blades); b.rotation.y = -a; });
    // wooden easy chair for Maddie (seat ~0.5)
    const teak = SM(0x7a4a26, 0.5);
    rbox(0.56, 0.05, 0.5, teak, -0.2, 0.48, -0.95, 0.02); rbox(0.5, 0.04, 0.44, SM(0xc2552e, 0.8), -0.2, 0.515, -0.95, 0.02);
    const bk = rbox(0.56, 0.6, 0.05, teak, -0.2, 0.8, -1.22, 0.02); bk.rotation.x = -0.12;
    [[-0.26, -0.22], [0.26, -0.22], [-0.26, 0.22], [0.26, 0.22]].forEach(([dx, dz]) => rbox(0.05, 0.48, 0.05, teak, -0.2 + dx, 0.24, -0.95 + dz, 0.01));
    [-0.3, 0.3].forEach(dx => rbox(0.06, 0.04, 0.52, teak, -0.2 + dx, 0.68, -0.95, 0.01));
    // side table under the bot: old passbooks, a brass lamp, a tin box
    const tw = SM(0x5c3a1e, 0.55); rbox(0.6, 0.04, 0.44, tw, 0.4, RY - 0.32, -0.8, 0.01); [[-0.26, -0.18], [0.26, -0.18], [-0.26, 0.18], [0.26, 0.18]].forEach(([dx, dz]) => rbox(0.04, RY - 0.34, 0.04, tw, 0.4 + dx, (RY - 0.34) / 2, -0.8 + dz, 0.01));
    const pbCols = [0x1f4f9a, 0x8a1f2a, 0x2f6b3a, 0x1f4f9a];
    pbCols.forEach((c, i) => { const p = rbox(0.15, 0.014, 0.22, SM(c, 0.7), 0.3 + (rng() - 0.5) * 0.03, RY - 0.29 + i * 0.016, -0.75, 0.003); p.rotation.y = (rng() - 0.5) * 0.4; });
    const brass = SM(0xc99a3a, 0.3, { metalness: 0.8 }); cyl(0.05, 0.07, 0.03, brass, 0.58, RY - 0.285, -0.9, 16); cyl(0.012, 0.012, 0.14, brass, 0.58, RY - 0.2, -0.9, 8); cyl(0.04, 0.03, 0.03, brass, 0.58, RY - 0.12, -0.9, 16);
    rbox(0.12, 0.07, 0.09, SM(0x2a6e8a, 0.4, { metalness: 0.5 }), 0.2, RY - 0.265, -0.92, 0.01);
    // a rolled jute mat + slippers on the floor
    const mat = cyl(0.07, 0.07, 0.7, SM(0xc9a46a, 0.9), 1.15, 0.07, -1.6, 14); mat.rotation.z = Math.PI / 2;
    [-0.06, 0.06].forEach(dx => rbox(0.08, 0.02, 0.22, SM(0x2a2a2a, 0.6), 0.35 + dx, 0.01, -0.2, 0.01));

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

    const hemi = new THREE.HemisphereLight(0xfff4e0, 0x5a2a20, 0.8); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffe2a8, 1.45); key.position.set(-2.8, 2.4, 0.6); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2fbff, 0.55); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x8fe0d8, 0.5); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);

    // ================= EXPLAINER WORLD =================

    // ===== the forgotten-money vault (x = NX): deep emerald walls, brass + cream, a mountain of note bundles, round vault door, the phone, a bank =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04261e'); g.addColorStop(0.5, '#0d4a3a'); g.addColorStop(1, '#1c6a52'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), SM(0xf1e6cc, 0.5)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.03, 8, 96), SM(0xd4a63a, 0.25, { metalness: 0.9 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    const brassM = SM(0xd4a63a, 0.25, { metalness: 0.9 });
    // round vault door behind (brass rim, spokes wheel)
    const vault = new THREE.Group(); vault.position.set(0, 1.9, -2.6); W.add(vault);
    const vd = cyl(1.6, 1.6, 0.3, SM(0x9aa6a0, 0.3, { metalness: 0.75 }), 0, 0, 0, 64, vault); vd.rotation.x = Math.PI / 2;
    const vr = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.1, 12, 64), brassM); vr.position.z = 0.15; vault.add(vr);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; sph(0.06, brassM, Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0.18, vault); }
    const wheel = new THREE.Group(); wheel.position.z = 0.3; vault.add(wheel); const wh0 = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 10, 40), brassM); wheel.add(wh0);
    for (let i = 0; i < 3; i++) { const sp = rbox(1.1, 0.06, 0.06, brassM, 0, 0, 0, 0.02, wheel); sp.rotation.z = i * Math.PI / 3; }
    // (1) mountain of rupee note bundles
    const noteT = K.canvasTex(200, 100, (x, w, h) => { x.fillStyle = '#c8d8a8'; x.fillRect(0, 0, w, h); x.fillStyle = '#9fb880'; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14); x.fillStyle = '#f4ead0'; x.fillRect(w * 0.42, 0, w * 0.16, h); x.fillStyle = '#5a7a48'; x.font = '900 46px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('₹', w * 0.22, h / 2 + 2); x.fillText('₹', w * 0.78, h / 2 + 2); });
    const NB = 320, pileG = new THREE.Group(); pileG.position.set(0, 0, -0.6); W.add(pileG);
    const bunM = new THREE.MeshStandardMaterial({ map: noteT, roughness: 0.75 });
    const bunI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.3, 0.1, 0.15), bunM, NB); bunI.castShadow = true; bunI.receiveShadow = true; pileG.add(bunI);
    const bT = []; { let n = 0; for (let lay = 0; n < NB; lay++) { const r = Math.max(0.15, 1.5 - lay * 0.17); const cnt = Math.max(1, Math.round(r * 9)); for (let j = 0; j < cnt && n < NB; j++, n++) { const a = j / cnt * Math.PI * 2 + lay * 0.5, rr0 = r * Math.sqrt(rng()); bT.push({ x: Math.cos(a) * rr0, y: 0.05 + lay * 0.095, z: Math.sin(a) * rr0, ry: rng() * Math.PI }); } } }
    // (2) the giant phone on a brass pedestal, screen redrawn per step
    const phG = new THREE.Group(); phG.position.set(0, 0, -0.3); W.add(phG);
    cyl(0.42, 0.5, 0.36, brassM, 0, 0.18, 0, 48, phG);
    const body = rbox(0.86, 1.72, 0.07, SM(0x14181f, 0.25, { metalness: 0.4 }), 0, 1.24, 0, 0.09, phG);
    const SW = 480, SH = 960, sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d'); const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.56), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false })); scr.position.set(0, 1.24, 0.037); phG.add(scr);
    const phLt = new THREE.PointLight(0xfff2d0, 1.4, 3, 1.5); phLt.position.set(0, 1.3, 0.8); phG.add(phLt);
    const rRect = (x, y, w, hh, r, f) => { sx.fillStyle = f; sx.beginPath(); sx.roundRect(x, y, w, hh, r); sx.fill(); };
    const st = (s, x, y, size, col, w = 700, al = 'left') => { sx.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; sx.fillStyle = col; sx.textAlign = al; sx.textBaseline = 'middle'; sx.fillText(s, x, y); };
    const field = (y, lab, val, on, k = 1) => { st(lab, 40, y, 22, '#5a6a64', 700); rRect(36, y + 18, 408, 62, 12, '#fff'); sx.strokeStyle = on ? '#e0a020' : '#c9d4cf'; sx.lineWidth = on ? 4 : 2; sx.beginPath(); sx.roundRect(36, y + 18, 408, 62, 12); sx.stroke(); const n = Math.round(val.length * cl(k)); st(val.slice(0, n), 56, y + 50, 26, '#14302a', 700); };
    let scrState = '';
    const drawScr = (state, k) => { const key = state + Math.round(k * 30); if (key === scrState) return; scrState = key;
      sx.fillStyle = '#f4f1e6'; sx.fillRect(0, 0, SW, SH);
      rRect(0, 0, SW, 70, 0, '#0d4a3a'); rRect(20, 16, 440, 40, 20, '#ffffff'); st('🔒 udgam.rbi.org.in', 240, 37, 21, '#14302a', 700, 'center');
      rRect(0, 70, SW, 130, 0, '#e8dcc0'); st('UDGAM', 240, 118, 48, '#0d4a3a', 900, 'center'); st('Search unclaimed deposits', 240, 168, 22, '#5a4a2a', 700, 'center');
      if (state === 'reg') {
        st('Register', 40, 250, 30, '#14302a', 800);
        field(290, 'Name', 'Maddie', k > 0.1 && k < 0.45, pr(k, 0.1, 0.4));
        field(400, 'Mobile number', '98XXXXXX10', k >= 0.45 && k < 0.8, pr(k, 0.45, 0.75));
        rRect(36, 540, 408, 70, 35, k > 0.8 ? '#0d4a3a' : '#9fb3aa'); st(k > 0.85 ? '✓ OTP verified' : 'Get OTP', 240, 576, 26, '#fff', 800, 'center');
      } else if (state === 'search') {
        st('Search', 40, 250, 30, '#14302a', 800);
        field(290, "Account holder's name", 'R. Venkata Rao', k < 0.35, pr(k, 0.02, 0.3));
        st('Banks', 40, 410, 22, '#5a6a64', 700); ['Bank A', 'Bank B', 'Bank C', 'Bank D'].forEach((b, i) => { const on = k > 0.38 + i * 0.07; const bx = 36 + (i % 2) * 208, by = 430 + Math.floor(i / 2) * 62; rRect(bx, by, 200, 52, 26, on ? '#0d4a3a' : '#fff'); st((on ? '✓ ' : '') + b, bx + 100, by + 27, 22, on ? '#fff' : '#14302a', 700, 'center'); });
        field(570, 'PAN or date of birth', '12 / 03 / 1948', k > 0.7, pr(k, 0.7, 0.92));
        rRect(36, 690, 408, 70, 35, k > 0.92 ? '#e0a020' : '#9fb3aa'); st('🔍 Search', 240, 726, 26, '#fff', 800, 'center');
      } else {
        st('Results', 40, 250, 30, '#14302a', 800);
        const sh0 = cl(k * 4); sx.globalAlpha = sh0; rRect(36, 290, 408, 250, 18, '#ffffff'); sx.strokeStyle = '#1f9a6a'; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(36, 290, 408, 250, 18); sx.stroke();
        rRect(56, 310, 150, 40, 20, '#d8f5e6'); st('✓ Match found', 131, 331, 20, '#0d6a4a', 800, 'center');
        st('R. Venkata Rao', 60, 385, 28, '#14302a', 800); st('Bank B · old savings account', 60, 428, 22, '#5a6a64', 700); st('Ref no: UDRN…', 60, 468, 22, '#5a6a64', 700); st('Claim at Bank B →', 60, 510, 22, '#0d4a3a', 800); sx.globalAlpha = 1;
        if (k > 0.4) { sx.globalAlpha = cl((k - 0.4) * 4); rRect(36, 580, 408, 160, 18, '#fff8e6'); st('Next: visit the bank', 60, 620, 24, '#5a4a2a', 800); st('with KYC + the reference', 60, 660, 22, '#5a4a2a', 700); st('The bank settles the claim', 60, 700, 22, '#5a4a2a', 700); sx.globalAlpha = 1; }
      }
      sTex.needsUpdate = true; };
    // (3) the bank: cream building with columns; a passbook flies in, coins pour back out
    const bankG = new THREE.Group(); bankG.position.set(1.9, 0, -0.9); W.add(bankG);
    rbox(1.3, 0.12, 0.9, SM(0xe9dfc6, 0.6), 0, 0.06, 0, 0.02, bankG); rbox(1.2, 0.08, 0.8, SM(0xe9dfc6, 0.6), 0, 0.16, 0, 0.02, bankG);
    for (let i = 0; i < 5; i++) cyl(0.06, 0.07, 0.9, SM(0xf6f0e0, 0.5), -0.48 + i * 0.24, 0.65, 0.25, 16, bankG);
    rbox(1.2, 0.9, 0.5, SM(0xd8ccb0, 0.7), 0, 0.65, -0.12, 0.02, bankG); rbox(1.3, 0.1, 0.9, SM(0xe9dfc6, 0.6), 0, 1.15, 0, 0.02, bankG);
    const tri = new THREE.Shape(); tri.moveTo(-0.68, 0); tri.lineTo(0.68, 0); tri.lineTo(0, 0.36); tri.lineTo(-0.68, 0); const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.9, bevelEnabled: false }), SM(0xe9dfc6, 0.6)); roof.position.set(0, 1.2, -0.45); roof.castShadow = true; bankG.add(roof);
    const bankSign = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.16), new THREE.MeshBasicMaterial({ map: K.canvasTex(320, 72, (x, w, h) => { x.fillStyle = '#0d4a3a'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd34a'; x.font = '900 46px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BANK', w / 2, h / 2 + 2); }), toneMapped: false })); bankSign.position.set(0, 1.12, 0.46); bankG.add(bankSign);
    const pass = rbox(0.34, 0.05, 0.46, SM(0x2a64c8, 0.5), 0, 0, 0, 0.01, W);
    const coinM = SM(0xf0c040, 0.3, { metalness: 0.6, emissive: 0x6a4a00, emissiveIntensity: 0.5 }); const NCo = 60;
    const coinI = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.015, 20), coinM, NCo); coinI.castShadow = true; W.add(coinI);
    const cT = [...Array(NCo).keys()].map(i => ({ d: rng() * 0.9, vx: (rng() - 0.5) * 1.4, vz: 0.8 + rng() * 1.0, vy: 1.4 + rng() * 1.2, sp: rng() * 6 }));
    // (4) safe: a big brass seal with a tick + a red crossed-out "agent fee" coin
    const sealG = new THREE.Group(); sealG.position.set(0, 1.5, -0.4); W.add(sealG);
    const seal = cyl(0.6, 0.6, 0.12, brassM, 0, 0, 0, 48, sealG); seal.rotation.x = Math.PI / 2;
    const sealF = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), new THREE.MeshBasicMaterial({ map: K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#0d4a3a'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.strokeStyle = '#ffd34a'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, 132); x.lineTo(112, 176); x.lineTo(190, 86); x.stroke(); x.fillStyle = '#fff'; x.font = '800 26px sans-serif'; x.textAlign = 'center'; x.fillText('OFFICIAL', 128, 224); }), toneMapped: false })); sealF.position.z = 0.065; sealG.add(sealF);
    const feeG = new THREE.Group(); feeG.position.set(0.42, 0.75, 0.1); W.add(feeG);
    const fee = cyl(0.3, 0.3, 0.06, coinM, 0, 0, 0, 40, feeG); fee.rotation.x = Math.PI / 2;
    const feeF = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), new THREE.MeshBasicMaterial({ map: K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#e8b830'; x.fillRect(0, 0, w, h); x.fillStyle = '#7a5a10'; x.font = '900 52px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FEE', 64, 66); }), toneMapped: false })); feeF.position.z = 0.032; feeG.add(feeF);
    [0.8, -0.8].forEach(a => { const b = rbox(0.75, 0.08, 0.04, BM(0xe5484d), 0, 0, 0.07, 0.02, feeG); b.rotation.z = a; });
    const wKey = new THREE.SpotLight(0xfff0d0, 9, 12, 0.65, 0.5, 1.2); wKey.position.set(NX + 1.2, 4.0, 3.0); wKey.target.position.set(NX + 0.4, 0.8, -0.5); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0x6fe0b8, 2.0, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.2); S.add(wFill);
    const wGold = new THREE.PointLight(0xffc860, 1.6, 6, 1.4); wGold.position.set(NX + 2.2, 1.6, 0.8); S.add(wGold);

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

      blades.rotation.y = t * 4; wheel.rotation.z = t * 0.25;
      // (1) the note mountain rises during the number line, stays through the shock
      const inPile = t >= C.num - 0.2 && t < C.s1; pileG.visible = vault.visible = inPile;
      if (inPile) { const d0 = B('num') + 0.1, d1 = E('num') - 0.2;
        for (let i = 0; i < NB; i++) { const ti = d0 + (i / NB) * (d1 - d0), q = ez(cl((t - ti) / 0.4)), f = bT[i];
          dummy.position.set(f.x, f.y + (1 - q) * 2.2, f.z); dummy.rotation.set((1 - q) * 1.5, f.ry + (1 - q) * 2, 0); dummy.scale.setScalar(q < 0.01 ? 0.0001 : 1); dummy.updateMatrix(); bunI.setMatrixAt(i, dummy.matrix); }
        bunI.instanceMatrix.needsUpdate = true; pileG.rotation.y = t * 0.12; }
      // (2) phone: steps 1-3
      const inPh = t >= C.s1 && t < C.s3; phG.visible = inPh;
      if (t < C.s2) drawScr('reg', pr(t, B('s1') + (E('s1') - B('s1')) * 0.55, E('s1')));
      else if (t < C.s3) drawScr('search', pr(t, C.s2 + 0.2, E('s2') - 0.1));
      else drawScr('match', pr(t, C.s3 + 0.2, E('s3')));
      phG.rotation.y = Math.sin(t * 0.6) * 0.06;
      // (3) the bank, passbook flight, coins back
      const inBank = t >= C.s3 && t < C.wow; bankG.visible = inBank;
      const s3a = C.s3 + 0.3, s3b = B('s3') + (E('s3') - B('s3')) * 0.5;
      { const q = ez(pr(t, s3a, s3b)); pass.visible = inBank && q > 0 && q < 1; pass.position.set(lerp(0.9, 1.9, q), 1.0 + Math.sin(q * Math.PI) * 0.7 - q * 0.3, lerp(0.8, -0.2, q)); pass.rotation.set(q * 6.28 + 0.6, q * 1.5, 0.2); }
      coinI.visible = inBank && t > s3b;
      if (coinI.visible) { for (let i = 0; i < NCo; i++) { const c = cT[i]; const tt = Math.max(0, t - s3b - c.d * 0.8); const y = Math.max(0.01, 0.6 + c.vy * tt - 4.9 * tt * tt);
          dummy.position.set(1.9 + c.vx * Math.min(tt, 0.8), y, 0.5 + c.vz * Math.min(tt, 0.8)); dummy.rotation.set(tt * c.sp, 0, tt * c.sp * 0.5); dummy.scale.setScalar(tt <= 0 ? 0.0001 : 1); dummy.updateMatrix(); coinI.setMatrixAt(i, dummy.matrix); }
        coinI.instanceMatrix.needsUpdate = true; }
      // (4) safe
      const inSafe = t >= C.safe && t < C.cta; sealG.visible = feeG.visible = inSafe;
      if (inSafe) { const k = eb(pr(t, C.safe + 0.1, C.safe + 0.6)); sealG.scale.setScalar(Math.max(0.001, k * 0.8)); sealG.rotation.y = Math.sin(t * 1.2) * 0.25; const k2 = eb(pr(t, B('safe') + (E('safe') - B('safe')) * 0.5, B('safe') + (E('safe') - B('safe')) * 0.5 + 0.4)); feeG.scale.setScalar(Math.max(0.001, k2)); feeG.rotation.z = Math.sin(t * 3) * 0.1; }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      pile: [P([NX + 0.3, 1.9, 3.9], [NX, 1.1, -0.6], 46), P([NX + 0.1, 2.3, 3.4], [NX, 1.3, -0.6], 46)],
      phone: [P([NX + 0.05, 1.2, 2.95], [NX, 1.15, -0.3], 42), P([NX + 0.02, 1.18, 2.7], [NX, 1.15, -0.3], 42)],
      bank: [P([NX + 1.6, 1.45, 2.9], [NX + 1.6, 0.75, -0.8], 46), P([NX + 1.65, 1.4, 2.6], [NX + 1.65, 0.75, -0.8], 46)],
      safe: [P([NX + 0.15, 1.3, 3.5], [NX + 0.15, 1.15, -0.4], 46), P([NX + 0.15, 1.28, 3.2], [NX + 0.15, 1.15, -0.4], 46)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'pile'], [C.shock, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.45, 'phone'], [C.s3, 'bank'], [C.wow, 'mad'], [C.safe, 'safe'], [C.cta, 'cta']];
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

      label(t, 0.35, C.num, "🏦 Thatha's old accounts… ₹ ?", 'rgba(120,30,30,0.92)');
      if (t >= B('num') + 0.1 && t < C.s1) { chip('₹98,073 crore unclaimed', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip("sitting in RBI's DEA Fund", 540, 325, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: MoS Finance, Rajya Sabha · 11 Aug 2026 (as of 31 Jan 2026)', 540, 400, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.s1 + 0.2, B('s1') + (E('s1') - B('s1')) * 0.45, '✨ UDGAM · free · by RBI', '#0d4a3a');
      label(t, B('s1') + (E('s1') - B('s1')) * 0.45, C.s2, '1️⃣ udgam.rbi.org.in → sign up (mobile)', DARK, '#ffd34a', 230);
      label(t, C.s2 + 0.1, C.s3, '2️⃣ Name + banks + PAN / DOB', DARK, '#ffd34a', 230);
      label(t, C.s3 + 0.1, C.wow, '3️⃣ Match? Claim it at that bank', DARK, '#7fe0c0', 230);
      label(t, C.wow + 0.1, C.safe, '👴 Late family member? Heirs can claim too', DARK, '#ffd34a', 230);
      label(t, C.safe + 0.1, C.cta, '⚠️ Only the RBI site · never pay an agent', DARK, '#7fe0c0', 230);
      endCard(t, '💰 Old bank money? Find it free', 'Link in the first comment 👇', '📤 Send to your parents');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.shock, C.s1, C.s3, C.wow, C.safe, C.cta];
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
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.25], ['pop', B('s1') + (E('s1') - B('s1')) * 0.55, 0.3], ['whoosh', C.s2, 0.3], ['pop', E('s2') - 0.5, 0.25]);
    sfx.push(['whoosh', C.s3, 0.3], ['chime', B('s3') + (E('s3') - B('s3')) * 0.5, 0.35], ['whoosh', C.wow, 0.25], ['whoosh', C.safe, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
