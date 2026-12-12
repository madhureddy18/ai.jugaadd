import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
    // Gamer bedroom at night: deep purple walls, cyan + pink LED strip under the ceiling, a desk with a glowing monitor under the bot, black/red gaming chair for Maddie, a shelf with tiny figurines, a neon "GG" sign, round rug
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#4a3b52'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#43354b' : '#4e3f57'; x.fillRect(0, i * 32, w, 32); } x.strokeStyle = 'rgba(20,10,30,0.4)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.45 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a1a4a'); g.addColorStop(1, '#3b2766'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`; x.fillRect(Math.random() * w, Math.random() * h, 4, 6); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.9 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // LED strips (glowing bars) + their colored light
    const ledC = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: 0x4ff0ff, toneMapped: false })); ledC.position.set(0.15, 2.9, -1.92); S.add(ledC);
    const ledP = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 3.4), new THREE.MeshBasicMaterial({ color: 0xff4fd8, toneMapped: false })); ledP.position.set(-1.92, 2.9, -0.2); S.add(ledP);
    const lc = new THREE.PointLight(0x4ff0ff, 1.4, 3.6, 1.5); lc.position.set(0.3, 2.6, -1.6); S.add(lc);
    const lp = new THREE.PointLight(0xff4fd8, 1.2, 3.4, 1.5); lp.position.set(-1.6, 2.5, -0.4); S.add(lp);
    // neon GG sign
    const gg = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.34), new THREE.MeshBasicMaterial({ map: K.canvasTex(320, 176, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '900 120px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#ff4fd8'; x.shadowBlur = 26; x.strokeStyle = '#ff9af0'; x.lineWidth = 9; x.strokeText('GG', w / 2, h / 2 + 6); x.shadowBlur = 0; x.strokeStyle = '#fff'; x.lineWidth = 3; x.strokeText('GG', w / 2, h / 2 + 6); }), transparent: true, toneMapped: false }));
    gg.position.set(0.95, 2.15, -1.93); S.add(gg);
    // shelf with tiny figurines
    rbox(0.9, 0.035, 0.18, SM(0x1d1630, 0.5), -0.6, 2.0, -1.86, 0.01);
    [[0xff5d73, -0.92], [0x4ff0ff, -0.72], [0xffd34a, -0.52], [0x7cff7a, -0.32]].forEach(([c, x0], i) => { const f = new THREE.Group(); f.position.set(x0, 2.02, -1.85); S.add(f); cyl(0.035, 0.045, 0.09, SM(c, 0.4), 0, 0.045, 0, 14, f); sph(0.04, SM(0xf0c4a0, 0.5), 0, 0.12, 0, f); });
    // round rug
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.1, 48), new THREE.MeshStandardMaterial({ map: K.canvasTex(256, 256, (x, w, h) => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, '#5b3a8a'); g.addColorStop(0.7, '#3d2766'); g.addColorStop(0.72, '#4ff0ff'); g.addColorStop(0.76, '#3d2766'); g.addColorStop(1, '#2d1d4d'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0.1, 0.005, -0.6); rug.receiveShadow = true; S.add(rug);
    // gaming chair for Maddie (seat ~0.5): black with red stripes
    const chB = SM(0x16161c, 0.5), chR = SM(0xd8283c, 0.5);
    rbox(0.52, 0.09, 0.5, chB, -0.2, 0.48, -0.95, 0.04); const back2 = rbox(0.5, 0.82, 0.08, chB, -0.2, 0.95, -1.22, 0.05); back2.rotation.x = -0.12;
    [-0.17, 0.17].forEach(dx => { const s2 = rbox(0.06, 0.8, 0.085, chR, -0.2 + dx, 0.95, -1.215, 0.02); s2.rotation.x = -0.12; });
    cyl(0.04, 0.04, 0.36, SM(0x2a2a30, 0.3, { metalness: 0.6 }), -0.2, 0.26, -0.95, 12);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const l = rbox(0.3, 0.035, 0.05, SM(0x2a2a30, 0.3, { metalness: 0.6 }), -0.2 + Math.cos(a) * 0.15, 0.05, -0.95 + Math.sin(a) * 0.15, 0.01); l.rotation.y = -a; }
    // desk under the bot with a glowing monitor + RGB keyboard
    const dw = SM(0x1a1626, 0.4); rbox(0.78, 0.04, 0.46, dw, 0.42, RY - 0.32, -0.8, 0.01);
    [[-0.35, -0.19], [0.35, -0.19], [-0.35, 0.19], [0.35, 0.19]].forEach(([dx, dz]) => rbox(0.04, RY - 0.34, 0.04, dw, 0.42 + dx, (RY - 0.34) / 2, -0.8 + dz, 0.01));
    const mon = new THREE.Group(); mon.position.set(0.5, RY - 0.3, -0.98); mon.rotation.y = -0.15; S.add(mon);
    cyl(0.02, 0.02, 0.16, SM(0x2a2a30, 0.3), 0, 0.08, 0, 10, mon); rbox(0.46, 0.27, 0.02, SM(0x0d0d12, 0.3), 0, 0.27, 0, 0.01, mon);
    const monS = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.24), new THREE.MeshBasicMaterial({ map: K.canvasTex(430, 240, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2b1b5a'); g.addColorStop(1, '#ff7a59'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#1a0f2e'; for (let i = 0; i < 9; i++) x.fillRect(i * 50, 150 - (i * 37) % 60, 42, 100); x.fillStyle = '#ffd34a'; x.beginPath(); x.arc(320, 70, 26, 0, 7); x.fill(); }), toneMapped: false })); monS.position.set(0, 0.27, 0.012); mon.add(monS);
    const kb = rbox(0.3, 0.015, 0.1, SM(0x111116, 0.4), 0.36, RY - 0.29, -0.7, 0.005); kb.rotation.y = -0.15;
    const kbL = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.08), new THREE.MeshBasicMaterial({ map: K.canvasTex(140, 40, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); ['#ff4fd8', '#4ff0ff', '#7cff7a', '#ffd34a'].forEach((c, i) => g.addColorStop(i / 3, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,0.55)'; for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 10 + 1, j * 10 + 1, 8, 8); }), transparent: true, opacity: 0.85, toneMapped: false })); kbL.rotation.x = -Math.PI / 2; kbL.rotation.z = 0.15; kbL.position.set(0.36, RY - 0.281, -0.7); S.add(kbL);
    const monL = new THREE.PointLight(0xff9a70, 0.6, 1.4, 2); monL.position.set(0.45, RY + 0.0, -0.7); S.add(monL);
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xc8d8ff, 0x3a2a4a, 0.55); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e0, 1.05); key.position.set(1.8, 2.8, 2.0); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2f6ff, 0.5); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
"""
WORLD=r"""
    // ===== smooth "doll" characters (capsule limbs, two-joint arms + legs) and five little sets far from the room =====
    const mkDoll = o => {
      const mk = (c, r) => SM(c, r); const skinM = mk(o.skin || 0xf0c4a0, 0.45), topM = mk(o.top, o.topR || 0.5), botM = mk(o.bot, 0.55), shoeM = mk(o.shoe || 0xffffff, 0.4);
      if (o.metal) [topM, botM].forEach(m => { m.metalness = 0.75; m.roughness = 0.25; });
      const mats = [skinM, topM, botM, shoeM];
      const outer = new THREE.Group(), flip = new THREE.Group(); flip.position.y = 0.9; outer.add(flip);
      const root = new THREE.Group(); root.position.y = -0.9; flip.add(root);
      const cap = (r, len, m, parent, y) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 10, 24), m); c.position.y = y; c.castShadow = true; parent.add(c); return c; };
      const hips = new THREE.Group(); hips.position.y = 0.92; root.add(hips);
      const pel = new THREE.Mesh(new THREE.SphereGeometry(0.15, 28, 20), botM); pel.scale.set(1.15, 0.8, 0.9); pel.castShadow = true; hips.add(pel);
      const spine = new THREE.Group(); spine.position.y = 0.05; hips.add(spine);
      cap(0.165, 0.26, topM, spine, 0.24);
      const neck = new THREE.Group(); neck.position.y = 0.5; spine.add(neck); cap(0.05, 0.05, skinM, neck, 0.02);
      const head = new THREE.Group(); head.position.y = 0.17; neck.add(head);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.17, 40, 30), o.metal ? topM : skinM); hd.castShadow = true; head.add(hd);
      if (o.visor) { const v = new THREE.Mesh(new THREE.SphereGeometry(0.172, 32, 16, -1.0, 2.0, 1.1, 0.7), new THREE.MeshBasicMaterial({ color: o.visor, toneMapped: false })); head.add(v); }
      else { [-1, 1].forEach(s => sph(0.024, BM(0x15151c), s * 0.06, 0.02, 0.156, head)); const smile = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.009, 8, 18, Math.PI), BM(0x15151c)); smile.rotation.z = Math.PI; smile.position.set(0, -0.045, 0.158); head.add(smile); }
      if (o.hair) { const hr = new THREE.Mesh(new THREE.SphereGeometry(0.18, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), mk(o.hair, 0.6)); hr.rotation.x = -0.3; hr.castShadow = true; head.add(hr); mats.push(hr.material); }
      const arm = s => { const sh = new THREE.Group(); sh.position.set(s * 0.215, 0.44, 0); spine.add(sh); sph(0.062, topM, 0, 0, 0, sh); cap(0.056, 0.2, topM, sh, -0.14);
        const el = new THREE.Group(); el.position.y = -0.28; sh.add(el); cap(0.048, 0.18, o.metal ? topM : skinM, el, -0.12);
        const hand = new THREE.Group(); hand.position.y = -0.26; el.add(hand); const hm = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 14), o.metal ? topM : skinM); hm.castShadow = true; hand.add(hm); return { sh, el, hand }; };
      const leg = s => { const hp = new THREE.Group(); hp.position.set(s * 0.09, -0.04, 0); hips.add(hp); cap(0.072, 0.28, botM, hp, -0.2);
        const kn = new THREE.Group(); kn.position.y = -0.4; hp.add(kn); cap(0.062, 0.27, botM, kn, -0.19);
        const ft = rbox(0.11, 0.07, 0.21, shoeM, 0, -0.415, 0.045, 0.03, kn); return { hp, kn }; };
      const d = { outer, flip, root, hips, spine, neck, head, arms: [arm(-1), arm(1)], legs: [leg(-1), leg(1)], mats };
      d.pose = (p = {}) => { const g = (k, v = 0) => p[k] === undefined ? v : p[k];
        hips.position.y = 0.92 + g('hy'); hips.rotation.set(g('hx'), g('hyaw'), g('hz')); spine.rotation.set(g('sx'), g('syaw'), g('sz'));
        head.rotation.set(g('hdx'), g('hdy'), g('hdz'));
        [-1, 1].forEach((s, i) => { const a = p[i ? 'aR' : 'aL'] || [0.12, 0, 0.1]; d.arms[i].sh.rotation.set(-a[1], 0, s * a[0]); d.arms[i].el.rotation.x = -a[2];
          const l = p[i ? 'lR' : 'lL'] || [0, 0]; d.legs[i].hp.rotation.set(-l[0], 0, s * (l[2] || 0)); d.legs[i].kn.rotation.x = l[1]; }); };
      d.pose(); return d; };
    const TAU = Math.PI * 2, abs = Math.abs, sin = Math.sin, cos = Math.cos;
    // smooth victory dance (bouncy knees, pumping arms, swaying hips)
    const victory = (d, t, pan = false) => { const b = t * TAU * 1.6, bo = abs(sin(b));
      d.pose({ hy: -0.06 * bo, hyaw: 0.38 * sin(b * 0.5), hz: 0.07 * sin(b), sx: -0.06 * bo, syaw: -0.15 * sin(b * 0.5), hdx: -0.12 * bo, hdy: 0.25 * sin(b * 0.5),
        aL: [2.55 + 0.32 * sin(b), 0.15, 0.35 + 0.4 * bo], aR: pan ? [2.3 + 0.35 * sin(b + 1.6), 0.25, 0.2 + 0.25 * abs(sin(b + 1.6))] : [2.55 + 0.32 * sin(b + Math.PI), 0.15, 0.35 + 0.4 * abs(sin(b + Math.PI))],
        lL: [0.18 * bo, 0.38 * bo, 0.06], lR: [0.18 * bo, 0.38 * bo, 0.06] }); };
    // backflip loop (crouch → tuck flip → land with arms up)
    const backflip = (d, t) => { const T = 1.9, q = ((t % T) + T) % T / T; d.flip.rotation.x = 0; d.outer.position.y = d.baseY || 0;
      if (q < 0.22) { const c = ez(q / 0.22); d.pose({ hy: -0.22 * c, sx: 0.35 * c, aL: [0.35, -0.9 * c, 0.2], aR: [0.35, -0.9 * c, 0.2], lL: [0.55 * c, 1.05 * c], lR: [0.55 * c, 1.05 * c] }); }
      else if (q < 0.72) { const a = (q - 0.22) / 0.5, tk = sin(Math.PI * a); d.outer.position.y = (d.baseY || 0) + 1.25 * sin(Math.PI * a); d.flip.rotation.x = -TAU * ez(a);
        d.pose({ sx: 0.3 * tk, aL: [0.3, 1.2 * tk, 1.3 * tk], aR: [0.3, 1.2 * tk, 1.3 * tk], lL: [1.5 * tk, 2.0 * tk], lR: [1.5 * tk, 2.0 * tk] }); }
      else { const l = (q - 0.72) / 0.28, dn = 1 - eo(cl(l * 2.2)); d.pose({ hy: -0.18 * dn, sx: 0.2 * dn, aL: [0.2 + 2.6 * eo(l), 0, 0.1], aR: [0.2 + 2.6 * eo(l), 0, 0.1], lL: [0.4 * dn, 0.9 * dn], lR: [0.4 * dn, 0.9 * dn], hdx: -0.2 * eo(l) }); } };
    const NX = 40;
    const bgSphere = (x, stops, y = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(9, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(32, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); m.position.set(x, y, 0); S.add(m); return m; };
    const disc = (x, r, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.1, 64), mat); m.position.set(x, -0.05, 0); m.receiveShadow = true; S.add(m); return m; };
    const spot = (x, col, I, pos, tgt, shadow) => { const s = new THREE.SpotLight(col, I, 14, 0.75, 0.55, 1.2); s.position.set(x + pos[0], pos[1], pos[2]); s.target.position.set(x + tgt[0], tgt[1], tgt[2]); if (shadow) { s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0006; } S.add(s); S.add(s.target); return s; };
    // --- A: rooftop at sunset (x = 40) ---
    const XA = NX; bgSphere(XA, [[0, '#24164f'], [0.42, '#8a3b7a'], [0.6, '#ff7a59'], [0.72, '#ffc46b'], [1, '#ffdca0']]);
    disc(XA, 3.2, SM(0x6b6470, 0.85));
    const cityM = SM(0x2a1838, 0.9); for (let i = 0; i < 16; i++) { const w2 = 0.5 + (i * 37 % 5) * 0.12, h2 = 1.2 + (i * 53 % 7) * 0.45; const bx = rbox(w2, h2, 0.6, cityM, XA - 6 + i * 0.8, h2 / 2 - 1.4, -6.5 - (i % 3) * 0.5, 0.02); }
    const winM = BM(0xffc46b); for (let i = 0; i < 40; i++) { const wx = XA - 6 + (i * 0.31) % 12.5, wy = -0.8 + (i * 0.47) % 2.8; const wd = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.08), winM); wd.position.set(wx, wy, -6.15); S.add(wd); }
    const railM = SM(0x2b2b33, 0.4, { metalness: 0.6 }); for (let i = 0; i < 13; i++) rbox(0.03, 0.9, 0.03, railM, XA - 3 + i * 0.5, 0.45, -1.6, 0.01); rbox(6.1, 0.04, 0.04, railM, XA, 0.9, -1.6, 0.01);
    const bulbs = []; for (let i = 0; i < 18; i++) { const u = i / 17, bxx = XA - 2.6 + u * 5.2, byy = 2.5 - sin(u * Math.PI) * 0.35; bulbs.push(sph(0.035, BM(0xffe08a), bxx, byy, -1.3)); }
    const dA = mkDoll({ top: 0x18c6b2, bot: 0xf2f2f2, shoe: 0xff5d73, hair: 0x2a1c14 }); dA.outer.position.set(XA, 0, 0); S.add(dA.outer);
    spot(XA, 0xffb070, 30, [-2.5, 3.5, 2.5], [0, 0.9, 0], true); const fA = new THREE.PointLight(0xa070ff, 3, 8, 1.4); fA.position.set(XA + 2, 1.5, 2); S.add(fA);
    // --- B: neon stage (x = 60) ---
    const XB = NX + 20; bgSphere(XB, [[0, '#0b0620'], [0.55, '#2a0f55'], [1, '#08040f']]);
    const stT = K.canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#120a24'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,79,216,0.55)'; x.lineWidth = 3; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } });
    disc(XB, 3.2, new THREE.MeshStandardMaterial({ map: stT, roughness: 0.25, metalness: 0.3 }));
    const beamM = new THREE.MeshBasicMaterial({ color: 0x9a6aff, transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false });
    const beams = [-1.6, 0, 1.6].map((bx, i) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.9, 5, 24, 1, true), beamM.clone()); c.material.color.set([0xff4fd8, 0x4ff0ff, 0x9a6aff][i]); c.position.set(XB + bx, 2.5, -1.2); S.add(c); return c; });
    const dB = mkDoll({ top: 0xc8ccd6, bot: 0x9aa0ae, shoe: 0x2a2a30, metal: true, visor: 0x4ff0ff }); dB.outer.position.set(XB, 0, 0); S.add(dB.outer);
    spot(XB, 0xff7af0, 26, [-2, 4, 2.2], [0, 1, 0], true); spot(XB, 0x6af0ff, 22, [2.2, 3.5, 2], [0, 1, 0], false);
    // --- C: rainbow slide (x = 80) ---
    const XC = NX + 40; bgSphere(XC, [[0, '#5bb8ff'], [0.6, '#a8dcff'], [1, '#e8f6ff']]);
    const RC = 2.3, RCOLS = [0xff4d4d, 0xff9a3d, 0xffe14d, 0x5fd35f, 0x4da3ff, 0x6a5bff, 0xb05bff];
    RCOLS.forEach((c, i) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(RC - i * 0.09, 0.05, 12, 80, Math.PI), SM(c, 0.45)); ring.position.set(XC, -0.4, -0.2); ring.castShadow = true; S.add(ring); });
    const cloudM = SM(0xffffff, 0.9); [[-2.7, -0.3], [2.6, -0.35], [1.2, 3.1]].forEach(([cx, cy]) => { [0, 0.3, -0.3, 0.15].forEach((o2, j) => sph(0.35 + (j % 2) * 0.1, cloudM, XC + cx + o2, cy + (j === 3 ? 0.2 : 0), -0.6 - j * 0.05)); });
    const dC = mkDoll({ top: 0xffd34a, bot: 0x4da3ff, shoe: 0xffffff, hair: 0x6b3a1e }); dC.outer.scale.setScalar(0.8); S.add(dC.outer);
    spot(XC, 0xfff4e0, 24, [1.5, 4, 3], [0, 1, 0], false); const fC = new THREE.PointLight(0xffffff, 2, 8, 1.2); fC.position.set(XC, 2, 3); S.add(fC);
    // --- D: supply crate on a parachute (x = 100) ---
    const XD = NX + 60; bgSphere(XD, [[0, '#3d8bff'], [0.6, '#9fd0ff'], [1, '#d8f0c8']]);
    disc(XD, 3.4, SM(0x5cb85c, 0.9));
    const crate = new THREE.Group(); S.add(crate);
    const crM = SM(0x2f6fa8, 0.6); rbox(0.6, 0.45, 0.45, crM, 0, 0, 0, 0.03, crate); [-0.22, 0.22].forEach(dx => rbox(0.06, 0.47, 0.47, SM(0xff5d3a, 0.5), dx, 0, 0, 0.01, crate));
    const canopy = new THREE.Group(); canopy.position.y = 1.35; crate.add(canopy);
    for (let i = 0; i < 8; i++) { const seg = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 10, i * Math.PI / 4, Math.PI / 4, 0, Math.PI / 2.4), SM(i % 2 ? 0xffffff : 0xff6a3d, 0.7)); seg.material.side = THREE.DoubleSide; canopy.add(seg); }
    const lineM = new THREE.LineBasicMaterial({ color: 0x333333 }); [[-0.3, -0.22], [0.3, -0.22], [-0.3, 0.22], [0.3, 0.22]].forEach(([lx, lz]) => crate.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(lx, 0.22, lz), new THREE.Vector3(lx * 2.2, 1.38, lz * 2.6)]), lineM)));
    spot(XD, 0xfff4e0, 24, [1.5, 5, 3], [0, 1, 0], true);
    // --- E: studio for the demo (x = 120): plinth, a sketch on paper, the doll that comes alive ---
    const XE = NX + 80; bgSphere(XE, [[0, '#ff9a6a'], [0.55, '#c98aff'], [1, '#7a6ad8']]);
    disc(XE, 3.2, SM(0xd9cfe6, 0.8));
    const plinth = cyl(0.75, 0.8, 0.12, SM(0xffffff, 0.5), XE, 0.06, 0, 48); plinth.receiveShadow = true;
    const sketchT = K.canvasTex(256, 384, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2b2b3a'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.arc(128, 70, 34, 0, 7); x.stroke(); x.beginPath(); x.ellipse(128, 160, 42, 58, 0, 0, 7); x.stroke(); [[96, 120, 60, 210], [160, 120, 196, 210]].forEach(([a, b, c, d2]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d2); x.stroke(); }); [[112, 214, 104, 340], [144, 214, 152, 340]].forEach(([a, b, c, d2]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d2); x.stroke(); }); x.beginPath(); x.arc(116, 64, 4, 0, 7); x.arc(140, 64, 4, 0, 7); x.fill(); x.beginPath(); x.arc(128, 80, 12, 0.2, Math.PI - 0.2); x.stroke(); x.fillStyle = '#ff7a59'; x.font = '700 22px sans-serif'; x.fillText('my character ✎', 40, 370); });
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.93), new THREE.MeshStandardMaterial({ map: sketchT, roughness: 0.9, transparent: true })); paper.rotation.x = -Math.PI / 2; paper.position.set(XE, 0.125, 0.05); paper.receiveShadow = true; S.add(paper);
    const dE = mkDoll({ top: 0xff7a3d, bot: 0x2f3e7a, shoe: 0xffffff, hair: 0x2a1c14 }); dE.outer.position.set(XE, 0.12, 0); S.add(dE.outer);
    dE.mats.forEach(m => { m.transparent = true; });
    const panG = new THREE.Group(); dE.arms[1].hand.add(panG); panG.position.set(0, -0.04, 0.02); panG.rotation.set(0.2, 0, 0.3);
    cyl(0.025, 0.025, 0.28, SM(0x1d1d22, 0.4), 0, -0.12, 0, 10, panG); const panD = cyl(0.17, 0.15, 0.05, SM(0x2b2b30, 0.35, { metalness: 0.6 }), 0, -0.36, 0, 32, panG); panD.rotation.x = Math.PI / 2; panG.visible = false;
    // glowing skeleton inside the studio doll (bones + joints), revealed one by one
    const boneM = new THREE.MeshBasicMaterial({ color: 0x6ff6ff, toneMapped: false }), jointM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const BONES = []; const addBone = (parent, y0, len, ord) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len, 8), boneM); b.position.y = y0 - len / 2; parent.add(b); const j = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), jointM); j.position.y = y0; parent.add(j); [b, j].forEach(m => { m.renderOrder = 10; m.material.depthTest = false; }); BONES.push({ b, j, ord }); };
    addBone(dE.spine, 0.5, 0.5, 0); addBone(dE.neck, 0.17, 0.17, 1);
    dE.arms.forEach(a => { addBone(a.sh, 0, 0.28, 2); addBone(a.el, 0, 0.26, 3); });
    dE.legs.forEach(l => { addBone(l.hp, 0, 0.4, 2); addBone(l.kn, 0, 0.41, 3); });
    BONES.forEach(o => { o.b.scale.setScalar(0.001); o.j.scale.setScalar(0.001); });
    spot(XE, 0xfff4ea, 15, [1.6, 4.2, 3.0], [0, 0.9, 0], true); const fE = new THREE.PointLight(0xd8c8ff, 1.2, 8, 1.3); fE.position.set(XE - 2, 1.8, 2); S.add(fE);
    // --- G: pure green screen (x = 140) — film clips are keyed in under the render here ---
    const XG = NX + 100; { const gs = new THREE.Mesh(new THREE.SphereGeometry(8, 24, 12), new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.BackSide, fog: false, toneMapped: false })); gs.position.set(XG, 1, 0); S.add(gs); }
    const sparkM = new THREE.MeshBasicMaterial({ color: 0xffe07a, toneMapped: false, transparent: true }); const SPARK = [...Array(18)].map((_, i) => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), sparkM.clone()); S.add(s); return { s, a: i / 18 * TAU, r: 0.35 + (i % 3) * 0.12, y: 0.2 + (i % 5) * 0.28 }; });
