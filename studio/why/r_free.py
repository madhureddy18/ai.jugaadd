import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
    // Cozy chai café at night: terracotta brick wall, pendant lamps, wooden counter under the bot, chalkboard menu, potted plants, a bar stool for Maddie
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#6b4a32'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#5f412b' : '#73503a'; x.fillRect(i * 32, 0, 32, h); } x.strokeStyle = 'rgba(30,15,5,0.45)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const brickT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#e6d3bd'; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 5; c++) { const off = r % 2 ? 26 : 0; const v = 0.85 + Math.random() * 0.3; x.fillStyle = `rgb(${Math.round(176 * v)},${Math.round(84 * v)},${Math.round(56 * v)})`; x.fillRect(c * 52 + off - 26, r * 16 + 2, 48, 13); } });
    brickT.wrapS = brickT.wrapT = THREE.RepeatWrapping; brickT.repeat.set(3, 1.5);
    const wallM = new THREE.MeshStandardMaterial({ map: brickT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const leftT = brickT.clone(); leftT.needsUpdate = true; const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // pendant lamps
    const LAMPS = [-0.9, 0.2, 1.2].map((lx, i) => { const g = new THREE.Group(); g.position.set(lx, 2.9, -1.0 + (i % 2) * 0.4); S.add(g);
      cyl(0.006, 0.006, 0.6, BM(0x222222), 0, -0.3, 0, 6, g); const shade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.18, 24, 1, true), SM(0x1f2a26, 0.5, { metalness: 0.4 })); shade.material.side = THREE.DoubleSide; shade.position.y = -0.66; g.add(shade);
      sph(0.05, BM(0xffd890), 0, -0.72, 0, g); const pl = new THREE.PointLight(0xffc878, 1.4, 3.2, 1.6); pl.position.y = -0.78; g.add(pl); return g; });
    // chalkboard menu
    const cb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshStandardMaterial({ roughness: 0.95, map: K.canvasTex(450, 310, (x, w, h) => { x.fillStyle = '#20261f'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6a44'; x.lineWidth = 16; x.strokeRect(0, 0, w, h); x.fillStyle = '#f2efe6'; x.font = '700 40px sans-serif'; x.fillText('CHAI MENU', 120, 70); x.font = '500 30px sans-serif'; [['Cutting chai', '₹10'], ['Masala chai', '₹15'], ['Bun maska', '₹25'], ['Free wifi', '✓']].forEach(([a, b], i) => { x.fillText(a, 50, 130 + i * 44); x.fillText(b, 340, 130 + i * 44); }); }) }));
    cb.position.set(0.95, 2.0, -1.93); S.add(cb);
    // plants
    [[-1.6, -1.6], [1.55, -1.55]].forEach(([px, pz]) => { cyl(0.14, 0.11, 0.26, SM(0xc8643c, 0.6), px, 0.13, pz, 20); for (let i = 0; i < 7; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), SM(0x3f8f4a, 0.7)); lf.scale.set(0.5, 1.4, 0.3); lf.position.set(px + Math.cos(i) * 0.07, 0.42 + (i % 3) * 0.07, pz + Math.sin(i) * 0.07); lf.rotation.z = Math.cos(i * 2) * 0.6; lf.castShadow = true; S.add(lf); } });
    // bar stool for Maddie (seat ~0.5)
    cyl(0.22, 0.22, 0.06, SM(0x8a5a32, 0.5), -0.2, 0.48, -0.95, 24); cyl(0.03, 0.03, 0.46, SM(0x2a2a30, 0.3, { metalness: 0.7 }), -0.2, 0.23, -0.95, 10);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 24), SM(0x2a2a30, 0.3, { metalness: 0.7 })); ring.rotation.x = Math.PI / 2; ring.position.set(-0.2, 0.2, -0.95); S.add(ring);
    cyl(0.2, 0.22, 0.02, SM(0x2a2a30, 0.3, { metalness: 0.7 }), -0.2, 0.01, -0.95, 24);
    // wooden counter under the bot with two cutting-chai glasses + a kettle
    const wd = SM(0x7a4a2a, 0.5); rbox(0.86, 0.06, 0.5, wd, 0.45, RY - 0.32, -0.8, 0.01); rbox(0.84, RY - 0.36, 0.46, SM(0x5c3820, 0.6), 0.45, (RY - 0.36) / 2, -0.8, 0.01);
    [[0.25, -0.65], [0.36, -0.62]].forEach(([gx, gz]) => { const gl = cyl(0.03, 0.025, 0.08, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35 }), gx, RY - 0.25, gz, 16); cyl(0.027, 0.024, 0.055, SM(0xc0783a, 0.4), gx, RY - 0.262, gz, 16); });
    const ket = new THREE.Group(); ket.position.set(0.72, RY - 0.29, -0.86); S.add(ket); sph(0.09, SM(0xc8ccd4, 0.2, { metalness: 0.8 }), 0, 0.07, 0, ket); cyl(0.012, 0.02, 0.1, SM(0xc8ccd4, 0.2, { metalness: 0.8 }), -0.1, 0.09, 0, 8, ket).rotation.z = 0.9;
