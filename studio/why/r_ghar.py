import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
    // Half-built house, ground floor, golden hour: raw concrete slab, half-done red brick wall with open sky above, grey RCC columns with rebar,
    // bamboo scaffolding, cement-bag seat for Maddie, brick stack + steel ghamela under the bot, sand heap with a shovel, plank table with a blueprint, work bulb
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#a9a59d'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2400; i++) { x.fillStyle = ['#97938b', '#bcb8b0', '#8a867e', '#b2aea5'][i % 4]; x.globalAlpha = 0.5; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.globalAlpha = 0.18; x.strokeStyle = '#6e6a63'; x.lineWidth = 3; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 20 + Math.random() * 40, 0, 1.6); x.stroke(); } x.globalAlpha = 1; });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.92 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    // sunset sky far behind the open wall
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4a3a8a'); g.addColorStop(0.45, '#c86a8a'); g.addColorStop(0.75, '#ffa45a'); g.addColorStop(1, '#ffd08a'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), fog: false })); sky.position.set(0, 3.0, -4.5); S.add(sky);
    // far skyline silhouettes (other houses being built)
    for (let i = 0; i < 9; i++) { const hh = 0.6 + ((i * 37) % 10) / 10 * 1.2; rbox(0.7 + (i % 3) * 0.2, hh, 0.2, SM(0x3a2e52, 0.9), -4 + i * 1.0, hh / 2 + 0.3, -4.2, 0.01); }
    // half-built brick back wall (to 1.55 m), mortar lines
    const brickT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#d8d0c0'; x.fillRect(0, 0, w, h); const bh = 16, bw = 46; for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) { const off = r % 2 ? bw / 2 : 0; x.fillStyle = ['#b5523a', '#a8462f', '#c25c40', '#9e4a34'][(r * 7 + c * 3) & 3]; x.fillRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4); } });
    brickT.wrapS = brickT.wrapT = THREE.RepeatWrapping; brickT.repeat.set(4, 1.4);
    const brickM = new THREE.MeshStandardMaterial({ map: brickT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.55, 0.2), brickM); back.position.set(0, 0.775, -1.95); back.receiveShadow = back.castShadow = true; S.add(back);
    // a few loose bricks stepping up on top of the wall (work in progress)
    for (let i = 0; i < 6; i++) rbox(0.22, 0.07, 0.1, SM(0xb5523a, 0.9), -1.9 + i * 0.24, 1.585, -1.95, 0.01);
    // left wall: grey cement blocks with a window opening showing the sky
    const leftT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#9c9a94'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7f7d78'; x.lineWidth = 3; for (let r = 0; r < 12; r++) { x.beginPath(); x.moveTo(0, r * 22); x.lineTo(w, r * 22); x.stroke(); for (let c = 0; c < 6; c++) { const xx = c * 48 + (r % 2 ? 24 : 0); x.beginPath(); x.moveTo(xx, r * 22); x.lineTo(xx, r * 22 + 22); x.stroke(); } }
      const g = x.createLinearGradient(0, 60, 0, 150); g.addColorStop(0, '#c86a8a'); g.addColorStop(1, '#ffb46a'); x.fillStyle = g; x.fillRect(90, 60, 90, 90); x.strokeStyle = '#5a564f'; x.lineWidth = 8; x.strokeRect(90, 60, 90, 90); });
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), new THREE.MeshStandardMaterial({ map: leftT, roughness: 0.95 })); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // RCC columns + top beam, rebar sticking up
    const conc = SM(0x9a9890, 0.85); const rebarM = SM(0x7a4a2a, 0.5, { metalness: 0.6 });
    [-1.7, 1.7].forEach(cx => { rbox(0.26, 3.2, 0.26, conc, cx, 1.6, -1.85, 0.01); for (let i = 0; i < 4; i++) cyl(0.008, 0.008, 0.45, rebarM, cx + (i % 2 ? 0.08 : -0.08), 3.42, -1.85 + (i < 2 ? 0.08 : -0.08), 6); });
    rbox(3.66, 0.3, 0.26, conc, 0, 3.05, -1.85, 0.01);
    // bamboo scaffolding on the right
    const bam = SM(0xc9a35e, 0.7);
    [1.05, 1.45].forEach(bx => cyl(0.025, 0.025, 3.2, bam, bx, 1.6, -1.6, 8));
    [0.7, 1.4, 2.1, 2.8].forEach(by => { const b = cyl(0.022, 0.022, 0.6, bam, 1.25, by, -1.6, 8); b.rotation.z = Math.PI / 2; });
    rbox(0.5, 0.03, 0.25, SM(0x8a6a3e, 0.8), 1.25, 1.42, -1.6, 0.005);
    // Maddie's seat: three stacked cement bags (seat ~0.52)
    const bagT = K.canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#dcd8cc'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f6fb5'; x.fillRect(0, 0, w, 30); x.fillRect(0, h - 30, w, 30); x.fillStyle = '#c8282e'; x.font = '900 40px sans-serif'; x.textAlign = 'center'; x.fillText('CEMENT', w / 2, 92); x.fillStyle = '#333'; x.font = '700 24px sans-serif'; x.fillText('OPC 53 · 50 KG', w / 2, 122); });
    const bagM = [SM(0xd8d4c8, 0.9), SM(0xd8d4c8, 0.9), SM(0xd8d4c8, 0.9), SM(0xd8d4c8, 0.9), new THREE.MeshStandardMaterial({ map: bagT, roughness: 0.9 }), SM(0xd8d4c8, 0.9)];
    for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.42), bagM); b.position.set(-0.2 + (i - 1) * 0.015, 0.08 + i * 0.16, -0.95); b.rotation.y = (i - 1) * 0.05; b.castShadow = b.receiveShadow = true; S.add(b); }
    // more bags stacked by the wall
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.42), bagM); b.position.set(-1.3 + (i % 2) * 0.05, 0.08 + i * 0.16, -1.6); b.rotation.y = 0.3 + (i % 2) * 0.08; b.castShadow = b.receiveShadow = true; S.add(b); }
    // brick stack under the bot + a steel ghamela on top
    const bkM = SM(0xb5523a, 0.9);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) rbox(0.25, (RY - 0.42) / 5 - 0.005, 0.36, bkM, 0.27 + c * 0.26, ((RY - 0.42) / 5) * (r + 0.5), -0.8, 0.008);
    const gham = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.08, 28, 1, true), SM(0x8c9096, 0.3, { metalness: 0.8, side: THREE.DoubleSide })); gham.position.set(0.4, RY - 0.38, -0.8); S.add(gham);
    // sand heap with a shovel (front left)
    const sand = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.42, 28), SM(0xd9b37a, 1.0)); sand.position.set(-1.2, 0.21, -0.2); sand.castShadow = sand.receiveShadow = true; sand.scale.z = 0.8; S.add(sand);
    const shovel = new THREE.Group(); shovel.position.set(-1.1, 0.5, -0.2); shovel.rotation.z = -0.4; S.add(shovel);
    cyl(0.018, 0.018, 0.8, SM(0x8a5a32, 0.7), 0, 0.2, 0, 8, shovel); rbox(0.16, 0.2, 0.02, SM(0x5a5e66, 0.4, { metalness: 0.7 }), 0, -0.25, 0, 0.01, shovel);
    // plank table on two paint buckets with a blueprint
    [-0.9, -0.3].forEach(px2 => cyl(0.12, 0.1, 0.42, SM(0xf2f2ee, 0.5), px2 + 0.4, 0.21, -1.62, 18));
    rbox(0.95, 0.04, 0.32, SM(0x9a6a3e, 0.8), -0.2, 0.44, -1.62, 0.005);
    const bpT = K.canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#1d4f9a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 3; x.strokeRect(20, 20, 140, 110); x.strokeRect(160, 20, 76, 60); x.beginPath(); x.moveTo(90, 20); x.lineTo(90, 130); x.moveTo(20, 75); x.lineTo(90, 75); x.stroke(); x.fillStyle = '#fff'; x.font = '700 14px sans-serif'; x.fillText('G+1  PLAN', 166, 110); });
    const bp = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.3), new THREE.MeshStandardMaterial({ map: bpT, roughness: 0.8 })); bp.rotation.x = -Math.PI / 2; bp.rotation.z = 0.15; bp.position.set(-0.25, 0.465, -1.62); S.add(bp);
    // hanging work bulb
    cyl(0.004, 0.004, 0.6, SM(0x111111, 0.5), 0.15, 2.6, -1.3, 6); const bulb = sph(0.045, BM(0xfff0c0), 0.15, 2.28, -1.3);
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xc8b8ff, 0x5a4a3a, 0.75); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffb070, 1.45); key.position.set(-2.4, 2.2, -2.2); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xffe8d0, 0.75); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x9a7aff, 0.5); rimC.position.set(2.2, 1.8, -2.6); S.add(rimC);
    const bulbL = new THREE.PointLight(0xffd890, 1.1, 3.5, 1.5); bulbL.position.set(0.15, 2.2, -1.2); S.add(bulbL);
