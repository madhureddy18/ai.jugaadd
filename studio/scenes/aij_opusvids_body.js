/* @maddiee.makess — GitHub repo awesome-opus5-5-videos: 703 AI videos with their prompts; Claude built 3 of the prompts (volcano, castle, Saturn V) — those clips are composited over the screen during s1–s3. Home theatre at night (plum/velvet/marquee); repo wall of 703 tiles. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x1a0f22, fog: [9, 40], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(3);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    // Small home theatre at night: plum walls with wooden acoustic slats, a big glowing screen with marquee bulbs, red velvet recliner, popcorn + soda on the side table under the bot, warm wall sconces
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#1d2236'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.fillStyle = (i + j) % 2 ? '#232a42' : '#1a1f33'; x.fillRect(i * 16, j * 16, 16, 16); } x.fillStyle = 'rgba(255,200,90,0.18)'; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if ((i * 7 + j * 3) % 5 === 0) { x.beginPath(); x.arc(i * 16 + 8, j * 16 + 8, 2.5, 0, 7); x.fill(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(5, 4);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallM = SM(0x3b1f3f, 0.9);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // wooden acoustic slats on the left wall + lower back wall
    const slatM = SM(0x8a5a36, 0.6); for (let i = 0; i < 22; i++) rbox(0.04, 2.6, 0.035, slatM, -1.92, 1.3, -1.7 + i * 0.13, 0.008).rotation.y = Math.PI / 2;
    for (let i = 0; i < 40; i++) rbox(0.035, 0.55, 0.03, slatM, -2.6 + i * 0.13, 0.3, -1.92, 0.008);
    // the big screen with a glowing frame + marquee bulbs
    const scrT = K.canvasTex(640, 360, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1b2a6b'); g.addColorStop(0.55, '#6a2a7a'); g.addColorStop(1, '#ff8a3d'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(0,0,0,0.25)'; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.3, h * 0.55); x.lineTo(w * 0.45, h * 0.7); x.lineTo(w * 0.62, h * 0.42); x.lineTo(w, h); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.arc(w / 2, h / 2, 46, 0, 7); x.fill(); x.fillStyle = '#6a2a7a'; x.beginPath(); x.moveTo(w / 2 - 14, h / 2 - 22); x.lineTo(w / 2 + 24, h / 2); x.lineTo(w / 2 - 14, h / 2 + 22); x.fill();
      x.fillStyle = '#ffd34a'; x.font = '800 30px sans-serif'; x.textAlign = 'center'; x.fillText('NOW SHOWING · MADE WITH AI', w / 2, h - 34); });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.7), new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false })); screen.position.set(0.1, 2.15, -1.93); S.add(screen);
    rbox(3.2, 0.08, 0.06, SM(0x15151c, 0.4), 0.1, 3.03, -1.92, 0.02); rbox(3.2, 0.08, 0.06, SM(0x15151c, 0.4), 0.1, 1.27, -1.92, 0.02);
    const bulbM = BM(0xffe2a0); for (let i = 0; i < 17; i++) { sph(0.03, bulbM, -1.45 + i * 0.194, 3.12, -1.9); sph(0.03, bulbM, -1.45 + i * 0.194, 1.18, -1.9); }
    const scrGlow = new THREE.PointLight(0x9a7aff, 2.2, 5, 1.4); scrGlow.position.set(0.1, 2.1, -1.2); S.add(scrGlow);
    // wall sconces (left wall)
    [-1.0, 0.6].forEach(z => { rbox(0.12, 0.22, 0.08, SM(0xc99a3a, 0.3, { metalness: 0.8 }), -1.9, 1.95, z, 0.02); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), BM(0xffc878)); gl.position.set(-1.84, 2.1, z); S.add(gl); const pl = new THREE.PointLight(0xffb060, 0.9, 2.2, 1.6); pl.position.set(-1.75, 2.15, z); S.add(pl); });
    // red velvet recliner for Maddie (seat ~0.56)
    const vel = SM(0x9a1f2a, 0.85), velD = SM(0x6e1520, 0.9);
    rbox(0.62, 0.24, 0.56, vel, -0.2, 0.44, -0.95, 0.06); rbox(0.62, 0.3, 0.56, velD, -0.2, 0.17, -0.95, 0.04);
    const bk = rbox(0.62, 0.78, 0.16, vel, -0.2, 0.9, -1.26, 0.07); bk.rotation.x = -0.14;
    [-0.37, 0.37].forEach(dx => { rbox(0.14, 0.34, 0.6, velD, -0.2 + dx, 0.58, -0.97, 0.05); rbox(0.15, 0.04, 0.6, SM(0x2a1a14, 0.5), -0.2 + dx, 0.76, -0.97, 0.015); });
    cyl(0.04, 0.035, 0.05, SM(0x1a1a1a, 0.4), -0.57, 0.77, -0.75, 14);   // cup holder
    // a second empty recliner behind-left for depth
    rbox(0.62, 0.5, 0.56, velD, -1.2, 0.25, -1.4, 0.06); const bk2 = rbox(0.62, 0.78, 0.16, vel, -1.2, 0.85, -1.7, 0.07); bk2.rotation.x = -0.14;
    // side table under the bot: popcorn bucket + soda cup + a remote
    const tw = SM(0x2a1a14, 0.5); rbox(0.6, 0.04, 0.44, tw, 0.4, RY - 0.32, -0.8, 0.01); cyl(0.05, 0.08, RY - 0.34, tw, 0.4, (RY - 0.34) / 2, -0.8, 16);
    const popT = K.canvasTex(256, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#d8262e'; x.fillRect(i * 16, 0, 16, h); } x.fillStyle = '#ffd34a'; x.fillRect(0, 22, w, 20); x.fillStyle = '#d8262e'; x.font = '900 16px sans-serif'; x.textAlign = 'center'; x.fillText('POPCORN', w / 2, 38); });
    const popB = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.075, 0.2, 24, 1, true), new THREE.MeshStandardMaterial({ map: popT, roughness: 0.6, side: THREE.DoubleSide })); popB.position.set(0.24, RY - 0.2, -0.86); popB.castShadow = true; S.add(popB);
    const kern = SM(0xfff0c8, 0.9); for (let i = 0; i < 26; i++) { const a = rng() * 6.28, r0 = rng() * 0.085; sph(0.022, kern, 0.24 + Math.cos(a) * r0, RY - 0.1 + rng() * 0.05, -0.86 + Math.sin(a) * r0); }
    cyl(0.045, 0.035, 0.16, SM(0x1f5fd0, 0.5), 0.58, RY - 0.22, -0.88, 18); cyl(0.047, 0.047, 0.015, SM(0xffffff, 0.4), 0.58, RY - 0.135, -0.88, 18); cyl(0.006, 0.006, 0.12, SM(0xff4a6a, 0.4), 0.6, RY - 0.08, -0.88, 6);
    rbox(0.05, 0.015, 0.16, SM(0x111111, 0.4), 0.45, RY - 0.29, -0.7, 0.005);
    // film reel leaning on the right wall
    const reel = new THREE.Group(); reel.position.set(1.35, 0.32, -1.75); reel.rotation.set(0, -0.3, 0.05); S.add(reel);
    const rm = cyl(0.32, 0.32, 0.05, SM(0x9aa0aa, 0.3, { metalness: 0.8 }), 0, 0, 0, 36, reel); rm.rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const hole = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), BM(0x2a1a2e)); hole.position.set(Math.cos(a) * 0.18, Math.sin(a) * 0.18, 0.027); reel.add(hole); }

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

    const hemi = new THREE.HemisphereLight(0xc8b8ff, 0x2a1020, 0.55); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffd8b0, 1.15); key.position.set(1.8, 2.6, 2.2); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf0f4ff, 0.55); front.position.set(0.3, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0xb08aff, 0.7); rimC.position.set(-1.5, 2.2, -2.6); S.add(rimC);

    // ================= EXPLAINER WORLD =================

    // ===== the repo wall (x = NX): 703 glowing video tiles (37 × 19) on a curved wall + the repo title panel =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#05060f'); g.addColorStop(0.55, '#141a3a'); g.addColorStop(1, '#2a1640'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const thumbT = K.canvasTex(90, 160, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8a8a8a'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,0.35)'; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.35, h * 0.62); x.lineTo(w * 0.6, h * 0.78); x.lineTo(w, h * 0.5); x.lineTo(w, h); x.fill(); x.fillStyle = 'rgba(255,255,255,0.95)'; x.beginPath(); x.arc(w / 2, h * 0.42, 15, 0, 7); x.fill(); x.fillStyle = '#333'; x.beginPath(); x.moveTo(w / 2 - 5, h * 0.42 - 8); x.lineTo(w / 2 + 9, h * 0.42); x.lineTo(w / 2 - 5, h * 0.42 + 8); x.fill(); });
    const COLS = 37, ROWS = 19, NT = COLS * ROWS, TW = 0.2, TH = 0.34, RAD = 5.2;
    const tileI = new THREE.InstancedMesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: thumbT, toneMapped: false, side: THREE.DoubleSide }), NT); W.add(tileI);
    const pal = [0xff6b6b, 0xffb347, 0xffe066, 0x7bdff2, 0x6c8cff, 0xb388ff, 0x5ce1a5, 0xff8fd8, 0x4fd1c5, 0xffa07a];
    const TL = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const a = (c - (COLS - 1) / 2) * (TW + 0.04) / RAD; const y = 0.25 + r * (TH + 0.05); const col = new THREE.Color(pal[Math.floor(rng() * pal.length)]); tileI.setColorAt(TL.length, col); TL.push({ x: Math.sin(a) * RAD, z: -Math.cos(a) * RAD + RAD - 2.6, y, a, d: Math.hypot(c - (COLS - 1) / 2, (r - 6) * 1.6) + rng() * 3 }); }
    tileI.instanceColor.needsUpdate = true; const DMAX = Math.max(...TL.map(q => q.d));
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.37), new THREE.MeshBasicMaterial({ map: K.canvasTex(1040, 248, (x, w, h) => { x.fillStyle = 'rgba(13,17,23,0.96)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = '#3a4250'; x.lineWidth = 6; x.beginPath(); x.roundRect(3, 3, w - 6, h - 6, 38); x.stroke();
      x.fillStyle = '#fff'; x.beginPath(); x.arc(110, 124, 62, 0, 7); x.fill(); x.fillStyle = '#0d1117'; x.beginPath(); x.arc(110, 112, 30, 0, 7); x.fill(); x.fillRect(96, 130, 28, 44);
      x.fillStyle = '#8b949e'; x.font = '600 44px sans-serif'; x.fillText('yihui-dev /', 205, 100); x.fillStyle = '#58a6ff'; x.font = '800 52px sans-serif'; x.fillText('awesome-opus5-5-videos', 205, 165); x.fillStyle = '#c9d1d9'; x.font = '600 32px sans-serif'; x.fillText('703 prompts · MIT · free', 205, 214); }), transparent: true, toneMapped: false }));
    panel.position.set(0, 0.62, -0.7); W.add(panel);
    const wFill = new THREE.PointLight(0x9a7aff, 2.0, 10, 1.2); wFill.position.set(NX, 2, 1); S.add(wFill);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = { shock: 'shock', wow: 'shock' };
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

      // repo wall: tiles pop in from the centre during the number line (and stay lit for the steps line)
      const inWall = (t >= C.num - 0.2 && t < C.shock) || (t >= C.safe - 0.2 && t < C.cta); W.visible = inWall;
      if (inWall) { const t0 = t < C.shock ? B('num') + 0.2 : C.safe - 0.3, t1 = t < C.shock ? E('num') - 0.6 : C.safe + 0.2;
        for (let i = 0; i < NT; i++) { const q = TL[i], ti = t0 + (q.d / DMAX) * (t1 - t0), k = eb(cl((t - ti) / 0.35)); const s = k < 0.01 ? 0.0001 : k * (1 + 0.06 * Math.sin(t * 3 + i));
          dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(0, -q.a, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); tileI.setMatrixAt(i, dummy.matrix); }
        tileI.instanceMatrix.needsUpdate = true; panel.scale.setScalar(Math.max(0.001, eb(pr(t, t0 + 0.3, t0 + 0.8)))); }

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      wall: [P([NX + 0.25, 1.75, 4.6], [NX, 2.2, -2.6], 52), P([NX - 0.15, 2.0, 3.6], [NX, 2.3, -2.6], 52)],
      wall2: [P([NX - 0.2, 1.6, 3.4], [NX, 1.9, -2.6], 50), P([NX + 0.2, 1.7, 3.0], [NX, 2.0, -2.6], 50)],
      scr: [P([0.1, 1.85, 0.9], [0.1, 1.5, -1.93], 44), P([0.1, 1.85, 0.85], [0.1, 1.5, -1.93], 44)],

    };
    const PLAN = [[0, 'two'], [1.4, 'mad'], [C.num, 'wall'], [C.shock, 'mad'], [C.s1, 'scr'], [C.wow, 'mad'], [C.safe, 'wall2'], [C.cta, 'cta']];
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

      label(t, 0.35, C.num, '🎬 How are these made?!');
      if (t >= B('num') + 0.2 && t < C.shock) { const tA = B('num') + 0.2, tB = E('num') - 0.6; let n = 0; for (const q of TL) if (tA + (q.d / DMAX) * (tB - tA) + 0.1 <= t) n++;
        chip(n + ' AI videos', 540, 230, 54, DARK, '#ffd34a', fin(t, B('num') + 0.2, 0.3), pop(t, B('num') + 0.2, 0.35));
        chip('+ the exact prompt for each', 540, 330, 36, DARK, '#fff', fin(t, B('num') + 0.9, 0.3), 1, 700); }
      label(t, C.wow + 0.1, C.safe, '📸 no camera · ✂️ no editing · 💻 just code', DARK, '#ffd34a', 230);
      if (t >= C.safe && t < C.cta) { const a0 = B('safe') + (E('safe') - B('safe')) * 0.32;
        chip('FREE · open source', 540, 230, 44, '#1f9a6a', '#fff', fin(t, C.safe + 0.1, 0.3), pop(t, C.safe + 0.1, 0.35));
        ['1️⃣ Pick a video', '2️⃣ Copy its prompt', '3️⃣ Paste into Claude'].forEach((s, i) => { const t0 = a0 + i * (E('safe') - a0) * 0.3; chip(s, 540, 330 + i * 92, 40, DARK, '#fff', fin(t, t0, 0.3), pop(t, t0, 0.35), 700); }); }
      endCard(t, '🎬 703 AI video prompts, free', 'Comment PROMPTS 👇', '📤 Send to a faceless-channel friend');

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.num, C.shock, C.s1, C.s2, C.s3, C.wow, C.safe, C.cta];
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

    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.4 + i * 0.45, 0.12]);
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.3], ['whoosh', C.s2, 0.3], ['whoosh', C.s3, 0.3], ['pop', B('s3') + 1.6, 0.3]);
    sfx.push(['whoosh', C.wow, 0.25], ['whoosh', C.safe, 0.3], ['pop', C.safe + 0.4, 0.2], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66 };
  },
};