"""
ACT=r"""
      const tg = t;
      // sets A/B/C play all the time (they're only on camera during the montage)
      victory(dA, tg);
      dB.baseY = 0; backflip(dB, tg); beams.forEach((b, i) => { b.rotation.z = sin(tg * 1.3 + i * 2) * 0.35; b.material.opacity = 0.1 + 0.06 * abs(sin(tg * 3 + i)); });
      { const rs = [B('hook') + 2 * (E('hook') - B('hook')) / 3, B('many') + 2 * (E('many') - B('many')) / 3].map(x => x - 0.1), r0 = tg >= rs[1] ? rs[1] : rs[0], q = cl((tg - r0) / 2.4), th = Math.PI * (0.63 - 0.25 * q), r2 = RC - 0.3;
        dC.outer.position.set(XC - r2 * cos(th), -0.4 + r2 * sin(th), -0.2); dC.outer.rotation.set(0, 0, Math.PI / 2 - th);
        dC.pose({ hy: -0.38, sx: -0.15, lL: [1.5, 0.15], lR: [1.5, 0.15], aL: [2.4 + 0.3 * sin(tg * 9), 0.2, 0.3], aR: [2.4 + 0.3 * sin(tg * 9 + 2), 0.2, 0.3], hdx: -0.15 }); }
      bulbs.forEach((b, i) => b.scale.setScalar(0.85 + 0.3 * abs(sin(tg * 2.5 + i))));
      // crate floats down during 'pubg'
      { const c0 = C.pubg - 0.2, k = ez(pr(tg, c0, c0 + 2.8)); crate.position.set(XD + sin(tg * 1.7) * 0.15 * (1 - k), 3.2 - 2.97 * k, 0); crate.rotation.z = sin(tg * 1.9) * 0.12 * (1 - k); canopy.scale.set(1, 1 - 0.6 * cl((tg - c0 - 2.8) * 2), 1); }
      // studio doll: rises out of the sketch ('one'), stiff + tips over ('statue'), stands back up with glowing bones ('two'), dances with a frying pan ('three' → 'typing')
      const o0 = B('one') + 0.7, rise = ez(pr(tg, o0, o0 + 1.6));
      dE.outer.rotation.set(-Math.PI / 2 * (1 - rise), 0, 0); dE.root.scale.set(1, 1, 0.04 + 0.96 * eo(pr(tg, o0 + 0.6, o0 + 1.8)));
      paper.material.opacity = 1 - 0.85 * pr(tg, o0 + 0.4, o0 + 1.4);
      SPARK.forEach(({ s, a, r, y }, i) => { const on = pr(tg, o0 + 0.3, o0 + 0.6) * (1 - pr(tg, o0 + 2.0, o0 + 2.6)); s.visible = on > 0.01; s.position.set(XE + cos(a + tg * 2) * r, 0.15 + y * rise, sin(a + tg * 2) * r); s.rotation.y = tg * 4 + i; s.scale.setScalar(on * (0.8 + 0.4 * sin(tg * 9 + i))); });
      const st0 = B('statue') + 0.9, fall = ei(pr(tg, st0, st0 + 0.55)), up = ez(pr(tg, C.two, C.two + 0.6));
      const fallZ = tg < C.two ? -1.45 * fall + (fall >= 1 ? K.wobble(tg, st0 + 0.55, 0.06, 18, 7) : 0) : -1.45 * (1 - up);
      dE.outer.rotation.z = 0;
      const dance0 = B('three') + 1.35, dancing = tg >= dance0 && tg < C.many;
      if (dancing) { victory(dE, tg - dance0, true); panG.visible = true; }
      else if (tg >= C.two) { const br = sin(tg * 2.2) * 0.015; dE.pose({ hy: br, aL: [0.25, 0, 0.15], aR: [0.25, 0, 0.15], hdy: 0.15 * sin(tg * 1.1) }); panG.visible = false; }
      else { dE.pose({ aL: [0.28, 0, 0], aR: [0.28, 0, 0] }); panG.visible = false; }
      const xr = pr(tg, C.two + 0.5, C.two + 0.9) * (1 - pr(tg, B('three') + 1.0, B('three') + 1.5)); dE.mats.forEach(m => { m.opacity = 1 - 0.72 * xr; m.depthWrite = xr < 0.5; });
      const b0 = C.two + 0.8; BONES.forEach(({ b, j, ord }) => { const k = eb(pr(tg, b0 + ord * 0.32, b0 + ord * 0.32 + 0.35)) * (1 - pr(tg, B('three') + 1.0, B('three') + 1.4)); const s2 = Math.max(0.001, k); b.scale.setScalar(s2); j.scale.setScalar(s2); });