"""
WORLD=r"""
    // ===== the blueprint world (x = NX): navy dome, blueprint-grid disc, saffron ring; a town of tiny houses, a phone built from code tiles, a house rising floor by floor =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#071a3a'); g.addColorStop(0.5, '#123a78'); g.addColorStop(0.56, '#1e56a8'); g.addColorStop(1, '#0b2a5a'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const gridT = K.canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#1a4f9c'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(200,225,255,0.35)'; x.lineWidth = 1; for (let i = 0; i <= 32; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 16); x.lineTo(w, i * 16); x.stroke(); } x.strokeStyle = 'rgba(230,240,255,0.7)'; x.lineWidth = 2.5; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.5, 0.12, 64), [new THREE.MeshStandardMaterial({ color: 0x163f80, roughness: 0.6 }), new THREE.MeshStandardMaterial({ map: gridT, roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: 0x163f80 })]); disc.position.y = -0.06; disc.receiveShadow = true; W.add(disc);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), SM(0x0c2c5e, 0.9)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.12; W.add(ground);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.035, 8, 96), BM(0xffa630)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.005; W.add(ring);
    // (1) a town of tiny houses popping up across the blueprint (the "1 crore families" beat)
    const NHS = 420; const hBody = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.13, 0.16), SM(0xffffff, 0.6), NHS); const hRoof = new THREE.InstancedMesh(new THREE.ConeGeometry(0.135, 0.09, 4), SM(0xffffff, 0.6), NHS);
    hBody.castShadow = hRoof.castShadow = true; W.add(hBody); W.add(hRoof);
    const hp = []; const wallCols = [0xf4ead8, 0xffd27a, 0xbfe8d0, 0xf6c0a8, 0xd8e4ff, 0xffffff], roofCols = [0xd9603a, 0xc8282e, 0xe88a2e, 0x8a3a2a];
    for (let i = 0; i < NHS; i++) { const a = rng() * Math.PI * 2, r = 0.25 + Math.sqrt(rng()) * 3.05; const s = 0.7 + rng() * 0.7; hp.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, r, s, ry: rng() * 1.6 });
      hBody.setColorAt(i, new THREE.Color(wallCols[i % 6])); hRoof.setColorAt(i, new THREE.Color(roofCols[i % 4])); }
    // (2) the big phone that the code blocks build
    const phG = new THREE.Group(); phG.position.set(0, 1.12, -0.4); W.add(phG);
    rbox(1.04, 2.04, 0.09, SM(0x1d2a24, 0.3, { metalness: 0.4 }), 0, 0, -0.05, 0.12, phG);
    const PW = 540, PH = 1080, pc = document.createElement('canvas'); pc.width = PW; pc.height = PH; const px = pc.getContext('2d'); const pTex = new THREE.CanvasTexture(pc); pTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.92), new THREE.MeshBasicMaterial({ map: pTex, color: 0xcdd2cf, toneMapped: false, transparent: true })); phG.add(scr);
    const phLt = new THREE.PointLight(0xc8e6ff, 1.4, 3, 1.5); phLt.position.set(0, 0, 0.8); phG.add(phLt);
    const codeT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#10261d'; x.fillRect(0, 0, w, h); const cs = ['#2fd39a', '#ffa630', '#7cc4f2', '#ff8a6a', '#e8f4ee']; for (let r = 0; r < 9; r++) { let cx = 14 + (r % 3) * 14; for (let k = 0; k < 3; k++) { const ww = 20 + ((r * 7 + k * 13) % 50); x.fillStyle = cs[(r + k) % 5]; x.fillRect(cx, 18 + r * 26, ww, 11); cx += ww + 10; } } });
    const TX = 6, TY = 12, NT = TX * TY, TS = 0.16;
    const tileI = new THREE.InstancedMesh(new RB(TS * 0.94, TS * 0.94, 0.06, 2, 0.015), new THREE.MeshStandardMaterial({ map: codeT, roughness: 0.4, emissive: 0x2fd39a, emissiveIntensity: 0.08 }), NT); tileI.castShadow = true; W.add(tileI);
    const tl = [...Array(NT).keys()].map(i => { const cx2 = i % TX, cy2 = (i / TX) | 0; const a = rng() * Math.PI * 2, r = 1.6 + rng() * 1.4;
      return { tx: (cx2 - (TX - 1) / 2) * TS, ty: 1.12 + ((TY - 1) / 2 - cy2) * TS, fx: Math.cos(a) * r, fy: 0.3 + rng() * 2.6, fz: Math.sin(a) * r * 0.6 + 0.6, rx: rng() * 6, ry: rng() * 6, d: rng() }; });
    // (3) feature props around the phone (b2): a model house rising floor by floor, a stack of ₹ coins, a red "+15%" tag
    const featG = new THREE.Group(); W.add(featG);
    const mh = new THREE.Group(); mh.position.set(-0.8, 0.35, 0.55); mh.userData.s = 0.85; featG.add(mh);
    const slabM = SM(0xe8e4da, 0.7), colM = SM(0xb8b4aa, 0.7), wallM2 = SM(0xffd27a, 0.7);
    const floors = [0, 1].map(f => { const g = new THREE.Group(); g.position.y = f * 0.36; mh.add(g); rbox(0.6, 0.05, 0.5, slabM, 0, 0.025, 0, 0.01, g);
      [[-0.26, -0.21], [0.26, -0.21], [-0.26, 0.21], [0.26, 0.21]].forEach(([cx, cz]) => rbox(0.05, 0.3, 0.05, colM, cx, 0.2, cz, 0.005, g)); rbox(0.5, 0.26, 0.04, wallM2, 0, 0.18, -0.21, 0.005, g); rbox(0.04, 0.26, 0.4, wallM2, -0.26, 0.18, 0, 0.005, g); rbox(0.2, 0.26, 0.04, wallM2, 0.14, 0.18, 0.21, 0.005, g); rbox(0.12, 0.1, 0.045, SM(0x6fb8e8, 0.2), -0.12, 0.2, 0.21, 0.005, g); return g; });
    const roof = rbox(0.66, 0.05, 0.56, SM(0xd9603a, 0.6), 0, 0.745, 0, 0.01, mh);
    const coins = new THREE.Group(); coins.position.set(0.8, 0.45, 0.55); featG.add(coins); const goldM = SM(0xf5b82e, 0.25, { metalness: 0.85 });
    const coinT = K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f5b82e'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = '#9a6a10'; x.font = '900 80px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('₹', 64, 70); });
    const coinL = []; for (let i = 0; i < 8; i++) { const c = cyl(0.13, 0.13, 0.035, goldM, ((i * 13) % 5 - 2) * 0.006, i * 0.038, 0, 32, coins); coinL.push(c); }
    const coinTop = new THREE.Mesh(new THREE.CircleGeometry(0.128, 32), new THREE.MeshStandardMaterial({ map: coinT, roughness: 0.3, metalness: 0.5 })); coinTop.rotation.x = -Math.PI / 2; coinTop.position.y = 7 * 0.038 + 0.0185; coins.add(coinTop);
    const tag = new THREE.Group(); tag.position.set(0.72, 1.85, 0.5); featG.add(tag);
    const tagT = K.canvasTex(256, 140, (x, w, h) => { x.fillStyle = '#e5484d'; x.beginPath(); x.moveTo(40, 0); x.lineTo(w, 0); x.lineTo(w, h); x.lineTo(40, h); x.lineTo(0, h / 2); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(36, h / 2, 10, 0, 7); x.fill(); x.font = '900 56px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('+15%', 150, h / 2 + 3); });
    const tagM = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.27), new THREE.MeshStandardMaterial({ map: tagT, transparent: true, side: THREE.DoubleSide, roughness: 0.6 })); tag.add(tagM);
    // (4) the padlock that drops over the phone (safe beat), saffron + mint
    const lockG = new THREE.Group(); lockG.position.set(0, 2.45, -0.2); W.add(lockG);
    rbox(0.62, 0.5, 0.22, SM(0xd9821e, 0.45, { metalness: 0.4 }), 0, 0, 0, 0.06, lockG);
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 32, Math.PI), SM(0xc9ccd0, 0.2, { metalness: 0.9 })); lockG.add(shackle);
    const kh = cyl(0.05, 0.05, 0.03, SM(0x10261d, 0.5), 0, 0.02, 0.115, 16, lockG); kh.rotation.x = Math.PI / 2;
    const wKey = new THREE.SpotLight(0xffffff, 8, 12, 0.7, 0.5, 1.2); wKey.position.set(NX + 1.6, 4.0, 3.0); wKey.target.position.set(NX, 1.0, -0.4); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xffc070, 2.0, 8, 1.3); wFill.position.set(NX - 2.2, 1.8, 1.4); S.add(wFill);
    const wTop = new THREE.DirectionalLight(0xdfe8ff, 0.8); wTop.position.set(NX + 0.5, 5, 2); wTop.target.position.set(NX, 0, 0); S.add(wTop); S.add(wTop.target);
    // ----- phone screen states (the real Ghar Kharcha page, simplified) -----
    const pr2 = (x, y, w, hh, r, f) => { px.fillStyle = f; px.beginPath(); px.roundRect(x, y, w, hh, r); px.fill(); };
    const pt = (s, x, y, size, col, w = 700, al = 'left') => { px.font = `${w} ${size}px "Inter", "DejaVu Sans", sans-serif`; px.fillStyle = col; px.textAlign = al; px.textBaseline = 'middle'; px.fillText(s, x, y); };
    let pState = '';
    const top = (url) => { px.fillStyle = '#f2f7f3'; px.fillRect(0, 0, PW, PH); pr2(0, 0, PW, 74, 0, '#e3eee7'); pr2(24, 18, PW - 48, 40, 20, '#fff'); pt('🔒 ' + url, PW / 2, 39, 20, '#10261d', 700, 'center'); };
    const opt = (x, y, w, hh, s, on, size = 26) => { pr2(x, y, w, hh, 18, on ? '#e3f4ea' : '#fff'); px.strokeStyle = on ? '#0b8f68' : 'rgba(16,38,29,0.15)'; px.lineWidth = on ? 5 : 2; px.beginPath(); px.roundRect(x, y, w, hh, 18); px.stroke(); pt(s, x + w / 2, y + hh / 2, size, '#10261d', 800, 'center'); };
    const drawPh = (state, k) => { const key = state + Math.round(k * 40); if (key === pState) return; pState = key;
      if (state === 'code') { px.fillStyle = '#0f1f19'; px.fillRect(0, 0, PW, PH); const L2 = ['const city = "Hyderabad";', 'const rate = RATES[city][finish];', 'let sq = area * floors;', 'low = sq * rate[0];', 'high = sq * rate[1];', 'buffer = 10–15%;', 'taxes = 3–5%;', 'perFloor(area, rate);', '// nothing is sent', 'show(range(low, high));'];
        const n = Math.floor(k * L2.length * 1.2); const cs = ['#2fd39a', '#ffa630', '#7cc4f2', '#ff8a6a']; L2.slice(0, n).forEach((s, i) => { pt(String(i + 1).padStart(2, ' '), 22, 120 + i * 78, 22, '#4c6b5d', 600); pt(s, 62, 120 + i * 78, 25, cs[i % 4], 700); }); }
      else if (state === 'feat' || state === 'live') { top(state === 'live' ? 'paisamap.online/ghar-kharcha' : 'building…');
        pt('What will your house', 36, 140, 36, '#10261d', 800); pt('really cost?', 36, 188, 36, '#0b8f68', 800);
        const F2 = [['📍', 'City rates per sq ft'], ['🏢', 'Split for every floor'], ['⚠️', 'Costs people forget']];
        F2.forEach(([e, s], i) => { const a = state === 'live' ? 1 : Math.min(1, Math.max(0, k * 3.4 - i)); if (a <= 0) return; px.globalAlpha = a; pr2(36, 270 + i * 140, PW - 72, 112, 26, '#fff'); pt(e, 90, 326 + i * 140, 44, '#000', 400, 'center'); pt(s, 140, 326 + i * 140, 27, '#10261d', 700); px.globalAlpha = 1; });
        pr2(36, 720, PW - 72, 70, 20, '#e3f4ea'); pt('🔒 Nothing leaves your phone', PW / 2, 755, 24, '#0b8f68', 700, 'center');
        if (state === 'live') { pr2(36, 840, PW - 72, 96, 48, '#0b8f68'); pt('LIVE ✓  free', PW / 2, 888, 36, '#fff', 800, 'center'); } }
      else if (state === 'input') { top('paisamap.online/ghar-kharcha'); const s1 = k > 0.12, s2 = k > 0.35, s3 = k > 0.55, s4 = k > 0.75;
        pt('City', 36, 120, 22, '#5b7366', 700); pr2(36, 140, PW - 72, 70, 16, '#fff'); pt(s1 ? 'Hyderabad' : 'Choose…', 60, 175, 28, s1 ? '#10261d' : '#9aa8a0', 700); pt('▾', PW - 70, 175, 26, '#5b7366', 700);
        pt('Built-up area per floor (sq ft)', 36, 250, 22, '#5b7366', 700); pr2(36, 270, PW - 72, 70, 16, '#fff'); pt(s2 ? '1200' : '', 60, 305, 30, '#10261d', 800);
        pt('Floors', 36, 380, 22, '#5b7366', 700); ['G', 'G+1', 'G+2', 'G+3'].forEach((s, i) => opt(36 + i * 120, 400, 108, 80, s, s3 && i === 1));
        pt('Finish', 36, 520, 22, '#5b7366', 700); [['Basic', '₹1,200–1,800'], ['Standard', '₹1,600–2,500'], ['Premium', '₹2,400–3,800']].forEach(([a, b], i) => { const on = s4 && i === 1; pr2(36, 540 + i * 104, PW - 72, 90, 18, on ? '#e3f4ea' : '#fff'); if (on) { px.strokeStyle = '#0b8f68'; px.lineWidth = 5; px.beginPath(); px.roundRect(36, 540 + i * 104, PW - 72, 90, 18); px.stroke(); } pt(a, 60, 585 + i * 104, 28, '#10261d', 800); pt(b + '/sq ft', PW - 60, 585 + i * 104, 22, '#0b8f68', 800, 'right'); });
        const tapY = !s1 ? 175 : !s2 ? 305 : !s3 ? 440 : 689; const tapX = !s1 ? 300 : !s2 ? 200 : !s3 ? 216 : 300; px.font = '60px sans-serif'; px.textAlign = 'center'; px.fillText('👆', tapX + 20, tapY + 50); }
      else if (state === 'result') { top('paisamap.online/ghar-kharcha'); pr2(24, 100, PW - 48, 640, 30, '#10261d'); pt('YOUR ESTIMATE', 54, 140, 20, '#8fe0bd', 800);
        const q = Math.min(1, k * 1.6); const lo = 38.4 * q, hi = 60 * q; pt('₹' + lo.toFixed(1).replace(/\.0$/, '') + '–' + Math.round(hi) + ' lakh', 54, 205, 56, '#fff', 800);
        pt('2,400 sq ft · G+1 · Standard · Hyderabad', 54, 260, 20, '#b9cfc4', 600);
        [['Ground floor · 1,200 sq ft', '₹19.2–30 lakh'], ['First floor · 1,200 sq ft', '₹19.2–30 lakh']].forEach(([a, b], i) => { if (k < 0.3 + i * 0.12) return; px.fillStyle = 'rgba(255,255,255,0.15)'; px.fillRect(54, 300 + i * 70, PW - 108, 2); pt(a, 54, 335 + i * 70, 22, '#fff', 600); pt(b, PW - 54, 335 + i * 70, 22, '#fff', 800, 'right'); });
        if (k > 0.55) { pr2(48, 470, PW - 96, 160, 22, '#f5a524'); pt('Plan your money for', 72, 508, 22, '#10261d', 700); pt('₹43.4–72 lakh', 72, 560, 46, '#10261d', 800); pt('+ 10–15% buffer + 3–5% taxes & fees', 72, 605, 18, '#10261d', 700); }
        if (k > 0.75) { pt('Rates: JK Cement 2026 guide', PW / 2, 790, 20, '#5b7366', 700, 'center'); pr2(36, 830, PW - 72, 90, 45, '#0b8f68'); pt('📤 Share this estimate', PW / 2, 875, 28, '#fff', 800, 'center'); } }
      pTex.needsUpdate = true; };