"""
LIGHTS=open('/tmp/lights_part.txt').read().split('r"""',1)[1].rsplit('"""',1)[0]
WORLD=r"""
    // pure green screen (x = 140) — film clips are keyed in under the render here
    const XG = 140; { const gs = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 12), new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.BackSide, fog: false, toneMapped: false })); gs.position.set(XG, 1, 0); S.add(gs); }
"""
ACT=r"""
      LAMPS.forEach((g, i) => { g.rotation.z = Math.sin(t * 0.9 + i) * 0.03; });
"""
SHOTS=r"""
      clip: [P([XG, 1, 0], [XG, 1, -1], 40), P([XG, 1, 0], [XG, 1, -1], 40)],
"""
PLAN="[0, 'robo'], [C.one, 'clip'], [C.wow, 'mad'], [C.reset, 'robo'], [C.cta, 'cta'], [C.send, 'two']"
FACE="{ wow: 'shock', cta: 'neutral' }"
BEATS=r"""
      const DK = '#0a0e28';
      // tool card: number badge, blurred name, big animated credit count, sub line
      const card = (t0, t1, n, big, unit, sub, col) => { if (t < t0 || t >= t1) return; const a = fin(t, t0, 0.2) * (1 - pr(t, t1 - 0.15, t1)), sc = pop(t, t0, 0.4);
        scaleAt(540, 900, sc, () => { h.save(); h.globalAlpha = a; h.shadowColor = 'rgba(0,0,0,0.5)'; h.shadowBlur = 40; rr(150, 560, 780, 680, 44, DK); h.shadowBlur = 0;
          h.fillStyle = col; h.beginPath(); h.arc(250, 660, 56, 0, 7); h.fill(); ft(n, 250, 662, 64, '#0a0e28', 900, 'center');
          h.filter = 'blur(12px)'; ft('xxxxxxx AI', 340, 662, 52, '#ffffff', 800, 'left'); h.filter = 'none'; ft('🔒', 860, 662, 46, '#fff', 800, 'center');
          const k = typeof big === 'number' ? Math.round(big * ez(pr(t, t0 + 0.2, t0 + 1.1))) : big; ft(String(k), 540, 900, 210, col, 900, 'center');
          ft(unit, 540, 1050, 54, '#ffffff', 800, 'center'); ft(sub, 540, 1150, 40, '#b9c4ff', 700, 'center'); h.restore(); }); };
      label(t, 0, C.one, '🎬 AI videos · ₹0 · every day', DK, '#ffd34a');
      card(C.one + 0.05, C.two, '1', 50, 'free credits / day', '≈ 5 videos a day', '#ffd34a');
      card(C.two + 0.05, C.three, '2', '24h', 'fresh credits', 'refill every 24 hours', '#4ff0ff');
      { const mid = B('three') + (E('three') - B('three')) * 0.46; card(C.three + 0.05, mid, '3', '🔁', 'refills daily', 'free daily credits', '#7cff9a'); card(mid, C.wow, '4', '🎁', 'daily bonus credits', 'free tier', '#ff8fd8'); }
      label(t, C.wow + 0.05, C.reset, '🤯 free AI videos · every day', DK);
      label(t, C.reset + 0.05, C.cta, '🔄 resets daily · use it or lose it', '#1f9a6a');
      { const inClip = (t >= C.one && t < C.wow); if (inClip) { h.save(); h.globalAlpha = 0.85; ft('clips: Big Buck Bunny · Caminandes · Sintel · Blender Studio (CC BY)', 540, 1500, 24, '#fff', 600, 'center'); h.restore(); } }
      endCard(t, '🔒 4 AI video tools · free daily', 'Comment FREE 👇 or send to my DMs', '📤 Send to your friend who still pays');
"""
SFX=r"""
    sfx.push(['whoosh', C.one, 0.3], ['ding', C.one + 1.1, 0.25], ['whoosh', C.two, 0.3], ['ding', C.two + 0.6, 0.2], ['whoosh', C.three, 0.3], ['whoosh', B('three') + (E('three') - B('three')) * 0.46, 0.25], ['boing', C.wow, 0.25], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.35]);
"""
CUTS="C.one, C.wow, C.reset, C.cta"
build('free',"@maddiee.makess — free daily credits on 4 AI video tools (names blurred, sent by DM). Cozy chai café at night (terracotta brick, pendant lamps, chalkboard menu, wooden counter, bar stool). Tool cards over Blender Studio film clips keyed in from a green-screen shot.","bg: 0x1a120c, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