"""
SHOTS=r"""
      roof: [P([XA + 1.1, 1.25, 3.1], [XA, 1.0, 0], 42), P([XA + 0.4, 1.1, 2.6], [XA, 1.0, 0], 42)],
      stage: [P([XB - 1.3, 0.9, 3.6], [XB, 1.3, 0], 46), P([XB - 0.7, 0.95, 3.3], [XB, 1.3, 0], 46)],
      rain: [P([XC - 0.3, 1.5, 4.8], [XC + 0.2, 1.45, -0.2], 46), P([XC + 0.2, 1.5, 4.3], [XC + 0.1, 1.5, -0.2], 46)],
      crate: [P([XD + 0.6, 1.1, 4.6], [XD, 1.7, 0], 46), P([XD + 0.3, 0.9, 4.0], [XD, 1.0, 0], 46)],
      paper: [P([XE + 0.3, 2.6, 2.6], [XE, 0.45, 0], 42), P([XE + 0.25, 1.5, 4.1], [XE, 1.05, 0], 44)],
      stat: [P([XE + 0.5, 1.35, 4.4], [XE + 0.5, 0.85, 0], 46), P([XE + 0.85, 1.3, 4.7], [XE + 0.85, 0.45, 0], 50)],
      bones: [P([XE - 0.5, 1.35, 4.0], [XE, 1.05, 0], 42), P([XE - 0.2, 1.25, 3.5], [XE, 1.05, 0], 42)],
      clip: [P([XG, 1, 0], [XG, 1, -1], 40), P([XG, 1, 0], [XG, 1, -1], 40)],
      dance: [P([XE + 0.7, 1.3, 4.3], [XE, 1.1, 0], 44), P([XE + 0.2, 1.2, 3.8], [XE, 1.1, 0], 44)],
