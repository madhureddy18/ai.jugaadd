import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
SET=r"""
    // College hostel room at night: mint-green walls, a navy night window with a crescent moon, warm fairy lights, blue steel bunk bed, cork board with sticky notes, study desk with a laptop under the bot, plastic chair for Maddie
    const floorT = K.canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#c9b89a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,70,40,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(120,95,60,${Math.random() * 0.25})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(4, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const wallT = K.canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#8fcfb4'; x.fillRect(0, 0, w, h); x.fillStyle = '#5fa88c'; x.fillRect(0, h * 0.86, w, h * 0.14); for (let i = 0; i < 140; i++) { x.fillStyle = `rgba(30,80,60,${Math.random() * 0.07})`; x.fillRect(Math.random() * w, Math.random() * h * 0.85, 5, 7); } });
    const wallM = new THREE.MeshStandardMaterial({ map: wallT, roughness: 0.95 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallM); back.position.set(0, 1.8, -1.95); back.receiveShadow = true; S.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.6), wallM); left.position.set(-1.95, 1.8, 0.5); left.rotation.y = Math.PI / 2; left.receiveShadow = true; S.add(left);
    // night window on the left wall
    const winG = new THREE.Group(); winG.position.set(-1.93, 1.7, 0.2); winG.rotation.y = Math.PI / 2; S.add(winG);
    const night = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.05), new THREE.MeshBasicMaterial({ map: K.canvasTex(96, 112, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b1640'); g.addColorStop(1, '#2a3a7a'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fff6c8'; x.beginPath(); x.arc(66, 26, 11, 0, 7); x.fill(); x.fillStyle = '#16245a'; x.beginPath(); x.arc(71, 22, 10, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 18; i++) x.fillRect(Math.random() * w, Math.random() * h * 0.6, 1, 1); x.fillStyle = '#0a0f26'; [[0, 80, 22, 32], [20, 70, 18, 42], [40, 86, 26, 26], [66, 74, 30, 38]].forEach(([a, b, c, d]) => x.fillRect(a, b, c, d)); x.fillStyle = '#ffd88a'; for (let i = 0; i < 14; i++) x.fillRect(4 + Math.random() * 88, 76 + Math.random() * 30, 2, 3); }), toneMapped: false }));
    night.position.z = 0.005; winG.add(night);
    const frM = SM(0xf4f1e8, 0.6); [0.56, -0.56].forEach(y0 => rbox(1.05, 0.07, 0.08, frM, 0, y0, 0.03, 0.01, winG)); [-0.5, 0, 0.5].forEach(x0 => rbox(0.06, 1.18, 0.08, frM, x0, 0, 0.03, 0.01, winG));
    // fairy lights: a sagging string across the back wall + down the left wall
    const fairyM = [BM(0xffd27a), BM(0xffb36a), BM(0xfff0b0)]; const FAIRY = [];
    for (let i = 0; i <= 30; i++) { const u = i / 30, x0 = -1.85 + u * 3.6, y0 = 2.75 - Math.sin(u * Math.PI * 3) ** 2 * 0.18; FAIRY.push(sph(0.022, fairyM[i % 3], x0, y0, -1.9)); }
    for (let i = 0; i <= 14; i++) { const u = i / 14; FAIRY.push(sph(0.022, fairyM[i % 3], -1.9, 2.7 - Math.sin(u * Math.PI * 2) ** 2 * 0.15, -1.6 + u * 1.2)); }
    const fl1 = new THREE.PointLight(0xffc070, 1.1, 3.2, 1.5); fl1.position.set(0, 2.55, -1.6); S.add(fl1);
    // blue steel bunk bed against the back-left (frame + mattresses + a hanging towel)
    const steel = SM(0x2f5fa8, 0.4, { metalness: 0.5 });
    [[-1.85, -1.85], [-0.95, -1.85], [-1.85, -1.0], [-0.95, -1.0]].forEach(([x0, z0]) => rbox(0.05, 2.1, 0.05, steel, x0, 1.05, z0, 0.01));
    [0.42, 1.55].forEach(y0 => { rbox(0.95, 0.05, 0.9, steel, -1.4, y0, -1.42, 0.01); rbox(0.88, 0.16, 0.84, SM(0xe9e2d0, 0.9), -1.4, y0 + 0.1, -1.42, 0.05); });
    rbox(0.86, 0.1, 0.3, SM(0x4a7ad0, 0.9), -1.4, 1.75, -1.65, 0.04);   // pillow upstairs
    const towel = rbox(0.3, 0.5, 0.02, SM(0xe8643a, 0.9), -0.94, 1.2, -0.97, 0.01); towel.rotation.y = 0.1;
    // cork board with sticky notes + a timetable on the back wall
    rbox(0.9, 0.6, 0.03, SM(0xb07a46, 0.9), 0.35, 2.0, -1.93, 0.01);
    ['#ffe66d', '#ff8fab', '#7bdff2', '#b5e48c', '#ffe66d', '#ffb347'].forEach((c, i) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 })); n.position.set(0.0 + (i % 3) * 0.24 + (rng() - 0.5) * 0.04, 2.13 - Math.floor(i / 3) * 0.24, -1.91); n.rotation.z = (rng() - 0.5) * 0.3; S.add(n); });
    // wall clock
    const clk = cyl(0.16, 0.16, 0.03, SM(0xffffff, 0.5), 1.25, 2.25, -1.93, 32); clk.rotation.x = Math.PI / 2;
    const hand1 = rbox(0.012, 0.11, 0.005, BM(0x222222), 1.25, 2.29, -1.905, 0.002), hand2 = rbox(0.01, 0.08, 0.005, BM(0x222222), 1.25, 2.25, -1.905, 0.002); hand2.rotation.z = -1.2;
    // plastic chair for Maddie (seat ~0.5)
    const pl = SM(0xf2f2f2, 0.45);
    rbox(0.5, 0.05, 0.48, pl, -0.2, 0.48, -0.95, 0.03); const bk = rbox(0.5, 0.5, 0.04, pl, -0.2, 0.78, -1.2, 0.03); bk.rotation.x = -0.12;
    [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].forEach(([dx, dz]) => rbox(0.04, 0.48, 0.04, pl, -0.2 + dx, 0.24, -0.95 + dz, 0.01));
    // study desk under the bot: open laptop, steel water bottle, a stack of books, a cup of chai
    const dw = SM(0x8a5a32, 0.55); rbox(0.7, 0.04, 0.46, dw, 0.42, RY - 0.32, -0.8, 0.01);
    [[-0.31, -0.19], [0.31, -0.19], [-0.31, 0.19], [0.31, 0.19]].forEach(([dx, dz]) => rbox(0.04, RY - 0.34, 0.04, dw, 0.42 + dx, (RY - 0.34) / 2, -0.8 + dz, 0.01));
    const lap = new THREE.Group(); lap.position.set(0.28, RY - 0.295, -0.82); lap.rotation.y = 0.35; S.add(lap);
    rbox(0.3, 0.015, 0.2, SM(0x9aa0aa, 0.3, { metalness: 0.7 }), 0, 0, 0, 0.005, lap);
    const lid = new THREE.Group(); lid.position.set(0, 0.008, -0.1); lid.rotation.x = -0.3; lap.add(lid); rbox(0.3, 0.2, 0.012, SM(0x9aa0aa, 0.3, { metalness: 0.7 }), 0, 0.1, 0, 0.005, lid);
    const lapS = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.17), new THREE.MeshBasicMaterial({ map: K.canvasTex(270, 170, (x, w, h) => { x.fillStyle = '#10131c'; x.fillRect(0, 0, w, h); const cs = ['#7bdff2', '#ffd34a', '#ff8fab', '#b5e48c', '#c9d1d9']; for (let i = 0; i < 11; i++) { x.fillStyle = cs[i % 5]; x.fillRect(12 + (i % 3) * 10, 12 + i * 13, 50 + ((i * 37) % 140), 6); } }), toneMapped: false })); lapS.position.set(0, 0.1, 0.007); lid.add(lapS);
    cyl(0.035, 0.035, 0.2, SM(0xc8ccd4, 0.2, { metalness: 0.9 }), 0.68, RY - 0.2, -0.92, 16);
    ['#c0392b', '#2f6b3a', '#1f4f9a'].forEach((c, i) => rbox(0.2, 0.035, 0.27, SM(new THREE.Color(c).getHex(), 0.7), 0.62, RY - 0.28 + i * 0.036, -0.7, 0.006));
    cyl(0.035, 0.03, 0.07, SM(0xffffff, 0.4), 0.52, RY - 0.265, -0.62, 16); cyl(0.03, 0.03, 0.005, SM(0xb07a46, 0.6), 0.52, RY - 0.229, -0.62, 16);
    // a bucket + mug in the corner, slippers
    cyl(0.17, 0.13, 0.32, SM(0x2a8ad0, 0.5), 1.4, 0.16, -1.6, 24); cyl(0.05, 0.045, 0.09, SM(0xe84a5f, 0.5), 1.05, 0.045, -1.7, 16);
    [-0.06, 0.06].forEach(dx => rbox(0.08, 0.02, 0.22, SM(0x1f5fd0, 0.6), 0.4 + dx, 0.01, -0.15, 0.01));
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xd8f0ff, 0x4a3a2a, 0.6); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0d8, 1.2); key.position.set(1.8, 2.8, 2.0); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2fbff, 0.55); front.position.set(0.4, 1.4, 3); front.target.position.set(0, 1, -0.8); S.add(front); S.add(front.target);
    const rimC = new THREE.DirectionalLight(0x6a8aff, 0.6); rimC.position.set(-2.4, 2.0, 0.4); S.add(rimC);
"""
WORLD=r"""
    // ===== the teardown table (x = NX): cream drafting paper, ink grid, an exploded pressure cooker with labels =====
    const NX = 40; const W = new THREE.Group(); W.position.x = NX; S.add(W);
    const wBg = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#efe6d2'); g.addColorStop(0.6, '#f7f1e4'); g.addColorStop(1, '#e4d8bf'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })); W.add(wBg);
    const gridT = K.canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#f3ead6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(40,60,90,0.16)'; x.lineWidth = 1; for (let i = 0; i <= 32; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 16); x.lineTo(w, i * 16); x.stroke(); } x.strokeStyle = 'rgba(40,60,90,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.06, 64), new THREE.MeshStandardMaterial({ map: gridT, roughness: 0.9 })); disc.position.y = -0.03; disc.receiveShadow = true; W.add(disc);
    const ink = 0x24324a, alu = SM(0xd9dee6, 0.32, { metalness: 0.3 }), dark = SM(0x1d1f24, 0.5), red = SM(0xd8352a, 0.45);
    const CK = new THREE.Group(); CK.position.set(0, 0, -0.3); W.add(CK);
    const part = (g, y0, dy) => { const o = new THREE.Group(); o.add(g); CK.add(o); return { o, y0, dy }; };
    // body (pot) with a bakelite handle
    const bodyG = new THREE.Group(); { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.48, 0.62, 48, 1, true), alu); pot.material.side = THREE.DoubleSide; pot.castShadow = true; pot.position.y = 0.31; bodyG.add(pot);
      const base = cyl(0.48, 0.48, 0.03, alu, 0, 0.015, 0, 48, bodyG); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.018, 8, 48), alu); rim.rotation.x = Math.PI / 2; rim.position.y = 0.62; bodyG.add(rim);
      rbox(0.62, 0.07, 0.11, dark, 0.84, 0.56, 0, 0.03, bodyG); rbox(0.1, 0.06, 0.12, alu, 0.55, 0.56, 0, 0.02, bodyG); }
    // gasket ring
    const gasG = new THREE.Group(); { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.03, 10, 48), SM(0x2a2a2a, 0.8)); ring.rotation.x = Math.PI / 2; gasG.add(ring); }
    // lid with its handle, vent pipe and safety valve
    const lidG = new THREE.Group(); { const lidM = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 16, 0, Math.PI * 2, 0, 1.0), alu); lidM.scale.y = 0.4; lidM.castShadow = true; lidG.add(lidM);
      rbox(0.66, 0.06, 0.1, dark, 0.55, 0.08, 0, 0.03, lidG); cyl(0.03, 0.03, 0.12, alu, 0, 0.26, 0, 14, lidG); cyl(0.035, 0.035, 0.06, red, -0.22, 0.17, 0.1, 14, lidG); }
    // whistle (weight)
    const whG = new THREE.Group(); { cyl(0.07, 0.09, 0.12, dark, 0, 0, 0, 24, whG); cyl(0.03, 0.03, 0.08, dark, 0, 0.1, 0, 14, whG); sph(0.045, dark, 0, 0.16, 0, whG); }
    const PARTS = [part(bodyG, 0, 0), part(gasG, 0.62, 0.55), part(lidG, 0.64, 1.0), part(whG, 0.94, 1.55)];
    // label cards (3D, always facing camera)
    const lab = (s, col) => { const tex = K.canvasTex(512, 110, (x, w, h) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.fill(); x.strokeStyle = '#24324a'; x.lineWidth = 6; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 26); x.stroke(); x.fillStyle = col; x.beginPath(); x.arc(56, h / 2, 22, 0, 7); x.fill(); x.fillStyle = '#24324a'; x.font = '800 50px sans-serif'; x.textBaseline = 'middle'; x.fillText(s, 96, h / 2 + 2); });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.124), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthTest: false })); m.renderOrder = 5; W.add(m); return m; };
    const LABS = [[lab('Whistle', '#d8352a'), 3, -0.95], [lab('Lid + valve', '#e0a020'), 2, 0.95], [lab('Gasket', '#2f6b3a'), 1, -0.95], [lab('Body', '#2f5fa8'), 0, 0.95]];
    const leadM = new THREE.LineBasicMaterial({ color: ink }); const LEADS = LABS.map(() => { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]); const ln = new THREE.Line(g, leadM); W.add(ln); return ln; });
    // dashed centre axis
    const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -0.3), new THREE.Vector3(0, 2.9, -0.3)]), new THREE.LineDashedMaterial({ color: ink, dashSize: 0.06, gapSize: 0.04 })); axis.computeLineDistances(); W.add(axis);
    // steam puffs from the whistle
    const steamM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.7 }); const STEAM = [...Array(10)].map((_, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), steamM.clone()); W.add(s); return { s, d: i * 0.12 }; });
    const wKey = new THREE.SpotLight(0xfff6e0, 8, 12, 0.7, 0.5, 1.2); wKey.position.set(NX + 1.6, 4.2, 3.0); wKey.target.position.set(NX, 1.0, -0.3); wKey.castShadow = true; S.add(wKey); S.add(wKey.target);
    const wFill = new THREE.PointLight(0xdfe8ff, 1.6, 8, 1.3); wFill.position.set(NX - 2.0, 1.8, 1.4); S.add(wFill);
    const v3 = new THREE.Vector3();
"""
ACT=r"""
      FAIRY.forEach((f, i) => f.scale.setScalar(0.85 + 0.25 * Math.sin(t * 3 + i * 1.7)));
      hand1.rotation.z = -t * 0.3;
      // teardown world: from 'done' to 'cta'. Parts fly apart on 'done', hold through 'wow', fold back together during 'code'
      const inW = t >= C.done - 0.1 && t < C.cta; W.visible = inW;
      if (inW) {
        const open = eb(pr(t, C.done + 0.05, C.done + 0.75)), close = ez(pr(t, B('code') + (E('code') - B('code')) * 0.55, E('code') - 0.2)), k = open * (1 - close);
        CK.rotation.y = 0.5 + (t - C.done) * 0.25;
        PARTS.forEach(p => { p.o.position.y = p.y0 + p.dy * k; p.o.rotation.y = p.dy * k * 0.4; });
        const cam = K.cam; LABS.forEach(([m, pi, side], i) => { const p = PARTS[pi]; const y = p.y0 + p.dy * k + 0.12, a = cl((k - 0.55 - i * 0.08) * 4);
          m.position.set(side * 0.78, y + 0.18, 0.15); m.quaternion.copy(cam.quaternion); m.scale.setScalar(Math.max(0.001, eb(a)));
          const ln = LEADS[i]; ln.visible = a > 0.05; const pos = ln.geometry.attributes.position; pos.setXYZ(0, side * 0.35, y, -0.3); pos.setXYZ(1, side * 0.62, y + 0.16, 0.15); pos.needsUpdate = true; });
        const wy = PARTS[3].o.position.y; STEAM.forEach(({ s, d }) => { const tt = ((t * 0.9 + d) % 1.2); s.position.set(Math.sin(tt * 4 + d * 9) * 0.08, wy + 0.25 + tt * 0.6, -0.3); s.scale.setScalar(0.5 + tt * 1.4); s.material.opacity = 0.55 * (1 - tt / 1.2) * (k > 0.5 ? 1 : 0.3); });
      }
"""
SHOTS=r"""
      tear: [P([NX + 0.15, 1.9, 5.4], [NX, 1.3, -0.3], 46), P([NX + 0.05, 1.85, 5.0], [NX, 1.3, -0.3], 46)],
      tear2: [P([NX - 0.6, 1.8, 5.2], [NX, 1.25, -0.3], 46), P([NX - 0.3, 1.75, 4.8], [NX, 1.25, -0.3], 46)],
"""
PLAN="[0, 'two'], [1.2, 'mad'], [C.yes, 'robo'], [C.show, 'mad'], [C.repo, 'two'], [C.test, 'mad'], [C.done, 'tear'], [C.wow, 'mad'], [C.code, 'tear2'], [C.cta, 'cta']"
FACE="{ hook: 'neutral', show: 'worried', wow: 'shock' }"
BEATS=r"""
      // clip cards: the video itself is overlaid later (ffmpeg) inside the frame drawn here (x 90..990, y 330..836)
      const card = (t0, t1, name) => { if (t < t0 || t >= t1) return; const a = fin(t, t0, 0.25) * (1 - pr(t, t1 - 0.15, t1)); h.save(); h.globalAlpha = a; h.shadowColor = 'rgba(0,0,0,0.5)'; h.shadowBlur = 40; rr(78, 318, 924, 530, 30, '#fffaf0'); h.restore();
        if (name) chip(name, 540, 900, 40, DARK, '#ffd34a', a, 1, 800);
        h.globalAlpha = 0.85 * a; ft('Demo films: Lemo-Opuscar by Lemomo (LemoLab) · CC BY 4.0', 540, 870 + (name ? 85 : 0), 22, '#fff', 600, 'center'); h.globalAlpha = 1; };
      label(t, 0.3, C.yes, '🎬 Can Claude make these?');
      card(0.3, C.yes, '');
      if (t >= C.yes && t < C.show) { const d = (E('yes') - B('yes')) / 4; ['Easy? ✅', 'Free repo? ✅', 'Made by Claude? ✅', 'Editing skills needed? ❌'].forEach((s, i) => { const t0 = B('yes') + i * d; chip(s, 540, 380 + i * 110, 46, i === 3 ? 'rgba(150,30,40,0.92)' : DARK, '#fff', fin(t, t0, 0.2), pop(t, t0, 0.3)); }); }
      if (t >= C.repo && t < C.test) { const r0 = B('repo'), r1 = E('repo'), d = (r1 - r0) / 3;
        label(t, C.repo, C.test, '⭐ lemo-opuscar · 99 film styles · free', '#1f9a6a');
        card(r0, r0 + d, 'Impasto oil painting'); card(r0 + d, r0 + 2 * d, 'Ukiyo-e'); card(r0 + 2 * d, C.test, 'Low-poly island'); }
      label(t, C.test + 0.1, C.done, '🍲 Topic: pressure cooker · Style: teardown', DARK, '#ffd34a');
      label(t, C.wow + 0.1, C.code, '📱 no editing app · ⏱️ no timeline', DARK, '#ffd34a');
      if (t >= C.code && t < C.cta) { chip('🎬 scenes · 🎥 camera · 🎵 music', 540, 230, 40, DARK, '#fff', fin(t, C.code + 0.1, 0.3), pop(t, C.code + 0.1, 0.35)); chip('= all code ✨', 540, 320, 44, '#1f9a6a', '#fff', fin(t, B('code') + (E('code') - B('code')) * 0.4, 0.3), pop(t, B('code') + (E('code') - B('code')) * 0.4, 0.35)); }
      endCard(t, '🎬 99 film styles · Claude makes them', 'Comment FILM 👇', '📤 Send to a friend still editing');
"""
SFX=r"""
    sfx.push(['bass', 0.3, 0.3]); for (let i = 0; i < 4; i++) sfx.push(['ding', B('yes') + i * (E('yes') - B('yes')) / 4, 0.18]);
    sfx.push(['boing', C.show, 0.2], ['whoosh', C.repo, 0.3], ['whoosh', B('repo') + (E('repo') - B('repo')) / 3, 0.25], ['whoosh', B('repo') + 2 * (E('repo') - B('repo')) / 3, 0.25]);
    sfx.push(['whoosh', C.test, 0.25], ['pop', C.done + 0.1, 0.4], ['chime', C.done + 0.5, 0.3], ['whoosh', C.wow, 0.25], ['whoosh', C.code, 0.3], ['pop', B('code') + (E('code') - B('code')) * 0.4, 0.25], ['whoosh', C.cta, 0.3], ['chime', B('cta') + 0.5, 0.4]);
"""
CUTS="C.yes, C.show, C.repo, C.test, C.done, C.wow, C.code, C.cta"
build('film',"@maddiee.makess — Lemo-Opuscar (free repo, 99 film styles; Claude makes films in code). Hostel room at night (mint walls, fairy lights, blue bunk bed); drafting-paper teardown table with an exploded pressure cooker. Demo-film clips (CC BY 4.0) overlaid in post inside the card frame.","bg: 0x16304a, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
