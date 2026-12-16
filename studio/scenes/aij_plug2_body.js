window.__BOKP = window.__BOKP || import('three/addons/postprocessing/BokehPass.js').then(m => { window.BokehPass = m.BokehPass; });
/* @maddiee.makess — 5 free Claude Code plugins v2: aurora night sky, LED signs, holo lab cutaways with 3D objects per plugin; DOF + motion blur. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x050a1e, fog: [80, 200], fov: 36, bloom: { strength: 0.6, radius: 0.5, threshold: 0.92 } },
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

    const rng = K.rng(643);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    const WT = {"five": ["hook", 1.538], "plugins": ["hook", 2.269], "double": ["hook", 3.5], "memn": ["mem", 1.038], "forgets": ["mem", 2.269], "memory": ["mem", 4.269], "headn": ["head", 1.058], "squeeze": ["head", 2.077], "fewer": ["head", 5.538], "setupn": ["setup", 0.942], "official": ["setup", 2.981], "scans": ["setup", 4.423], "skills": ["setup", 6.577], "hooks": ["setup", 7.288], "tools": ["setup", 7.885], "mdn": ["md", 1.49], "off2": ["md", 3.298], "clean": ["md", 5.837], "obsn": ["obs", 1.26], "watches": ["obs", 2.413], "suggests": ["obs", 3.683], "want": ["cta", 0.096], "comment": ["cta", 2.365], "send": ["cta", 3.654], "fol": ["follow", 0.221]};
    const tw = {}; Object.keys(WT).forEach(k => tw[k] = B(WT[k][0]) + WT[k][1]); window.__TW = tw;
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

    // blurred-command bar texture helper (the install command stays hidden in the reel)
    const termTex = (state, col) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 300; const x = c.getContext('2d');
      x.fillStyle = '#070a16'; x.fillRect(0, 0, 1024, 300); ['#ff5f57', '#febc2e', '#28c840'].forEach((cc, i) => { x.fillStyle = cc; x.beginPath(); x.arc(46 + i * 40, 42, 13, 0, 7); x.fill(); });
      x.font = '34px "JetBrains Mono", "DejaVu Sans Mono", monospace'; x.fillStyle = '#6f7c9c'; x.textAlign = 'center'; x.fillText('claude', 512, 54); x.textAlign = 'left';
      x.font = '54px "JetBrains Mono", "DejaVu Sans Mono", monospace'; x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 18; x.fillText('> /plugin install', 46, 150); x.shadowBlur = 0;
      x.filter = 'blur(10px)'; x.fillStyle = '#ffd34a'; x.fillRect(640, 115, 330, 46); x.filter = 'none';
      if (state) { x.font = '44px "JetBrains Mono", "DejaVu Sans Mono", monospace'; x.fillStyle = '#3dffc0'; x.shadowColor = '#3dffc0'; x.shadowBlur = 14; x.fillText('✓ installed · restart Claude Code', 46, 240); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    // ---------- aurora night sky ----------
    const skyU = { uT: { value: 0 } };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uT; varying vec3 vP; void main(){ float y = vP.y; float a = atan(vP.x, -vP.z);
        vec3 top = vec3(0.002,0.003,0.015), mid = vec3(0.008,0.016,0.07), hor = vec3(0.015,0.06,0.13);
        vec3 c = mix(hor, mid, smoothstep(-0.05, 0.25, y)); c = mix(c, top, smoothstep(0.25, 0.8, y));
        float band = sin(a * 3.0 + uT * 0.25 + sin(a * 7.0 + uT * 0.4) * 0.6) * 0.5 + 0.5; float h0 = 0.22 + 0.12 * sin(a * 2.0 + uT * 0.2);
        float aur = exp(-pow((y - h0) / 0.09, 2.0)) * band; float aur2 = exp(-pow((y - h0 - 0.12) / 0.07, 2.0)) * (1.0 - band) * 0.7;
        c += vec3(0.03, 0.42, 0.28) * aur * 0.7 + vec3(0.22, 0.10, 0.45) * aur2 * 0.6;
        gl_FragColor = vec4(c, 1.0); }` }));
    sky.renderOrder = -10; S.add(sky);
    { const n = 700, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = (i * 0.618) % 1, v = ((i * 0.3819) % 1); const th = u * Math.PI * 2, ph = 0.15 + v * 1.2; p[i * 3] = Math.cos(th) * Math.cos(ph) * 80; p[i * 3 + 1] = Math.sin(ph) * 80; p[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * 80; }
      g.setAttribute('position', new THREE.BufferAttribute(p, 3)); var STARS = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 0.35, sizeAttenuation: true, fog: false, depthWrite: false })); S.add(STARS); }
    const moonC = document.createElement('canvas'); moonC.width = moonC.height = 512; { const x = moonC.getContext('2d'); const g = x.createRadialGradient(220, 220, 40, 256, 256, 250); g.addColorStop(0, '#fffdf0'); g.addColorStop(0.7, '#cfe6ff'); g.addColorStop(1, '#8fb8ff'); x.fillStyle = g; x.beginPath(); x.arc(256, 256, 240, 0, 7); x.fill(); x.fillStyle = 'rgba(120,150,200,0.25)'; [[180, 200, 40], [300, 320, 55], [330, 170, 25], [200, 340, 30]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }); }
    const moonT = new THREE.CanvasTexture(moonC); moonT.colorSpace = THREE.SRGBColorSpace;
    const moon = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: moonT, transparent: true, toneMapped: false, fog: false, depthWrite: false })); moon.material.color.setScalar(1.1); moon.renderOrder = -9; S.add(moon);
    // floating glossy shapes
    const FLO = []; const pal = [0x3dffc0, 0x5a8cff, 0xa77bff, 0xffcf4a, 0xff6b8b];
    for (let i = 0; i < 26; i++) { const s = 0.09 + (i % 4) * 0.05; const mat = new THREE.MeshPhysicalMaterial({ color: pal[i % 5], roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
      const m = i % 3 === 0 ? sph(s * 0.6, mat, 0, 0, 0) : i % 3 === 1 ? rbox(s, s, s, mat, 0, 0, 0, s * 0.2) : (() => { const tm = new THREE.Mesh(new THREE.TorusGeometry(s * 0.5, s * 0.18, 12, 32), mat); S.add(tm); return tm; })();
      const a = i * 2.399, r = 1.3 + (i % 6) * 0.42; FLO.push({ m, x: Math.cos(a) * r * 1.2, y: 0.9 + (i * 0.37) % 2.6, z: -1.0 - Math.abs(Math.sin(a)) * r * 0.9 + (i % 3 === 0 ? 1.6 : 0), ph: i * 1.3, sp: 0.35 + (i % 5) * 0.08 }); }
    const plat = cyl(1.05, 0.95, 0.22, new THREE.MeshPhysicalMaterial({ color: 0x14204a, roughness: 0.2, metalness: 0.3, clearcoat: 1 }), -0.2, -0.11, -0.95, 64);
    const rimR = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.022, 10, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3dffc0).multiplyScalar(1.8), toneMapped: false })); rimR.rotation.x = Math.PI / 2; rimR.position.set(-0.2, 0.0, -0.95); S.add(rimR);
    cyl(0.24, 0.2, 0.08, new THREE.MeshPhysicalMaterial({ color: 0x5a8cff, roughness: 0.2, clearcoat: 1 }), -0.2, 0.5, -0.95, 32); cyl(0.035, 0.05, 0.46, SM(0xd9d9e6, 0.2, { metalness: 0.9 }), -0.2, 0.23, -0.95, 12);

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

    const hemi = new THREE.HemisphereLight(0xb8d4ff, 0x10204a, 0.9); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e6, 1.5); key.position.set(1.6, 3.0, 2.4); key.target.position.set(0, 1.0, -0.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3.5; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const rimA = new THREE.DirectionalLight(0x3dffc0, 2.0); rimA.position.set(-2.5, 2.2, -3); rimA.target.position.set(-0.2, 1.3, -0.95); S.add(rimA); S.add(rimA.target);
    const rimB = new THREE.DirectionalLight(0x8a7bff, 2.2); rimB.position.set(2.6, 1.8, -2.6); rimB.target.position.set(-0.2, 1.3, -0.95); S.add(rimB); S.add(rimB.target);
    const fill = new THREE.DirectionalLight(0xc9d8ff, 0.5); fill.position.set(-0.5, 1.5, 3); fill.target.position.set(0, 1.4, -0.9); S.add(fill); S.add(fill.target);

    // ================= EXPLAINER WORLD =================

    S.children.filter(o => o.isGroup && Math.abs(o.position.x - 0.4) < 1e-3 && Math.abs(o.rotation.y + 0.6) < 1e-3).forEach(o => o.visible = false);
    if (!window.BokehPass) throw new Error('BokehPass not loaded');
    const BOK = new window.BokehPass(S, K.cam, { focus: 3.5, aperture: 0.0022, maxblur: 0.009 }); K.composer.insertPass(BOK, 1);
    const C_MINT = '#3dffc0', C_BLU = '#5a8cff', C_VIO = '#a77bff', C_GOLD = '#ffcf4a', C_CORAL = '#ff5a6e', C_WHT = '#eef4ff';
    const IDS = ['mem', 'head', 'setup', 'md', 'obs'], NAMEW = { mem: tw.memn, head: tw.headn, setup: tw.setupn, md: tw.mdn, obs: tw.obsn };
    const CUT = {}; IDS.forEach(id => CUT[id] = NAMEW[id] + 1.25); CUT.setup = tw.official + 0.9; CUT.md = tw.off2 + 0.8;
    window.__CUT = CUT;
    // ===== HOOK =====
    const H5 = LED('5 FREE PLUGINS', 1.9, 0.62, C_GOLD, { head: 'CLAUDE CODE // MUST-HAVES' });
    const CARDS = [1, 2, 3, 4, 5].map(n => LED(String(n), 0.36, 0.42, [C_MINT, C_BLU, C_VIO, C_GOLD, C_CORAL][n - 1], { head: '🔒' }));
    const X2 = LED('2× THE WORK', 1.55, 0.55, C_CORAL, { head: 'WITHOUT THEM', bezel: 0x2a0b12 });
    const SPARK = []; for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), new THREE.MeshBasicMaterial({ color: new THREE.Color([0xff5a6e, 0xffcf4a, 0xffffff][i % 3]).multiplyScalar(2.5), toneMapped: false })); S.add(m); const a = i * 2.399, b = (i * 0.618) % 1; SPARK.push({ m, v: [Math.cos(a) * (1.5 + b * 2), 1.2 + Math.sin(a * 1.7) * 2, 0.6 + b * 1.5] }); }
    // ===== intro signs per plugin =====
    const INFO = { mem: ['#1', 'CLAUDE MEM', 'FREE · OPEN SOURCE', C_MINT], head: ['#2', 'HEADROOM', 'FREE · OPEN SOURCE', C_BLU], setup: ['#3', 'CODE SETUP', 'OFFICIAL · ANTHROPIC', C_VIO], md: ['#4', 'CLAUDE.md MGMT', 'OFFICIAL · ANTHROPIC', C_GOLD], obs: ['#5', 'TASK OBSERVER', 'FREE · OPEN SOURCE', C_CORAL] };
    const INTRO = {}; IDS.forEach(id => { const [n, name, tag, col] = INFO[id]; INTRO[id] = { n: LED(n, 0.62, 0.62, col, { gain: 1.1 }), name: LED(name, 1.55, 0.46, C_WHT, { head: 'PLUGIN ' + n.slice(1) + ' / 5' }), tag: LED(tag, 1.15, 0.22, tag.startsWith('OFF') ? C_MINT : C_GOLD) }; });
    // ===== LAB stage (x = -40) =====
    const WX = -40; const lab = new THREE.Group(); S.add(lab);
    const lFloor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshPhysicalMaterial({ color: 0x0b1430, roughness: 0.16, metalness: 0.5, clearcoat: 1 })); lFloor.rotation.x = -Math.PI / 2; lFloor.position.set(WX, 0, -1); lab.add(lFloor);
    const lBack = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), new THREE.MeshStandardMaterial({ color: 0x0a1028, roughness: 0.8 })); lBack.position.set(WX, 5, -6); lab.add(lBack);
    const HEX = []; [[3.6, 0x3dffc0], [2.9, 0x5a8cff], [2.2, 0xa77bff]].forEach(([r, c], i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 6, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.5), toneMapped: false })); m.position.set(WX, 1.7, -5.9); m.rotation.z = Math.PI / 6; lab.add(m); HEX.push(m); });
    { const g = new THREE.GridHelper(18, 36, 0x3dffc0, 0x16305a); g.position.set(WX, 0.005, -1); lab.add(g); }
    const ls1 = new THREE.SpotLight(0x7affd8, 13, 14, 0.5, 0.5, 1.5); ls1.position.set(WX - 3, 5, 2); ls1.target.position.set(WX, 1, -1); S.add(ls1, ls1.target);
    const ls2 = new THREE.SpotLight(0x9a8cff, 12, 14, 0.5, 0.5, 1.5); ls2.position.set(WX + 3, 4.5, 2); ls2.target.position.set(WX, 1, -1); S.add(ls2, ls2.target);
    const TERM = new THREE.Group(); S.add(TERM); rbox(1.95, 0.62, 0.12, new THREE.MeshPhysicalMaterial({ color: 0x121a33, metalness: 0.5, roughness: 0.3, clearcoat: 1 }), 0, 0, -0.02, 0.05, TERM);
    const termM = new THREE.MeshBasicMaterial({ map: termTex(0, C_MINT), toneMapped: false }); const termF = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.54), termM); termF.position.z = 0.05; TERM.add(termF); let termState = -1;
    const gloss = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1 });
    const metal = (c, r = 0.25) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.9 });
    const glow = (c, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
    const GRP = {}; IDS.forEach(id => { const g = new THREE.Group(); g.position.set(WX, 0.95, -1); S.add(g); GRP[id] = g; });
    // 1 MEM: two session screens + glowing brain + memory tiles
    const S1 = LED('SESSION 1', 0.9, 0.5, C_BLU, { head: 'YESTERDAY' }); GRP.mem.add(S1); S1.position.set(-0.68, 0.3, 0); S1.scale.setScalar(0.82); S1.rotation.y = 0.35;
    const S2 = LED('SESSION 2', 0.9, 0.5, C_MINT, { head: 'TODAY' }); GRP.mem.add(S2); S2.position.set(0.68, 0.3, 0); S2.scale.setScalar(0.82); S2.rotation.y = -0.35;
    const brain = new THREE.Group(); GRP.mem.add(brain); brain.position.set(0, 0.85, 0.1); brain.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 2), new THREE.MeshPhysicalMaterial({ color: 0xa77bff, roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.85 })));
    const bw = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc9b0ff).multiplyScalar(2), wireframe: true, toneMapped: false })); brain.add(bw);
    const TILES = ['your stack', 'bug fixed', 'your style'].map((s, i) => { const g = LED(s.toUpperCase(), 0.62, 0.17, [C_GOLD, C_CORAL, C_MINT][i]); GRP.mem.add(g); return g; });
    // 2 HEAD: token column crushed by a press
    const TOK = []; for (let i = 0; i < 10; i++) { const m = rbox(0.5, 0.13, 0.5, gloss(0xff5a6e), 0, 0.07 + i * 0.145, 0, 0.03, GRP.head); TOK.push(m); }
    const PRESS = new THREE.Group(); GRP.head.add(PRESS); rbox(0.9, 0.12, 0.7, metal(0xffcf4a, 0.2), 0, 0, 0, 0.03, PRESS); [-0.36, 0.36].forEach(x => cyl(0.04, 0.04, 1.6, metal(0xd9d9e6, 0.2), x, 0.85, 0, 12, PRESS));
    const TOKL = LED('FEWER TOKENS', 1.2, 0.32, C_MINT, { head: 'SAME WORK' }); GRP.head.add(TOKL); TOKL.position.set(0, 2.0, 0.35);
    // 3 SETUP: folder + scan laser + 4 recommendation chips
    const FOLD = new THREE.Group(); GRP.setup.add(FOLD); rbox(1.2, 0.85, 0.12, gloss(0x3a64d8), 0, 0.45, -0.05, 0.05, FOLD); rbox(0.45, 0.14, 0.12, gloss(0x3a64d8), -0.37, 0.92, -0.05, 0.04, FOLD);
    ['src/', 'api/', 'tests/'].forEach((s, i) => { const p = rbox(1.0, 0.7, 0.015, gloss([0xb8c2dc, 0xa6b3d4, 0x93a3cc][i]), 0.03 * i, 0.5 + i * 0.05, 0.02 + i * 0.02, 0.02, FOLD); });
    rbox(1.24, 0.6, 0.14, gloss(0x5a8cff), 0, 0.32, 0.08, 0.05, FOLD);
    const LASER = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.02, 0.9), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3dffc0).multiplyScalar(2.5), transparent: true, opacity: 0.45, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })); GRP.setup.add(LASER);
    const CHIPS = [['SKILLS ✓', C_MINT, -1.05, 1.25, 'skills'], ['HOOKS ✓', C_BLU, 1.05, 1.25, 'hooks'], ['MCP ✓', C_VIO, -1.05, 0.55, 'tools'], ['SUBAGENTS ✓', C_GOLD, 1.05, 0.55, 'tools']].map(([s, c, x, y, k], i) => { const g = LED(s, 0.78, 0.26, c); GRP.setup.add(g); return { g, x, y, t0: tw[k] + (i === 3 ? 0.15 : 0) }; });
    // 4 MD: document with messy lines that snap clean
    rbox(1.2, 1.55, 0.06, gloss(0x9aa6c4), 0, 0.85, 0, 0.04, GRP.md); const DOCH = LED('CLAUDE.md', 1.0, 0.24, C_GOLD); GRP.md.add(DOCH); DOCH.position.set(0, 1.5, 0.06); DOCH.scale.setScalar(0.9);
    const LINES = []; for (let i = 0; i < 7; i++) { const w = 0.55 + ((i * 37) % 5) * 0.08; const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.075, 0.03), new THREE.MeshBasicMaterial({ color: 0x9aa3b8, toneMapped: false })); GRP.md.add(m); const ck = new THREE.Mesh(new THREE.CircleGeometry(0.04, 16), glow(0x3dffc0, 2.2)); GRP.md.add(ck);
      LINES.push({ m, ck, w, fx: -0.48 + w / 2, fy: 1.25 - i * 0.15, mx: ((i * 53) % 7 - 3) * 0.12, my: 1.25 - i * 0.15 + ((i * 31) % 5 - 2) * 0.06, mr: ((i * 17) % 9 - 4) * 0.12 }); }
    // 5 OBS: giant eye + session timeline + new-skill card
    const EYE = new THREE.Group(); GRP.obs.add(EYE); EYE.position.set(0, 1.1, 0); sph(0.5, gloss(0xd5dceb), 0, 0, 0, EYE);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3d8bff).multiplyScalar(1.6), toneMapped: false })); iris.position.z = 0.485; EYE.add(iris);
    const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.09, 32), new THREE.MeshBasicMaterial({ color: 0x05070f })); pupil.position.z = 0.49; EYE.add(pupil);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.44, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), gloss(0x2b3c7a)); lid.visible = false;
    const TL = []; for (let i = 0; i < 9; i++) { const m = rbox(0.17, 0.17, 0.08, new THREE.MeshBasicMaterial({ color: 0x1c2848, toneMapped: false }), -0.8 + i * 0.2, 0.05, 0.25, 0.03, GRP.obs); TL.push(m); }
    const NEWS = LED('NEW SKILL ✓', 1.1, 0.32, C_MINT, { head: 'SUGGESTED FOR YOU' }); GRP.obs.add(NEWS);
    // ===== CTA marquee =====
    const MQ = new THREE.Group(); S.add(MQ); rbox(1.9, 2.0, 0.12, new THREE.MeshPhysicalMaterial({ color: 0x111a36, metalness: 0.6, roughness: 0.3, clearcoat: 1 }), 0, 0, -0.08, 0.05, MQ);
    const COMM = LED('COMMENT  PLUGIN', 1.7, 0.42, C_GOLD); MQ.add(COMM); COMM.position.set(0, 0.72, 0.02);
    const LIST = [1, 2, 3, 4, 5].map(n => { const g = LED(n + '.  ▓▓▓▓▓▓▓▓▓  🔒', 1.55, 0.2, [C_MINT, C_BLU, C_VIO, C_GOLD, C_CORAL][n - 1]); MQ.add(g); g.position.set(0, 0.36 - n * 0.24 + 0.1, 0.02); return g; });
    const BULBS = []; { const bm = new THREE.SphereGeometry(0.03, 10, 8); for (let i = 0; i <= 14; i++) { [[-0.9 + i * 1.8 / 14, 0.98], [-0.9 + i * 1.8 / 14, -0.98]].forEach(([x, y]) => { const m = new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); m.position.set(x, y, 0); MQ.add(m); BULBS.push(m); }); }
      for (let i = 1; i < 14; i++) [[-0.93, -0.98 + i * 1.96 / 14], [0.93, -0.98 + i * 1.96 / 14]].forEach(([x, y]) => { const m = new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); m.position.set(x, y, 0); MQ.add(m); BULBS.push(m); }); }
    const FOL = LED('FOLLOW', 1.3, 0.42, C_MINT); let folState = 0;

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

      const TW = tw, cp = K.cam.position; hud.visible = false; skyU.uT.value = t;
      sky.position.copy(cp); STARS.position.copy(cp); moon.position.set(cp.x + 9, cp.y + 17, cp.z - 70); moon.lookAt(cp);
      FLO.forEach(f => { f.m.position.set(f.x + 0.06 * Math.sin(t * f.sp + f.ph), f.y + 0.1 * Math.sin(t * f.sp * 1.3 + f.ph), f.z); f.m.rotation.set(t * 0.5 * f.sp + f.ph, t * 0.7 * f.sp, 0.3); });
      const onLab = cp.x < -30; lab.visible = onLab;
      const drop = (g, t0, x, y, z, from = [0, 2.5, 0], spin = 1) => { const d = pr(t, t0, t0 + 0.42), e = eb(d), q = 1 - e; g.position.set(x + from[0] * q, y + from[1] * q + 0.025 * Math.sin(t * 1.8 + x), z + from[2] * q); g.rotation.set(q * 1.4 * spin, q * 2 * spin + (x > 0.1 ? -0.18 : x < -0.1 ? 0.18 : 0), q * 0.6 + 0.04 * Math.sin(t * 1.2 + y)); };
      // HOOK
      { const t0 = TW.five - 0.15, tEnd = C.mem; H5.visible = t > t0 && t < tEnd + 0.1 && !onLab; if (H5.visible) { drop(H5, t0, -0.05, 3.05, -1.6, [0, 3, -1]); const o = pr(t, tEnd - 0.35, tEnd); H5.position.y += o * 3; H5.userData.fm.color.setScalar(t < t0 + 0.1 ? 2 : 1.0 + 0.12 * Math.sin(t * 7)); }
        CARDS.forEach((g, i) => { const t1 = TW.plugins - 0.15 + i * 0.07; g.visible = t > t1 && t < tEnd + 0.1 && !onLab; if (!g.visible) return; const a = (i - 2) * 0.22; drop(g, t1, (i - 2) * 0.42, 2.45 - Math.abs(i - 2) * 0.05, -1.45 + Math.abs(i - 2) * 0.05, [(i - 2) * 1.5, 2, 0]); g.rotation.z += -a; const o = pr(t, tEnd - 0.35, tEnd); g.position.y += o * 3; });
        const tx = TW.double - 0.15; X2.visible = t > tx && t < tEnd + 0.1 && !onLab; if (X2.visible) { const d = pr(t, tx, tx + 0.16), land = t - tx - 0.16, sq = land > 0 ? 1 - 0.15 * Math.exp(-land * 9) * Math.cos(land * 28) : 1; X2.position.set(0.12, 2.0 + (1 - ei(d)) * 2.5 + pr(t, tEnd - 0.35, tEnd) * 3, -0.7); X2.rotation.set(-0.06, -0.15, -0.08 + (1 - d) * 0.5); X2.scale.set(2 - sq, sq, 1); X2.userData.fm.color.setScalar(land > 0 && land < 0.08 ? 2.5 : 1.05); }
        SPARK.forEach(s => { const q = t - tx - 0.16; s.m.visible = q > 0 && q < 0.8; if (s.m.visible) { s.m.position.set(0.3 + s.v[0] * q, 1.9 + s.v[1] * q - 5 * q * q, -0.7 + s.v[2] * q); s.m.scale.setScalar(1 - q / 0.8); } });
        if (t > tx + 0.16 && t < tx + 0.8) { const q = t - tx - 0.16, a = 0.04 * Math.exp(-q * 7); cp.x += a * Math.sin(q * 70); cp.y += a * Math.cos(q * 55); } }
      // INTROS (Maddie in the sky)
      IDS.forEach(id => { const I = INTRO[id], b = B(id) - 0.05, e = CUT[id], vis = t > b && t < e && !onLab; [I.n, I.name, I.tag].forEach(g => g.visible = vis); if (!vis) return;
        I.name.visible = t > NAMEW[id] - 0.12; I.tag.visible = t > NAMEW[id] + 0.25; drop(I.n, b, -0.68, 2.98, -1.5, [-2.5, 1, 0]); drop(I.name, NAMEW[id] - 0.12, 0.32, 2.98, -1.75, [2.5, 1, -1]); drop(I.tag, NAMEW[id] + 0.25, 0.32, 2.55, -1.45, [2.5, 0, 0]);
        I.n.userData.fm.color.setScalar(t < b + 0.1 ? 2.2 : 1.1 + 0.1 * Math.sin(t * 8)); I.name.userData.fm.color.setScalar(t < NAMEW[id] + 0.0 ? 2.2 : 1.0); });
      // LAB
      if (onLab) { HEX.forEach((r, i) => { r.rotation.z = Math.PI / 6 + t * (i % 2 ? 0.25 : -0.25); r.scale.setScalar(1 + 0.03 * Math.sin(t * 4 - i)); });
        const id = IDS.find(i => t >= CUT[i] - 0.05 && t < E(i) + 0.3) || null; IDS.forEach(i => GRP[i].visible = i === id); TERM.visible = !!id;
        if (id) { const a = CUT[id], g = GRP[id], d = eb(pr(t, a, a + 0.5)); g.position.set(WX, 0.0 + (1 - d) * -1.2, -1.1); g.rotation.y = -0.25 + 0.18 * Math.sin((t - a) * 0.8); g.scale.setScalar(0.6 + 0.4 * d);
          TERM.position.set(WX, 2.42 + (1 - eb(pr(t, a, a + 0.4))) * 1.5, -0.6); TERM.rotation.set(0.05, 0, 0.02 * Math.sin(t * 2)); const st = t > a + 0.9 ? 1 : 0; if (st !== termState) { termM.map = termTex(st, INFO[id][3]); termM.needsUpdate = true; termState = st; }
          if (id === 'mem') { brain.rotation.y = t * 1.2; brain.scale.setScalar(1 + 0.06 * Math.sin(t * 6)); const tm = TW.memory - 0.3;
            TILES.forEach((g, i) => { const k = eo(pr(t, tm + i * 0.18, tm + i * 0.18 + 0.7)); const x = lerp(-0.68, 0.68, k), y = 0.38 - i * 0.16 + Math.sin(k * Math.PI) * 0.75; g.position.set(x, y, 0.25); g.rotation.set(0, lerp(0.35, -0.35, k), Math.sin(k * Math.PI) * 0.3); g.scale.setScalar(0.8); }); }
          if (id === 'head') { const ts = Math.max(TW.squeeze, a + 0.5); const k = eo(pr(t, ts, ts + 0.6)); const H = lerp(1.6, 0.8, k); PRESS.position.set(0, 0.14 + H + 0.08 - 0.02 * Math.sin(t * 20) * (k > 0 && k < 1 ? 1 : 0), 0);
            TOK.forEach((m, i) => { const keep = i < 5; const sh = keep ? 1 : 1 - k; m.scale.set(1, Math.max(0.01, sh), 1); const yy = keep ? 0.07 + i * 0.145 * lerp(1, 1.1, k) : 0.07 + 5 * 0.145 * lerp(1, 1.1, k) + (i - 5) * 0.145 * sh; m.position.y = keep ? 0.07 + i * 0.16 : Math.min(yy, H); m.material.color.lerpColors(new THREE.Color(0xff5a6e), new THREE.Color(0x3dffc0), k); });
            TOKL.visible = t > TW.fewer - 0.2; TOKL.scale.setScalar(eb(pr(t, TW.fewer - 0.2, TW.fewer + 0.2))); }
          if (id === 'setup') { const k = pr(t, TW.scans - 0.2, TW.skills); LASER.visible = k > 0 && k < 1; LASER.position.set(0, 0.1 + 0.9 * (0.5 - 0.5 * Math.cos(k * Math.PI * 4)), 0.1);
            CHIPS.forEach(c => { c.g.visible = t > c.t0 - 0.1; if (c.g.visible) { const d = eb(pr(t, c.t0 - 0.1, c.t0 + 0.25)); c.g.position.set(c.x * d, lerp(0.6, c.y, d), 0.35); c.g.scale.setScalar(Math.max(0.01, d)); c.g.userData.fm.color.setScalar(t < c.t0 + 0.1 ? 2 : 1.05); } }); }
          if (id === 'md') { const k = eo(pr(t, TW.clean - 0.25, TW.clean + 0.35)); LINES.forEach((L, i) => { const j = Math.sin(t * 3 + i) * 0.02 * (1 - k); L.m.position.set(lerp(L.mx, L.fx, k) + j, lerp(L.my, L.fy, k), 0.05); L.m.rotation.z = L.mr * (1 - k);
              L.m.material.color.setRGB(lerp(i % 3 ? 0.6 : 1.0, 0.24 * 2, k), lerp(i % 3 ? 0.64 : 0.35, 1.0 * 2, k), lerp(i % 3 ? 0.72 : 0.43, 0.75 * 2, k)); const ck = pr(t, TW.clean + 0.2 + i * 0.07, TW.clean + 0.3 + i * 0.07); L.ck.position.set(0.5, L.fy, 0.06); L.ck.scale.setScalar(Math.max(0.01, ck)); }); }
          if (id === 'obs') { const lk = Math.sin(t * 1.7) * 0.35, lv = Math.sin(t * 1.1) * 0.15; iris.position.set(lk * 0.25, lv * 0.25, 0.485); pupil.position.set(lk * 0.27, lv * 0.27, 0.49); const bl = Math.max(0, 1 - Math.abs(((t * 0.7) % 1) - 0.5) * 30); EYE.scale.set(1, 1 - 0.9 * bl, 1); EYE.rotation.set(lv * 0.5, lk * 0.5, 0);
            TL.forEach((m, i) => { const on = t > TW.watches + i * 0.12; m.material.color.setRGB(on ? 0.24 * 2 : 0.11, on ? 1.0 * 1.6 : 0.16, on ? 0.75 * 1.6 : 0.28); });
            NEWS.visible = t > TW.suggests - 0.1; if (NEWS.visible) { const d = eb(pr(t, TW.suggests - 0.1, TW.suggests + 0.35)); NEWS.position.set(0, lerp(1.1, 1.95, d), 0.6); NEWS.scale.setScalar(Math.max(0.01, d)); NEWS.userData.fm.color.setScalar(t < TW.suggests + 0.15 ? 2 : 1.05); } } } }
      // CTA marquee + follow
      { const tc0 = C.cta; MQ.visible = t > tc0 && t < C.follow + 0.9 && !onLab; if (MQ.visible) { const d = eb(pr(t, tc0, tc0 + 0.45)), fq = Math.max(0, t - C.follow);
          MQ.position.set(0.05, 2.55 + (1 - d) * 2.5 - 6 * fq * fq, -1.6); MQ.rotation.set(0.05 * (1 - d), 0, 0.02 * Math.sin(t * 1.5) + fq * 1.5);
          BULBS.forEach((b, i) => { const on = ((i + Math.floor(t * 12)) % 3 === 0); b.material.color.setRGB(on ? 2 : 0.5, on ? 1.5 : 0.35, on ? 0.6 : 0.15); });
          const lc = pr(t, TW.comment - 0.1, TW.comment + 0.1); COMM.userData.fm.color.setScalar(0.85 + 1.2 * lc * (Math.sin(t * 8) > -0.3 ? 1 : 0.6) * (t < TW.comment + 0.4 ? 1.3 : 0.85));
          LIST.forEach((g, i) => { const k = eb(pr(t, tc0 + 0.3 + i * 0.08, tc0 + 0.6 + i * 0.08)); g.scale.set(Math.max(0.01, k), 1, 1); g.userData.fm.color.setScalar(0.85); }); }
        FOL.visible = t > C.follow; if (FOL.visible) { const d = eb(pr(t, C.follow + 0.1, C.follow + 0.5)); const pressT = TW.fol + 0.6; FOL.position.set(0.05, 2.6 + (1 - d) * 1.5, -1.3); FOL.rotation.set(0, 0.15 * Math.sin(t * 1.2), 0);
          const pz = t > pressT && t < pressT + 0.15 ? 0.85 : 1; FOL.scale.set(d * pz, d * pz, 1); if (t > pressT && folState === 0) { setLED(FOL, 'FOLLOWING ✓', C_GOLD); folState = 1; } if (t <= pressT && folState === 1) { setLED(FOL, 'FOLLOW', C_MINT); folState = 0; } FOL.userData.fm.color.setScalar(1.0); } }
      const fp = onLab ? new THREE.Vector3(WX, 1.4, -1) : new THREE.Vector3(-0.2, 1.5, -1.1); BOK.uniforms.focus.value = cp.distanceTo(fp); BOK.uniforms.aperture.value = 0.0022;
      const LEAN = { hook: 0.12, mem: 0.06, head: 0.08, setup: 0.04, md: 0.07, obs: 0.05, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.05;
      let lx = 0.03 + 0.05 * Math.sin(t * 1.7), ly = 0.04 + 0.03 * Math.sin(t * 2.3);
      if (t > TW.double - 0.1 && t < TW.double + 0.9) lx += 0.25 * Math.sin((t - TW.double) * 14) * Math.exp(-(t - TW.double) * 2.5);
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

      hook: [P([0.35, 1.45, 3.95], [-0.08, 2.18, -1.2], 40), P([-0.12, 1.55, 3.25], [-0.1, 2.15, -1.2], 39)],
      introA: [P([-0.4, 1.5, 3.6], [-0.1, 2.15, -1.2], 40), P([-0.1, 1.55, 3.2], [-0.1, 2.15, -1.2], 39)],
      introB: [P([0.45, 1.5, 3.6], [-0.1, 2.15, -1.2], 40), P([0.15, 1.55, 3.2], [-0.1, 2.15, -1.2], 39)],
      labA: [P([-40.8, 1.55, 3.5], [-40, 1.3, -1], 44), P([-39.7, 1.5, 3.05], [-40, 1.3, -1], 44)],
      labB: [P([-39.2, 1.6, 3.5], [-40, 1.3, -1], 44), P([-40.3, 1.5, 3.05], [-40, 1.3, -1], 44)],
      cta: [P([0.3, 1.5, 4.0], [-0.05, 2.2, -1.3], 40), P([-0.05, 1.56, 3.4], [-0.05, 2.2, -1.3], 39)],

    };
    const PLAN = [[0, 'hook'], [C.mem, 'introA'], [window.__CUT.mem, 'labA'], [C.head, 'introB'], [window.__CUT.head, 'labB'], [C.setup, 'introA'], [window.__CUT.setup, 'labA'], [C.md, 'introB'], [window.__CUT.md, 'labB'], [C.obs, 'introA'], [window.__CUT.obs, 'labA'], [C.cta, 'cta']];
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
    const cuts = [C.mem];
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

    const T_ = tw, CU = window.__CUT;
    sfx.push(['whoosh', T_.five - 0.15, 0.4], ['thud', T_.five + 0.25, 0.5]); [0, 1, 2, 3, 4].forEach(i => sfx.push(['tick', T_.plugins + 0.1 + i * 0.07, 0.4]));
    sfx.push(['bass', T_.double + 0.02, 0.8], ['thud', T_.double + 0.02, 0.7], ['buzz', T_.double + 0.05, 0.15]);
    ['mem', 'head', 'setup', 'md', 'obs'].forEach(id => { sfx.push(['whoosh', B(id) - 0.05, 0.35], ['pop', B(id) + 0.3, 0.4], ['whoosh', CU[id], 0.35], ['tick', CU[id] + 0.5, 0.4], ['ding', CU[id] + 0.9, 0.25]); });
    sfx.push(['chime', T_.memory, 0.3], ['thud', T_.squeeze + 0.5, 0.6], ['kaching', T_.fewer, 0.25], ['riser', T_.scans - 0.2, 0.2]);
    ['skills', 'hooks', 'tools'].forEach(k => sfx.push(['pop', T_[k], 0.4])); sfx.push(['zap', T_.clean, 0.25], ['ding', T_.clean + 0.4, 0.25], ['beep', T_.watches, 0.2], ['chime', T_.suggests, 0.3]);
    sfx.push(['whoosh', C.cta, 0.3], ['thud', C.cta + 0.45, 0.4], ['ding', T_.comment, 0.3], ['chime', T_.send, 0.25], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.6, 0.5], ['ding', T_.fol + 0.65, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