"""
PLAN=("[0, 'clip'], [C.who, 'mad'], [C.pubg, 'crate'], [C.one, 'clip'], [C.statue, 'mad'], [C.two, 'clip'], [C.moves, 'mad'], [C.three, 'clip'], [C.cta, 'cta'], [C.send, 'two']")
FACE="{ who: 'shock', statue: 'neutral', moves: 'neutral', typing: 'shock', cta: 'neutral' }"
BEATS=r"""
      const DK = '#0a0e28';
      // blurred repo-name chip: "① CHARACTER · ▒▒▒▒ 🔒" (opaque so the green key never tints it)
      const blurChip = (t0, t1, n, lab) => { if (t < t0 || t >= t1) return; const a = fin(t, t0, 0.2) * (1 - pr(t, t1 - 0.15, t1)), sc = pop(t, t0, 0.35);
        scaleAt(540, 230, sc, () => { h.save(); h.globalAlpha = a; rr(150, 180, 780, 100, 50, DK); ft(`${n} ${lab} ·`, 200, 231, 40, '#ffd34a', 800, 'left');
          h.filter = 'blur(11px)'; ft('github.com/xxxxxx', 560, 231, 40, '#ffffff', 800, 'left'); h.filter = 'none'; ft('🔒', 885, 231, 40, '#fff', 800, 'center'); h.restore(); }); };
      label(t, 0, C.who, '🎮 videos like these → 3 free GitHub repos · ₹0', DK, '#ffd34a');
      label(t, C.pubg + 0.1, C.one, '🪂 co-made PUBG Mobile', DK);
      blurChip(C.one + 0.05, C.statue, '①', 'CHARACTER');
      blurChip(C.two + 0.05, C.moves, '②', 'BONES');
      blurChip(C.three + 0.05, C.many, '③', 'MOVES');
      // ① a hand-drawn sketch card draws itself, then flips away to reveal the 3D character (film clip underneath)
      { const t0 = C.one + 0.1, tf = B('one') + (E('one') - B('one')) * 0.55; if (t >= t0 && t < tf + 0.45) {
          const flip = ez(pr(t, tf, tf + 0.4)), a = fin(t, t0, 0.2) * (1 - flip), sx = Math.max(0.02, 1 - flip), dr = ez(pr(t, t0 + 0.15, t0 + 1.0));
          h.save(); h.globalAlpha = a; h.translate(540, 860); h.scale(sx, 1); h.rotate(-0.04 + flip * 0.25);
          h.shadowColor = 'rgba(0,0,0,0.45)'; h.shadowBlur = 40; rr(-300, -400, 600, 800, 26, '#fffdf6'); h.shadowBlur = 0;
          h.strokeStyle = '#2b2b3a'; h.lineWidth = 9; h.lineCap = 'round'; h.lineJoin = 'round';
          const segs = [[0, -230, 70, 'c'], [[-70, -140], [70, -140], [90, 80], [-90, 80], [-70, -140]], [[-70, -120], [-170, 20]], [[70, -120], [170, 20]], [[-45, 80], [-60, 280]], [[45, 80], [60, 280]]];
          const n = segs.length, k = dr * n;
          segs.forEach((sg, i) => { const f = cl(k - i); if (f <= 0) return; h.beginPath();
            if (sg[3] === 'c') { h.arc(sg[0], sg[1], sg[2], -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); }
            else { const P2 = sg, L = P2.length - 1, upto = f * L; h.moveTo(P2[0][0], P2[0][1]); for (let j = 1; j <= L; j++) { const u = cl(upto - (j - 1)); if (u <= 0) break; h.lineTo(P2[j - 1][0] + (P2[j][0] - P2[j - 1][0]) * u, P2[j - 1][1] + (P2[j][1] - P2[j - 1][1]) * u); } }
            h.stroke(); });
          if (dr > 0.95) { h.fillStyle = '#2b2b3a'; h.beginPath(); h.arc(-25, -240, 9, 0, 7); h.arc(25, -240, 9, 0, 7); h.fill(); h.beginPath(); h.arc(0, -215, 26, 0.25, Math.PI - 0.25); h.stroke(); }
          ft('my drawing ✎', 0, 350, 40, '#ff7a3d', 800, 'center'); h.restore(); }
        label(t, tf + 0.35, C.statue, '✨ → full 3D model', '#1f9a6a', '#fff', 330); }
      // ② glowing auto-rig skeleton panel, joints snapping in one by one
      { const t0 = C.two + 0.1; if (t >= t0 && t < C.moves) { const a = fin(t, t0, 0.25) * (1 - pr(t, C.moves - 0.2, C.moves));
          h.save(); h.globalAlpha = a; rr(170, 380, 740, 980, 40, '#080a1e'); h.translate(540, 880);
          const J = { hd: [0, -330], nk: [0, -250], ch: [0, -150], pv: [0, 40], sl: [-120, -210], sr: [120, -210], el: [-190, -60], er: [190, -60], hl: [-230, 80], hr: [230, 80], kl: [-70, 230], kr: [70, 230], fl: [-80, 400], fr: [80, 400], hpl: [-60, 60], hpr: [60, 60] };
          const BN = [['nk', 'hd', 0], ['nk', 'ch', 0], ['ch', 'pv', 0], ['nk', 'sl', 1], ['nk', 'sr', 1], ['sl', 'el', 2], ['sr', 'er', 2], ['el', 'hl', 3], ['er', 'hr', 3], ['pv', 'hpl', 1], ['pv', 'hpr', 1], ['hpl', 'kl', 2], ['hpr', 'kr', 2], ['kl', 'fl', 3], ['kr', 'fr', 3]];
          const sway = Math.sin(t * 3) * 8; h.shadowColor = '#6ff6ff'; h.shadowBlur = 24; h.strokeStyle = '#6ff6ff'; h.lineWidth = 10; h.lineCap = 'round';
          BN.forEach(([p0, p1, ord]) => { const k = ez(pr(t, t0 + 0.2 + ord * 0.35, t0 + 0.5 + ord * 0.35)); if (k <= 0) return; const A = J[p0], Bp = J[p1];
            h.beginPath(); h.moveTo(A[0] + sway * 0.3, A[1]); h.lineTo(A[0] + (Bp[0] - A[0]) * k + sway * (Bp[1] < 0 ? 0.6 : 0.2), A[1] + (Bp[1] - A[1]) * k); h.stroke();
            if (k >= 1) { h.fillStyle = '#fff'; h.beginPath(); h.arc(Bp[0] + sway * (Bp[1] < 0 ? 0.6 : 0.2), Bp[1], 16, 0, 7); h.fill(); } });
          h.shadowBlur = 0; const done = pr(t, t0 + 1.6, t0 + 1.9); if (done > 0) { h.globalAlpha = a * done; ft('🦴 auto skeleton ✓  in seconds', 0, 470, 40, '#7cff9a', 800, 'center'); }
          h.restore(); } }
      // ③ typing bubble: "victory dance"
      if (t >= C.three + 0.15 && t < C.many) { const a = fin(t, C.three + 0.15, 0.2) * (1 - pr(t, C.many - 0.2, C.many)), s0 = 'victory dance', n = Math.floor(cl((t - C.three - 0.35) / 0.8) * s0.length);
        h.save(); h.globalAlpha = a; rr(250, 1130, 580, 110, 30, '#ffffff'); ft('⌨️', 300, 1186, 44, '#111', 700, 'center'); ft(s0.slice(0, n) + ((t * 2) % 1 < 0.5 ? '|' : ''), 350, 1186, 50, '#1a1a2e', 800, 'left'); h.restore(); }
      label(t, C.many + 0.05, B('many') + (E('many') - B('many')) * 0.55, '🕺 200+ moves from text', DK);
      label(t, B('many') + (E('many') - B('many')) * 0.55, C.cta, '🤖 Claude sets them up for you', '#1f9a6a');
      { const inClip = t < C.who || (t >= C.one && t < C.statue) || (t >= C.two && t < C.moves) || (t >= C.three && t < C.cta); if (inClip) { h.save(); h.globalAlpha = 0.85; ft('clips: Big Buck Bunny · Caminandes · Blender Studio (CC BY)', 540, 1500, 24, '#fff', 600, 'center'); h.restore(); } }
      endCard(t, '🔒 3 repos · 3D characters', 'Comment SKILL 👇 or send to my DMs', '📤 Share with your squad');