"""
ACT=r"""
      // (1) town of tiny houses during the big number
      const inTown = t >= C.num - 0.2 && t < C.ask; hBody.visible = hRoof.visible = inTown;
      if (inTown) { for (let i = 0; i < NHS; i++) { const f = hp[i], t0 = C.num + 0.1 + (f.r / 3.3) * 2.2 + (i % 7) * 0.03, q = eb(cl((t - t0) / 0.35)), s = Math.max(0.0001, q) * f.s;
          dummy.position.set(f.x, 0.065 * s, f.z); dummy.rotation.set(0, f.ry, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); hBody.setMatrixAt(i, dummy.matrix);
          dummy.position.set(f.x, (0.13 + 0.045) * s, f.z); dummy.rotation.set(0, f.ry + Math.PI / 4, 0); dummy.updateMatrix(); hRoof.setMatrixAt(i, dummy.matrix); }
        hBody.instanceMatrix.needsUpdate = hRoof.instanceMatrix.needsUpdate = true; }
      // (2) build: tiles fly in during b1 and click into place; the screen takes over at b2
      const b1m = B('b1') + 0.2, b1e = E('b1');
      phG.visible = t >= C.b1 && t < C.cta;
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
      if (inFeat) { const k1 = eb(pr(t, C.b2 + 0.2, C.b2 + 0.6)), k2 = eb(pr(t, C.b2 + 1.3, C.b2 + 1.7)), k3 = eb(pr(t, C.b2 + 2.6, C.b2 + 3.0));
        mh.scale.setScalar(Math.max(0.001, k1) * 0.85); floors[1].position.y = 0.36 * eo(pr(t, C.b2 + 0.6, C.b2 + 1.3)); floors[1].visible = t > C.b2 + 0.6; roof.position.y = 0.025 + 0.36 + 0.36 * eo(pr(t, C.b2 + 0.6, C.b2 + 1.3)); mh.rotation.y = t * 0.6;
        coins.scale.setScalar(Math.max(0.001, k2) * 0.85); coinL.forEach((c, i) => c.position.y = i * 0.038 + (1 - eo(pr(t, C.b2 + 1.3 + i * 0.06, C.b2 + 1.6 + i * 0.06))) * 0.6); coins.rotation.y = t * 0.8;
        tag.scale.setScalar(Math.max(0.001, k3) * 0.85); tag.rotation.z = Math.sin(t * 3) * 0.15; tag.rotation.y = Math.sin(t * 1.3) * 0.4; }
      // (4) lock
      const inLock = t >= C.safe && t < C.cta; lockG.visible = inLock;
      if (inLock) { const k = eo(pr(t, C.safe + 0.1, C.safe + 0.7)); lockG.position.y = lerp(3.4, 2.45, k); const sh2 = eb(pr(t, C.safe + 0.9, C.safe + 1.2)); shackle.position.y = 0.25 + (1 - sh2) * 0.14; lockG.rotation.y = Math.sin(t) * 0.15; }
