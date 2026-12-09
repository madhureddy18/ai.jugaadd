/* @maddiee.makess series B — Squoosh (Google, free): shrink a photo under 50 KB for forms. Night net-cafe set; lilac/peach squeeze-studio explainer. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x2a2418, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(883);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Small-town net cafe at night: mustard walls over bottle-green dado, tube light, sign board, old boxy monitors on a counter, printer under the bot
    const S_W = 0xe0b040, S_G = 0x2b6a4e;
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b9b2a4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { const c = ['#8f8676', '#d8d0c0', '#6e6658', '#a8463a', '#e8e0d0'][i % 5]; x.fillStyle = c; x.globalAlpha = 0.55; x.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); } x.globalAlpha = 1; x.strokeStyle = 'rgba(60,55,45,0.4)'; x.lineWidth = 2; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#e0b040'; x.fillRect(0, 0, w, h); x.fillStyle = '#2b6a4e'; x.fillRect(0, h * 0.72, w, h * 0.28); x.fillStyle = '#f3e3b0'; x.fillRect(0, h * 0.715, w, 3); for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(90,60,10,${Math.random() * 0.06})`; x.fillRect(Math.random() * w, Math.random() * h * 0.7, 4, 6); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // sign board
    const signT = K.canvasTex(1024, 300, (x, w, h) => { x.fillStyle = '#163d2e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f5d04a'; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 24); x.fillStyle = '#ffd94a'; x.font = '900 120px sans-serif'; x.textAlign = 'center'; x.fillText('NET CAFE', w / 2, 140); x.fillStyle = '#ffffff'; x.font = '700 46px sans-serif'; x.fillText('XEROX · PRINTOUT · ONLINE FORMS', w / 2, 220); x.fillStyle = '#ff9a7a'; x.font = '700 36px sans-serif'; x.fillText('PHOTO RESIZE HERE', w / 2, 272); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.64), new THREE.MeshStandardMaterial({ map: signT, roughness: 0.6, emissive: 0xffffff, emissiveMap: signT, emissiveIntensity: 0.18 })); sign.position.set(0.35, 2.3, -1.93); S.add(sign);
    // tube light on the left wall + one on the back wall
    const tubeM = BM(0xeaf8ff);
    const tube1 = cyl(0.025, 0.025, 1.1, tubeM, -1.92, 2.45, -0.6, 10); tube1.rotation.x = Math.PI / 2; rbox(0.05, 0.06, 1.2, SM(0xdddddd, 0.5), -1.94, 2.45, -0.6, 0.01);
    const tube2 = cyl(0.025, 0.025, 1.1, tubeM, -1.0, 2.75, -1.9, 10); tube2.rotation.z = Math.PI / 2;
    const tubeL = new THREE.PointLight(0xdff4ff, 2.2, 4.5, 1.2); tubeL.position.set(-1.6, 2.4, -0.6); S.add(tubeL);
    // notices taped on the wall, wall clock, calendar
    [[-1.55, 1.75, 0.02], [-1.15, 1.95, -0.05], [1.55, 1.7, 0.04]].forEach(([x0, y0, r]) => { const nt = K.canvasTex(128, 170, (x, w, h) => { x.fillStyle = '#fbf8ef'; x.fillRect(0, 0, w, h); x.fillStyle = '#c0392b'; x.fillRect(10, 12, w - 20, 16); x.fillStyle = '#555'; for (let i = 0; i < 8; i++) x.fillRect(12, 42 + i * 15, 60 + Math.random() * 44, 5); }); const n = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.32), new THREE.MeshStandardMaterial({ map: nt, roughness: 1 })); n.position.set(x0, y0, -1.93); n.rotation.z = r; S.add(n); });
    const clockT = K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.strokeStyle = '#b02a2a'; x.lineWidth = 8; x.stroke(); x.strokeStyle = '#222'; x.lineWidth = 5; x.beginPath(); x.moveTo(64, 64); x.lineTo(64, 24); x.moveTo(64, 64); x.lineTo(94, 74); x.stroke(); });
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), new THREE.MeshStandardMaterial({ map: clockT, roughness: 0.5 })); clock.position.set(1.65, 2.25, -1.93); S.add(clock);
    // counter with old boxy monitors (glowing)
    const wood = SM(0x7a4a2a, 0.6); rbox(3.4, 0.06, 0.5, wood, 0.15, 0.78, -1.62, 0.01); rbox(3.4, 0.75, 0.04, SM(0x5d3920, 0.7), 0.15, 0.39, -1.4, 0.01);
    const monT = K.canvasTex(160, 128, (x, w, h) => { x.fillStyle = '#1a5fd0'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8eef8'; x.fillRect(14, 14, 90, 64); x.fillStyle = '#ffcf4a'; x.fillRect(14, 14, 90, 10); x.fillStyle = '#9fb8e0'; for (let i = 0; i < 4; i++) x.fillRect(20, 32 + i * 10, 70, 4); x.fillStyle = '#0d2a5c'; x.fillRect(0, h - 14, w, 14); });
    const mons = [-1.35, -0.75, 0.95, 1.55].map(mx => { const g = new THREE.Group(); g.position.set(mx, 0.81, -1.68); g.rotation.y = mx < 0 ? 0.25 : -0.25; S.add(g); rbox(0.42, 0.36, 0.36, SM(0xd8d2c0, 0.6), 0, 0.22, -0.02, 0.03, g); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.27), new THREE.MeshBasicMaterial({ map: monT, toneMapped: false })); s.position.set(0, 0.23, 0.161); g.add(s); rbox(0.36, 0.02, 0.14, SM(0x2a2a2a, 0.6), 0, 0.01, 0.26, 0.005, g); return s; });
    const monL = new THREE.PointLight(0x5aa0ff, 0.9, 2.2, 1.5); monL.position.set(-1.0, 1.1, -1.2); S.add(monL);
    // stack of forms + a glue stick on the counter
    for (let i = 0; i < 6; i++) rbox(0.3, 0.008, 0.4, SM(i % 2 ? 0xf6f2e6 : 0xeae4d2, 0.9), 0.3 + (rng() - 0.5) * 0.03, 0.815 + i * 0.009, -1.6, 0.002).rotation.y = (rng() - 0.5) * 0.2;
    cyl(0.025, 0.025, 0.12, SM(0xd8352a, 0.5), 0.55, 0.87, -1.55, 12);
    // printer on a steel stand: the bot hovers over it
    const steel = SM(0x8b9097, 0.4, { metalness: 0.5 });
    rbox(0.5, 0.03, 0.42, steel, 0.4, RY - 0.3, -0.8, 0.01); [[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18]].forEach(([dx, dz]) => cyl(0.014, 0.014, RY - 0.3, steel, 0.4 + dx, (RY - 0.3) / 2, -0.8 + dz, 8));
    rbox(0.48, 0.27, 0.38, SM(0x2c2f36, 0.45), 0.4, RY - 0.15, -0.8, 0.03); rbox(0.3, 0.008, 0.16, SM(0xf6f2e6, 0.9), 0.4, RY - 0.08, -0.56, 0.002);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), BM(0x3fff8a)); led.position.set(0.58, RY - 0.06, -0.61); S.add(led);
    // red plastic chair for Maddie
    const plM = SM(0xd8342e, 0.4);
    rbox(0.5, 0.05, 0.48, plM, -0.2, 0.5, -0.95, 0.03); rbox(0.5, 0.55, 0.05, plM, -0.2, 0.8, -1.2, 0.04); [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].forEach(([dx, dz]) => { const l = cyl(0.025, 0.03, 0.5, plM, -0.2 + dx, 0.25, -0.95 + dz, 8); l.rotation.z = dx * 0.25; });
    // a slow wall fan (right)
    const fanG = new THREE.Group(); fanG.position.set(1.2, 2.05, -1.88); S.add(fanG); cyl(0.05, 0.05, 0.08, SM(0xf0f0ea, 0.5), 0, 0, 0.04, 16, fanG).rotation.x = Math.PI / 2;
    const blades = new THREE.Group(); blades.position.z = 0.09; fanG.add(blades); [0, 2.09, 4.19].forEach(a => { const b = rbox(0.06, 0.2, 0.008, SM(0xf0f0ea, 0.5), Math.sin(a) * 0.1, Math.cos(a) * 0.1, 0, 0.02, blades); b.rotation.z = -a; });
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.006, 6, 40), SM(0xcfcfc8, 0.4, { metalness: 0.4 })); fanRing.position.z = 0.1; fanG.add(fanRing);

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

    const hemi = new THREE.HemisphereLight(0xfff0c8, 0x3a3020, 0.75); S.add(hemi);
    const key = new THREE.DirectionalLight(0xeaf6ff, 1.15); key.position.set(-2.0, 2.6, 1.4); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xfff4dc, 0.6); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x6fa8ff, 0.55); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);

    // ================= EXPLAINER WORLD =================

    // ===== the squeeze studio (x = NX): lilac/peach daylight, a tower of exam forms, the laptop, the press =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9d8cf0'); g.addColorStop(0.45, '#d9c4f4'); g.addColorStop(0.55, '#ffd3b8'); g.addColorStop(1, '#f6b39a'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.3, 0.12, 64), SM(0xfaf6ff, 0.25)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.025, 8, 96), BM(0x7fe0c0)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    // passport photo drawing (generic person, light-blue background)
    const drawPhoto = (x, w, h) => { x.fillStyle = '#cfe6ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f4fa8'; x.beginPath(); x.ellipse(w / 2, h * 1.02, w * 0.45, h * 0.32, 0, 0, 7); x.fill(); x.fillStyle = '#c98b62'; x.fillRect(w * 0.43, h * 0.58, w * 0.14, h * 0.14); x.beginPath(); x.ellipse(w / 2, h * 0.45, w * 0.2, h * 0.2, 0, 0, 7); x.fill(); x.fillStyle = '#1d1712'; x.beginPath(); x.ellipse(w / 2, h * 0.31, w * 0.21, h * 0.1, 0, Math.PI, 0); x.fill(); x.fillStyle = '#1d1712'; x.fillRect(w * 0.42, h * 0.44, w * 0.04, h * 0.02); x.fillRect(w * 0.54, h * 0.44, w * 0.04, h * 0.02); x.fillStyle = '#8a4a3a'; x.fillRect(w * 0.46, h * 0.53, w * 0.08, h * 0.012); };
    const photoT = K.canvasTex(300, 380, (x, w, h) => drawPhoto(x, w, h));
    // (1) a spiral tower of exam forms, each with its tiny photo
    const formT = K.canvasTex(160, 220, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#5b3fd0'; x.fillRect(0, 0, w, 26); x.fillStyle = '#fff'; x.font = '800 15px sans-serif'; x.fillText('APPLICATION FORM', 8, 18); x.save(); x.translate(96, 38); drawPhoto(x, 52, 64); x.restore(); x.strokeStyle = '#5b3fd0'; x.lineWidth = 2; x.strokeRect(96, 38, 52, 64); x.fillStyle = '#9aa0b4'; for (let i = 0; i < 10; i++) x.fillRect(10, 44 + i * 16, i < 4 ? 76 : 138, 5); });
    const NF = 220, towerG = new THREE.Group(); W.add(towerG);
    const formI = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.17, 0.234), new THREE.MeshStandardMaterial({ map: formT, roughness: 0.8, side: THREE.DoubleSide }), NF); formI.castShadow = true; towerG.add(formI);
    const fT = [...Array(NF).keys()].map(i => { const a = i * 0.42, y = 0.15 + i * 0.0105, r = 0.62 + 0.05 * Math.sin(i * 0.7); return { x: Math.cos(a) * r, y, z: Math.sin(a) * r - 0.4, ry: -a + Math.PI / 2, tilt: (rng() - 0.5) * 0.3 }; });
    // (2) the laptop, its screen redrawn per step
    const lapG = new THREE.Group(); lapG.position.set(0, 0.62, -0.4); W.add(lapG);
    cyl(0.5, 0.56, 0.62, SM(0xb9a3ff, 0.45), 0, -0.31, 0, 48, lapG);
    rbox(0.86, 0.03, 0.56, SM(0xc9ccd4, 0.3, { metalness: 0.6 }), 0, 0.015, 0.05, 0.02, lapG);
    rbox(0.7, 0.004, 0.24, SM(0x2a2d34, 0.6), 0, 0.032, 0.0, 0.004, lapG);
    const lid = new THREE.Group(); lid.position.set(0, 0.03, -0.22); lid.rotation.x = -0.18; lapG.add(lid);
    rbox(0.86, 0.54, 0.022, SM(0xc9ccd4, 0.3, { metalness: 0.6 }), 0, 0.27, 0, 0.02, lid);
    const SW = 800, SH = 500, sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d'); const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false })); scr.position.set(0, 0.27, 0.0115); lid.add(scr);
    const lapL = new THREE.PointLight(0xe8e0ff, 1.2, 2.2, 1.5); lapL.position.set(0, 0.35, 0.5); lapG.add(lapL);
    const rRect = (x, y, w, hh, r, f) => { sx.fillStyle = f; sx.beginPath(); sx.roundRect(x, y, w, hh, r); sx.fill(); };
    const st = (s, x, y, size, col, w = 700, al = 'left') => { sx.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; sx.fillStyle = col; sx.textAlign = al; sx.textBaseline = 'middle'; sx.fillText(s, x, y); };
    const photoC = document.createElement('canvas'); photoC.width = 300; photoC.height = 380; drawPhoto(photoC.getContext('2d'), 300, 380);
    let scrState = '';
    const drawScr = (state, k) => { const key = state + Math.round(k * 30); if (key === scrState) return; scrState = key;
      sx.fillStyle = '#f4f1fb'; sx.fillRect(0, 0, SW, SH); rRect(0, 0, SW, 46, 0, '#e2ddf0'); [0xff5f57, 0xffbd2e, 0x28c840].forEach((c, i) => rRect(18 + i * 22, 16, 13, 13, 7, '#' + c.toString(16)));
      rRect(100, 9, 600, 28, 14, '#fff'); st('🔒 squoosh.app', 400, 24, 17, '#3a3550', 700, 'center');
      if (state === 'drop') {
        sx.setLineDash([12, 10]); sx.strokeStyle = '#7b5cf0'; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(150, 90, 500, 330, 24); sx.stroke(); sx.setLineDash([]);
        if (k < 0.55) { st('Squoosh', 400, 200, 54, '#5b3fd0', 900, 'center'); st('Drop OR Paste an image', 400, 270, 26, '#6a6480', 700, 'center'); }
        else { const s = Math.min(1, (k - 0.55) * 5); sx.globalAlpha = s; sx.drawImage(photoC, 400 - 95, 105, 190, 240); sx.globalAlpha = 1; st('photo.jpg', 400, 375, 22, '#3a3550', 700, 'center'); rRect(300, 392, 200, 30, 15, '#ffe1dc'); st('4 MB · too big', 400, 407, 17, '#c0392b', 800, 'center'); }
      } else {
        // edit view: photo left, settings panel right
        sx.drawImage(photoC, 40, 70, 260, 330);
        rRect(330, 62, 440, 420, 18, '#2d2640');
        st('Edit', 352, 92, 20, '#cfc6ff', 800);
        const rzOn = state !== 'set' || k > 0.55;
        rRect(352, 112, 396, 46, 10, '#3c3354'); st('Resize', 372, 135, 22, '#fff', 700); rRect(670, 122, 58, 28, 14, rzOn ? '#7fe0c0' : '#6a6280'); rRect(rzOn ? 700 : 674, 125, 24, 22, 11, '#fff');
        if (state === 'set' && k > 0.5 && k < 0.95) { sx.strokeStyle = '#ffd34a'; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(346, 106, 408, 58, 12); sx.stroke(); }
        st('Compress', 352, 186, 20, '#cfc6ff', 800);
        const codec = state === 'set' && k < 0.3 ? 'Browser JPEG' : 'MozJPEG';
        rRect(352, 204, 396, 46, 10, '#fff'); st(codec + '  ▾', 372, 227, 22, '#2d2640', 800);
        if (state === 'set' && k >= 0.15 && k < 0.5) { sx.strokeStyle = '#ffd34a'; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(346, 198, 408, 58, 12); sx.stroke(); }
        const q = state === 'slide' ? 1 - 0.7 * Math.min(1, k / 0.75) : 1; const qv = Math.round(75 * q);
        st('Quality', 352, 286, 20, '#fff', 700); st(String(qv), 748, 286, 22, '#ffd34a', 800, 'right');
        rRect(352, 304, 396, 10, 5, '#5a5070'); rRect(352, 304, 396 * q, 10, 5, '#7b5cf0'); sx.fillStyle = '#fff'; sx.beginPath(); sx.arc(352 + 396 * q, 309, 14, 0, 7); sx.fill();
        if (state === 'slide' && k < 0.8) { sx.strokeStyle = '#ffd34a'; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(346, 270, 408, 58, 12); sx.stroke(); }
        // size readout
        const ok = state === 'slide' && k >= 0.75;
        rRect(352, 350, 396, 56, 12, ok ? '#0e7a5a' : '#4a3f63');
        st(ok ? '✓ under 50 KB' : state === 'slide' ? 'shrinking…' : 'size: 4 MB', 372, 378, 24, '#fff', 800);
        rRect(352, 420, 396, 48, 24, ok ? '#7fe0c0' : '#6a6280'); st('⬇  Download', 550, 444, 22, ok ? '#10261d' : '#cfc6ff', 800, 'center');
        if (ok && k > 0.88) { sx.strokeStyle = '#ffd34a'; sx.lineWidth = 5; sx.beginPath(); sx.roundRect(346, 414, 408, 60, 28); sx.stroke(); }
      }
      sTex.needsUpdate = true; };
    // the photo card that flies into the laptop at step one
    const flyP = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.24), new THREE.MeshStandardMaterial({ map: photoT, roughness: 0.6, side: THREE.DoubleSide })); flyP.castShadow = true; W.add(flyP);
    // (3) the press: a thick heavy photo block gets squashed into a thin card
    const pressG = new THREE.Group(); pressG.position.set(1.8, 0, -0.4); W.add(pressG);
    rbox(1.1, 0.16, 0.9, SM(0x6b5bd6, 0.4), 0, 0.08, 0, 0.03, pressG);
    [-0.48, 0.48].forEach(px => rbox(0.08, 1.9, 0.08, SM(0xd8d4e8, 0.3, { metalness: 0.6 }), px, 0.95, -0.38, 0.02, pressG));
    rbox(1.1, 0.12, 0.16, SM(0x6b5bd6, 0.4), 0, 1.88, -0.38, 0.03, pressG);
    const plate = rbox(0.86, 0.08, 0.7, SM(0xff8a6a, 0.35), 0, 1.4, 0, 0.03, pressG);
    const ram = cyl(0.05, 0.05, 1, SM(0xd8d4e8, 0.3, { metalness: 0.6 }), 0, 1.6, -0.0, 12, pressG);
    const blkSide = SM(0xf3efe6, 0.7), blkTop = new THREE.MeshStandardMaterial({ map: photoT, roughness: 0.55 });
    const blk = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.62), [blkSide, blkSide, blkTop, blkSide, blkSide, blkSide]); blk.castShadow = true; pressG.add(blk);
    const tagT = c => K.canvasTex(320, 110, (x, w, h) => { x.fillStyle = c[0]; x.beginPath(); x.roundRect(0, 0, w, h, 30); x.fill(); x.fillStyle = c[1]; x.font = '900 56px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(c[2], w / 2, h / 2 + 3); });
    const tagBig = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.16), new THREE.MeshBasicMaterial({ map: tagT(['#e5484d', '#fff', '4 MB']), transparent: true, toneMapped: false })); pressG.add(tagBig);
    const tagOk = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.16), new THREE.MeshBasicMaterial({ map: tagT(['#0e7a5a', '#fff', '< 50 KB ✓']), transparent: true, toneMapped: false })); pressG.add(tagOk);
    // (4) safe: glass dome over the laptop, a cloud the photo never reaches
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.75, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xbfefff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false })); dome.position.set(0, 0.62, -0.4); W.add(dome);
    const domeRim = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.012, 8, 64), BM(0x7fe0c0)); domeRim.rotation.x = Math.PI / 2; domeRim.position.set(0, 0.63, -0.4); W.add(domeRim);
    const cloudG = new THREE.Group(); cloudG.position.set(0.15, 2.05, -0.6); W.add(cloudG);
    [[0, 0, 0.2], [0.2, -0.04, 0.15], [-0.2, -0.05, 0.14], [0.08, 0.1, 0.15], [-0.1, 0.08, 0.12]].forEach(([x, y, r]) => sph(r, SM(0xffffff, 0.8), x, y, 0, cloudG));
    const xM = BM(0xe5484d); [0.8, -0.8].forEach(a => { const b = rbox(0.5, 0.06, 0.04, xM, 0, 0, 0.22, 0.02, cloudG); b.rotation.z = a; });
    const arrow = new THREE.Group(); W.add(arrow); cyl(0.02, 0.02, 0.4, BM(0xffd34a), 0, 0, 0, 8, arrow); const ah = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 12), BM(0xffd34a)); ah.position.y = 0.26; arrow.add(ah);
    const wKey = new THREE.SpotLight(0xffffff, 7, 10, 0.6, 0.5, 1.2); wKey.position.set(NX + 1.2, 3.6, 2.6); wKey.target.position.set(NX + 0.6, 0.8, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xffb89a, 2.2, 7, 1.3); wFill.position.set(NX - 2, 1.6, 1); S.add(wFill);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { hook: 'worried', cafe: 'worried', wow: 'shock' };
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

      blades.rotation.z = t * 5; mons.forEach((m, i) => m.material.color.setScalar(0.9 + 0.1 * Math.sin(t * 13 + i * 2)));
      // (1) tower of forms
      const inTow = t >= C.num - 0.2 && t < C.cafe + 0.2; towerG.visible = inTow;
      if (inTow) { const d0 = B('num') + 0.1, d1 = E('num') - 0.3;
        for (let i = 0; i < NF; i++) { const ti = d0 + (i / NF) * (d1 - d0), q = ez(cl((t - ti) / 0.45)), f = fT[i];
          dummy.position.set(f.x, f.y + (1 - q) * 1.6, f.z); dummy.rotation.set(f.tilt * (1 - q) * 3, f.ry + (1 - q) * 2, f.tilt * 0.3); dummy.scale.setScalar(q < 0.01 ? 0.0001 : 1); dummy.updateMatrix(); formI.setMatrixAt(i, dummy.matrix); }
        formI.instanceMatrix.needsUpdate = true; towerG.rotation.y = t * 0.15; }
      // (2) laptop: visible for steps 1-3 and the safe beat
      const inLap = (t >= C.s1 && t < C.wow) || (t >= C.safe && t < C.cta); lapG.visible = inLap;
      const s1mid = B('s1') + (E('s1') - B('s1')) * 0.55;
      if (t < C.s2) drawScr('drop', pr(t, s1mid - 0.6, E('s1')));
      else if (t < C.s3) drawScr('set', pr(t, C.s2 + 0.2, E('s2') - 0.1));
      else drawScr('slide', pr(t, C.s3 + 0.3, E('s3') - 0.2));
      lapG.rotation.y = Math.sin(t * 0.6) * 0.04;
      { const q = ez(pr(t, s1mid - 0.6, s1mid + 0.2)); flyP.visible = t >= C.s1 && t < s1mid + 0.25; flyP.position.set(lerp(-0.9, 0, q), lerp(1.7, 0.95, q), lerp(0.3, -0.5, q)); flyP.rotation.set(-0.1, lerp(0.8, 0, q), lerp(-0.6, 0, q) + Math.sin(t * 3) * 0.05 * (1 - q)); flyP.scale.setScalar(Math.max(0.001, 1 - q * 0.6)); }
      // (3) the press during step three
      const inPress = t >= C.s3 && t < C.wow + 0.1; pressG.visible = inPress;
      if (inPress) { const p0 = C.s3 + 0.5, p1 = B('s3') + (E('s3') - B('s3')) * 0.42; const q = ez(pr(t, p0, p1)); const th = lerp(0.62, 0.035, q);
        blk.scale.set(1 + q * 0.08, th, 1); blk.position.set(0, 0.16 + th / 2, 0); plate.position.y = 0.16 + th + 0.04 + (1 - ez(pr(t, p0 - 0.4, p0))) * 0.5 + ez(pr(t, p1 + 0.1, p1 + 0.5)) * 0.9; ram.position.y = plate.position.y + 0.5; ram.scale.y = 1;
        tagBig.position.set(0, 0.16 + th + 0.32, 0.45); tagBig.visible = q < 0.85; tagBig.scale.setScalar(1 - q * 0.4);
        tagOk.position.set(0, 0.42, 0.42); tagOk.visible = q >= 0.85; tagOk.scale.setScalar(eb(pr(t, p1 - 0.1, p1 + 0.3)) + 0.001); }
      // (4) safe
      const inSafe = t >= C.safe && t < C.cta; dome.visible = domeRim.visible = cloudG.visible = arrow.visible = inSafe;
      if (inSafe) { const k = eo(pr(t, C.safe + 0.1, C.safe + 0.6)); dome.scale.setScalar(Math.max(0.001, k)); domeRim.scale.setScalar(Math.max(0.001, k)); cloudG.position.y = 2.05 + Math.sin(t * 1.3) * 0.04;
        const p = ((t - C.safe) * 0.9) % 1; arrow.position.set(0.12, 1.15 + Math.min(p, 0.55) * 0.6 - Math.max(0, p - 0.55) * 1.2, -0.5); arrow.rotation.z = p > 0.55 ? Math.PI : 0; arrow.visible = inSafe && t > C.safe + 0.6; }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      tower: [P([NX + 0.2, 1.7, 3.6], [NX, 1.3, -0.4], 46), P([NX + 0.1, 2.0, 3.2], [NX, 1.45, -0.4], 46)],
      lap: [P([NX + 0.05, 1.05, 1.35], [NX, 0.92, -0.55], 40), P([NX + 0.02, 1.02, 1.15], [NX, 0.92, -0.55], 40)],
      press: [P([NX + 1.85, 1.9, 1.75], [NX + 1.8, 0.5, -0.4], 44), P([NX + 1.8, 1.75, 1.45], [NX + 1.8, 0.4, -0.4], 44)],
      safe: [P([NX + 0.2, 1.45, 2.6], [NX + 0.05, 1.25, -0.5], 46), P([NX + 0.1, 1.4, 2.35], [NX + 0.05, 1.3, -0.5], 46)],

    };
    const PLAN = [[0, 'two'], [1.6, 'mad'], [C.num, 'tower'], [C.cafe, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.4, 'lap'], [C.s3, 'press'], [B('s3') + (E('s3') - B('s3')) * 0.78, 'lap'], [C.wow, 'mad'], [C.safe, 'safe'], [C.cta, 'cta']];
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

      label(t, 0.35, C.num, '📸 Photo: under 50 KB only', 'rgba(150,30,40,0.92)');
      if (t >= B('num') + 0.1 && t < C.cafe) { chip('📝 Nearly 23 lakh registered', 540, 230, 42, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('for NEET 2026 alone', 540, 320, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: Ministry of Education via PIB · 3 May 2026', 540, 395, 24, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.s1 + 0.2, B('s1') + (E('s1') - B('s1')) * 0.4, '✨ Squoosh · free · by Google', '#5b3fd0');
      label(t, B('s1') + (E('s1') - B('s1')) * 0.4, C.s2, '1️⃣ Open squoosh.app → drop photo', DARK, '#ffd34a', 230);
      label(t, C.s2 + 0.1, C.s3, '2️⃣ MozJPEG + Resize ON', DARK, '#ffd34a', 230);
      label(t, C.s3 + 0.1, C.wow, '3️⃣ Quality ↓ till < 50 KB → Download', DARK, '#7fe0c0', 230);
      if (t >= C.wow && t < C.safe) stamp('✓ UNDER 50 KB', 540, 260, 54, '#7fe0c0', C.wow + 0.1, t, -0.06, 'rgba(10,14,40,0.95)');
      label(t, C.safe + 0.1, C.cta, '🔒 Never uploaded · stays on your device', DARK, '#7fe0c0', 230);
      endCard(t, '📸 Photo too big? Shrink it free', 'Send this reel to my DMs → I send the link', '📤 Send to a friend filling forms');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.s1, C.s3, C.wow, C.safe, C.cta];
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
    sfx.push(['boing', C.cafe, 0.2], ['whoosh', C.s1, 0.25], ['pop', B('s1') + (E('s1') - B('s1')) * 0.55, 0.3], ['whoosh', C.s2, 0.3], ['pop', E('s2') - 0.6, 0.25]);
    sfx.push(['whoosh', C.s3, 0.3], ['bass', B('s3') + (E('s3') - B('s3')) * 0.4, 0.35], ['chime', B('s3') + (E('s3') - B('s3')) * 0.46, 0.35], ['chime', C.wow + 0.1, 0.35], ['whoosh', C.safe, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