"""
SFX=r"""
    sfx.push(['bass', 0.2, 0.35], ['whoosh', B('hook') + (E('hook') - B('hook')) / 3, 0.25], ['whoosh', B('hook') + 2 * (E('hook') - B('hook')) / 3, 0.25]);
    sfx.push(['boing', C.who, 0.25], ['whoosh', C.pubg, 0.3], ['whoosh', C.one, 0.3], ['chime', B('one') + 1.2, 0.35], ['whoosh', C.statue, 0.2], ['pop', B('statue') + 1.45, 0.35]);
    sfx.push(['whoosh', C.two, 0.3]); for (let i = 0; i < 4; i++) sfx.push(['ding', C.two + 0.8 + i * 0.32, 0.14]);
    sfx.push(['whoosh', C.moves, 0.2], ['whoosh', C.three, 0.25], ['chime', B('three') + 1.35, 0.35], ['whoosh', C.many, 0.3], ['whoosh', B('many') + (E('many') - B('many')) / 3, 0.25], ['whoosh', B('many') + 2 * (E('many') - B('many')) / 3, 0.25], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.who, C.pubg, C.one, C.statue, C.two, C.moves, C.three, C.cta"
build('rig3d',"@maddiee.makess — 3 free GitHub repos for 3D characters (names blurred; sent by DM). Gamer bedroom at night (purple walls, cyan/pink LED, GG neon, gaming chair). Smooth capsule 'doll' characters: rooftop sunset dance, neon-stage robot backflip, rainbow slide, supply crate on a parachute, studio sketch → 3D → bones → frying-pan victory dance.","bg: 0x120a24, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
