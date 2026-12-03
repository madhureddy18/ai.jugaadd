/* @maddiee.makess reel — "Play games and earn money?!" — make a game with AI, put it on Play Store (one-time ~₹2,000), earn from ads.
   NEW SET: Maddie's bedroom in the evening (bed, fairy lights, window over the Hyderabad skyline, game posters, nightstand + piggy bank).
   Real 3D beats: empty wallet → floating game controller → code blocks → hologram code panel → a playable scooty-vs-potholes diorama
   (mini Charminar) → it flies through a glowing Play door → price tag ONCE + calendar pages flying off → ring of phones showing ads,
   coins arcing into the piggy bank → night falls (Zzz) → comment GAME / send this reel. Voices: graduation-reel clones. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x1d1830, fog: [7, 26], fov: 36, bloom: { strength: 0.55, radius: 0.6, threshold: 0.93 } },
  lines: window.PG_LINES,

  build(K, T) {
    const L = T.lines, N = L.length;
    const IX = id => { const i = window.SCENE.lines.findIndex(l => l.id === id); if (i < 0) throw new Error('no line ' + id); return i; };
    const B = id => L[typeof id === 'number' ? id : IX(id)].t, E = id => L[typeof id === 'number' ? id : IX(id)].end;
    const D = E(N - 1) + 1.9;
    const cl = K.clamp, eo = K.easeOut, ei = K.easeIn, pr = K.prog, eb = K.easeBack, lerp = K.lerp;
    const S = K.scene, SM = (c, r = 0.7, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, o));
    const GM = (c, k = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
    const RB = window.RoundedBoxGeometry;
    const rbox = (w, h, d, m, x, y, z, rad = 0.02, parent = S) => { const o = new THREE.Mesh(new RB(w, h, d, 3, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
    const cyl = (rt, rb, h, m, x, y, z, seg = 20, parent = S) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
    const sph = (r, m, x, y, z, parent = S) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    const grp = (x, y, z, parent = S) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    const FR = '"Fredoka Light", "Inter Display", "DejaVu Sans"';
    const rng = K.rng(41);

    // ================= TIMELINE =================
    const C = { HOOK: 0, PLAY: B('play') - 0.1, WHAT: B('what') - 0.1, MAKE: B('make') - 0.1, NODEV: B('nodev') - 0.1, CODE: B('code') - 0.1, IDEA: B('idea') - 0.1, FUN: B('fun') - 0.1,
      STORE: B('store') - 0.1, ONCE: B('once') - 0.1, LIFE: B('life') - 0.1, ADS: B('ads') - 0.1, SLEEP: B('sleep') - 0.1, ESP: B('esp') - 0.1, CTA: B('cta') - 0.1, SHARE: B('share') - 0.1 };
    const win = (t, a, b, fi = 0.35, fo = 0.3) => t < a || t > b + fo ? 0 : t < b ? eb(pr(t, a, a + fi)) : 1 - ei(pr(t, b, b + fo));
    const night = t => eo(pr(t, C.SLEEP - 0.1, C.SLEEP + 0.7)) * (1 - eo(pr(t, C.CTA - 0.2, C.CTA + 0.5)));

    // ================= BEDROOM (evening) =================
    const WZ = -2.2;
    const floorTex = K.canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#7a5236'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#835a3c' : '#734d33'; x.fillRect(0, i * 64, w, 62); x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(0, i * 64 + 62, w, 2);
      for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(40,20,10,0.12)'; x.lineWidth = 1.5; x.beginPath(); const yy = i * 64 + 10 + k * 9; x.moveTo(0, yy); x.bezierCurveTo(w * 0.3, yy + 4, w * 0.6, yy - 4, w, yy + 2); x.stroke(); } } });
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -1); floor.receiveShadow = true; S.add(floor);
    const rugTex = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#3c3f8f'; x.beginPath(); x.ellipse(128, 128, 126, 126, 0, 0, 7); x.fill(); ['#5a5fc4', '#f0b34a', '#5a5fc4'].forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 8; x.beginPath(); x.ellipse(128, 128, 104 - i * 26, 104 - i * 26, 0, 0, 7); x.stroke(); }); });
    const rug = new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95, transparent: true })); rug.rotation.x = -Math.PI / 2; rug.scale.set(1.25, 0.8, 1); rug.position.set(0.05, 0.004, -0.2); rug.receiveShadow = true; S.add(rug);
    const wallTex = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#3a3566'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.035)'; for (let i = 0; i < 16; i++) x.fillRect(i * 16, 0, 8, h); });
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping; wallTex.repeat.set(3, 1);
    const wallM = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), wallM); back.position.set(0, 2, WZ); back.receiveShadow = true; S.add(back);
    [[-2.4, Math.PI / 2], [2.4, -Math.PI / 2]].forEach(([x, r]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), wallM); w.rotation.y = r; w.position.set(x, 2, -0.6); w.receiveShadow = true; S.add(w); });
    rbox(9, 0.12, 0.04, SM(0x2c2850, 0.8), 0, 0.06, WZ + 0.02, 0.01);   // skirting
    // window: dusk → night over the Hyderabad skyline (Charminar silhouette), lit windows
    const skyC = document.createElement('canvas'); skyC.width = 512; skyC.height = 400; const skx = skyC.getContext('2d');
    const skyTex = new THREE.CanvasTexture(skyC); skyTex.colorSpace = THREE.SRGBColorSpace;
    const bld = Array.from({ length: 22 }, (_, i) => ({ x: i * 24 - 6, w: 18 + rng() * 16, h: 50 + rng() * 120, lit: Array.from({ length: 40 }, () => rng()) }));
    const drawSky = (n, t) => { const g = skx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, n > 0.5 ? '#0b1030' : '#2b2a6e'); g.addColorStop(0.55, n > 0.5 ? '#1c1f52' : '#c25a7c'); g.addColorStop(1, n > 0.5 ? '#2a2c66' : '#f59e5b');
      skx.globalAlpha = 1; skx.fillStyle = g; skx.fillRect(0, 0, 512, 400);
      if (n > 0.3) { skx.globalAlpha = cl((n - 0.3) * 2); skx.fillStyle = '#fff6d8'; skx.beginPath(); skx.arc(400, 80, 30, 0, 7); skx.fill(); skx.fillStyle = n > 0.5 ? '#0b1030' : '#2b2a6e'; skx.beginPath(); skx.arc(414, 72, 27, 0, 7); skx.fill();
        for (let i = 0; i < 30; i++) { skx.fillStyle = 'rgba(255,255,255,0.8)'; skx.fillRect((i * 97) % 512, (i * 53) % 200, 2, 2); } }
      skx.globalAlpha = 1; skx.fillStyle = '#140f2a';
      bld.forEach(b => { skx.fillRect(b.x, 400 - b.h, b.w, b.h); b.lit.forEach((v, k) => { const cx = b.x + 3 + (k % 3) * 5, cy = 400 - b.h + 6 + Math.floor(k / 3) * 9; if (cy < 396 && v < 0.35 + n * 0.25) { skx.fillStyle = v < 0.15 ? '#ffd27a' : '#ffe9b8'; skx.fillRect(cx, cy, 3, 4); skx.fillStyle = '#140f2a'; } }); });
      // Charminar silhouette
      skx.fillStyle = '#100b22'; const cx = 250, by = 400; skx.fillRect(cx - 50, by - 110, 100, 110); skx.clearRect(0, 0, 0, 0);
      [-50, 44].forEach(dx => { skx.fillRect(cx + dx, by - 190, 8, 190); skx.beginPath(); skx.arc(cx + dx + 4, by - 192, 7, 0, 7); skx.fill(); });
      skx.fillStyle = n > 0.5 ? '#1c1f52' : '#d47a6a'; skx.beginPath(); skx.arc(cx, by - 40, 26, Math.PI, 0); skx.fillRect(cx - 26, by - 40, 52, 40); skx.fill();
      skyTex.needsUpdate = true; };
    drawSky(0, 0);
    const winG = grp(1.25, 1.75, WZ + 0.03);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshBasicMaterial({ map: skyTex, toneMapped: false })); winG.add(pane);
    const frameM = SM(0xefe6d8, 0.5); [[0, 0.52, 1.4, 0.06], [0, -0.52, 1.4, 0.06], [-0.67, 0, 0.06, 1.1], [0.67, 0, 0.06, 1.1], [0, 0, 0.04, 1.0], [0, 0, 1.3, 0.04]].forEach(([x, y, w, h]) => rbox(w, h, 0.05, frameM, x, y, 0.02, 0.01, winG));
    rbox(1.5, 0.05, 0.16, frameM, 0, -0.56, 0.07, 0.01, winG);
    const curtM = SM(0x8c3a5a, 0.9); [-0.86, 0.86].forEach(x => { const c = rbox(0.28, 1.35, 0.05, curtM, x, -0.05, 0.08, 0.02, winG); });
    // posters
    const posterTex = (bg, a, b, emo) => K.canvasTex(220, 300, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.font = '120px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(emo, w / 2, 130); x.fillStyle = '#fff'; x.font = `800 34px ${FR}`; x.fillText(a, w / 2, 230); x.font = `700 24px ${FR}`; x.fillStyle = 'rgba(255,255,255,0.8)'; x.fillText(b, w / 2, 266); });
    [[-1.55, 1.95, ['#ff6a5a', '#7b2ff7'], 'LEVEL UP', 'press start', '🎮'], [-0.85, 2.05, ['#13c2a3', '#1d4bd8'], 'GAME ON', 'player one', '👾']].forEach(([x, y, bg, a, b, e], i) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.57), new THREE.MeshStandardMaterial({ map: posterTex(bg, a, b, e), roughness: 0.7 })); p.position.set(x, y, WZ + 0.02); p.rotation.z = i ? 0.04 : -0.05; S.add(p); });
    // fairy lights along the top of the back wall
    const fairy = []; for (let i = 0; i < 26; i++) { const x = -2.2 + i * 0.17, y = 2.62 - Math.sin(i / 25 * Math.PI * 3) * 0.07 - 0.04;
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color([0xffc65a, 0xff7ab8, 0x7ad7ff, 0x9dff8a][i % 4]).multiplyScalar(1.8), toneMapped: false }); const b = sph(0.022, m, x, y, WZ + 0.08); b.castShadow = false; fairy.push({ m, base: m.color.clone(), ph: i * 0.7 }); }
    { const pts = []; for (let i = 0; i <= 50; i++) { const x = -2.2 + i * 0.085, y = 2.64 - Math.sin(i / 50 * Math.PI * 3) * 0.07 - 0.03; pts.push(new THREE.Vector3(x, y, WZ + 0.07)); } S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x222222 }))); }
    // shelf with a game console + plant
    rbox(1.0, 0.04, 0.22, SM(0xc99a6a, 0.6), -1.2, 1.45, WZ + 0.12, 0.01);
    rbox(0.3, 0.07, 0.17, SM(0xf2f2f2, 0.35), -1.45, 1.505, WZ + 0.12, 0.02); rbox(0.08, 0.025, 0.17, SM(0x1a1a1a, 0.4), -1.32, 1.505, WZ + 0.12, 0.01);
    cyl(0.06, 0.05, 0.1, SM(0xd8734a, 0.7), -0.92, 1.52, WZ + 0.12, 16); for (let i = 0; i < 6; i++) { const lf = sph(0.05, SM(0x3f9a4d, 0.7), -0.92 + Math.cos(i) * 0.05, 1.62 + (i % 3) * 0.03, WZ + 0.12 + Math.sin(i) * 0.04); lf.scale.set(0.6, 1.4, 0.6); }
    // bed (Maddie sits on its front edge)
    const BED = { x: -0.55, z: -1.45, w: 1.9, d: 1.35, top: 0.5 };
    rbox(BED.w + 0.06, 0.28, BED.d + 0.06, SM(0x6b4a33, 0.6), BED.x, 0.14, BED.z, 0.03);
    rbox(BED.w, 0.22, BED.d, SM(0xf1ece2, 0.85), BED.x, 0.39, BED.z, 0.06);
    const blanket = rbox(BED.w * 0.62, 0.06, BED.d + 0.04, SM(0x2f7fb5, 0.9), BED.x - BED.w * 0.19, 0.51, BED.z, 0.03);
    rbox(BED.w + 0.06, 0.75, 0.08, SM(0x6b4a33, 0.6), BED.x, 0.62, BED.z - BED.d / 2 - 0.02, 0.03);
    const pillow = rbox(0.55, 0.12, 0.34, SM(0xfafafa, 0.8), BED.x - 0.55, 0.57, BED.z - 0.4, 0.06); pillow.rotation.x = -0.25;
    // nightstand + lamp + piggy bank (right of Maddie, under the hover-bot)
    const DY = 0.62, NS = { x: 0.47, z: -0.82 };
    rbox(0.5, DY, 0.45, SM(0xc99a6a, 0.6), NS.x, DY / 2, NS.z, 0.02); rbox(0.36, 0.015, 0.02, SM(0x6b4a33, 0.5), NS.x, DY * 0.55, NS.z + 0.23, 0.005);
    cyl(0.05, 0.07, 0.03, SM(0x333333, 0.4), NS.x + 0.13, DY + 0.015, NS.z - 0.1, 16); cyl(0.01, 0.01, 0.22, SM(0x333333, 0.4), NS.x + 0.13, DY + 0.13, NS.z - 0.1, 8);
    const shade = cyl(0.08, 0.12, 0.12, new THREE.MeshStandardMaterial({ color: 0xffe2a8, emissive: 0xffb45a, emissiveIntensity: 0.3, roughness: 0.8, side: THREE.DoubleSide }), NS.x + 0.13, DY + 0.27, NS.z - 0.1, 24);
    const pig = grp(NS.x - 0.08, DY, NS.z + 0.06); pig.rotation.y = -0.6;
    const pigM = SM(0xff8fb1, 0.35, { metalness: 0.05 });
    { const b = sph(0.085, pigM, 0, 0.085, 0, pig); b.scale.set(1.25, 1, 1); const sn = cyl(0.032, 0.035, 0.03, pigM, 0.11, 0.085, 0, 16, pig); sn.rotation.z = Math.PI / 2;
      [[-0.05, 0.05], [0.05, 0.05], [-0.05, -0.05], [0.05, -0.05]].forEach(([x, z]) => cyl(0.018, 0.018, 0.04, pigM, x, 0.02, z, 10, pig));
      [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.04, 8), pigM); e.position.set(0.06, 0.17, s * 0.04); pig.add(e); sph(0.009, SM(0x222222, 0.3), 0.095, 0.12, s * 0.03, pig); });
      rbox(0.05, 0.006, 0.012, SM(0x7a3048, 0.5), 0, 0.172, 0, 0.003, pig); }
    const pigGlow = new THREE.PointLight(0xffd24a, 0, 0.8, 2); pig.add(pigGlow); pigGlow.position.y = 0.25;

    // ================= CHARACTERS (same Maddie + hover-bot as every reel) =================
    const M = K.makeToyMaddie({ seatY: 0.56, shirt: 0x2f3e5c, pants: 0x7a8aa6 }); M.g.position.set(-0.2, 0, -0.95); S.add(M.g);
    M.head.traverse(o => { if (o.geometry && o.geometry.type === 'CircleGeometry') o.visible = false; });     // no blush dots
    const R = (() => {
      const g = new THREE.Group(); g.position.set(NS.x - 0.02, DY, NS.z + 0.02); g.rotation.y = -0.55; S.add(g);
      const lift = new THREE.Group(); lift.position.y = 0.42; g.add(lift); lift.scale.setScalar(0.56);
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
          else if (mood === 'star') { fx.font = '900 54px sans-serif'; fx.textAlign = 'center'; fx.textBaseline = 'middle'; fx.fillText('★', cx, 52); }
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
      const r = { g, head, lift };
      r.update = (t, { talk = 0, look = [0, 0], mood = 'calm', hop = 0 } = {}) => {
        const bob = Math.sin(t * 2.4) * 0.015; lift.position.y = 0.42 + bob + hop;
        head.rotation.set(look[1] + Math.sin(t * 2.4 + 1) * 0.03, look[0] + Math.sin(t * 0.8) * 0.05, Math.sin(t * 1.7) * 0.04);
        const blink = ((t + 1.3) % 3.4) < 0.11;
        drawFace(mood === 'smile' ? 'happy' : mood === 'flat' ? 'flat' : mood === 'star' ? 'star' : 'open', talk * 1.3, blink && mood === 'calm');
        thr.material.opacity = 0.7 + 0.3 * Math.sin(t * 20); thr.scale.setScalar(1 + 0.1 * Math.sin(t * 13)); shadow.scale.setScalar(1 - bob * 2);
        glowL.intensity = 0.15 + talk * 0.5;
      };
      return r;
    })();
    // short beard (same as recent reels)
    (() => { const skull = M.head.children.find(o => o.isMesh && Math.abs(o.position.y - 0.24) < 1e-3 && Math.abs(o.position.x) < 1e-3);
      if (!skull) return; const sh = new THREE.Mesh(skull.geometry, new THREE.MeshStandardMaterial({ color: 0x2a1c15, roughness: 0.9, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      sh.position.copy(skull.position); sh.scale.setScalar(1.012);
      sh.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSP = position;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSP;\nfloat hsh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }')
          .replace('#include <alphatest_fragment>', `
            float y = vSP.y, ax = abs(vSP.x), z = vSP.z;
            float jaw = 1.0 - smoothstep(-0.152, -0.112, y - smoothstep(0.1, 0.2, ax) * 0.09);
            float must = 1.0 - smoothstep(0.55, 1.0, length(vec2(vSP.x / 0.072, (y + 0.0955) / 0.0135)));
            float lip = 1.0 - smoothstep(0.0, 1.0, length(vec2(vSP.x / 0.062, (y + 0.13) / 0.02)));
            float m = max(jaw, must * 0.62) * (1.0 - lip) * smoothstep(-0.06, 0.06, z);
            float sp = step(0.4, hsh(floor(vSP * 600.0)));
            diffuseColor.a = m * (0.24 + 0.6 * sp);
            #include <alphatest_fragment>`); };
      M.head.add(sh); })();
    // Maddie's empty wallet (right hand) for the hook
    const wal = new THREE.Group(); M.arms[1].hand.add(wal); wal.position.set(-0.04, 0.05, 0.03); wal.scale.setScalar(1.6);
    const walM = SM(0x7a4a2a, 0.55); const wa = rbox(0.12, 0.085, 0.012, walM, -0.03, 0, 0, 0.01, wal); const wb = rbox(0.12, 0.085, 0.012, walM, 0.03, 0, 0, 0.01, wal);
    wa.rotation.y = 0.5; wb.rotation.y = -0.5; rbox(0.1, 0.06, 0.004, SM(0x4b2a16, 0.6), 0, 0, 0.004, 0.004, wal);

    // ================= PROPS (all real 3D, floating between them) =================
    const A = new THREE.Vector3(0.1, 1.86, -0.8);       // the "stage": floating above, between Maddie and the bot (keeps faces + caption band clear)
    const glowSprite = (col, s) => { const tx = K.canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(64, 64, 2, 64, 64, 62); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); sp.scale.setScalar(s); return sp; };
    // --- dust puff from the empty wallet
    const dust = Array.from({ length: 9 }, (_, i) => { const s = glowSprite('rgba(220,200,170,0.7)', 0.05); s.material.blending = THREE.NormalBlending; S.add(s); return { s, a: i * 0.7, sp: 0.5 + (i % 3) * 0.2 }; });
    // --- game controller
    const ctrl = grp(A.x, A.y, A.z);
    { const bodyM = SM(0x2b2f3a, 0.35, { metalness: 0.2 }), accM = SM(0xe8692f, 0.4);
      const b = rbox(0.34, 0.11, 0.16, bodyM, 0, 0, 0, 0.05, ctrl);
      [-1, 1].forEach(s => { const gpp = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.1, 8, 16), bodyM); gpp.position.set(s * 0.13, -0.06, 0.01); gpp.rotation.z = s * 0.45; ctrl.add(gpp); });
      rbox(0.07, 0.02, 0.02, accM, -0.1, 0.0, 0.085, 0.006, ctrl); rbox(0.02, 0.07, 0.02, accM, -0.1, 0.0, 0.085, 0.006, ctrl);
      [[0.1, 0.025, 0xff5a5a], [0.13, 0, 0x5ac8ff], [0.07, 0, 0x7dff8a], [0.1, -0.025, 0xffd04a]].forEach(([x, y, c]) => { const bt = cyl(0.013, 0.013, 0.02, GM(c, 1.3), x, y, 0.085, 12, ctrl); bt.rotation.x = Math.PI / 2; });
      [-0.04, 0.04].forEach(x => { const st = cyl(0.022, 0.022, 0.03, SM(0x111111, 0.5), x, -0.03, 0.085, 16, ctrl); st.rotation.x = Math.PI / 2; });
      const halo = glowSprite('rgba(255,140,60,0.55)', 0.75); ctrl.add(halo); halo.position.z = -0.05; }
    // --- coins (burst on WHAT, rain into the piggy bank on ADS)
    const coinGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24), coinM = SM(0xffc63a, 0.25, { metalness: 0.85, emissive: 0x6a4200, emissiveIntensity: 0.2 });
    const burst = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(coinGeo, coinM); S.add(m); const a = rng() * Math.PI * 2, el = (rng() - 0.3) * 1.2; return { m, d: new THREE.Vector3(Math.cos(a) * Math.cos(el), Math.sin(el) + 0.6, Math.sin(a) * Math.cos(el) * 0.6), sp: 0.7 + rng() * 0.8, r: rng() * 6 }; });
    // --- "make": code blocks that assemble into a hologram panel
    const codeLines = ['function update() {', '  scooty.x += speed;', '  if (pothole.hit(scooty))', '    scooty.jump();', '  coins += pickup();', '  score++;', '}', 'showAd(every: 3 levels);', 'publish("Play Store");'];
    const holoC = document.createElement('canvas'); holoC.width = 640; holoC.height = 420; const hx = holoC.getContext('2d');
    const holoTex = new THREE.CanvasTexture(holoC); holoTex.colorSpace = THREE.SRGBColorSpace;
    const drawHolo = (n, t) => { hx.clearRect(0, 0, 640, 420); hx.fillStyle = 'rgba(10,30,60,0.72)'; hx.beginPath(); hx.roundRect(4, 4, 632, 412, 30); hx.fill(); hx.strokeStyle = 'rgba(110,220,255,0.9)'; hx.lineWidth = 5; hx.stroke();
      hx.fillStyle = '#ff6b6b'; hx.beginPath(); hx.arc(40, 36, 9, 0, 7); hx.fill(); hx.fillStyle = '#ffd04a'; hx.beginPath(); hx.arc(68, 36, 9, 0, 7); hx.fill(); hx.fillStyle = '#7dff8a'; hx.beginPath(); hx.arc(96, 36, 9, 0, 7); hx.fill();
      hx.font = '700 26px "DejaVu Sans Mono", monospace'; hx.fillStyle = 'rgba(160,230,255,0.75)'; hx.fillText('game.js', 140, 45);
      let chars = n; codeLines.forEach((l, i) => { if (chars <= 0) return; const s = l.slice(0, chars); chars -= l.length;
        hx.fillStyle = l.includes('function') || l.includes('}') ? '#c792ea' : l.includes('if') ? '#ffcb6b' : l.includes('publish') || l.includes('showAd') ? '#7dff8a' : '#bfefff';
        hx.fillText(s, 30, 92 + i * 36); if (chars <= 0 && Math.floor(t * 3) % 2) hx.fillRect(30 + hx.measureText(s).width + 3, 72 + i * 36, 13, 26); });
      holoTex.needsUpdate = true; };
    const holo = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.42), new THREE.MeshBasicMaterial({ map: holoTex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    holo.position.set(A.x + 0.02, A.y + 0.04, A.z); S.add(holo);
    const blockTex = K.canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#0f3a5c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6ee0ff'; x.lineWidth = 5; x.strokeRect(3, 3, w - 6, h - 6); x.fillStyle = '#9ff0ff'; x.font = '800 22px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('</>', 32, 34); });
    const blocks = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new RB(0.06, 0.06, 0.06, 2, 0.01), new THREE.MeshBasicMaterial({ map: blockTex, toneMapped: false })); S.add(m);
      const tgt = new THREE.Vector3(A.x + 0.02 + ((i % 7) - 3) * 0.07, A.y + 0.04 + (Math.floor(i / 7) - 0.5) * 0.1, A.z); const from = new THREE.Vector3(R.g.position.x + (rng() - 0.5) * 0.2, DY + 0.45 + (rng() - 0.5) * 0.2, R.g.position.z + 0.05);
      return { m, tgt, from, d: i * 0.05 }; });
    // --- the game diorama: scooty dodging potholes on a Hyderabad road, mini Charminar behind
    const dio = grp(A.x, A.y - 0.08, A.z);
    const dioIn = new THREE.Group(); dio.add(dioIn); dioIn.rotation.set(0.32, -0.55, 0);
    { rbox(0.62, 0.05, 0.42, SM(0x5fae5a, 0.8), 0, -0.03, 0, 0.02, dioIn); rbox(0.62, 0.06, 0.42, SM(0x8a6040, 0.8), 0, -0.08, 0, 0.02, dioIn);
      const roadC = document.createElement('canvas'); roadC.width = 128; roadC.height = 512; const rx = roadC.getContext('2d'); rx.fillStyle = '#3a3a42'; rx.fillRect(0, 0, 128, 512); rx.fillStyle = '#f4f1e4'; for (let i = 0; i < 8; i++) rx.fillRect(60, i * 64 + 10, 8, 34);
      rx.fillStyle = '#e0c04a'; rx.fillRect(4, 0, 6, 512); rx.fillRect(118, 0, 6, 512);
      const roadTex = new THREE.CanvasTexture(roadC); roadTex.wrapT = THREE.RepeatWrapping; roadTex.colorSpace = THREE.SRGBColorSpace;
      const road = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.8 })); road.rotation.x = -Math.PI / 2; road.rotation.z = Math.PI / 2; road.position.set(0, 0.0, 0.07); dioIn.add(road);
      dio.userData.roadTex = roadTex;
      // mini Charminar
      const cm = new THREE.Group(); cm.position.set(0.05, 0, -0.13); dioIn.add(cm); const stM = SM(0xe9d6b0, 0.6);
      rbox(0.16, 0.12, 0.09, stM, 0, 0.06, 0, 0.005, cm); [[-0.075, -0.04], [0.075, -0.04], [-0.075, 0.04], [0.075, 0.04]].forEach(([x, z]) => { cyl(0.012, 0.014, 0.22, stM, x, 0.11, z, 12, cm); sph(0.017, stM, x, 0.23, z, cm); });
      const arch = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16, 0, Math.PI), SM(0x6b4a33, 0.7)); arch.position.set(0, 0.03, 0.046); cm.add(arch); rbox(0.07, 0.03, 0.003, SM(0x6b4a33, 0.7), 0, 0.015, 0.046, 0.001, cm);
      // little trees
      [[-0.25, -0.14], [-0.17, -0.16], [0.24, -0.15]].forEach(([x, z]) => { cyl(0.006, 0.008, 0.04, SM(0x6b4a33, 0.7), x, 0.02, z, 6, dioIn); const c = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.07, 10), SM(0x2f8a3a, 0.7)); c.position.set(x, 0.07, z); dioIn.add(c); }); }
    const potholes = Array.from({ length: 3 }, (_, i) => { const p = new THREE.Mesh(new THREE.CircleGeometry(0.03, 18), SM(0x15151a, 0.95)); p.rotation.x = -Math.PI / 2; p.scale.set(1.3, 0.8, 1); dioIn.add(p); return { p, off: i / 3 }; });
    const dioCoins = Array.from({ length: 4 }, (_, i) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.004, 16), coinM); c.rotation.x = Math.PI / 2; dioIn.add(c); return { c, off: i / 4 + 0.12 }; });
    const scooty = new THREE.Group(); dioIn.add(scooty);
    { const scM = SM(0x4fb3ff, 0.35, { metalness: 0.2 }), dk = SM(0x222222, 0.5);
      rbox(0.075, 0.035, 0.03, scM, 0, 0.035, 0, 0.012, scooty); rbox(0.02, 0.06, 0.028, scM, 0.035, 0.055, 0, 0.008, scooty); rbox(0.04, 0.01, 0.024, SM(0x333333, 0.6), -0.01, 0.056, 0, 0.004, scooty);
      const hb = cyl(0.003, 0.003, 0.05, dk, 0.042, 0.088, 0, 6, scooty); hb.rotation.x = Math.PI / 2;
      [-0.03, 0.035].forEach(x => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.005, 8, 16), dk); w.position.set(x, 0.015, 0); scooty.add(w); });
      const hl = sph(0.006, GM(0xfff2b0, 2), 0.048, 0.075, 0, scooty);
      // tiny rider in Maddie's blue tee
      rbox(0.022, 0.035, 0.02, SM(0x2f3e5c, 0.8), -0.005, 0.085, 0, 0.006, scooty); sph(0.014, SM(0xf0c4a0, 0.6), -0.003, 0.115, 0, scooty); const helm = sph(0.016, SM(0xe8692f, 0.4), -0.004, 0.12, 0, scooty); helm.scale.y = 0.75; }
    const scoreC = document.createElement('canvas'); scoreC.width = 256; scoreC.height = 64; const scx = scoreC.getContext('2d'); const scoreTex = new THREE.CanvasTexture(scoreC); scoreTex.colorSpace = THREE.SRGBColorSpace;
    const scoreSign = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.05), new THREE.MeshBasicMaterial({ map: scoreTex, transparent: true, toneMapped: false })); scoreSign.position.set(-0.17, 0.15, -0.1); dioIn.add(scoreSign);
    const drawScore = n => { scx.clearRect(0, 0, 256, 64); scx.fillStyle = 'rgba(20,20,40,0.85)'; scx.beginPath(); scx.roundRect(2, 2, 252, 60, 16); scx.fill(); scx.fillStyle = '#ffd04a'; scx.font = `800 34px ${FR}`; scx.textAlign = 'center'; scx.textBaseline = 'middle'; scx.fillText('🪙 ' + n, 128, 34); scoreTex.needsUpdate = true; };
    drawScore(0);
    // --- the Play door: a glowing arch with a multi-colour play triangle
    const door = grp(A.x - 0.02, A.y - 0.02, A.z - 0.25);
    { const triC = K.canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(60, 30, 220, 226); g.addColorStop(0, '#5ff0c0'); g.addColorStop(1, '#3a8cff'); x.fillStyle = g;
        x.beginPath(); x.moveTo(70, 34); x.quadraticCurveTo(56, 34, 56, 50); x.lineTo(56, 206); x.quadraticCurveTo(56, 222, 70, 222); x.lineTo(212, 140); x.quadraticCurveTo(226, 128, 212, 116); x.closePath(); x.fill(); });
      const archM = GM(0x8fd8ff, 1.2);
      const fr = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 12, 60, Math.PI), archM); fr.position.y = 0.12; door.add(fr);
      [-0.26, 0.26].forEach(x => { const p = cyl(0.022, 0.022, 0.4, archM, x, -0.08, 0, 14, door); });
      const portal = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.64), new THREE.MeshBasicMaterial({ color: 0x9be6ff, transparent: true, opacity: 0.22, toneMapped: false, depthWrite: false })); portal.position.y = -0.0; door.add(portal);
      const tri = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ map: triC, transparent: true, toneMapped: false })); tri.position.set(0, 0.0, 0.01); door.add(tri); door.userData.tri = tri;
      const halo = glowSprite('rgba(120,220,255,0.6)', 1.3); halo.position.z = -0.05; door.add(halo); }
    // --- price tag ₹2,000 + "ONCE"
    const tag = grp(A.x + 0.12, A.y + 0.06, A.z + 0.08);
    { const tagTex = K.canvasTex(320, 180, (x, w, h) => { x.fillStyle = '#ffd04a'; x.beginPath(); x.moveTo(40, 0); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(40, h); x.lineTo(0, h / 2); x.closePath(); x.fill(); x.fillStyle = '#5a3a00'; x.beginPath(); x.arc(34, h / 2, 12, 0, 7); x.fill();
        x.fillStyle = '#2b1a00'; x.font = `800 74px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('₹2,000', 185, 76); x.font = `700 30px ${FR}`; x.fillText('one time', 185, 140); });
      const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.17), new THREE.MeshStandardMaterial({ map: tagTex, roughness: 0.5, side: THREE.DoubleSide, emissive: 0x332200, emissiveIntensity: 0.4 })); tg.position.set(0.15, -0.1, 0); tag.add(tg);
      const str = cyl(0.002, 0.002, 0.12, SM(0x333333, 0.6), 0.0, -0.04, 0, 4, tag); str.rotation.z = 1.0; }
    // --- calendar pages (JAN…DEC) flying away + an infinity ring for "for life"
    const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const pages = MON.map((m, i) => { const tx = K.canvasTex(160, 180, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8492f'; x.fillRect(0, 0, w, 50); x.fillStyle = '#fff'; x.font = `800 36px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(m, w / 2, 27);
        x.fillStyle = '#333'; x.font = `700 26px ${FR}`; x.fillText('₹0 fee', w / 2, 110); x.strokeStyle = '#2aa86a'; x.lineWidth = 8; x.beginPath(); x.moveTo(50, 150); x.lineTo(72, 170); x.lineTo(115, 128); x.stroke(); });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.15), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7, side: THREE.DoubleSide })); S.add(p); return { p, i, a: rng() * 6.28, sp: 0.6 + rng() * 0.6 }; });
    const inf = grp(A.x - 0.1, A.y + 0.05, A.z);
    { const m = GM(0x7dffb8, 1.5); [-0.075, 0.075].forEach(x => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 12, 40), m); r.position.x = x; r.scale.x = 1.05; inf.add(r); }); const hl = glowSprite('rgba(110,255,180,0.5)', 0.6); inf.add(hl); }
    // --- ring of phones: people playing the game, ads between levels
    const phoneTex = ad => K.canvasTex(180, 360, (x, w, h) => { x.fillStyle = '#121620'; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill();
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7bd3ff'); g.addColorStop(1, '#bff0b0'); x.fillStyle = g; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 20); x.fill();
      x.fillStyle = '#3a3a42'; x.fillRect(60, 8, 60, h - 16); x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) x.fillRect(87, 20 + i * 58, 6, 28); x.fillStyle = '#15151a'; x.beginPath(); x.ellipse(90, 120, 18, 10, 0, 0, 7); x.fill();
      x.font = '46px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('🛵', 90, 250);
      if (ad) { x.fillStyle = 'rgba(10,10,20,0.6)'; x.fillRect(8, 8, w - 16, h - 16); x.fillStyle = '#ffd04a'; x.beginPath(); x.roundRect(20, 110, w - 40, 130, 18); x.fill(); x.fillStyle = '#2b1a00'; x.font = `800 52px ${FR}`; x.fillText('AD', 90, 160); x.font = `700 22px ${FR}`; x.fillText('watch & play', 90, 210); } });
    const pGame = phoneTex(false), pAd = phoneTex(true);
    const phones = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new RB(0.09, 0.18, 0.012, 3, 0.012), [SM(0x121620, 0.3), SM(0x121620, 0.3), SM(0x121620, 0.3), SM(0x121620, 0.3), new THREE.MeshBasicMaterial({ map: pGame, toneMapped: false }), SM(0x121620, 0.3)]); S.add(m); return { m, i }; });
    const flyCoins = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(coinGeo, coinM); S.add(m); return { m, src: i % 8, d: i * 0.17 }; });
    const pigP = new THREE.Vector3(); pig.updateMatrixWorld(true); pig.getWorldPosition(pigP); pigP.y += 0.17;
    // --- Zzz sprites
    const zTex = K.canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#cfe0ff'; x.font = `800 52px ${FR}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Z', 32, 34); });
    const zz = [0, 1, 2].map(i => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: zTex, transparent: true, depthWrite: false, toneMapped: false })); S.add(s); return { s, i }; });
    // --- CTA sign + paper plane
    const signG = grp(A.x - 0.02, A.y + 0.02, A.z + 0.05);
    { const sTex = K.canvasTex(640, 400, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#ff8a3d'); g.addColorStop(1, '#e8492f'); x.fillStyle = g; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 46); x.fill(); x.strokeStyle = '#fff2d8'; x.lineWidth = 8; x.stroke();
        x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 50px ${FR}`; x.fillText('💬 Comment', w / 2, 90); x.font = `800 150px ${FR}`; x.fillText('GAME', w / 2, 210);
        x.font = `700 40px ${FR}`; x.fillStyle = '#fff2d8'; x.fillText('📩 or send this reel to me', w / 2, 330); });
      const sg = new THREE.Mesh(new RB(0.56, 0.35, 0.03, 3, 0.03), [SM(0xe8692f, 0.5), SM(0xe8692f, 0.5), SM(0xe8692f, 0.5), SM(0xe8692f, 0.5), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false }), SM(0xe8692f, 0.5)]); signG.add(sg);
      const hl = glowSprite('rgba(255,140,70,0.45)', 1.1); hl.position.z = -0.05; signG.add(hl); }
    const plane = new THREE.Group(); S.add(plane);
    { const pm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide });
      const wing = (s) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.09, 0, 0, -0.07, s * 0.07, 0.01, -0.07], 3)); g.computeVertexNormals(); return new THREE.Mesh(g, pm); };
      plane.add(wing(1)); plane.add(wing(-1)); const keel = new THREE.BufferGeometry(); keel.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.09, 0, 0, -0.07, 0, -0.025, -0.07], 3)); keel.computeVertexNormals(); plane.add(new THREE.Mesh(keel, pm)); }
    // friends' phones for SHARE
    const friends = ['😎', '🤓', '🥳'].map((e, i) => { const tx = K.canvasTex(180, 360, (x, w, h) => { x.fillStyle = '#121620'; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill(); x.fillStyle = '#f3f6ff'; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 20); x.fill();
        x.font = '80px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 90, 120); x.fillStyle = '#e8692f'; x.beginPath(); x.roundRect(24, 210, 132, 90, 20); x.fill(); x.font = '50px sans-serif'; x.fillText('🎮', 90, 255); });
      const m = new THREE.Mesh(new RB(0.09, 0.18, 0.012, 3, 0.012), [SM(0x121620, 0.3), SM(0x121620, 0.3), SM(0x121620, 0.3), SM(0x121620, 0.3), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), SM(0x121620, 0.3)]); S.add(m); return { m, i }; });

    // ================= LIGHT (warm evening → blue night → warm again) =================
    const hemi = new THREE.HemisphereLight(0xd8d2ff, 0x5a4030, 0.9); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0dc, 1.0); key.position.set(1.2, 2.8, 2.2); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xffffff, 0.55); front.position.set(-0.3, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const lampL = new THREE.PointLight(0xffb45a, 1.0, 3.2, 1.5); lampL.position.set(NS.x + 0.13, DY + 0.3, NS.z - 0.05); S.add(lampL);
    const winL = new THREE.PointLight(0xff9a6a, 0.8, 4, 1.4); winL.position.set(1.2, 1.7, WZ + 0.6); S.add(winL);
    const fairyL = new THREE.PointLight(0xff7ab8, 0.5, 3, 1.6); fairyL.position.set(-0.5, 2.4, WZ + 0.5); S.add(fairyL);
    const propL = new THREE.PointLight(0x8fd8ff, 0, 1.6, 1.6); propL.position.copy(A).add(new THREE.Vector3(0, 0.1, 0.35)); S.add(propL);

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1, wk = 0; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06], toA = [0.32, -0.12], wLook = [0.15, 0.4];
    const tmp = new THREE.Vector3();
    const acting = t => {
      const mT = K.voice('maddie', t), rT = K.voice('claude', t) * 0.6;
      const k = last < 0 ? 1 : cl((t - last) * 4); last = t;
      let mL = toR, face = 'neutral', lean = 0.15, wallet = 0, sleepy = 0;
      if (t < C.PLAY) { mL = wLook; face = 'worried'; lean = 0.35; wallet = 1; }
      else if (t < C.WHAT) { mL = toR; face = 'neutral'; lean = 0.2; wallet = 0.4; }
      else if (t < C.MAKE) { mL = toA; face = 'shock'; lean = -0.1; }
      else if (t < C.NODEV) { mL = toA; face = 'neutral'; lean = 0.1; }
      else if (t < C.CODE) { mL = toR; face = 'worried'; lean = 0.2; }
      else if (t < C.IDEA) { mL = toA; face = 'neutral'; lean = 0.15; }
      else if (t < C.FUN) { mL = t < B('idea') + 0.8 ? [0.1, 0.22] : toA; face = 'smile'; lean = 0.2; }
      else if (t < C.STORE) { mL = toA; face = 'smile'; lean = 0.3; }
      else if (t < C.ONCE) { mL = toA; face = 'neutral'; lean = 0.1; }
      else if (t < C.LIFE) { mL = toR; face = 'shock'; lean = -0.12; }
      else if (t < C.ADS) { mL = toA; face = 'smile'; lean = 0.15; }
      else if (t < C.SLEEP) { mL = toA; face = 'shock'; lean = 0.05; }
      else if (t < C.ESP) { mL = toR; face = 'worried'; lean = 0.15; }
      else if (t < C.CTA) { mL = [0.2, 0.18]; face = 'smile'; lean = 0.25; sleepy = 1; }
      else { mL = toCam; face = 'smile'; lean = 0; }
      if (face === 'smile' && mT > 0.05) face = 'neutral';
      mYaw = sm(mYaw, mL[0], k); mPitch = sm(mPitch, mL[1], k); wk = sm(wk, wallet, k * 0.8);
      M.update(t, { talk: mT * 0.95, face, look: [mYaw, mPitch], type: 0, lean });
      if (sleepy > 0) { const se = eo(pr(t, C.ESP, C.ESP + 0.5)); M.eyes.forEach(e => e.scale.y = lerp(e.scale.y, 0.08, se)); M.head.rotation.z += 0.12 * se; }
      const [aL, aR] = M.arms;
      aR.sh.rotation.set(-0.3 - wk * 0.5, -0.15 - wk * 0.25, 0.05); aR.el.rotation.set(-0.15 - wk * 0.6, 0, 0);
      aL.sh.rotation.set(-0.3, 0.15, -0.05); aL.el.rotation.set(-0.1, 0, 0);
      wal.visible = wk > 0.05; wal.scale.setScalar(1.6 * cl(wk * 1.4));
      let rL = [-0.2, 0.05]; const explain = t >= C.PLAY && t < C.WHAT || (t >= C.MAKE && t < C.NODEV) || (t >= C.CODE && t < C.IDEA) || (t >= C.STORE && t < C.ONCE) || (t >= C.LIFE && t < C.SLEEP) || (t >= C.ESP && t < C.CTA) || t >= C.SHARE;
      if (explain) rL = [0.42, 0.02]; if (t >= C.IDEA && t < C.STORE) rL = [0.75, -0.15];
      rYaw = sm(rYaw, rL[0], k); rPitch = sm(rPitch, rL[1], k);
      const mood = (t >= C.MAKE && t < C.NODEV) || (t >= C.FUN && t < C.STORE) || (t >= C.ESP) ? 'smile' : (t >= C.ADS && t < C.SLEEP) ? 'star' : 'calm';
      R.update(t, { talk: rT, look: [rYaw, rPitch], mood, hop: K.pulse(t, C.PLAY, 0.4) * 0.05 + K.pulse(t, C.ADS, 0.4) * 0.04 });
    };

    // ================= PROP ANIMATION =================
    const props = t => {
      // dust from the wallet
      M.arms[1].hand.getWorldPosition(tmp);
      dust.forEach((d, i) => { const p = ((t * d.sp + d.a) % 1.4) / 1.4, on = t < C.PLAY + 0.3 ? 1 : 0; d.s.position.set(tmp.x + Math.sin(d.a * 3 + t) * 0.05 * p, tmp.y + 0.05 + p * 0.25, tmp.z + 0.04); d.s.scale.setScalar(0.03 + p * 0.07); d.s.material.opacity = on * 0.55 * Math.sin(p * Math.PI) * cl(t / 0.6); });
      // controller: pops above the bot on PLAY, floats to the stage, spins; flips away on MAKE
      const cA = t < C.PLAY ? 0 : t < C.MAKE ? eb(pr(t, C.PLAY, C.PLAY + 0.45)) : 1 - ei(pr(t, C.MAKE + 0.2, C.MAKE + 0.6));
      ctrl.visible = cA > 0.01; ctrl.scale.setScalar(cA * 1.0); ctrl.rotation.set(0.3 + Math.sin(t * 1.3) * 0.15, t * 1.6 + (t >= C.MAKE ? (t - C.MAKE) * 10 : 0), Math.sin(t * 0.9) * 0.1);
      ctrl.position.set(A.x, A.y + Math.sin(t * 2) * 0.02 + K.wobble(t, C.WHAT, 0.04, 18, 6), A.z);
      // coin burst on WHAT
      burst.forEach(c => { const dt = t - C.WHAT - 0.15; if (dt < 0 || dt > 1.6) { c.m.visible = false; return; } c.m.visible = true; const s = dt * c.sp;
        c.m.position.set(A.x + c.d.x * s * 0.6, A.y + c.d.y * s * 0.7 - 0.6 * dt * dt, A.z + c.d.z * s * 0.5 + 0.1); c.m.rotation.set(dt * 8 + c.r, dt * 5, c.r); c.m.scale.setScalar(cl(1.6 - dt)); });
      // code blocks fly from the bot into a panel (MAKE..CODE), panel types code (CODE..IDEA)
      const bA = t < C.MAKE + 0.3 ? 0 : t < C.CODE + 0.2 ? 1 : 1 - pr(t, C.CODE + 0.2, C.CODE + 0.5);
      blocks.forEach(b => { const k = eo(pr(t, C.MAKE + 0.3 + b.d, C.MAKE + 1.0 + b.d)); b.m.visible = bA > 0 && k > 0; b.m.position.lerpVectors(b.from, b.tgt, k); b.m.position.y += Math.sin(k * Math.PI) * 0.12; b.m.rotation.set(t * 2 + b.d * 9, t * 3, 0); b.m.scale.setScalar(bA * (0.6 + 0.4 * k)); });
      const hA = win(t, C.CODE - 0.05, C.IDEA - 0.05, 0.3, 0.25); holo.visible = hA > 0.01; holo.scale.set(hA * 0.82, hA * 0.82, 1); holo.rotation.y = -0.2 + Math.sin(t * 0.8) * 0.05;
      if (holo.visible) drawHolo(Math.floor(pr(t, C.CODE + 0.1, B('idea') + 0.4) * 170), t);
      // diorama: appears on IDEA, plays through FUN, shrinks into an "app" and flies into the Play door on STORE
      const dA = t < C.IDEA ? 0 : eb(pr(t, C.IDEA + 0.3, C.IDEA + 0.8)), into = eo(pr(t, C.STORE + 0.5, C.STORE + 1.3));
      dio.visible = dA > 0.01 && into < 0.99; dio.scale.setScalar(dA * 0.82 * (1 - into * 0.85)); dio.position.set(A.x + into * -0.12, A.y - 0.08 + Math.sin(t * 1.5) * 0.012 + into * 0.03, A.z - into * 0.25);
      dioIn.rotation.y = -0.55 + Math.sin(t * 0.6) * 0.15 + into * 0.55;
      if (dio.visible) { const run = t - C.IDEA; dio.userData.roadTex.offset.y = -run * 0.9; const sx = -0.02;
        let jump = 0; potholes.forEach(p => { const u = ((run * 0.45 + p.off) % 1); const x = 0.29 - u * 0.58; p.p.position.set(x, 0.002, 0.07); const d = Math.abs(x - sx); if (d < 0.07) jump = Math.max(jump, Math.cos(d / 0.07 * Math.PI / 2)); });
        dioCoins.forEach(c => { const u = ((run * 0.45 + c.off) % 1); const x = 0.29 - u * 0.58; c.c.position.set(x, 0.05, 0.07); c.c.rotation.z = t * 5; c.c.visible = x > sx + 0.01 || x < sx - 0.04; });
        scooty.position.set(sx, jump * 0.06, 0.07); scooty.rotation.z = jump * 0.25; drawScore(Math.floor(cl(run / 6) * 120)); }
      // the Play door on STORE..ADS
      const doorA = win(t, C.STORE + 0.1, C.ADS - 0.1, 0.45, 0.35); door.visible = doorA > 0.01; door.scale.setScalar(doorA * 0.62 * (1 + 0.15 * K.pulse(t, C.STORE + 1.3, 0.4))); door.rotation.y = Math.sin(t * 0.7) * 0.12; door.userData.tri.rotation.z = Math.sin(t * 2) * 0.05;
      door.position.x = A.x - 0.02 - eo(pr(t, C.ONCE, C.ONCE + 0.4)) * 0.14;
      // price tag (store line, after "two thousand")
      const tagA = win(t, B('store') + 1.6, C.ADS - 0.15, 0.4, 0.3); tag.visible = tagA > 0.01; tag.scale.setScalar(tagA); tag.rotation.z = Math.sin(t * 2.4) * 0.12 + K.wobble(t, B('store') + 1.6, 0.4, 12, 3);
      tag.position.x = A.x + 0.12 - eo(pr(t, C.ONCE, C.ONCE + 0.4)) * 0.02; tag.scale.multiplyScalar(0.8);
      // calendar pages flying off on ONCE/LIFE ("not every month")
      pages.forEach(p => { const t0 = C.ONCE + 0.3 + p.i * 0.12, dt = t - t0; if (dt < 0 || t > C.ADS + 0.3) { p.p.visible = false; return; } p.p.visible = true;
        const fall = eo(cl(dt / 1.4)); p.p.position.set(A.x + 0.25 + Math.cos(p.a) * fall * 0.6, A.y - 0.05 + fall * (0.35 + p.sp * 0.2) - dt * dt * 0.15, A.z + 0.1 + Math.sin(p.a) * fall * 0.3);
        p.p.rotation.set(dt * 3 * p.sp, dt * 4, dt * 2); p.p.scale.setScalar(cl(1.2 - dt * 0.5)); });
      const infA = win(t, B('life') + 0.1, C.ADS - 0.1, 0.4, 0.3); inf.visible = infA > 0.01; inf.scale.setScalar(infA * 1.1); inf.rotation.set(0, Math.sin(t) * 0.3, 0);
      inf.position.set(A.x + 0.2, A.y - 0.08, A.z + 0.08); inf.scale.multiplyScalar(0.8);
      // ring of phones + ads + coin rain into the piggy bank (ADS..CTA)
      const ringA = win(t, C.ADS, C.CTA - 0.2, 0.5, 0.4);
      phones.forEach(p => { p.m.visible = ringA > 0.01; if (!p.m.visible) return; const ang = p.i / 8 * Math.PI * 2 + t * 0.35;
        p.m.position.set(A.x + Math.cos(ang) * 0.38 * ringA, A.y + 0.04 + Math.sin(ang) * 0.13 * ringA, A.z + Math.sin(ang) * 0.12); p.m.rotation.set(0, -0.15, Math.sin(t + p.i) * 0.1); p.m.scale.setScalar(ringA);
        const showAd = t >= B('ads') + 0.9 && ((Math.floor((t - B('ads')) * 1.3) + p.i) % 3 === 0); p.m.material[4].map = showAd ? pAd : pGame; });
      flyCoins.forEach(c => { const per = 1.3, t0 = B('ads') + 1.2 + c.d, dt = t - t0; if (dt < 0 || t > C.CTA) { c.m.visible = false; return; } const u = (dt % (per * 3)) / per; if (u > 1) { c.m.visible = false; return; }
        const ph = phones[c.src].m.position; c.m.visible = true; const x = lerp(ph.x, pigP.x, u), z = lerp(ph.z, pigP.z, u), y = lerp(ph.y, pigP.y, u) + Math.sin(u * Math.PI) * 0.25; c.m.position.set(x, y, z); c.m.rotation.set(u * 10, u * 6, 0); c.m.scale.setScalar(1 - u * 0.4); });
      const pp = t > B('ads') + 1.2 && t < C.CTA ? Math.max(0, Math.sin((t - B('ads')) * 7.5)) : 0; pig.scale.setScalar(1 + pp * 0.06); pigGlow.intensity = pp * 0.3 + (t > B('ads') + 1.2 && t < C.CTA + 0.5 ? 0.1 : 0);
      // Zzz
      zz.forEach(z => { const p = ((t * 0.5 + z.i / 3) % 1), on = cl((t - C.ESP) * 2) * (t < C.CTA ? 1 : 0); z.s.position.set(-0.05 + p * 0.25, 1.95 + p * 0.3, -0.85); z.s.scale.setScalar(0.06 + p * 0.06); z.s.material.opacity = on * Math.sin(p * Math.PI); });
      // CTA sign + paper plane (send this reel to me) + friends' phones (share)
      const sA = t < C.CTA ? 0 : eb(pr(t, C.CTA + 0.1, C.CTA + 0.55)); signG.visible = sA > 0.01; signG.scale.setScalar(sA * 0.82 * (1 + 0.03 * Math.sin(t * 6) * cl((t - C.CTA - 0.6) * 2))); signG.rotation.y = Math.sin(t * 0.8) * 0.12;
      const pt = pr(t, B('cta') + 1.9, B('cta') + 3.4); plane.visible = pt > 0 && pt < 1; const px = lerp(-0.35, 0.45, pt), py = A.y - 0.3 + Math.sin(pt * Math.PI) * 0.2, pz = lerp(-0.7, 0.5, eo(pt));
      plane.position.set(px, py, pz); plane.lookAt(px + 0.3, py + Math.cos(pt * Math.PI) * 0.15, pz + 0.6); plane.rotateZ(Math.sin(t * 8) * 0.15);
      friends.forEach(f => { const fa = win(t, C.SHARE + 0.3 + f.i * 0.25, D, 0.35, 0.2); f.m.visible = fa > 0.01; f.m.scale.setScalar(fa); f.m.position.set(0.3 + f.i * 0.12, 1.5 + f.i * 0.03 + Math.sin(t * 2 + f.i) * 0.01, -0.55); f.m.rotation.set(-0.1, -0.2, (f.i - 1) * -0.12); });
      // lighting mood
      const n = night(t);
      hemi.intensity = lerp(0.9, 0.38, n); key.intensity = lerp(1.0, 0.22, n); front.intensity = lerp(0.55, 0.25, n); winL.color.setHex(n > 0.5 ? 0x7a9aff : 0xff9a6a); winL.intensity = lerp(0.8, 1.0, n);
      lampL.intensity = lerp(1.0, 0.6, n); propL.intensity = (ctrl.visible || holo.visible || dio.visible || door.visible || signG.visible ? 0.8 : 0) + n * 0.3;
      if (Math.floor(t * 10) % 3 === 0) drawSky(n, t);
      fairy.forEach(f => f.m.color.copy(f.base).multiplyScalar(0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3 + f.ph))));
    };

    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.46, -0.94], RHL = [NS.x - 0.02, 1.15, NS.z + 0.02], AL = [A.x, A.y, A.z];
    const sh = {
      est: [P([0.2, 1.58, 2.3], [0.02, 1.45, -0.9], 42), P([0.08, 1.52, 1.85], [0.02, 1.47, -0.9], 40)],
      mad: [P([0.06, 1.52, 1.55], [-0.16, 1.55, -0.94], 32), P([0.05, 1.52, 1.4], [-0.16, 1.55, -0.94], 32)],
      robo: [P([0.42, 1.28, 0.85], [RHL[0], RHL[1] + 0.12, RHL[2]], 34), P([0.42, 1.28, 0.72], [RHL[0], RHL[1] + 0.12, RHL[2]], 34)],
      prop: [P([0.05, 1.55, 1.85], [0.02, 1.57, -0.85], 38), P([0.06, 1.55, 1.68], [0.02, 1.57, -0.85], 38)],
      propL: [P([-0.32, 1.57, 1.78], [0.0, 1.57, -0.85], 38), P([-0.28, 1.56, 1.62], [0.0, 1.57, -0.85], 38)],
      propR: [P([0.45, 1.55, 1.78], [0.06, 1.56, -0.85], 38), P([0.4, 1.55, 1.62], [0.06, 1.56, -0.85], 38)],
      two: [P([0.12, 1.52, 2.1], [0.1, 1.5, -0.7], 40), P([0.1, 1.52, 1.95], [0.1, 1.5, -0.7], 40)],
      pig: [P([0.75, 1.2, 0.45], [0.4, 1.0, -0.78], 38), P([0.7, 1.22, 0.35], [0.38, 1.04, -0.78], 40)],
      wide: [P([0.15, 1.55, 2.15], [0.1, 1.53, -0.7], 40), P([0.12, 1.55, 2.0], [0.1, 1.53, -0.7], 40)],
      cta: [P([0.06, 1.55, 2.05], [0.08, 1.52, -0.7], 40), P([0.06, 1.55, 1.85], [0.08, 1.52, -0.7], 40)],
    };
    const plan = [
      [C.HOOK, C.PLAY, sh.est], [C.PLAY, C.WHAT, sh.robo], [C.WHAT, C.MAKE, sh.prop], [C.MAKE, C.NODEV, sh.propR], [C.NODEV, C.CODE, sh.mad], [C.CODE, C.IDEA, sh.propL],
      [C.IDEA, C.FUN, sh.prop], [C.FUN, C.STORE, sh.mad], [C.STORE, C.ONCE, sh.two], [C.ONCE, C.LIFE, sh.mad], [C.LIFE, C.ADS, sh.propR],
      [C.ADS, C.SLEEP, sh.wide], [C.SLEEP, C.ESP, sh.mad], [C.ESP, C.CTA, sh.pig], [C.CTA, C.SHARE, sh.cta], [C.SHARE, D + 5, sh.wide],
    ];
    const SHAKE = [C.WHAT, C.ONCE];
    const smooth = k => k * k * (3 - 2 * k);
    const shots = plan.map(([a, b, s]) => ({ t: [a, b], from: s[0], to: s[1], fov: s[0].fov, ease: smooth, shake: SHAKE.includes(a) ? (t => 0.008 * Math.exp(-(t - a) * 6)) : null }));
    const curFov = t => { const p = plan.find(([a, b]) => t >= a && t < b) || plan[plan.length - 1]; const k = smooth(cl((t - p[0]) / (p[1] - p[0]))); return lerp(p[2][0].fov, p[2][1].fov, k); };

    // ================= HUD (small stickers only, kept above the caption band) =================
    S.add(K.cam);
    const HW = 1080, HH = 1920, hc = document.createElement('canvas'); hc.width = HW; hc.height = HH; const h = hc.getContext('2d');
    const hTex = new THREE.CanvasTexture(hc); hTex.colorSpace = THREE.SRGBColorSpace;
    const hud = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: hTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
    hud.renderOrder = 1000; K.cam.add(hud);
    const F = (s, w = 700) => `${w} ${s}px ${FR}`;
    const rr = (x, y, w, hh, r, fill) => { h.fillStyle = fill; h.beginPath(); h.roundRect(x, y, w, hh, r); h.fill(); };
    const pop = (t, t0, d = 0.4) => eb(pr(t, t0, t0 + d));
    const chip = (s, x, y, size, bg, fg, t, t0, t1 = 1e9, rot = 0) => { const a = pop(t, t0, 0.35) * (1 - pr(t, t1, t1 + 0.25)); if (a <= 0) return; h.save(); h.translate(x, y); h.rotate(rot); h.scale(a, a); h.font = F(size, 800);
      const tw = h.measureText(s).width + size * 1.3, th = size * 1.8; h.shadowColor = 'rgba(0,0,0,0.35)'; h.shadowBlur = 18; h.fillStyle = bg; h.beginPath(); h.roundRect(-tw / 2, -th / 2, tw, th, th / 2); h.fill(); h.shadowBlur = 0;
      h.fillStyle = fg; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 3); h.restore(); };
    const stamp = (s, x, y, size, col, t0, t, t1 = 1e9, rot = -0.12) => { const k = pop(t, t0, 0.3) * (1 - pr(t, t1, t1 + 0.25)); if (k <= 0) return; h.save(); h.translate(x, y); h.rotate(rot); const sc = lerp(2.2, 1, cl(pr(t, t0, t0 + 0.3))); h.scale(sc * k, sc * k);
      h.font = F(size, 800); const w = h.measureText(s).width + size; rr(-w / 2, -size * 0.85, w, size * 1.7, 16, 'rgba(255,250,240,0.95)'); h.strokeStyle = col; h.lineWidth = 8; h.beginPath(); h.roundRect(-w / 2, -size * 0.85, w, size * 1.7, 16); h.stroke();
      h.fillStyle = col; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 4); h.restore(); };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), g = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,15,0.3)'); x.fillStyle = g; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.WHAT, C.IDEA, C.ONCE, C.CTA];
    const flash = t => { let a = 0; cuts.forEach(c => { const d = t - c; if (d >= 0 && d < 0.18) a = Math.max(a, 1 - d / 0.18); }); return a; };
    const hudDraw = t => {
      h.clearRect(0, 0, HW, HH); h.globalAlpha = 1; h.drawImage(vig, 0, 0);
      chip('💸 ₹0', 540, 125, 48, '#2b2440', '#ffd04a', t, 0.6, C.PLAY, -0.05);
      chip('🎮 PLAY GAMES?!', 540, 125, 48, '#e8692f', '#fff', t, B('what') + 0.1, C.MAKE - 0.1, 0.04);
      stamp('MAKE THEM 🛠️', 540, 140, 60, '#2f7fd0', B('make') + 0.5, t, C.NODEV);
      chip('💡 your idea  +  🤖 AI code', 540, 125, 44, '#0f3a5c', '#9ff0ff', t, B('code') + 0.6, C.IDEA);
      chip('🛵 vs 🕳️  Hyderabad edition', 540, 125, 44, '#2f8a3a', '#fff', t, B('idea') + 0.9, C.STORE);
      stamp('ONCE IN A LIFETIME', 540, 140, 56, '#e8492f', B('store') + 2.6, t, C.ONCE + 0.1, -0.08);
      stamp('NO MONTHLY FEE ✓', 540, 140, 56, '#2aa86a', B('life') + 0.9, t, C.ADS - 0.1, 0.06);
      chip('▶️ play  →  📺 ad  →  🪙 you earn', 540, 125, 42, '#1f1a33', '#ffd04a', t, B('ads') + 0.5, C.SLEEP);
      chip('😴 …still earning', 540, 125, 48, '#1f2a5a', '#cfe0ff', t, B('esp') + 0.3, C.CTA);
      chip('📤 share with a gamer friend', 540, 125, 44, '#e8692f', '#fff', t, B('share') + 0.4);
      const f = flash(t); if (f > 0) { h.fillStyle = `rgba(255,255,255,${f * 0.55})`; h.fillRect(0, 0, HW, HH); }
      const fi = 1 - pr(t, 0, 0.25); if (fi > 0) { h.fillStyle = `rgba(0,0,0,${fi})`; h.fillRect(0, 0, HW, HH); }
      h.fillStyle = 'rgba(255,255,255,0.14)'; h.fillRect(0, 0, HW, 6); const g = h.createLinearGradient(0, 0, HW, 0); g.addColorStop(0, '#ffd04a'); g.addColorStop(1, '#e8692f'); h.fillStyle = g; h.fillRect(0, 0, HW * cl(t / D), 6);
      hTex.needsUpdate = true; };
    const placeHud = t => { const visH = 2 * Math.tan(curFov(t) * Math.PI / 360); hud.scale.set(visH * HW / HH, visH, 1); hud.position.set(0, 0, -1); };
    const update = t => { K.shoot(t, shots); K.cam.updateMatrixWorld(true); acting(t); props(t); placeHud(t); hudDraw(t); };

    // ================= SOUND =================
    const sfx = [];
    sfx.push(['rustle', 0.6, 0.3], ['pop', 0.6, 0.25]);
    sfx.push(['pop', C.PLAY + 0.05, 0.35], ['chime', C.PLAY + 0.2, 0.3], ['bass', C.WHAT, 0.4], ['kaching', C.WHAT + 0.15, 0.4], ['boing', B('what') + 0.1, 0.25]);
    sfx.push(['whoosh', C.MAKE + 0.2, 0.3], ['thud', B('make') + 0.5, 0.35]); for (let i = 0; i < 6; i++) sfx.push(['tick', C.MAKE + 0.4 + i * 0.12, 0.15]);
    sfx.push(['zap', C.CODE, 0.2]); for (let i = 0; i < 10; i++) sfx.push(['tick', C.CODE + 0.3 + i * 0.22, 0.1]);
    sfx.push(['riser', C.IDEA - 0.3, 0.25], ['pop', C.IDEA + 0.35, 0.35], ['boing', C.IDEA + 1.4, 0.2], ['boing', C.FUN + 0.4, 0.2], ['coin', C.FUN + 0.8, 0.25]);
    sfx.push(['whoosh', C.STORE + 0.5, 0.35], ['chime', C.STORE + 1.3, 0.35], ['kaching', B('store') + 1.6, 0.35], ['thud', B('store') + 2.6, 0.35]);
    sfx.push(['bass', C.ONCE, 0.3]); for (let i = 0; i < 12; i += 2) sfx.push(['rustle', C.ONCE + 0.3 + i * 0.12, 0.15]); sfx.push(['ding', B('life') + 0.9, 0.35]);
    sfx.push(['whoosh', C.ADS, 0.3]); for (let i = 0; i < 9; i++) sfx.push(['coin', B('ads') + 1.3 + i * 0.4, 0.18]);
    sfx.push(['chime', C.ESP + 0.2, 0.25]);
    sfx.push(['whoosh', C.CTA, 0.3], ['pop', C.CTA + 0.15, 0.4], ['whoosh', B('cta') + 1.9, 0.25], ['ding', B('cta') + 3.3, 0.3]); [0, 1, 2].forEach(i => sfx.push(['pop', C.SHARE + 0.3 + i * 0.25, 0.25]));
    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 520, capSize: 66, music: { muteFrom: C.WHAT, muteTo: C.WHAT + 0.4 } };
  },
};