"""
SHOTS=r"""
      town: [P([NX + 2.6, 2.6, 4.2], [NX, 0.1, -0.2], 46), P([NX + 1.4, 1.5, 3.4], [NX, 0.2, -0.4], 46)],
      build: [P([NX + 0.5, 1.5, 3.6], [NX, 1.2, -0.4], 44), P([NX + 0.2, 1.35, 3.1], [NX, 1.15, -0.4], 44)],
      phone: [P([NX + 0.08, 1.38, 2.75], [NX, 1.36, -0.4], 40), P([NX + 0.03, 1.36, 2.5], [NX, 1.34, -0.4], 40)],
      feat: [P([NX + 0.1, 1.35, 4.7], [NX, 1.05, -0.2], 50), P([NX, 1.3, 4.3], [NX, 1.05, -0.2], 50)],
      lock: [P([NX + 0.3, 1.7, 3.9], [NX, 1.55, -0.4], 46), P([NX + 0.15, 1.65, 3.5], [NX, 1.55, -0.4], 46)],
"""
PLAN="[0, 'two'], [1.4, 'mad'], [C.num, 'town'], [C.ask, 'mad'], [C.b1, 'robo'], [B('b1') + 0.9, 'build'], [C.b2, 'feat'], [C.live, 'phone'], [C.use1, 'mad'], [B('use1') + 1.0, 'phone'], [C.wow, 'mad'], [C.safe, 'lock'], [C.cta, 'cta']"
FACE="{ hook: 'worried', ask: 'neutral', use1: 'neutral', wow: 'shock' }"
BEATS=r"""
      if (t < C.num) { chip('Day 2', 540, 150, 34, '#0b8f68', '#fff', fin(t, 0.3, 0.3), pop(t, 0.3, 0.35)); label(t, 0.5, C.num, '🏠 "What will it cost?" 🤷', 'rgba(150,60,20,0.92)', '#fff', 240); }
      if (t >= B('num') + 0.1 && t < C.ask) { chip('🏠 1 crore families', 540, 230, 46, DARK, '#ffd34a', fin(t, B('num') + 0.1, 0.3), pop(t, B('num') + 0.1, 0.35));
        chip('PMAY-Urban 2.0: help to get a home', 540, 320, 34, DARK, '#fff', fin(t, B('num') + 0.5, 0.3), 1, 700);
        chip('Source: Union Cabinet, PMAY-U 2.0 · pmindia.gov.in', 540, 395, 24, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, B('num') + 0.8, 0.3), 1, 600); }
      label(t, C.b1 + 0.2, C.b2, '🛠️ Claude is building it…', '#0b8f68', '#fff', 150);
      label(t, C.b2 + 0.1, C.live, '📍 rates · 🏢 per floor · ⚠️ hidden costs', DARK, '#ffd34a', 150);
      if (t >= C.live && t < C.use1) stamp('LIVE · FREE', 540, 140, 60, '#2fd39a', C.live + 0.15, t, -0.06, 'rgba(10,14,40,0.95)');
      label(t, B('use1') + 1.0, C.use2, '📍 Hyderabad · 1,200 sq ft · G+1 · Standard', DARK, '#ffd34a', 130);
      if (t >= C.use2 + 0.4 && t < C.wow) stamp('₹38.4–60 lakh', 540, 150, 56, '#7fe0c0', C.use2 + 0.4, t, -0.05, 'rgba(10,14,40,0.95)');
      if (t >= C.wow && t < C.safe) { stamp('Plan for up to ₹72 lakh', 540, 230, 50, '#ffd34a', C.wow + 0.05, t, -0.05, 'rgba(10,14,40,0.95)');
        chip('buffer 10–15% + taxes & fees 3–5%', 540, 330, 32, DARK, '#fff', fin(t, C.wow + 0.4, 0.3), 1, 700);
        chip('Rates: JK Cement 2026 guide · checked 12 Dec 2026', 540, 400, 22, 'rgba(10,14,40,0.7)', '#cfd8e6', fin(t, C.wow + 0.7, 0.3), 1, 600); }
      label(t, C.safe + 0.1, C.cta, '🔒 Nothing you type leaves your phone', DARK, '#7fe0c0', 140);
      if (t >= B('safe') + 1.4 && t < C.cta) chip('paisamap.online', 540, 225, 40, '#0b8f68', '#fff', fin(t, B('safe') + 1.4, 0.3), pop(t, B('safe') + 1.4, 0.35));
      endCard(t, '🏠 Ghar Kharcha, free', 'Comment HOUSE → I DM you the link', '📤 Send to someone building a house');
