import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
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
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xc8b8ff, 0x2a1020, 0.55); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffd8b0, 1.15); key.position.set(1.8, 2.6, 2.2); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf0f4ff, 0.55); front.position.set(0.3, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0xb08aff, 0.7); rimC.position.set(-1.5, 2.2, -2.6); S.add(rimC);
"""
WORLD=r"""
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
"""
ACT=r"""
      // repo wall: tiles pop in from the centre during the number line (and stay lit for the steps line)
      const inWall = (t >= C.num - 0.2 && t < C.shock) || (t >= C.safe - 0.2 && t < C.cta); W.visible = inWall;
      if (inWall) { const t0 = t < C.shock ? B('num') + 0.2 : C.safe - 0.3, t1 = t < C.shock ? E('num') - 0.6 : C.safe + 0.2;
        for (let i = 0; i < NT; i++) { const q = TL[i], ti = t0 + (q.d / DMAX) * (t1 - t0), k = eb(cl((t - ti) / 0.35)); const s = k < 0.01 ? 0.0001 : k * (1 + 0.06 * Math.sin(t * 3 + i));
          dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(0, -q.a, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); tileI.setMatrixAt(i, dummy.matrix); }
        tileI.instanceMatrix.needsUpdate = true; panel.scale.setScalar(Math.max(0.001, eb(pr(t, t0 + 0.3, t0 + 0.8)))); }
"""
SHOTS=r"""
      wall: [P([NX + 0.25, 1.75, 4.6], [NX, 2.2, -2.6], 52), P([NX - 0.15, 2.0, 3.6], [NX, 2.3, -2.6], 52)],
      wall2: [P([NX - 0.2, 1.6, 3.4], [NX, 1.9, -2.6], 50), P([NX + 0.2, 1.7, 3.0], [NX, 2.0, -2.6], 50)],
      scr: [P([0.1, 1.85, 0.9], [0.1, 1.5, -1.93], 44), P([0.1, 1.85, 0.85], [0.1, 1.5, -1.93], 44)],
"""
PLAN="[0, 'two'], [1.4, 'mad'], [C.num, 'wall'], [C.shock, 'mad'], [C.s1, 'scr'], [C.wow, 'mad'], [C.safe, 'wall2'], [C.cta, 'cta']"
FACE="{ shock: 'shock', wow: 'shock' }"
BEATS=r"""
      label(t, 0.35, C.num, '🎬 How are these made?!');
      if (t >= B('num') + 0.2 && t < C.shock) { const tA = B('num') + 0.2, tB = E('num') - 0.6; let n = 0; for (const q of TL) if (tA + (q.d / DMAX) * (tB - tA) + 0.1 <= t) n++;
        chip(n + ' AI videos', 540, 230, 54, DARK, '#ffd34a', fin(t, B('num') + 0.2, 0.3), pop(t, B('num') + 0.2, 0.35));
        chip('+ the exact prompt for each', 540, 330, 36, DARK, '#fff', fin(t, B('num') + 0.9, 0.3), 1, 700); }
      label(t, C.wow + 0.1, C.safe, '📸 no camera · ✂️ no editing · 💻 just code', DARK, '#ffd34a', 230);
      if (t >= C.safe && t < C.cta) { const a0 = B('safe') + (E('safe') - B('safe')) * 0.32;
        chip('FREE · open source', 540, 230, 44, '#1f9a6a', '#fff', fin(t, C.safe + 0.1, 0.3), pop(t, C.safe + 0.1, 0.35));
        ['1️⃣ Pick a video', '2️⃣ Copy its prompt', '3️⃣ Paste into Claude'].forEach((s, i) => { const t0 = a0 + i * (E('safe') - a0) * 0.3; chip(s, 540, 330 + i * 92, 40, DARK, '#fff', fin(t, t0, 0.3), pop(t, t0, 0.35), 700); }); }
      endCard(t, '🎬 703 AI video prompts, free', 'Comment PROMPTS 👇', '📤 Send to a faceless-channel friend');
"""
SFX=r"""
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.4 + i * 0.45, 0.12]);
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.3], ['whoosh', C.s2, 0.3], ['whoosh', C.s3, 0.3], ['pop', B('s3') + 1.6, 0.3]);
    sfx.push(['whoosh', C.wow, 0.25], ['whoosh', C.safe, 0.3], ['pop', C.safe + 0.4, 0.2], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.num, C.shock, C.s1, C.s2, C.s3, C.wow, C.safe, C.cta"
build('opusvids',"@maddiee.makess — GitHub repo awesome-opus5-5-videos: 703 AI videos with their prompts; Claude built 3 of the prompts (volcano, castle, Saturn V) — those clips are composited over the screen during s1–s3. Home theatre at night (plum/velvet/marquee); repo wall of 703 tiles.","bg: 0x1a0f22, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
