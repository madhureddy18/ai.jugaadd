import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
    // Roadside at noon by a traffic check: asphalt with a zebra crossing, Maddie sitting sideways on his parked scooter, the bot over a yellow-black road divider, police TRAFFIC CHECK board on a stand, signal pole, painted compound wall with a big wall ad, neem tree, hot cyan sky
    const roadT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#4a4c50'; x.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { x.fillStyle = ['#3e4044', '#5a5c60', '#36383c', '#66686c'][i % 4]; x.globalAlpha = 0.6; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.globalAlpha = 1; });
    roadT.wrapS = roadT.wrapT = THREE.RepeatWrapping; roadT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: roadT, roughness: 0.85 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    for (let i = 0; i < 7; i++) { const z = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 1.4), SM(0xf4f4ee, 0.7)); z.rotation.x = -Math.PI / 2; z.position.set(-1.6 + i * 0.55, 0.003, 0.55); z.receiveShadow = true; S.add(z); }
    const kerb = new THREE.Group(); S.add(kerb); for (let i = 0; i < 16; i++) rbox(0.5, 0.14, 0.25, SM(i % 2 ? 0xf2d21a : 0x1a1a1a, 0.6), -3.75 + i * 0.5, 0.07, -1.55, 0.01, kerb);
    const pave = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.5), SM(0xb8a88a, 0.9)); pave.rotation.x = -Math.PI / 2; pave.position.set(0, 0.14, -1.85); S.add(pave);
    // compound wall with a painted ad + sky + neem tree
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2fb8f0'); g.addColorStop(1, '#bfeeff'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), toneMapped: false, fog: false })); sky.position.set(0, 3.0, -3.2); S.add(sky);
    const wallT = K.canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#f0e2c0'; x.fillRect(0, 0, w, h); x.fillStyle = '#c86a2a'; x.fillRect(0, h - 18, w, 18); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(120,90,40,${Math.random() * 0.1})`; x.fillRect(Math.random() * w, Math.random() * h, 8, 6); } });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.5), new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.9 })); wall.position.set(0.3, 0.75, -2.1);
    const adT = K.canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#1f63d8'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 34px sans-serif'; x.textAlign = 'center'; x.fillText('DRIVE SAFE', w / 2, 44); x.font = '700 17px sans-serif'; x.fillText('Helmet · Seatbelt · No phone', w / 2, 76); });
    const ad = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), new THREE.MeshStandardMaterial({ map: adT, roughness: 0.7 })); ad.position.set(0.85, 1.05, -2.09); S.add(ad); wall.receiveShadow = true; S.add(wall);
    const trunk = cyl(0.09, 0.13, 2.4, SM(0x6a4a2a, 0.9), -1.6, 1.2, -2.4, 10);
    const leafM = SM(0x3a8a3a, 0.8); [[-1.6, 2.6, -2.4, 0.7], [-1.1, 2.4, -2.5, 0.5], [-2.1, 2.3, -2.5, 0.55], [-1.5, 3.0, -2.6, 0.55]].forEach(([x0, y0, z0, r]) => sph(r, leafM, x0, y0, z0));
    // signal pole (right back)
    cyl(0.04, 0.05, 2.6, SM(0x2a2a2a, 0.5, { metalness: 0.4 }), 1.55, 1.3, -1.75, 10); rbox(0.2, 0.55, 0.16, SM(0x1a1a1a, 0.5), 1.55, 2.4, -1.65, 0.03);
    [[0xff3030, 2.57], [0xffb020, 2.4], [0x30ff60, 2.23]].forEach(([c, y0], i) => sph(0.055, i === 0 ? BM(c) : SM(0x333333, 0.4), 1.55, y0, -1.56));
    // police TRAFFIC CHECK board on a stand (left back)
    const bdT = K.canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#c81e1e'; x.fillRect(0, 0, w, 48); x.fillStyle = '#fff'; x.font = '900 30px sans-serif'; x.textAlign = 'center'; x.fillText('STOP', w / 2, 36); x.fillStyle = '#1a2a6a'; x.font = '900 28px sans-serif'; x.fillText('TRAFFIC', w / 2, 92); x.fillText('CHECK', w / 2, 128); x.strokeStyle = '#c81e1e'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); });
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.38), new THREE.MeshStandardMaterial({ map: bdT, roughness: 0.6 })); bd.position.set(-1.15, 1.15, -1.3); bd.rotation.y = 0.35; S.add(bd);
    [-0.22, 0.22].forEach(dx => { const l = cyl(0.015, 0.015, 0.98, SM(0x777777, 0.4, { metalness: 0.6 }), -1.15 + dx * Math.cos(0.35), 0.48, -1.3 - dx * Math.sin(0.35) - 0.02, 8); });
    // traffic cones
    [[-0.85, -0.2], [1.25, -0.4]].forEach(([cx, cz]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 16), SM(0xff6a1a, 0.5)); c.position.set(cx, 0.17, cz); c.castShadow = true; S.add(c); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.068, 0.05, 16), SM(0xffffff, 0.4)); b.position.set(cx, 0.18, cz); S.add(b); rbox(0.24, 0.02, 0.24, SM(0x1a1a1a, 0.5), cx, 0.01, cz, 0.01); });
    // Maddie's scooter, parked along x, front to the left; he sits sideways on the seat (seat ~0.5)
    const scM = SM(0x2fa8d8, 0.35, { metalness: 0.2 }), tyre = SM(0x161616, 0.8), chrome = SM(0xd8dce2, 0.2, { metalness: 0.9 });
    rbox(0.62, 0.09, 0.3, SM(0x1a1a1a, 0.7), -0.18, 0.47, -0.95, 0.05);
    rbox(0.7, 0.26, 0.32, scM, -0.15, 0.3, -0.95, 0.1);
    rbox(0.12, 0.62, 0.34, scM, -0.66, 0.5, -0.95, 0.05); rbox(0.3, 0.06, 0.28, SM(0x8a8a8a, 0.6), -0.52, 0.2, -0.95, 0.02);
    cyl(0.018, 0.018, 0.5, chrome, -0.7, 0.9, -0.95, 8).rotation.x = Math.PI / 2; sph(0.05, BM(0xfff4c0), -0.74, 0.74, -0.95);
    [[-0.68], [0.12]].forEach(([wx]) => { const w = cyl(0.17, 0.17, 0.09, tyre, wx, 0.17, -0.95, 24); w.rotation.x = Math.PI / 2; const hb = cyl(0.08, 0.08, 0.1, chrome, wx, 0.17, -0.95, 16); hb.rotation.x = Math.PI / 2; });
    // yellow-black road divider block under the bot
    const dvT = K.canvasTex(128, 64, (x, w, h) => { for (let i = -4; i < 10; i++) { x.fillStyle = i % 2 ? '#f2d21a' : '#1a1a1a'; x.beginPath(); x.moveTo(i * 20, 0); x.lineTo(i * 20 + 20, 0); x.lineTo(i * 20 + 50, h); x.lineTo(i * 20 + 30, h); x.fill(); } });
    rbox(0.6, RY - 0.32, 0.36, new THREE.MeshStandardMaterial({ map: dvT, roughness: 0.6 }), 0.55, (RY - 0.32) / 2, -0.8, 0.03);
    // helmet resting on the divider
    const hm = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), SM(0xe8242c, 0.3)); hm.position.set(0.72, RY - 0.32, -0.75); hm.castShadow = true; S.add(hm);
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xe8f8ff, 0x6a5a40, 0.9); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff2d8, 1.7); key.position.set(1.8, 4.0, 1.5); key.target.position.set(0, 0.8, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2fbff, 0.5); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
"""
WORLD=r"""
    // ===== the document world (x = NX): royal indigo sky, a white road with yellow lane marks, a skyline of document towers, the phone, licence + RC cards, a gold VALID seal =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0e1450'); g.addColorStop(0.55, '#2a2a9a'); g.addColorStop(1, '#5a5ad8'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), SM(0xeef0f8, 0.5)); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.45), BM(0xffc81e)); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.002, 2.6 - i * 0.9); W.add(m); }
    // (1) skyline of document towers (instanced cards stacked)
    const cardT = K.canvasTex(128, 80, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc81e'; x.fillRect(0, 0, w, 14); x.fillStyle = '#c9d2e6'; x.fillRect(8, 22, 30, 38); x.fillStyle = '#8a92b8'; [24, 36, 48].forEach(y => x.fillRect(46, y, 70, 6)); });
    const NT = 30, PER = 22, skyG = new THREE.Group(); W.add(skyG);
    const cI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.055, 0.26), new THREE.MeshStandardMaterial({ map: cardT, roughness: 0.5 }), NT * PER); cI.castShadow = true; skyG.add(cI);
    const tw = [...Array(NT).keys()].map(i => { const a = i / NT * Math.PI * 2 + rng() * 0.2, r = 1.1 + rng() * 1.8; return { x: Math.cos(a) * r, z: Math.sin(a) * r - 0.6, h: 6 + Math.floor(rng() * (PER - 6)), ry: rng() * 3 }; });
    // (2) the phone standing on the road
    const phG = new THREE.Group(); phG.position.set(0, 0, -0.3); W.add(phG);
    rbox(0.95, 0.08, 0.5, SM(0xffc81e, 0.4), 0, 0.04, 0, 0.03, phG);
    rbox(0.86, 1.72, 0.07, SM(0x14181f, 0.25, { metalness: 0.4 }), 0, 0.96, 0, 0.09, phG);
    const SW = 480, SH = 960, sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d'); const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.56), new THREE.MeshBasicMaterial({ map: sTex, color: 0xd4d4d4, toneMapped: false })); scr.position.set(0, 0.96, 0.037); phG.add(scr);
    const rRect = (x, y, w, hh, r, f) => { sx.fillStyle = f; sx.beginPath(); sx.roundRect(x, y, w, hh, r); sx.fill(); };
    const st = (s, x, y, size, col, w = 700, al = 'left') => { sx.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; sx.fillStyle = col; sx.textAlign = al; sx.textBaseline = 'middle'; sx.fillText(s, x, y); };
    const field = (y, lab, val, on, k = 1) => { st(lab, 40, y, 22, '#5a5a6a', 700); rRect(36, y + 18, 408, 62, 12, '#fff'); sx.strokeStyle = on ? '#3a3ad8' : '#d0d0dc'; sx.lineWidth = on ? 4 : 2; sx.beginPath(); sx.roundRect(36, y + 18, 408, 62, 12); sx.stroke(); const n = Math.round(val.length * cl(k)); st(val.slice(0, n), 56, y + 50, 26, '#1a1a2e', 700); };
    const docCard = (y, title, sub, col, a) => { if (a <= 0) return; sx.globalAlpha = cl(a); rRect(36, y, 408, 120, 18, '#fff'); sx.strokeStyle = col; sx.lineWidth = 4; sx.beginPath(); sx.roundRect(36, y, 408, 120, 18); sx.stroke(); rRect(56, y + 22, 76, 76, 14, col); st('🪪', 94, y + 62, 40, '#fff', 800, 'center'); st(title, 150, y + 46, 24, '#1a1a2e', 800); st(sub, 150, y + 84, 19, '#5a5a6a', 700); sx.globalAlpha = 1; };
    let scrState = '';
    const drawScr = (state, k) => { const key = state + Math.round(k * 30); if (key === scrState) return; scrState = key;
      sx.fillStyle = '#f4f5fb'; sx.fillRect(0, 0, SW, SH);
      rRect(0, 0, SW, 120, 0, '#2a2a9a'); st('DigiLocker', 240, 62, 40, '#fff', 900, 'center');
      if (state === 'login') { st('Sign in', 40, 180, 32, '#1a1a2e', 800); field(220, 'Mobile number', '98XXX XX310', k < 0.45, pr(k, 0.05, 0.4)); field(330, 'OTP', '• • • • • •', k >= 0.45 && k < 0.8, pr(k, 0.45, 0.75)); rRect(36, 470, 408, 70, 35, k > 0.8 ? '#2a2a9a' : '#b8b8d0'); st(k > 0.85 ? '✓ Signed in' : 'Sign in', 240, 506, 26, '#fff', 800, 'center'); }
      else { const dl = state === 'dl'; rRect(36, 150, 408, 64, 32, '#fff'); sx.strokeStyle = '#d0d0dc'; sx.lineWidth = 2; sx.beginPath(); sx.roundRect(36, 150, 408, 64, 32); sx.stroke();
        const q = dl ? 'Driving Licence' : 'Registration of Vehicles'; st('🔍 ' + q.slice(0, Math.round(q.length * cl(k / 0.3))), 60, 183, 22, '#1a1a2e', 700);
        if (dl) { if (k > 0.3) field(250, 'Driving Licence number', 'TS09 2019XXXXXXX', k < 0.7, pr(k, 0.32, 0.65)); if (k > 0.65) { rRect(36, 370, 408, 64, 32, k > 0.75 ? '#2a2a9a' : '#b8b8d0'); st('Get document', 240, 402, 24, '#fff', 800, 'center'); } docCard(470, 'Driving Licence', 'Issued · Transport Dept', '#3a3ad8', (k - 0.8) * 5); }
        else { st('Issued documents', 40, 260, 24, '#1a1a2e', 800); docCard(290, 'Driving Licence', 'Issued · Transport Dept', '#3a3ad8', 1); if (k > 0.3) field(430, 'Vehicle number', 'TS09 XX 1234', true, pr(k, 0.3, 0.6)); docCard(570, 'Registration (RC)', 'Issued · Transport Dept', '#e8a01e', (k - 0.7) * 5); }
      }
      sTex.needsUpdate = true; };
    // (3) licence + RC cards pop out + gold VALID seal + a crossed-out photo of a licence
    const mkCard = (title, col) => { const g = new THREE.Group(); W.add(g); rbox(0.86, 0.54, 0.03, SM(0xffffff, 0.4), 0, 0, 0, 0.04, g);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.5), new THREE.MeshBasicMaterial({ map: K.canvasTex(328, 200, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = col; x.fillRect(0, 0, w, 40); x.fillStyle = '#fff'; x.font = '900 22px sans-serif'; x.textAlign = 'center'; x.fillText(title, w / 2, 28); x.fillStyle = '#c9d2e6'; x.fillRect(16, 56, 80, 100); x.fillStyle = '#2f3e5c'; x.beginPath(); x.arc(56, 92, 20, 0, 7); x.fill(); x.beginPath(); x.ellipse(56, 152, 32, 26, 0, Math.PI, 0); x.fill(); x.fillStyle = '#1a1a2e'; x.textAlign = 'left'; x.font = '800 20px sans-serif'; x.fillText('MADDIE', 112, 80); x.font = '700 15px sans-serif'; x.fillStyle = '#5a5a6a'; x.fillText(title === 'DRIVING LICENCE' ? 'DL No: TS09 2019XXXX' : 'Reg No: TS09 XX 1234', 112, 108); x.fillText('Valid till: 2039', 112, 132); x.fillStyle = '#2a9a5a'; x.fillText('✓ Issued via DigiLocker', 112, 162); }), toneMapped: false })); f.position.z = 0.017; g.add(f); return g; };
    const cDL = mkCard('DRIVING LICENCE', '#3a3ad8'), cRC = mkCard('REGISTRATION (RC)', '#e8a01e');
    const sealG = new THREE.Group(); W.add(sealG); const seal = cyl(0.36, 0.36, 0.08, SM(0xffc81e, 0.25, { metalness: 0.8 }), 0, 0, 0, 48, sealG); seal.rotation.x = Math.PI / 2;
    const sealF = new THREE.Mesh(new THREE.CircleGeometry(0.31, 48), new THREE.MeshBasicMaterial({ map: K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#2a2a9a'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.strokeStyle = '#ffc81e'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, 122); x.lineTo(112, 166); x.lineTo(190, 80); x.stroke(); x.fillStyle = '#fff'; x.font = '900 34px sans-serif'; x.textAlign = 'center'; x.fillText('VALID', 128, 220); }), toneMapped: false })); sealF.position.z = 0.045; sealG.add(sealF);
    const phoG = new THREE.Group(); W.add(phoG); rbox(0.5, 0.36, 0.01, SM(0xf4f0e8, 0.7), 0, 0, 0, 0.01, phoG);
    const pho = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.24), new THREE.MeshBasicMaterial({ map: K.canvasTex(176, 96, (x, w, h) => { x.fillStyle = '#9aa0b8'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8ccdc'; x.fillRect(10, 10, w - 20, h - 20); x.fillStyle = '#6a7090'; x.font = '800 14px sans-serif'; x.textAlign = 'center'; x.fillText('scanned photo', w / 2, h / 2 + 5); }), toneMapped: false })); pho.position.set(0, 0.03, 0.007); phoG.add(pho);
    [0.6, -0.6].forEach(a => { const b = rbox(0.62, 0.05, 0.02, BM(0xe5484d), 0, 0, 0.02, 0.01, phoG); b.rotation.z = a; });
    const wKey = new THREE.SpotLight(0xfff6e8, 9, 12, 0.7, 0.5, 1.2); wKey.position.set(NX + 1.0, 4.2, 3.2); wKey.target.position.set(NX, 0.9, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0x8a8aff, 1.8, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.2); S.add(wFill);
    const wGold = new THREE.PointLight(0xffc860, 1.5, 6, 1.4); wGold.position.set(NX + 2.2, 1.6, 0.8); S.add(wGold);
"""
ACT=r"""
      // (1) the skyline rises during the number line
      const inSky = t >= C.num - 0.2 && t < C.s1; skyG.visible = inSky;
      if (inSky) { const d0 = B('num') - 0.6, d1 = B('num') + (E('num') - B('num')) * 0.7; let n = 0;
        for (let i = 0; i < NT; i++) { const f = tw[i]; for (let j = 0; j < PER; j++, n++) { const ti = d0 + ((j * NT + i) / (NT * PER)) * (d1 - d0), q = ez(cl((t - ti) / 0.35)), on = j < f.h;
          dummy.position.set(f.x, 0.03 + j * 0.06 + (1 - q) * 1.5, f.z); dummy.rotation.set(0, f.ry + (1 - q) * 2, 0); dummy.scale.setScalar(!on || q < 0.01 ? 0.0001 : 1); dummy.updateMatrix(); cI.setMatrixAt(n, dummy.matrix); } }
        cI.instanceMatrix.needsUpdate = true; skyG.rotation.y = t * 0.1; }
      // (2) phone screens
      const lm = B('legal') + (E('legal') - B('legal')) * 0.62;
      phG.visible = t >= C.s1 && t < C.cta;
      if (t < C.s2) drawScr('login', pr(t, B('s1') + (E('s1') - B('s1')) * 0.4, E('s1')));
      else if (t < C.s3) drawScr('dl', pr(t, C.s2 + 0.1, E('s2')));
      else drawScr('rc', pr(t, C.s3 + 0.1, E('s3')));
      phG.rotation.y = Math.sin(t * 0.6) * 0.06;
      // (3) cards pop out of the phone during "legal", seal stamps, then the photo gets crossed out
      const inLeg = t >= C.legal && t < C.cta;
      [cDL, cRC].forEach((g, i) => { g.visible = inLeg; if (!inLeg) return; const q = eb(pr(t, C.legal + 0.1 + i * 0.25, C.legal + 0.6 + i * 0.25)); g.position.set(lerp(0, i ? 0.5 : -0.5, q), lerp(1.0, 1.9 - i * 0.05, q), lerp(-0.2, 0.25, q)); g.rotation.set(0, (i ? -0.25 : 0.25) * q, (i ? -0.06 : 0.06)); g.scale.setScalar(Math.max(0.001, q * 0.85)); });
      sealG.visible = inLeg && t > C.legal + 0.9; if (sealG.visible) { const q = eb(pr(t, C.legal + 0.9, C.legal + 1.3)); sealG.position.set(0, 2.3, 0.45); sealG.scale.setScalar(Math.max(0.001, q * (1 + 0.6 * (1 - q)))); sealG.rotation.y = Math.sin(t * 1.4) * 0.2; }
      phoG.visible = inLeg && t > lm; if (phoG.visible) { const q = eb(pr(t, lm, lm + 0.4)); phoG.position.set(0.55, 0.55, 0.75); phoG.rotation.set(0, -0.3, 0.12); phoG.scale.setScalar(Math.max(0.001, q * 1.1)); }
"""
SHOTS=r"""
      sky: [P([NX + 0.3, 1.5, 4.4], [NX, 0.9, -0.6], 50), P([NX + 0.1, 1.3, 3.9], [NX, 0.85, -0.6], 50)],
      phone: [P([NX + 0.05, 0.95, 2.75], [NX, 0.92, -0.3], 42), P([NX + 0.02, 0.94, 2.5], [NX, 0.92, -0.3], 42)],
      legal: [P([NX + 0.05, 1.45, 4.8], [NX, 1.35, -0.1], 48), P([NX + 0.03, 1.42, 4.5], [NX, 1.35, -0.1], 48)],
"""
PLAN="[0, 'two'], [1.4, 'mad'], [C.num, 'sky'], [C.shock, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.35, 'phone'], [C.doubt, 'mad'], [C.legal, 'legal'], [C.cta, 'cta']"
FACE="{ hook: 'worried', shock: 'shock', doubt: 'worried' }"
BEATS=r"""
      const s1p = B('s1') + (E('s1') - B('s1')) * 0.35;
      label(t, 0.35, C.num, '🚓 Stopped. Licence at home 😰', 'rgba(150,20,30,0.92)');
      if (t >= B('num') + 0.1 && t < C.s1) { chip('72 crore+ DigiLocker users', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('free · by the Govt of India', 540, 325, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: MeitY, Rajya Sabha reply · 12 Aug 2026', 540, 400, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.s1 + 0.1, C.s2, '1️⃣ DigiLocker → sign in with mobile', DARK, '#ffd34a', 230);
      label(t, C.s2 + 0.1, C.s3, '2️⃣ Search "Driving Licence" → your DL number', DARK, '#ffd34a', 230);
      label(t, C.s3 + 0.1, C.doubt, '3️⃣ Search "Registration" → add your RC', DARK, '#ffd34a', 230);
      label(t, C.doubt + 0.1, C.legal, '👮 Will police accept it?', 'rgba(150,20,30,0.92)', '#fff', 230);
      label(t, C.legal + 0.1, C.cta, '✅ MoRTH: at par with originals', DARK, '#7fe0a0', 230);
      { const lm = B('legal') + (E('legal') - B('legal')) * 0.62; if (t >= lm && t < C.cta) chip('Show the issued copy · not a scanned photo', 540, 315, 30, DARK, '#fff', fin(t, lm, 0.25), 1, 700); }
      endCard(t, '🪪 Licence + RC on your phone', 'Comment DIGI for the steps 📩', '📤 Send to a friend who rides daily');
"""
SFX=r"""
    const s1p = B('s1') + (E('s1') - B('s1')) * 0.35, lm = B('legal') + (E('legal') - B('legal')) * 0.62;
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.2 + i * 0.35, 0.15]);
    sfx.push(['boing', C.shock, 0.25], ['whoosh', C.s1, 0.25], ['whoosh', s1p, 0.25], ['pop', E('s1') - 0.3, 0.3], ['whoosh', C.s2, 0.3], ['pop', E('s2') - 0.4, 0.3], ['whoosh', C.s3, 0.3], ['pop', E('s3') - 0.4, 0.3]);
    sfx.push(['boing', C.doubt, 0.25], ['whoosh', C.legal, 0.3], ['pop', C.legal + 0.6, 0.25], ['chime', C.legal + 1.1, 0.4], ['pop', lm, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.num, C.shock, C.s1, C.doubt, C.legal, C.cta"
build('digidl',"@maddiee.makess series B — DigiLocker (free, MeitY): driving licence + RC on your phone, at par with originals (MoRTH). Roadside traffic check at noon (zebra crossing, scooter, yellow-black divider, STOP/TRAFFIC CHECK board, signal, painted wall, neem tree); royal indigo world with a white road, skyline of document towers, phone, licence + RC cards, gold VALID seal.","bg: 0x3a6a8a, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
