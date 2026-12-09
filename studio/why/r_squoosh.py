import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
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
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xfff0c8, 0x3a3020, 0.75); S.add(hemi);
    const key = new THREE.DirectionalLight(0xeaf6ff, 1.15); key.position.set(-2.0, 2.6, 1.4); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xfff4dc, 0.6); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x6fa8ff, 0.55); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);
"""
WORLD=r"""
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
"""
ACT=r"""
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
      if (inPress) { const p0 = C.s3 + 0.5, p1 = B('s3') + (E('s3') - B('s3')) * 0.55; const q = ez(pr(t, p0, p1)); const th = lerp(0.62, 0.035, q);
        blk.scale.set(1 + q * 0.08, th, 1); blk.position.set(0, 0.16 + th / 2, 0); plate.position.y = 0.16 + th + 0.04 + (1 - ez(pr(t, p0 - 0.4, p0))) * 0.5 + ez(pr(t, p1 + 0.15, p1 + 0.7)) * 0.9; ram.position.y = plate.position.y + 0.5; ram.scale.y = 1;
        tagBig.position.set(0, 0.16 + th + 0.32, 0.45); tagBig.visible = q < 0.85; tagBig.scale.setScalar(1 - q * 0.4);
        tagOk.position.set(0, 0.42, 0.42); tagOk.visible = q >= 0.85; tagOk.scale.setScalar(eb(pr(t, p1 - 0.1, p1 + 0.3)) + 0.001); }
      // (4) safe
      const inSafe = t >= C.safe && t < C.cta; dome.visible = domeRim.visible = cloudG.visible = arrow.visible = inSafe;
      if (inSafe) { const k = eo(pr(t, C.safe + 0.1, C.safe + 0.6)); dome.scale.setScalar(Math.max(0.001, k)); domeRim.scale.setScalar(Math.max(0.001, k)); cloudG.position.y = 2.05 + Math.sin(t * 1.3) * 0.04;
        const p = ((t - C.safe) * 0.9) % 1; arrow.position.set(0.12, 1.15 + Math.min(p, 0.55) * 0.6 - Math.max(0, p - 0.55) * 1.2, -0.5); arrow.rotation.z = p > 0.55 ? Math.PI : 0; arrow.visible = inSafe && t > C.safe + 0.6; }
"""
SHOTS=r"""
      tower: [P([NX + 0.2, 1.7, 3.6], [NX, 1.3, -0.4], 46), P([NX + 0.1, 2.0, 3.2], [NX, 1.45, -0.4], 46)],
      lap: [P([NX + 0.05, 1.05, 1.35], [NX, 0.92, -0.55], 40), P([NX + 0.02, 1.02, 1.15], [NX, 0.92, -0.55], 40)],
      press: [P([NX + 1.85, 1.9, 1.75], [NX + 1.8, 0.5, -0.4], 44), P([NX + 1.8, 1.75, 1.45], [NX + 1.8, 0.4, -0.4], 44)],
      safe: [P([NX + 0.2, 1.45, 2.6], [NX + 0.05, 1.25, -0.5], 46), P([NX + 0.1, 1.4, 2.35], [NX + 0.05, 1.3, -0.5], 46)],
"""
PLAN="[0, 'two'], [1.6, 'mad'], [C.num, 'tower'], [C.cafe, 'mad'], [C.s1, 'robo'], [B('s1') + (E('s1') - B('s1')) * 0.4, 'lap'], [C.s3, 'press'], [B('s3') + (E('s3') - B('s3')) * 0.7, 'lap'], [C.wow, 'mad'], [C.safe, 'safe'], [C.cta, 'cta']"
FACE="{ hook: 'worried', cafe: 'worried', wow: 'shock' }"
BEATS=r"""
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
"""
SFX=r"""
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 6; i++) sfx.push(['ding', B('num') + 0.3 + i * 0.4, 0.15]);
    sfx.push(['boing', C.cafe, 0.2], ['whoosh', C.s1, 0.25], ['pop', B('s1') + (E('s1') - B('s1')) * 0.55, 0.3], ['whoosh', C.s2, 0.3], ['pop', E('s2') - 0.6, 0.25]);
    sfx.push(['whoosh', C.s3, 0.3], ['bass', B('s3') + (E('s3') - B('s3')) * 0.5, 0.35], ['chime', B('s3') + (E('s3') - B('s3')) * 0.58, 0.35], ['chime', C.wow + 0.1, 0.35], ['whoosh', C.safe, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.num, C.s1, C.s3, C.wow, C.safe, C.cta"
build('squoosh',"@maddiee.makess series B — Squoosh (Google, free): shrink a photo under 50 KB for forms. Night net-cafe set; lilac/peach squeeze-studio explainer.","bg: 0x2a2418, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