"""
SFX=r"""
    sfx.push(['bass', 0.3, 0.3], ['whoosh', C.num, 0.3]); for (let i = 0; i < 8; i++) sfx.push(['pop', C.num + 0.3 + i * 0.28, 0.12]);
    sfx.push(['boing', C.ask, 0.2], ['whoosh', C.b1, 0.25]); for (let i = 0; i < 8; i++) sfx.push(['pop', B('b1') + 0.9 + i * 0.25, 0.12]);
    sfx.push(['pop', C.b2 + 0.2, 0.25], ['pop', C.b2 + 1.3, 0.25], ['pop', C.b2 + 2.6, 0.25], ['chime', C.live + 0.15, 0.4], ['whoosh', C.use1, 0.25]);
    for (let i = 0; i < 4; i++) sfx.push(['pop', B('use1') + 1.2 + i * 0.5, 0.2]);
    sfx.push(['chime', C.use2 + 0.4, 0.35], ['bass', C.wow, 0.35], ['whoosh', C.safe, 0.3], ['bass', C.safe + 1.0, 0.3], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.num, C.b1, C.live, C.use1, C.safe, C.cta"
build('ghar',"@maddiee.makess series A Day 2 — Claude builds Ghar Kharcha, a house construction cost estimator (paisamap.online/ghar-kharcha/). Half-built house at golden hour; blueprint world.","bg: 0x2a2440, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
