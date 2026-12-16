window.__BOKP = window.__BOKP || import('three/addons/postprocessing/BokehPass.js').then(m => { window.BokehPass = m.BokehPass; });
/* @maddiee.makess — Freefall: free open-source alternative to OpenAI Skydive. Bright sky world, skydiving 3D cursor, LED signs, star counter, desktop-in-the-sky cutaway. DOF + motion blur. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x2a6fdb, fog: [80, 200], fov: 36, bloom: { strength: 0.5, radius: 0.5, threshold: 0.95 } },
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

    const rng = K.rng(680);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    const WT = {"hundred": ["hook", 0.981], "free1": ["hook", 4.106], "skydive": ["talk", 0.413], "talk1": ["talk", 1.75], "controls": ["talk", 2.519], "pro": ["pro", 0.99], "minimum": ["pro", 3.144], "free2": ["free", 0.779], "stars": ["stars", 0.279], "two": ["stars", 3.067], "clicks": ["demo", 0.885], "apps": ["demo", 2.01], "forms": ["demo", 2.798], "files": ["demo", 3.644], "anyai": ["any", 0.548], "chatgpt": ["any", 1.904], "claude": ["any", 2.981], "gemini": ["any", 3.365], "laptop": ["any", 6.087], "comment": ["cta", 1.683], "fol": ["follow", 0.317]};
    const W_ = (k, id, f) => WT[k] ? B(WT[k][0]) + WT[k][1] : B(id) + (E(id) - B(id)) * f;
    const tw = { hundred: W_('hundred', 'hook', 0.3), free1: W_('free1', 'hook', 0.85), skydive: W_('skydive', 'talk', 0.15), talk1: W_('talk1', 'talk', 0.4), controls: W_('controls', 'talk', 0.7),
      pro: W_('pro', 'pro', 0.3), minimum: W_('minimum', 'pro', 0.85), free2: W_('free2', 'free', 0.55), stars: W_('stars', 'stars', 0.2), two: W_('two', 'stars', 0.85),
      clicks: W_('clicks', 'demo', 0.2), apps: W_('apps', 'demo', 0.35), forms: W_('forms', 'demo', 0.5), files: W_('files', 'demo', 0.65), anyai: W_('anyai', 'any', 0.15),
      chatgpt: W_('chatgpt', 'any', 0.35), claude: W_('claude', 'any', 0.45), gemini: W_('gemini', 'any', 0.55), laptop: W_('laptop', 'any', 0.9), comment: W_('comment', 'cta', 0.5), fol: W_('fol', 'follow', 0.1) };
    window.__TW = tw;
    // ---------- LED sign factory: dark glossy bezel + glowing screen text (Anton) ----------
    const LF = '"Anton", "Archivo Black", sans-serif';
    const ledTex = (s, col, w, hh, o = {}) => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * hh / w); const x = c.getContext('2d'); const W = c.width, H = c.height;
      const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, o.bg0 || '#140a24'); bg.addColorStop(1, o.bg1 || '#07040f'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
      x.globalAlpha = 0.07; x.fillStyle = col; for (let y = 0; y < H; y += 6) x.fillRect(0, y, W, 2); x.globalAlpha = 1;
      // corner brackets
      x.strokeStyle = col; x.globalAlpha = 0.55; x.lineWidth = 6; const m = 26, L = 46; [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([a, b, sx, sy]) => { x.beginPath(); x.moveTo(a, b + sy * L); x.lineTo(a, b); x.lineTo(a + sx * L, b); x.stroke(); }); x.globalAlpha = 1;
      let fs = H * (o.head ? 0.6 : 0.74); const setF = () => x.font = `${fs}px ${LF}`; setF(); while (x.measureText(s).width > W * 0.84) { fs *= 0.95; setF(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; const ty = H / 2 + (o.head ? H * 0.08 : H * 0.02);
      x.shadowColor = col; x.shadowBlur = 40; x.fillStyle = col; x.fillText(s, W / 2, ty); x.shadowBlur = 14; x.fillStyle = o.core || '#fff8f0'; x.globalAlpha = 0.28; x.fillText(s, W / 2, ty); x.globalAlpha = 1; x.shadowBlur = 0;
      if (o.head) { x.font = `${H * 0.11}px ${LF}`; x.fillStyle = col; x.globalAlpha = 0.8; x.fillText(o.head, W / 2, H * 0.17); x.globalAlpha = 1; }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const LED = (s, w, hh, col, o = {}) => { const G = new THREE.Group(); S.add(G);
      rbox(w + 0.14, hh + 0.14, 0.18, new THREE.MeshPhysicalMaterial({ color: o.bezel || 0x1a1426, metalness: 0.55, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 }), 0, 0, 0, 0.06, G);
      const fm = new THREE.MeshBasicMaterial({ map: ledTex(s, col, w, hh, o), toneMapped: false }); fm.color.setScalar(o.gain || 1.0);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), fm); face.position.z = 0.092; G.add(face);
      const em = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), toneMapped: false });
      [[0, hh / 2 + 0.045, w + 0.06, 0.018], [0, -hh / 2 - 0.045, w + 0.06, 0.018]].forEach(([y0, yy, ww, th]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(ww, th, 0.02), em); b.position.set(0, yy, 0.1); G.add(b); });
      [-1, 1].forEach(sx => [-1, 1].forEach(sy => { const sc = cyl(0.016, 0.016, 0.02, SM(0x8c8c9a, 0.3, { metalness: 0.9 }), sx * (w / 2 + 0.035), sy * (hh / 2 + 0.035), 0.1, 10, G); sc.rotation.x = Math.PI / 2; }));
      G.userData = { fm, em, w, hh, s, col, o }; return G; };
    const setLED = (G, s, col) => { const u = G.userData; u.fm.map = ledTex(s, col, u.w, u.hh, u.o); u.fm.needsUpdate = true; };

    // ---------- bright day sky ----------
    const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec3 vP; void main(){ float y = vP.y; vec3 top = vec3(0.004,0.04,0.26), mid = vec3(0.02,0.14,0.52), hor = vec3(0.45,0.36,0.34);
        vec3 c = mix(hor, mid, smoothstep(-0.12, 0.22, y)); c = mix(c, top, smoothstep(0.22, 0.9, y)); gl_FragColor = vec4(c, 1.0); }` }));
    sky.renderOrder = -10; S.add(sky);
    const cloudTex = (seed) => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 34; i++) { const cx = 70 + r() * 372, cy = 120 + (r() - 0.5) * 70 - Math.sin((cx - 70) / 372 * Math.PI) * 40, rr = 30 + r() * 60; const g = x.createRadialGradient(cx, cy - rr * 0.3, rr * 0.1, cx, cy, rr); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(240,246,255,0.75)'); g.addColorStop(1, 'rgba(220,232,250,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); }
      const g2 = x.createLinearGradient(0, 120, 0, 256); g2.addColorStop(0, 'rgba(150,175,215,0)'); g2.addColorStop(1, 'rgba(150,175,215,0.35)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g2; x.fillRect(0, 0, 512, 256);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const CT = [cloudTex(11), cloudTex(29), cloudTex(47), cloudTex(83)];
    const CLOUDS = []; for (let i = 0; i < 34; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: CT[i % 4], transparent: true, depthWrite: false, fog: false })); const sc = 2.5 + (i % 6) * 1.0; m.scale.set(sc * 2, sc, 1); S.add(m);
      const near = i < 6; CLOUDS.push({ m, x: near ? (-3 + i * 1.3) : -24 + (i * 7.7) % 48, y: near ? -1.2 - (i % 2) * 0.3 : -5.5 + (i % 5) * 0.9 + (i % 3) * 0.5, z: near ? -1.5 - (i % 3) * 0.8 : -9 - (i * 3.7) % 40, sp: 0.05 + (i % 4) * 0.03 }); if (near) { m.scale.set(3.2, 1.5, 1); m.material.opacity = 0.8; } }
    // cloud platform under Maddie
    const PCL = []; for (let i = 0; i < 9; i++) { const r = 0.35 + (i % 3) * 0.12; const m = sph(r, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), -0.2 + Math.cos(i * 0.7) * 0.75, -0.05 + (i % 2) * 0.08, -0.95 + Math.sin(i * 0.7) * 0.45); m.scale.y = 0.6; PCL.push(m); }
    cyl(0.24, 0.2, 0.08, new THREE.MeshPhysicalMaterial({ color: 0xff7a45, roughness: 0.2, clearcoat: 1 }), -0.2, 0.5, -0.95, 32); cyl(0.035, 0.05, 0.46, SM(0xd9d9e6, 0.2, { metalness: 0.9 }), -0.2, 0.23, -0.95, 12);
    // birds-eye floating shapes
    const FLO = []; const pal = [0xff7a45, 0xffd34a, 0x4fd1ff, 0xff5fa2, 0x7cff9e];
    for (let i = 0; i < 18; i++) { const s = 0.08 + (i % 4) * 0.04; const m = rbox(s, s, s, new THREE.MeshPhysicalMaterial({ color: pal[i % 5], roughness: 0.15, clearcoat: 1 }), 0, 0, 0, s * 0.2); const a = i * 2.399, r = 1.4 + (i % 6) * 0.4; FLO.push({ m, x: Math.cos(a) * r * 1.2, y: 1.0 + (i * 0.37) % 2.4, z: -1.2 - Math.abs(Math.sin(a)) * r * 0.8, ph: i * 1.3, sp: 0.35 + (i % 5) * 0.08 }); }
    // giant 3D cursor
    const mkCursor = (sc) => { const sh = new THREE.Shape(); [[0, 0], [0, -1.0], [0.24, -0.77], [0.41, -1.13], [0.56, -1.06], [0.4, -0.71], [0.72, -0.71]].forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 }); g.translate(-0.2, 0.5, -0.06);
      const G = new THREE.Group(); const w = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 })); w.castShadow = true; G.add(w);
      const b = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x111418, roughness: 0.4 })); b.scale.set(1.12, 1.1, 0.8); b.position.set(-0.02, 0.03, -0.05); G.add(b); G.scale.setScalar(sc); S.add(G); return G; };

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

    const hemi = new THREE.HemisphereLight(0xdceeff, 0x6a7fa8, 1.1); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff3e2, 1.9); key.position.set(2.0, 3.2, 2.4); key.target.position.set(0, 1.0, -0.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3.5; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const rimA = new THREE.DirectionalLight(0xffb36b, 1.6); rimA.position.set(-2.5, 2.2, -3); rimA.target.position.set(-0.2, 1.3, -0.95); S.add(rimA); S.add(rimA.target);
    const rimB = new THREE.DirectionalLight(0x8fd0ff, 1.4); rimB.position.set(2.6, 1.8, -2.6); rimB.target.position.set(-0.2, 1.3, -0.95); S.add(rimB); S.add(rimB.target);

    // ================= EXPLAINER WORLD =================

    S.children.filter(o => o.isGroup && Math.abs(o.position.x - 0.4) < 1e-3 && Math.abs(o.rotation.y + 0.6) < 1e-3).forEach(o => o.visible = false);
    if (!window.BokehPass) throw new Error('BokehPass not loaded');
    const BOK = new window.BokehPass(S, K.cam, { focus: 3.5, aperture: 0.0018, maxblur: 0.008 }); K.composer.insertPass(BOK, 1);
    const C_OR = '#ff9a3d', C_YL = '#ffd34a', C_CY = '#3df5ff', C_PK = '#ff5fa2', C_GR = '#3dffc0', C_WH = '#fff3e6', C_RD = '#ff3b4a';
    const CUR = mkCursor(0.62);
    // hook: price tag + slash + FREE stamp
    const PRICE = LED('$100/MONTH', 1.5, 0.55, C_RD, { head: 'OPENAI · SKYDIVE', bezel: 0x2a0b12 });
    const SLASH = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3b4a).multiplyScalar(2.2), toneMapped: false })); S.add(SLASH);
    const FREE = LED('FREE', 0.95, 0.5, C_GR, { head: 'OPEN SOURCE', gain: 1.1 });
    // talk: skydive sign + mic bars
    const SKY = LED('SKYDIVE', 1.35, 0.46, C_CY, { head: 'OPENAI · NEW' });
    const YT = LED('YOU TALK → IT CLICKS', 1.7, 0.3, C_WH);
    const MIC = []; for (let i = 0; i < 9; i++) { const m = rbox(0.06, 0.06, 0.06, new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3df5ff).multiplyScalar(2), toneMapped: false }), 0, 0, 0, 0.02); MIC.push(m); }
    // pro plan cards
    const PLANS = [['$100/mo', C_OR], ['$200/mo', C_PK], ['$500/mo', C_RD]].map(([s, c], i) => LED(s, 0.66, 0.38, c, { head: '🔒 PRO ' + ['100', '200', '500'][i] }));
    // free repo card (name blurred)
    const repoTex = () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 560; const x = c.getContext('2d'); x.fillStyle = '#0d1117'; x.fillRect(0, 0, 1024, 560);
      x.fillStyle = '#e6edf3'; x.font = '64px "DejaVu Sans"'; x.fillText('⌂', 56, 110); x.filter = 'blur(14px)'; x.font = 'bold 58px "DejaVu Sans"'; x.fillStyle = '#58a6ff'; x.fillText('xxxxxxxxxxx / xxxxxxxx', 140, 108); x.filter = 'none';
      x.fillStyle = '#8b949e'; x.font = '34px "DejaVu Sans"'; x.fillText('Public · MIT license', 140, 165);
      x.fillStyle = '#e6edf3'; x.font = '40px "DejaVu Sans"'; x.fillText('Talk, it clicks. Voice + screen agent', 60, 270); x.fillText('that works with any model.', 60, 325);
      x.fillStyle = '#21262d'; x.beginPath(); x.roundRect(60, 400, 330, 90, 18); x.fill(); x.fillStyle = '#e3b341'; x.font = 'bold 46px "DejaVu Sans"'; x.fillText('★ Star', 100, 462);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const REPO = new THREE.Group(); S.add(REPO); rbox(1.62, 0.92, 0.1, new THREE.MeshPhysicalMaterial({ color: 0x1b2230, metalness: 0.5, roughness: 0.3, clearcoat: 1 }), 0, 0, -0.04, 0.05, REPO);
    { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.83), new THREE.MeshBasicMaterial({ map: repoTex(), toneMapped: false })); f.position.z = 0.02; REPO.add(f); }
    const OSS = LED('FREE · OPEN SOURCE', 1.4, 0.32, C_GR, { gain: 1.1 });
    // stars counter + raining 3D stars
    const STARC = LED('★ 0', 1.5, 0.6, C_YL, { head: 'GITHUB STARS', gain: 1.1 }); let starShown = '';
    const starGeo = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.07 : 0.16, a = Math.PI / 2 + i * Math.PI / 5; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }); })();
    const STARS = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(starGeo, new THREE.MeshPhysicalMaterial({ color: 0xffc83a, metalness: 0.6, roughness: 0.2, clearcoat: 1, emissive: 0x5a3a00 })); S.add(m); STARS.push({ m, x: -1.5 + (i * 0.618 % 1) * 3.0, z: -2.6 + ((i * 0.377) % 1) * 1.2, ph: (i * 0.29) % 1, sp: 0.7 + (i % 4) * 0.2 }); }
    // any AI chips
    const AIS = [['CHATGPT', C_GR, 'chatgpt'], ['CLAUDE', C_OR, 'claude'], ['GEMINI', C_CY, 'gemini']].map(([s, c, k]) => ({ g: LED(s, 0.72, 0.26, c, { gain: 1.05 }), k }));
    const LOCAL = LED('ON YOUR LAPTOP · FREE', 1.6, 0.32, C_YL, { gain: 1.1 });
    const ANY = LED('ANY AI', 1.0, 0.42, C_WH, { head: 'WORKS WITH' });
    // CTA marquee
    const MQ = new THREE.Group(); S.add(MQ); rbox(1.95, 1.25, 0.12, new THREE.MeshPhysicalMaterial({ color: 0x141a2c, metalness: 0.6, roughness: 0.3, clearcoat: 1 }), 0, 0, -0.08, 0.05, MQ);
    const COMM = LED('COMMENT  FREEFALL', 1.75, 0.42, C_YL); MQ.add(COMM); COMM.position.set(0, 0.32, 0.02);
    const LOCK = LED('🔒  LINK + SETUP  ▓▓▓▓▓', 1.6, 0.3, C_CY); MQ.add(LOCK); LOCK.position.set(0, -0.2, 0.02);
    const BULBS = []; { const bm = new THREE.SphereGeometry(0.03, 10, 8); for (let i = 0; i <= 14; i++) [[-0.93 + i * 1.86 / 14, 0.6], [-0.93 + i * 1.86 / 14, -0.6]].forEach(([x, y]) => { const m = new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); m.position.set(x, y, 0); MQ.add(m); BULBS.push(m); });
      for (let i = 1; i < 8; i++) [[-0.96, -0.6 + i * 1.2 / 8], [0.96, -0.6 + i * 1.2 / 8]].forEach(([x, y]) => { const m = new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); m.position.set(x, y, 0); MQ.add(m); BULBS.push(m); }); }
    const FOL = LED('FOLLOW', 1.3, 0.42, C_PK); let folState = 0;
    // ===== DESKTOP world (x = -40): windows in the sky, cursor clicks =====
    const WX = -40; const desk = new THREE.Group(); S.add(desk);
    const winTex = (title, kind, col) => { const c = document.createElement('canvas'); c.width = 768; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#f6f8fc'; x.fillRect(0, 0, 768, 512); x.fillStyle = '#e4e9f2'; x.fillRect(0, 0, 768, 64);
      ['#ff5f57', '#febc2e', '#28c840'].forEach((cc, i) => { x.fillStyle = cc; x.beginPath(); x.arc(36 + i * 34, 32, 11, 0, 7); x.fill(); }); x.fillStyle = '#5b6478'; x.font = 'bold 30px "DejaVu Sans"'; x.textAlign = 'center'; x.fillText(title, 384, 43); x.textAlign = 'left';
      if (kind === 'apps') { for (let i = 0; i < 8; i++) { x.fillStyle = ['#ff7a45', '#4fd1ff', '#ffd34a', '#7cff9e', '#ff5fa2', '#a77bff', '#3d8bff', '#ff3b4a'][i]; x.beginPath(); x.roundRect(60 + (i % 4) * 170, 110 + Math.floor(i / 4) * 180, 120, 120, 28); x.fill(); } }
      if (kind === 'form') { ['Name', 'Email', 'Company'].forEach((l, i) => { x.fillStyle = '#5b6478'; x.font = '26px "DejaVu Sans"'; x.fillText(l, 60, 120 + i * 110); x.strokeStyle = '#b9c2d3'; x.lineWidth = 3; x.strokeRect(60, 135 + i * 110, 640, 52); }); x.fillStyle = col; x.beginPath(); x.roundRect(500, 440, 200, 50, 14); x.fill(); }
      if (kind === 'files') { for (let i = 0; i < 6; i++) { x.fillStyle = i === 3 ? col : '#9fb0cc'; x.fillRect(60, 100 + i * 66, 46, 46); x.fillStyle = i === 3 ? '#1b2230' : '#7a869c'; x.fillRect(130, 114 + i * 66, 300 + (i * 53) % 200, 20); } }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const WINS = [['Launchpad', 'apps', '#ff7a45', -0.62, 1.85, -1.1, 0.2], ['Sign up', 'form', '#3d8bff', 0.0, 1.15, -0.7, 0], ['Finder', 'files', '#ffd34a', 0.62, 1.75, -1.15, -0.2]].map(([ti, k, col, x, y, z, ry]) => {
      const G = new THREE.Group(); G.position.set(WX + x, y, z); G.rotation.y = ry; desk.add(G); rbox(1.12, 0.78, 0.06, new THREE.MeshPhysicalMaterial({ color: 0xdfe6f2, roughness: 0.3, clearcoat: 1 }), 0, 0, -0.03, 0.04, G);
      const f = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.71), new THREE.MeshBasicMaterial({ map: winTex(ti, k, col) })); f.position.z = 0.005; G.add(f); return { G, x, y, z }; });
    const DCUR = mkCursor(0.42); const RIP = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3df5ff).multiplyScalar(2.2), toneMapped: false, transparent: true })); S.add(RIP);
    const YTALK = LED('YOU TALK.', 0.92, 0.3, C_CY); const ICLK = LED('IT CLICKS.', 0.92, 0.3, C_OR);
    const CHK = [['OPEN APPS ✓', 'apps'], ['FILL FORMS ✓', 'forms'], ['FIND FILES ✓', 'files']].map(([s, k], i) => ({ g: LED(s, 0.92, 0.26, [C_OR, C_CY, C_YL][i]), k, i }));
    const DCL = []; for (let i = 0; i < 10; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: CT[i % 4], transparent: true, depthWrite: false, fog: false })); m.scale.set(6, 3, 1); m.position.set(WX - 6 + i * 1.4, -1.5 + (i % 3) * 0.4, -3 - (i % 4) * 1.2); desk.add(m); DCL.push(m); }

    // ================= ACTING =================
    let mYaw = 0, mPitch = 0.1, rYaw = -0.4, rPitch = 0, last = -1; const sm = (a, b, k) => a + (b - a) * k;
    const toR = [0.55, 0.08], toCam = [0.0, 0.06];
    const FACE = {};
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

      const TW = tw, cp = K.cam.position; hud.visible = false; sky.position.copy(cp);
      const inDesk = cp.x < -30; desk.visible = inDesk;
      CLOUDS.forEach(c => { c.m.visible = !inDesk; c.m.position.set(c.x + ((t * c.sp) % 4), c.y, c.z); });
      FLO.forEach(f => { f.m.visible = !inDesk; f.m.position.set(f.x + 0.06 * Math.sin(t * f.sp + f.ph), f.y + 0.1 * Math.sin(t * f.sp * 1.3 + f.ph), f.z); f.m.rotation.set(t * 0.5 * f.sp + f.ph, t * 0.7 * f.sp, 0.3); });
      const drop = (g, t0, x, y, z, from = [0, 2.5, 0], spin = 1) => { const d = pr(t, t0, t0 + 0.42), e = eb(d), q = 1 - e; g.position.set(x + from[0] * q, y + from[1] * q + 0.025 * Math.sin(t * 1.8 + x), z + from[2] * q); g.rotation.set(q * 1.4 * spin, q * 2 * spin + (x > 0.1 ? -0.18 : x < -0.1 ? 0.18 : 0), q * 0.6 + 0.04 * Math.sin(t * 1.2 + y)); };
      const win = (a, b) => t > a && t < b && !inDesk;
      const away = (g, tb) => { const q = Math.max(0, t - tb); if (q > 0) { g.position.y += 5 * q * q + q; g.rotation.z += q * 2; } };
      // HOOK: cursor skydives through the frame, price slam, slash, FREE
      { const a = B('hook') - 0.4, b = C.talk + 0.2; CUR.visible = t < b && !inDesk; if (CUR.visible) { const k = pr(t, a, tw.hundred - 0.1), e = eo(k); CUR.position.set(lerp(0.9, 0.55, e), lerp(4.6, 2.25, e) + 0.05 * Math.sin(t * 3), lerp(-1.6, -1.25, e)); CUR.rotation.set(0.2 * Math.sin(t * 2), -0.3 + 0.2 * Math.sin(t * 1.4), -0.4 + 0.3 * (1 - e) * Math.sin(t * 9)); away(CUR, C.talk - 0.25); }
        PRICE.visible = win(tw.hundred - 0.15, b); if (PRICE.visible) { drop(PRICE, tw.hundred - 0.15, -0.22, 2.85, -1.5, [0, 2.6, 0]); away(PRICE, C.talk - 0.25); PRICE.userData.fm.color.setScalar(t < tw.hundred + 0.05 ? 2 : 1.0); }
        SLASH.visible = win(tw.free1 - 0.25, b); if (SLASH.visible) { const k = eo(pr(t, tw.free1 - 0.25, tw.free1 - 0.05)); SLASH.position.copy(PRICE.position); SLASH.position.z += 0.13; SLASH.rotation.set(0, 0, -0.32); SLASH.scale.set(Math.max(0.01, k), 1, 1); }
        FREE.visible = win(tw.free1 - 0.05, b); if (FREE.visible) { drop(FREE, tw.free1 - 0.05, 0.25, 2.3, -1.1, [0, 0, 2.5]); away(FREE, C.talk - 0.25); FREE.userData.fm.color.setScalar(t < tw.free1 + 0.1 ? 2.2 : 1.1); } }
      // TALK: skydive sign, mic bars
      { const b = C.pro + 0.2; SKY.visible = win(tw.skydive - 0.15, b); if (SKY.visible) { drop(SKY, tw.skydive - 0.15, -0.3, 3.0, -1.6, [-2.5, 1, 0]); away(SKY, C.pro - 0.25); }
        YT.visible = win(tw.talk1 - 0.1, b); if (YT.visible) { drop(YT, tw.talk1 - 0.1, 0.05, 2.5, -1.3, [2.5, 0, 0]); away(YT, C.pro - 0.25); YT.userData.fm.color.setScalar(t > tw.controls ? 1.3 : 0.9); }
        MIC.forEach((m, i) => { m.visible = win(tw.talk1 - 0.2, C.pro); if (m.visible) { m.position.set(-0.75 + i * 0.07, 2.05, -0.9); m.scale.y = 1 + 5 * mT * Math.abs(Math.sin(t * (9 + i) + i)); } }); }
      // PRO plan cards
      { const b = C.free + 0.2; PLANS.forEach((g, i) => { const t0 = tw.pro - 0.2 + i * 0.12; g.visible = win(t0, b); if (!g.visible) return; drop(g, t0, -0.58 + i * 0.58, 2.75 + (i === 1 ? 0.12 : 0), -1.55 - (i === 1 ? 0.15 : 0), [0, 2.5, 0]); g.rotation.z += (i - 1) * -0.08; away(g, C.free - 0.25); g.userData.fm.color.setScalar(t > tw.minimum && Math.sin(t * 14) > 0 ? 1.4 : 1.0); }); }
      // FREE repo card
      { const b = C.stars + 0.2; REPO.visible = win(B('free') + 0.1, b); if (REPO.visible) { drop(REPO, B('free') + 0.1, -0.05, 2.7, -1.55, [0, 2.8, -1]); away(REPO, C.stars - 0.25); }
        OSS.visible = win(tw.free2 - 0.1, b); if (OSS.visible) { drop(OSS, tw.free2 - 0.1, 0.2, 2.18, -1.25, [2.5, 0, 0]); OSS.rotation.z -= 0.12; away(OSS, C.stars - 0.25); OSS.userData.fm.color.setScalar(t < tw.free2 + 0.1 ? 2.2 : 1.1); } }
      // STARS counter
      { const b = C.demo + 0.1; STARC.visible = win(B('stars') - 0.05, b); if (STARC.visible) { drop(STARC, B('stars') - 0.05, -0.05, 2.75, -1.45, [0, 2.6, 0]); away(STARC, C.demo - 0.2);
          const k = eo(pr(t, tw.stars - 0.3, tw.two + 0.3)); const v = Math.round(10800 * k); const txt = '★ ' + (v >= 1000 ? (v / 1000).toFixed(1) + 'K' : v); if (txt !== starShown) { setLED(STARC, txt, C_YL); starShown = txt; } STARC.userData.fm.color.setScalar(k >= 1 ? 1.25 + 0.15 * Math.sin(t * 10) : 1.05); }
        STARS.forEach(s => { s.m.visible = win(tw.stars - 0.3, C.demo); if (s.m.visible) { const yy = 4.2 - ((t * s.sp + s.ph) % 1) * 4.0; s.m.position.set(s.x, yy, s.z); s.m.rotation.set(t * 2 + s.ph * 6, t * 3, 0); } }); }
      // DEMO in the desktop sky
      if (inDesk) { const a = C.demo; YTALK.visible = t > a; ICLK.visible = t > tw.clicks - 0.1; drop(YTALK, a, WX - 0.42, 2.5, -1.6, [-2, 1, 0]); drop(ICLK, tw.clicks - 0.1, WX + 0.45, 2.22, -1.45, [2, 1, 0]); ICLK.userData.fm.color.setScalar(t < tw.clicks + 0.1 ? 2 : 1.05);
        const tg = [[tw.apps, 0], [tw.forms, 1], [tw.files, 2]]; let ci = 0; tg.forEach(([tt, i]) => { if (t > tt - 0.45) ci = i; });
        const prevI = Math.max(0, ci - 1), tArr = tg[ci][0] - 0.1, k = ci === 0 ? eo(pr(t, a, tArr)) : eo(pr(t, tArr - 0.4, tArr)); const P0 = ci === 0 ? [WX + 0.3, 2.6, 0.2] : [WX + WINS[prevI].x + 0.1, WINS[prevI].y - 0.05, WINS[prevI].z + 0.25];
        const P1 = [WX + WINS[ci].x + 0.1, WINS[ci].y - 0.05, WINS[ci].z + 0.25]; DCUR.position.set(lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k) + Math.sin(k * Math.PI) * 0.3, lerp(P0[2], P1[2], k)); DCUR.rotation.set(0, 0, -0.3 + 0.1 * Math.sin(t * 3));
        const rq = t - tArr; const press = rq > 0 && rq < 0.15 ? 0.85 : 1; DCUR.scale.setScalar(0.42 * press); RIP.visible = rq > 0 && rq < 0.5; if (RIP.visible) { RIP.position.set(P1[0] - 0.08, P1[1] + 0.15, P1[2] + 0.02); RIP.scale.setScalar(1 + rq * 6); RIP.material.opacity = 1 - rq * 2; }
        WINS.forEach((w, i) => { const hit = t > tg[i][0] - 0.1; const pulse = hit ? 1 + 0.05 * Math.exp(-(t - tg[i][0] + 0.1) * 6) : 1; w.G.scale.setScalar(pulse); w.G.position.y = w.y + 0.03 * Math.sin(t * 1.5 + i); });
        CHK.forEach(c => { const t0 = tg[c.i][0]; c.g.visible = t > t0; if (c.g.visible) { const d = eb(pr(t, t0, t0 + 0.35)); c.g.position.set(WX + WINS[c.i].x * 0.5, WINS[c.i].y - 0.5 - (1 - d) * 0.5, WINS[c.i].z + 0.35); c.g.scale.multiplyScalar(0.8); c.g.scale.setScalar(Math.max(0.01, d)); c.g.userData.fm.color.setScalar(t < t0 + 0.12 ? 2.2 : 1.05); } });
        DCL.forEach((m, i) => m.position.x = WX - 6 + i * 1.4 + (t * 0.1) % 1); } else { [YTALK, ICLK, DCUR, RIP].forEach(g => g.visible = false); CHK.forEach(c => c.g.visible = false); }
      // ANY AI
      { const b = C.cta + 0.2; ANY.visible = win(B('any') - 0.05, b); if (ANY.visible) { drop(ANY, B('any') - 0.05, -0.05, 3.1, -1.7, [0, 2.6, 0]); away(ANY, C.cta - 0.25); }
        AIS.forEach((A, i) => { A.g.visible = win(tw[A.k] - 0.12, b); if (A.g.visible) { drop(A.g, tw[A.k] - 0.12, -0.5 + i * 0.5, 2.55 - (i === 1 ? 0.22 : 0), -1.4 + (i === 1 ? 0.2 : 0), [(i - 1) * 2.5, 0, 0]); away(A.g, C.cta - 0.25); A.g.userData.fm.color.setScalar(t < tw[A.k] + 0.1 ? 2 : 1.0); } });
        LOCAL.visible = win(tw.laptop - 0.35, b); if (LOCAL.visible) { drop(LOCAL, tw.laptop - 0.35, 0.05, 2.05, -0.95, [0, 0, 2.5]); away(LOCAL, C.cta - 0.25); LOCAL.userData.fm.color.setScalar(t < tw.laptop + 0.05 ? 2.2 : 1.1); } }
      // CTA + follow
      { const tc0 = C.cta; MQ.visible = win(tc0, C.follow + 0.9); if (MQ.visible) { const d = eb(pr(t, tc0, tc0 + 0.45)), fq = Math.max(0, t - C.follow); MQ.position.set(0.0, 2.6 + (1 - d) * 2.5 - 6 * fq * fq, -1.55); MQ.rotation.set(0.05 * (1 - d), 0, 0.02 * Math.sin(t * 1.5) + fq * 1.5);
          BULBS.forEach((bb, i) => { const on = ((i + Math.floor(t * 12)) % 3 === 0); bb.material.color.setRGB(on ? 2 : 0.5, on ? 1.5 : 0.35, on ? 0.6 : 0.15); }); COMM.userData.fm.color.setScalar(t > tw.comment - 0.1 && t < tw.comment + 0.5 ? 1.8 : 1.0); LOCK.userData.fm.color.setScalar(0.9); }
        FOL.visible = t > C.follow && !inDesk; if (FOL.visible) { const d = eb(pr(t, C.follow + 0.1, C.follow + 0.5)); const pressT = tw.fol + 0.7; FOL.position.set(0.0, 2.65 + (1 - d) * 1.5, -1.3); FOL.rotation.set(0, 0.15 * Math.sin(t * 1.2), 0);
          const pz = t > pressT && t < pressT + 0.15 ? 0.85 : 1; FOL.scale.set(d * pz, d * pz, 1); if (t > pressT && folState === 0) { setLED(FOL, 'FOLLOWING ✓', C_GR); folState = 1; } if (t <= pressT && folState === 1) { setLED(FOL, 'FOLLOW', C_PK); folState = 0; } } }
      const fp = inDesk ? new THREE.Vector3(WX, 1.4, -1) : new THREE.Vector3(-0.2, 1.5, -1.1); BOK.uniforms.focus.value = cp.distanceTo(fp);
      const LEAN = { hook: 0.12, talk: 0.06, pro: 0.08, free: 0.1, stars: 0.12, demo: 0.05, any: 0.07, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.06;
      let lx = 0.03 + 0.05 * Math.sin(t * 1.7), ly = 0.05 + 0.03 * Math.sin(t * 2.3) + (cur.id === 'stars' ? 0.12 : 0);
      M.update(t, { talk: mT * 0.95, face: mT > 0.05 ? 'neutral' : 'smile', look: [lx, ly], type: 0, lean: LEAN + 0.03 * Math.sin(t * 1.3) });

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      hook: [P([0.4, 1.5, 4.0], [-0.08, 2.2, -1.2], 40), P([-0.1, 1.58, 3.25], [-0.1, 2.15, -1.2], 39)],
      sA: [P([-0.35, 1.52, 3.6], [-0.1, 2.15, -1.2], 40), P([-0.08, 1.56, 3.2], [-0.1, 2.15, -1.2], 39)],
      sB: [P([0.45, 1.52, 3.6], [-0.1, 2.15, -1.2], 40), P([0.12, 1.56, 3.2], [-0.1, 2.15, -1.2], 39)],
      desk: [P([-40.6, 1.6, 2.9], [-40, 1.6, -1], 44), P([-39.6, 1.55, 2.5], [-40, 1.6, -1], 44)],

    };
    const PLAN = [[0, 'hook'], [C.talk, 'sA'], [C.pro, 'sB'], [C.free, 'sA'], [C.stars, 'sB'], [C.demo, 'desk'], [C.any, 'sA'], [C.cta, 'sB']];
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
      // all 3D
    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.talk];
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

    const T_ = tw;
    sfx.push(['whoosh', B('hook') - 0.3, 0.45], ['riser', B('hook'), 0.15], ['thud', T_.hundred + 0.25, 0.6], ['bass', T_.hundred + 0.25, 0.5], ['scratch', T_.free1 - 0.2, 0.35], ['kaching', T_.free1 + 0.05, 0.3]);
    sfx.push(['whoosh', C.talk, 0.3], ['pop', T_.skydive + 0.2, 0.4], ['zap', T_.talk1, 0.2], ['tick', T_.controls, 0.5]);
    sfx.push(['whoosh', C.pro, 0.3]); [0, 1, 2].forEach(i => sfx.push(['thud', T_.pro + 0.2 + i * 0.12, 0.35])); sfx.push(['buzz', T_.minimum, 0.15]);
    sfx.push(['whoosh', C.free, 0.3], ['thud', B('free') + 0.5, 0.4], ['chime', T_.free2, 0.3], ['ding', T_.free2 + 0.1, 0.3]);
    sfx.push(['whoosh', C.stars, 0.3], ['riser', T_.stars - 0.3, 0.25], ['kaching', T_.two + 0.3, 0.35]);
    sfx.push(['whoosh', C.demo, 0.4]); ['apps', 'forms', 'files'].forEach(k => sfx.push(['tick', T_[k] - 0.1, 0.6], ['pop', T_[k] + 0.05, 0.35]));
    sfx.push(['whoosh', C.any, 0.3]); ['chatgpt', 'claude', 'gemini'].forEach(k => sfx.push(['pop', T_[k], 0.4])); sfx.push(['chime', T_.laptop, 0.3]);
    sfx.push(['whoosh', C.cta, 0.3], ['thud', C.cta + 0.45, 0.4], ['ding', T_.comment, 0.3], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.7, 0.5], ['ding', T_.fol + 0.75, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
