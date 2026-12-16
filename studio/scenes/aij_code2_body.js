window.__BOKP = window.__BOKP || import('three/addons/postprocessing/BokehPass.js').then(m => { window.BokehPass = m.BokehPass; });
/* @maddiee.makess — 'This whole reel is code' v2: synthwave sky, glowing LED signs, light-speed tunnel, neon stage, marquee. DOF + 60fps motion blur. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x2a0b3a, fog: [80, 200], fov: 36, bloom: { strength: 0.6, radius: 0.5, threshold: 0.92 } },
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

    const rng = K.rng(125);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    const WT = {"this": ["hook", 0.0], "whole": ["hook", 0.229], "reel": ["hook", 0.61], "is": ["hook", 1.029], "code": ["hook", 1.806], "ae": ["tools", 0.686], "bl": ["tools", 2.152], "cc": ["tools", 3.19], "nope": ["nope", 0.057], "one": ["skill", 0.095], "cam": ["skill", 2.352], "lig": ["skill", 3.352], "snd": ["skill", 4.105], "ccode": ["cta", 0.724], "files": ["cta", 2.333]};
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
    // ---------- synthwave sky dome ----------
    const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec3 vP; void main(){ float y = vP.y; vec3 top = vec3(0.006,0.002,0.03), mid = vec3(0.10,0.008,0.14), low = vec3(0.42,0.03,0.16), hor = vec3(0.75,0.20,0.06);
        vec3 c = mix(hor, low, smoothstep(-0.10, 0.06, y)); c = mix(c, mid, smoothstep(0.06, 0.30, y)); c = mix(c, top, smoothstep(0.30, 0.85, y)); gl_FragColor = vec4(c, 1.0); }` }));
    sky.renderOrder = -10; S.add(sky);
    const sunC = document.createElement('canvas'); sunC.width = sunC.height = 512; { const x = sunC.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#fff1a8'); g.addColorStop(0.5, '#ffb04a'); g.addColorStop(1, '#ff3d8b'); x.fillStyle = g; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill();
      x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 7; i++) { const y = 300 + i * 30; x.fillRect(0, y, 512, 4 + i * 2.2); } }
    const sunT = new THREE.CanvasTexture(sunC); sunT.colorSpace = THREE.SRGBColorSpace;
    const sun = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), new THREE.MeshBasicMaterial({ map: sunT, transparent: true, toneMapped: false, fog: false, depthWrite: false })); sun.material.color.setScalar(0.95); sun.renderOrder = -9; S.add(sun);
    // clouds
    const cloudC = document.createElement('canvas'); cloudC.width = 256; cloudC.height = 128; { const x = cloudC.getContext('2d'); for (let i = 0; i < 22; i++) { const cx = 30 + Math.random() * 196, cy = 50 + Math.random() * 40, r = 18 + Math.random() * 34; const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } }
    const cloudT = new THREE.CanvasTexture(cloudC); cloudT.colorSpace = THREE.SRGBColorSpace;
    const CLOUDS = []; for (let i = 0; i < 26; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudT, color: [0xb04a8a, 0x7a4ab0, 0xc0507a, 0x9a5aa0][i % 4], transparent: true, opacity: 0.55, depthWrite: false, fog: false })); const sc = 8 + (i % 5) * 2.5; m.scale.set(sc * 2, sc, 1); S.add(m); CLOUDS.push({ m, x: -26 + (i * 7.3) % 52, y: -2.6 + (i % 4) * 0.9, z: -12 - (i * 3.1) % 34, sp: 0.12 + (i % 3) * 0.06 }); }
    // floating glossy pastel cubes + mini LED tiles around the platform
    const FLO = []; const pastel = [0xff7ab8, 0x7af0ff, 0xffe27a, 0xb58cff, 0xff9f6b];
    for (let i = 0; i < 26; i++) { const s = 0.09 + (i % 4) * 0.05; const m = rbox(s, s, s, new THREE.MeshPhysicalMaterial({ color: pastel[i % 5], roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 }), 0, 0, 0, s * 0.18);
      const a = i * 2.399, r = 1.3 + (i % 6) * 0.42; FLO.push({ m, x: Math.cos(a) * r * 1.2, y: 0.9 + (i * 0.37) % 2.6, z: -1.0 - Math.abs(Math.sin(a)) * r * 0.9 + (i % 3 === 0 ? 1.6 : 0), ph: i * 1.3, sp: 0.35 + (i % 5) * 0.08 }); }
    // platform + seat
    const plat = cyl(1.05, 0.95, 0.22, new THREE.MeshPhysicalMaterial({ color: 0x2a1840, roughness: 0.2, metalness: 0.3, clearcoat: 1 }), -0.2, -0.11, -0.95, 64);
    const rimR = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.022, 10, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3d9a).multiplyScalar(2.4), toneMapped: false })); rimR.rotation.x = Math.PI / 2; rimR.position.set(-0.2, 0.0, -0.95); S.add(rimR);
    const rimR2 = new THREE.Mesh(new THREE.TorusGeometry(0.97, 0.014, 8, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x3df5ff).multiplyScalar(2.2), toneMapped: false })); rimR2.rotation.x = Math.PI / 2; rimR2.position.set(-0.2, -0.2, -0.95); S.add(rimR2);
    cyl(0.24, 0.2, 0.08, new THREE.MeshPhysicalMaterial({ color: 0xff7ab8, roughness: 0.2, clearcoat: 1 }), -0.2, 0.5, -0.95, 32); cyl(0.035, 0.05, 0.46, SM(0xd9d9e6, 0.2, { metalness: 0.9 }), -0.2, 0.23, -0.95, 12);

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

    const hemi = new THREE.HemisphereLight(0xffb3e0, 0x3a1460, 0.9); S.add(hemi);
    const key = new THREE.DirectionalLight(0xffe6d0, 1.5); key.position.set(1.6, 3.0, 2.4); key.target.position.set(0, 1.0, -0.9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3.5; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const rimP = new THREE.DirectionalLight(0xff3d9a, 2.2); rimP.position.set(-2.5, 2.2, -3); rimP.target.position.set(-0.2, 1.3, -0.95); S.add(rimP); S.add(rimP.target);
    const rimC = new THREE.DirectionalLight(0x3df5ff, 1.8); rimC.position.set(2.6, 1.8, -2.6); rimC.target.position.set(-0.2, 1.3, -0.95); S.add(rimC); S.add(rimC.target);
    const fill = new THREE.DirectionalLight(0xc9b8ff, 0.5); fill.position.set(-0.5, 1.5, 3); fill.target.position.set(0, 1.4, -0.9); S.add(fill); S.add(fill.target);

    // ================= EXPLAINER WORLD =================

    S.children.filter(o => o.isGroup && Math.abs(o.position.x - 0.4) < 1e-3 && Math.abs(o.rotation.y + 0.6) < 1e-3).forEach(o => o.visible = false);
    // depth of field
    if (!window.BokehPass) throw new Error('BokehPass not loaded');
    const BOK = new window.BokehPass(S, K.cam, { focus: 3.5, aperture: 0.0025, maxblur: 0.009 }); K.composer.insertPass(BOK, 1);
    const PINK = '#ff3d9a', CYAN = '#3df5ff', YEL = '#ffe14f', ORG = '#ff9a3d', WHT = '#fff3e6', RD = '#ff2a3d', VIO = '#b58cff';
    // ===== HOOK signs =====
    const HOOK = [['THIS', PINK, -0.62, 3.12, -1.75, 0.92, 0.5, tw.this, [-3, 0.5, 0.5]], ['WHOLE', CYAN, 0.48, 3.15, -1.95, 1.15, 0.52, tw.whole, [3, 1.5, -1]], ['REEL', YEL, -0.72, 2.55, -1.45, 0.95, 0.5, tw.reel, [-2.5, -1, 1]], ['IS', WHT, 0.6, 2.55, -1.5, 0.55, 0.5, tw.is, [2.5, -0.5, 1]], ['CODE', ORG, -0.05, 2.12, -0.55, 1.4, 0.62, tw.code, [0, 3, 1]]]
      .map(([s, c, x, y, z, w, hh, t0, from], i) => ({ g: LED(s, w, hh, c, { head: ['01', '02', '03', '04', 'MAIN.JS'][i] + ' // ' + ['FRAME', 'SCENE', 'REEL', 'IS', 'CODE'][i] }), x, y, z, t0: t0 - 0.1, from, i }));
    const NOPE = LED('NOPE.', 1.5, 0.78, RD, { head: 'ERROR // ESC', bezel: 0x2a0b12, gain: 1.1 });
    const SPARK = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), new THREE.MeshBasicMaterial({ color: new THREE.Color([0xff2a3d, 0xffe14f, 0xff9a3d][i % 3]).multiplyScalar(3), toneMapped: false })); S.add(m); const a = i * 2.399, b = (i * 0.618) % 1; SPARK.push({ m, v: [Math.cos(a) * (1.5 + b * 2), 1.5 + Math.sin(a * 1.7) * 2, 0.6 + b * 1.5] }); }
    // ===== CTA marquee =====
    const MQ = new THREE.Group(); S.add(MQ); const mqM = new THREE.MeshPhysicalMaterial({ color: 0x1a1426, metalness: 0.6, roughness: 0.3, clearcoat: 1 });
    rbox(1.9, 1.85, 0.12, mqM, 0, 0, -0.08, 0.05, MQ);
    const COMM = LED('COMMENT', 1.6, 0.4, YEL, { gain: 1.05 }); MQ.add(COMM); COMM.position.set(0, 0.68, 0.02);
    const CODEL = [['C', PINK, -0.4, 0.12], ['O', YEL, 0.4, 0.12], ['D', CYAN, -0.4, -0.5], ['E', WHT, 0.4, -0.5]].map(([s, c, x, y], i) => { const g = LED(s, 0.62, 0.5, c, { head: 'KEY 0' + (i + 1), gain: 1.0 }); MQ.add(g); g.position.set(x, y, 0.02); return g; });
    const BULBS = []; { const bm = new THREE.SphereGeometry(0.03, 10, 8); const pts = []; for (let i = 0; i <= 14; i++) { pts.push([-0.9 + i * 1.8 / 14, 0.9], [-0.9 + i * 1.8 / 14, -0.9]); } for (let i = 1; i < 14; i++) { pts.push([-0.9, -0.9 + i * 1.8 / 14], [0.9, -0.9 + i * 1.8 / 14]); }
      pts.forEach(([x, y], i) => { const m = new THREE.Mesh(bm, new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false })); m.position.set(x, y, 0.0); MQ.add(m); BULBS.push(m); }); }
    const FOL = LED('FOLLOW', 1.3, 0.42, PINK, { gain: 1.1 }); let folState = 0;
    // ===== TUNNEL (x = 40) =====
    const RX = 40; const tunnel = new THREE.Group(); S.add(tunnel);
    const tFloor = new THREE.Mesh(new THREE.PlaneGeometry(5, 70), new THREE.MeshPhysicalMaterial({ color: 0x0c0718, roughness: 0.15, metalness: 0.6, clearcoat: 1 })); tFloor.rotation.x = -Math.PI / 2; tFloor.position.set(RX, 0, -18); tunnel.add(tFloor);
    [[-2.5, 0], [2.5, 0]].forEach(([dx]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(70, 4.2), new THREE.MeshStandardMaterial({ color: 0x120a22, roughness: 0.6, side: THREE.DoubleSide })); w.rotation.y = Math.PI / 2; w.position.set(RX + dx, 2.1, -18); tunnel.add(w); });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(5, 70), new THREE.MeshStandardMaterial({ color: 0x0a0618, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.set(RX, 4.2, -18); tunnel.add(ceil);
    const FRM = []; for (let i = 0; i < 26; i++) { const z = 10 - i * 2.2, c = new THREE.Color(i % 2 ? 0x3df5ff : 0xff3d9a).multiplyScalar(2.6), m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
      [[RX - 2.4, 2.1, 0.05, 4.0], [RX + 2.4, 2.1, 0.05, 4.0], [RX, 4.1, 4.85, 0.05], [RX, 0.03, 4.85, 0.05]].forEach(([x, y, w, hh]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.05), m); b.position.set(x, y, z); tunnel.add(b); }); FRM.push(m); }
    // speed streaks (instanced)
    const NS = 220, stG = new THREE.BoxGeometry(0.02, 0.02, 1), stM = new THREE.MeshBasicMaterial({ toneMapped: false }); const STR = new THREE.InstancedMesh(stG, stM, NS); const SD = []; const cc = new THREE.Color();
    for (let i = 0; i < NS; i++) { const side = i % 4, u = ((i * 0.618) % 1); let x, y; if (side === 0) { x = RX - 2.35; y = 0.2 + u * 3.8; } else if (side === 1) { x = RX + 2.35; y = 0.2 + u * 3.8; } else if (side === 2) { x = RX - 2.3 + u * 4.6; y = 0.04; } else { x = RX - 2.3 + u * 4.6; y = 4.12; }
      SD.push({ x, y, ph: (i * 0.377) % 1, len: 0.8 + (i % 5) * 0.5, sp: 1 + (i % 3) * 0.4 }); cc.set([0xff3d9a, 0x3df5ff, 0xffe14f, 0xffffff][i % 4]).multiplyScalar(1.6); STR.setColorAt(i, cc); }
    tunnel.add(STR);
    const GATES = [['AFTER EFFECTS?', 0, VIO], ['BLENDER?', -9, ORG], ['CAPCUT?', -18, CYAN]].map(([s, z, c], i) => { const g = LED(s, 3.1, 1.15, c, { head: 'GATE / 0' + (i + 1), gain: 1.05 }); g.position.set(RX, 2.35, z);
      const SH = []; for (let k = 0; k < 30; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16 + (k % 3) * 0.08, 0.12 + (k % 2) * 0.08, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k % 3 ? 2.2 : 0.4), toneMapped: false })); m.visible = false; S.add(m);
        SH.push({ m, ox: ((k % 6) - 2.5) * 0.5, oy: (Math.floor(k / 6) - 2) * 0.22, vx: (((k * 37) % 19) / 9 - 1) * 3, vy: (((k * 53) % 17) / 8 - 1) * 2.5 + 0.8, vz: 3 + (k % 4) * 1.5, rx: k }); }
      return { g, z, SH, brk: null }; });
    // ===== STAGE (x = -40) =====
    const WX = -40; const stage = new THREE.Group(); S.add(stage);
    const sFloor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshPhysicalMaterial({ color: 0x1a0d30, roughness: 0.18, metalness: 0.5, clearcoat: 1 })); sFloor.rotation.x = -Math.PI / 2; sFloor.position.set(WX, 0, -1); stage.add(sFloor);
    const sBack = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), new THREE.MeshStandardMaterial({ color: 0x140a26, roughness: 0.8 })); sBack.position.set(WX, 5, -6); stage.add(sBack);
    const RINGS = []; [[3.4, 0xff3d9a], [2.7, 0x3df5ff], [2.0, 0xffe14f], [1.35, 0xff9a3d]].forEach(([r, c], i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 10, 120), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.5), toneMapped: false })); m.position.set(WX, 1.6, -5.9); stage.add(m); RINGS.push(m); });
    const dais = cyl(1.0, 1.1, 0.25, new THREE.MeshPhysicalMaterial({ color: 0x241338, roughness: 0.2, metalness: 0.4, clearcoat: 1 }), WX, 0.12, -1, 64, stage);
    const daisR = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.02, 8, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3d9a).multiplyScalar(2.4), toneMapped: false })); daisR.rotation.x = Math.PI / 2; daisR.position.set(WX, 0.25, -1); stage.add(daisR);
    const sl1 = new THREE.SpotLight(0xff7ac8, 30, 14, 0.5, 0.5, 1.5); sl1.position.set(WX - 3, 5, 2); sl1.target.position.set(WX, 1, -1); S.add(sl1, sl1.target);
    const sl2 = new THREE.SpotLight(0x7af0ff, 26, 14, 0.5, 0.5, 1.5); sl2.position.set(WX + 3, 4.5, 2); sl2.target.position.set(WX, 1, -1); S.add(sl2, sl2.target);
    const SKC = LED('SKILL.md', 1.5, 0.75, ORG, { head: '1 CLAUDE SKILL', gain: 1.05 });
    const asm = parts => parts.map((o, i) => ({ o, fp: o.position.clone(), fr: o.rotation.clone(), sp: new THREE.Vector3(((i * 37) % 11 - 5) * 0.4, ((i * 17) % 9 - 4) * 0.4 + 1.5, ((i * 29) % 7 - 3) * 0.4 + 0.8), sr: [i * 2.1, i * 1.7, i * 0.9] }));
    const mkG = () => { const G = new THREE.Group(); G.position.set(WX, 1.2, -1); S.add(G); return G; };
    const gloss = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 });
    const metal = (c, r = 0.25) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.9 });
    const reelGeo = (() => { const s = new THREE.Shape(); s.absarc(0, 0, 0.27, 0, Math.PI * 2, false); for (let k = 0; k < 6; k++) { const h = new THREE.Path(); const a = k * Math.PI / 3; h.absarc(Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0.06, 0, Math.PI * 2, true); s.holes.push(h); } const hc = new THREE.Path(); hc.absarc(0, 0, 0.035, 0, Math.PI * 2, true); s.holes.push(hc); const g = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2, curveSegments: 32 }); g.center(); return g; })();
    // camera
    const CAMG = mkG(), camP = [];
    camP.push(rbox(1.15, 0.62, 0.55, gloss(0xff5a7a), 0, 0, 0, 0.09, CAMG), rbox(1.17, 0.1, 0.57, metal(0x2a2236), 0, -0.26, 0, 0.03, CAMG));
    const camScr = LED('CAMERA', 0.72, 0.34, YEL, { head: '● REC / 35MM', gain: 1.1 }); CAMG.add(camScr); camScr.scale.setScalar(0.85); camScr.position.set(-0.1, 0.0, 0.3); camP.push(camScr);
    { const l1 = cyl(0.22, 0.27, 0.32, metal(0x1d1a26, 0.35), 0.62, 0.0, 0.08, 32, CAMG); l1.rotation.z = Math.PI / 2; const l2 = cyl(0.25, 0.25, 0.05, metal(0xffd27a, 0.2), 0.8, 0.0, 0.08, 32, CAMG); l2.rotation.z = Math.PI / 2;
      const gl = cyl(0.19, 0.19, 0.03, new THREE.MeshPhysicalMaterial({ color: 0x1a3a8a, roughness: 0.02, metalness: 0.3, clearcoat: 1, iridescence: 1 }), 0.83, 0.0, 0.08, 32, CAMG); gl.rotation.z = Math.PI / 2; camP.push(l1, l2, gl);
      [-0.26, 0.3].forEach((x, i) => { const r = new THREE.Mesh(reelGeo, metal(0xffc94a, 0.3)); r.position.set(x, 0.66, 0); r.castShadow = true; CAMG.add(r); camP.push(r); r.userData.spin = 1; });
      const arm = rbox(0.08, 0.3, 0.08, metal(0x2a2236), 0.02, 0.4, 0, 0.02, CAMG); camP.push(arm);
      const rec = sph(0.035, new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a3d).multiplyScalar(3), toneMapped: false }), -0.45, 0.22, 0.29, CAMG); camP.push(rec); }
    const CAMA = asm(camP);
    // lights
    const LIGG = mkG(), ligP = [rbox(2.0, 0.07, 0.07, metal(0x2a2236), 0, 0.62, 0, 0.03, LIGG)]; const LAMPS = [];
    [-0.7, 0, 0.7].forEach((x, i) => { const hd = cyl(0.2, 0.26, 0.4, gloss([0xff3d9a, 0x3df5ff, 0xffe14f][i]), x, 0.32, 0.05, 32, LIGG); hd.rotation.x = Math.PI / 2 - 0.4; const rg = cyl(0.27, 0.27, 0.05, metal(0x1d1a26), x, 0.25, 0.25, 32, LIGG); rg.rotation.x = Math.PI / 2 - 0.4;
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), new THREE.MeshBasicMaterial({ color: 0x221a12, toneMapped: false })); lens.position.set(x, 0.24, 0.28); lens.rotation.x = -0.4; LIGG.add(lens);
      const beam = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.6, 32, 1, true), new THREE.MeshBasicMaterial({ color: [0xff8fc8, 0x8ff6ff, 0xfff08f][i], transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(x, -0.75, 0.75); beam.rotation.x = -0.4; LIGG.add(beam);
      LAMPS.push({ lens, beam }); ligP.push(hd, rg); });
    const ligScr = LED('LIGHTS', 0.9, 0.34, CYAN, { head: 'RIG / 3 × PAR', gain: 1.1 }); LIGG.add(ligScr); ligScr.position.set(0, 0.95, 0); ligP.push(ligScr);
    const LIGA = asm(ligP);
    // sound
    const SNDG = mkG(), sndP = [rbox(1.5, 0.82, 0.45, gloss(0x3df5ff), 0, 0, 0, 0.1, SNDG), rbox(1.2, 0.07, 0.07, metal(0xd9d9e6), 0, 0.5, 0, 0.03, SNDG)]; const CONES = [];
    [-0.44, 0.44].forEach(x => { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 10, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3d9a).multiplyScalar(2.4), toneMapped: false })); ring.position.set(x, -0.02, 0.24); SNDG.add(ring);
      const cone = cyl(0.25, 0.12, 0.08, metal(0x1d1a26, 0.5), x, -0.02, 0.22, 32, SNDG); cone.rotation.x = Math.PI / 2; const dome = sph(0.08, metal(0xffd27a, 0.2), x, -0.02, 0.27, SNDG); sndP.push(ring, cone, dome); CONES.push(cone, dome, ring); });
    const sndScr = LED('SOUND', 0.52, 0.3, PINK, { head: 'BASS ▮▮▮', gain: 1.1 }); SNDG.add(sndScr); sndScr.scale.setScalar(0.8); sndScr.position.set(0, -0.02, 0.24); sndP.push(sndScr);
    const EQ = []; for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color([0xff3d9a, 0x3df5ff, 0xffe14f][i % 3]).multiplyScalar(2.2), toneMapped: false })); const side = i < 5 ? -1 : 1; b.position.set(side * (0.95 + (i % 5) * 0.15), -0.35, 0.1); SNDG.add(b); EQ.push(b); sndP.push(b); }
    const SNDA = asm(sndP);
    const placeAsm = (A, G, t, ta, te) => { const kin = eo(pr(t, ta - 0.5, ta)), kout = ei(pr(t, te, te + 0.28)); G.visible = t > ta - 0.55 && t < te + 0.28; if (!G.visible) return;
      A.forEach(p => { p.o.position.lerpVectors(p.sp, p.fp, kin); p.o.rotation.set(p.fr.x + p.sr[0] * (1 - kin), p.fr.y + p.sr[1] * (1 - kin), p.fr.z + p.sr[2] * (1 - kin) + (p.o.userData.spin ? t * 3 : 0)); });
      G.position.set(WX - kout * 3.5, 1.2 + kout * 1.0 + 0.05 * Math.sin(t * 2.2), -1); G.rotation.set(0.05 * Math.sin(t * 1.3), -0.4 + 0.3 * Math.sin((t - ta) * 0.9) + kout * 1.5, 0); G.scale.setScalar(1 - 0.6 * kout); };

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

      const TW = tw, cp = K.cam.position; hud.visible = false;
      sky.position.copy(cp); sun.position.set(cp.x + 3, cp.y + 3.2, cp.z - 70); sun.lookAt(cp);
      CLOUDS.forEach(c => { c.m.position.set(c.x + ((t * c.sp) % 6), c.y, c.z); });
      FLO.forEach(f => { f.m.position.set(f.x + 0.06 * Math.sin(t * f.sp + f.ph), f.y + 0.1 * Math.sin(t * f.sp * 1.3 + f.ph), f.z); f.m.rotation.set(t * 0.5 * f.sp + f.ph, t * 0.7 * f.sp, 0.3); });
      rimR.material.color.setRGB(2.4, 0.5 + 0.3 * Math.sin(t * 3), 1.5);
      // hook signs fly in on each word, float, get blasted on NOPE
      const tn = TW.nope;
      HOOK.forEach(k => { const g = k.g; g.visible = t > k.t0 - 0.05 && t < tn + 0.9; if (!g.visible) return;
        const d = pr(t, k.t0, k.t0 + 0.42), e = eb(d), q = 1 - e;
        let x = k.x + k.from[0] * q, y = k.y + k.from[1] * q + 0.03 * Math.sin(t * 1.7 + k.i), z = k.z + k.from[2] * q;
        let rx = q * 1.6 * (k.i % 2 ? 1 : -1) + 0.04 * Math.sin(t + k.i), ry = q * 2.4 * (k.i % 2 ? -1 : 1) + (k.x > 0.1 ? -0.22 : k.x < -0.1 ? 0.22 : 0), rz = q * 0.8 + 0.05 * Math.sin(t * 1.2 + k.i);
        if (t > tn) { const s = t - tn; x += (k.x >= 0 ? 1 : -1) * (3.5 * s); y += (k.i === 4 ? 6 : 2.5) * s - 4 * s * s; z -= 1.5 * s; rz += (k.x >= 0 ? -1 : 1) * s * 6; rx += s * 4; }
        g.position.set(x, y, z); g.rotation.set(rx, ry, rz); const flick = k.i === 4 ? 1.0 + 0.18 * Math.sin(t * 9) : 0.95; g.userData.fm.color.setScalar(t < k.t0 + 0.08 ? 2 : flick); });
      // NOPE slam + sparks + shake
      { const t0 = tn - 0.16; NOPE.visible = t > t0 && t < C.skill; if (NOPE.visible) { const d = pr(t, t0, t0 + 0.16), land = t - t0 - 0.16; const sq = land > 0 ? 1 - 0.15 * Math.exp(-land * 9) * Math.cos(land * 28) : 1;
          NOPE.position.set(0.25, 2.35 + (1 - ei(d)) * 2.8, -0.75); NOPE.rotation.set(-0.08, -0.15, -0.1 + (1 - d) * 0.6); NOPE.scale.set(2 - sq, sq, 1); NOPE.userData.fm.color.setScalar(land > 0 && land < 0.08 ? 2.5 : 1.1 + 0.12 * Math.sin(t * 20)); }
        SPARK.forEach(s => { const q = t - t0 - 0.16; s.m.visible = q > 0 && q < 0.8 && t < C.skill; if (s.m.visible) { s.m.position.set(0.32 + s.v[0] * q, 2.0 + s.v[1] * q - 5 * q * q, -0.3 + s.v[2] * q); s.m.scale.setScalar(1 - q / 0.8); } });
        if (t > t0 + 0.16 && t < t0 + 0.9) { const q = t - t0 - 0.16, a = 0.05 * Math.exp(-q * 7); cp.x += a * Math.sin(q * 70); cp.y += a * Math.cos(q * 55); } }
      // tunnel
      const inRun = cp.x > 30; tunnel.visible = inRun || t < C.tools + 0.1; GATES.forEach(G => G.g.visible = inRun);
      if (inRun) { SD.forEach((s, i) => { const zz = 8 - ((t * 0.9 * s.sp + s.ph) % 1) * 40; dummy.position.set(s.x, s.y, zz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, s.len); dummy.updateMatrix(); STR.setMatrixAt(i, dummy.matrix); }); STR.instanceMatrix.needsUpdate = true;
        FRM.forEach((m, i) => m.color.setScalar(1).multiply(new THREE.Color(i % 2 ? 0x3df5ff : 0xff3d9a)).multiplyScalar(0.7 + 0.9 * Math.max(0, Math.sin(t * 8 - i * 0.6)))); }
      if (!window.__lin) { window.__lin = 1; shots.forEach(s => { if (s.from.pos[0] > 30) s.ease = k => k; }); }
      GATES.forEach(G => { const broken = inRun && cp.z < G.z + 1.2; if (broken && G.brk == null) G.brk = t; if (!broken) G.brk = null; const q = G.brk != null ? t - G.brk : -1;
        G.g.visible = inRun && q < 0; G.g.position.y = 2.35 + 0.04 * Math.sin(t * 3); G.g.rotation.z = 0.03 * Math.sin(t * 2 + G.z);
        G.SH.forEach(s => { s.m.visible = q >= 0 && q < 1.0; if (s.m.visible) { s.m.position.set(RX + s.ox + s.vx * q, 2.35 + s.oy + s.vy * q - 3 * q * q, G.z + s.vz * q); s.m.rotation.set(s.rx + q * 7, q * 5, q * 6); } }); });
      // stage
      const onStage = cp.x < -30; stage.visible = onStage; [CAMG, LIGG, SNDG, SKC].forEach(g => { if (!onStage) g.visible = false; });
      if (onStage) { const ts = C.skill, tc = TW.cam, tl2 = TW.lig, tsn = TW.snd, tend = C.cta + 0.3;
        RINGS.forEach((r, i) => { r.scale.setScalar(1 + 0.04 * Math.sin(t * 4 - i)); r.rotation.z = t * (i % 2 ? 0.3 : -0.3); });
        SKC.visible = t > ts - 0.05 && t < tc - 0.1; if (SKC.visible) { const d = eb(pr(t, ts, ts + 0.45)), o = ei(pr(t, tc - 0.4, tc - 0.12)); SKC.position.set(WX, 1.45 + (1 - d) * -1.5, -1 + o * 0.5); SKC.rotation.set(0.1 * (1 - d), (1 - d) * 4 + 0.2 * Math.sin(t * 1.4), 0); SKC.scale.setScalar(Math.max(0.001, d * (1 - o))); SKC.userData.fm.color.setScalar(1.05 + 0.15 * Math.sin(t * 10)); }
        placeAsm(CAMA, CAMG, t, tc, tl2 - 0.3); placeAsm(LIGA, LIGG, t, tl2, tsn - 0.3); placeAsm(SNDA, SNDG, t, tsn, tend);
        LAMPS.forEach((L, i) => { const on = pr(t, tl2 + i * 0.13, tl2 + i * 0.13 + 0.06); L.lens.material.color.setRGB(0.15 + 3.0 * on, 0.12 + 2.6 * on, 0.1 + 2.0 * on); L.beam.material.opacity = 0.1 * on; });
        const beat = Math.pow(Math.max(0, Math.sin((t - tsn) * 13)), 2); CONES.forEach(c => c.scale.setScalar(1 + 0.12 * beat));
        EQ.forEach((b, i) => { b.scale.y = 1 + 4 * Math.abs(Math.sin(t * (7 + i) + i)) * pr(t, tsn, tsn + 0.3); b.position.y = -0.35 + 0.05 * b.scale.y; }); }
      // CTA marquee + follow
      { const tc0 = C.cta; MQ.visible = t > tc0 && t < C.follow + 0.9; if (MQ.visible) { const d = eb(pr(t, tc0, tc0 + 0.45)), fq = Math.max(0, t - C.follow);
          MQ.position.set(0.05, 2.5 + (1 - d) * 2.5 - 6 * fq * fq, -1.55); MQ.rotation.set(0.05 * (1 - d), 0.0, 0.02 * Math.sin(t * 1.5) + fq * 1.5);
          BULBS.forEach((b, i) => { const on = ((i + Math.floor(t * 12)) % 3 === 0); b.material.color.setRGB(on ? 2 : 0.5, on ? 1.5 : 0.35, on ? 0.6 : 0.15); });
          COMM.userData.fm.color.setScalar(1.0 + 0.15 * (Math.sin(t * 6) > 0 ? 1 : 0));
          CODEL.forEach((g, i) => { const lit = pr(t, TW.ccode + i * 0.14, TW.ccode + i * 0.14 + 0.06); g.userData.fm.color.setScalar(0.3 + 0.8 * lit + (lit > 0 && lit < 1 ? 1.0 : 0)); g.position.z = 0.02 + 0.06 * lit * Math.max(0, Math.sin((t - TW.ccode - i * 0.14) * 8)) * Math.exp(-(t - TW.ccode) * 2); }); }
        FOL.visible = t > C.follow; if (FOL.visible) { const d = eb(pr(t, C.follow + 0.1, C.follow + 0.5)); const pressT = C.follow + 0.9; FOL.position.set(0.05, 2.55 + (1 - d) * 1.5, -1.3); FOL.rotation.set(0, 0.15 * Math.sin(t * 1.2), 0);
          const pz = t > pressT && t < pressT + 0.15 ? 0.85 : 1; FOL.scale.set(d * pz, d * pz, 1); if (t > pressT && folState === 0) { setLED(FOL, 'FOLLOWING ✓', CYAN); folState = 1; } if (t <= pressT && folState === 1) { setLED(FOL, 'FOLLOW', PINK); folState = 0; } FOL.userData.fm.color.setScalar(1.0); } }
      // focus: Maddie in the sky, objects elsewhere
      const fp = onStage ? new THREE.Vector3(WX, 1.2, -1) : inRun ? null : new THREE.Vector3(-0.2, 1.5, -1.1);
      BOK.uniforms.focus.value = fp ? cp.distanceTo(fp) : 7; BOK.uniforms.aperture.value = inRun ? 0.0012 : 0.0022;
      // Maddie acting
      const LEAN = { hook: 0.12, tools: 0.04, nope: -0.06, skill: 0.08, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.05;
      let lx = 0.03 + 0.04 * Math.sin(t * 1.7), ly = 0.04 + 0.02 * Math.sin(t * 2.3);
      if (t > tn - 0.1 && t < tn + 0.9) lx += 0.32 * Math.sin((t - tn) * 16) * Math.exp(-(t - tn) * 2.5);
      if (cur.id === 'hook' && t > TW.code - 0.3) ly += 0.14;
      M.update(t, { talk: mT * 0.95, face: cur.id === 'nope' ? 'smile' : (mT > 0.05 ? 'neutral' : 'smile'), look: [lx, ly], type: 0, lean: LEAN + 0.03 * Math.sin(t * 1.3) });

    };
    // ================= CAMERA =================
    const P = (pos, look, fov) => ({ pos, look, fov });
    const MHL = [-0.2, 1.42, -0.94], RHL = [0.4, RY + 0.26, -0.8];
    const sh = {
      mad: [P([0.42, 1.46, 1.55], [-0.28, 1.4, -0.94], 32), P([0.38, 1.45, 1.35], [-0.28, 1.4, -0.94], 32)],
      two: [P([0.45, 1.45, 2.1], [-0.05, 1.2, -0.9], 40), P([0.4, 1.42, 1.85], [-0.05, 1.2, -0.9], 40)],
      robo: [P([-0.05, RY + 0.36, 0.75], RHL, 32), P([-0.02, RY + 0.35, 0.6], RHL, 32)],
      cta: [P([0.5, 1.5, 2.6], [-0.05, 1.25, -0.9], 42), P([0.45, 1.48, 2.3], [-0.05, 1.25, -0.9], 42)],

      hook: [P([0.35, 1.45, 3.9], [-0.08, 2.15, -1.2], 40), P([-0.12, 1.6, 3.1], [-0.1, 2.12, -1.2], 38)],
      nope: [P([0.15, 1.6, 2.9], [0.15, 2.0, -0.9], 40), P([0.2, 1.62, 2.65], [0.15, 2.0, -0.9], 40)],
      cta: [P([0.3, 1.5, 3.9], [-0.05, 2.15, -1.3], 40), P([-0.05, 1.58, 3.35], [-0.05, 2.15, -1.3], 39)],
      g1: [P([40.3, 1.2, 12.5], [40, 2.1, -6], 56), P([40.0, 1.35, -1.0], [40, 2.0, -14], 56)],
      g2: [P([40.0, 1.35, -1.0], [40, 2.0, -14], 56), P([39.7, 1.4, -10.0], [40, 2.0, -23], 56)],
      g3: [P([39.7, 1.4, -10.0], [40, 2.0, -23], 56), P([40.2, 1.3, -19.0], [40, 1.9, -32], 56)],
      ws: [P([-41.2, 1.35, 3.4], [-40, 1.25, -1], 40), P([-39.2, 1.45, 3.0], [-40, 1.25, -1], 40)],

    };
    const PLAN = [[0, 'hook'], [C.tools, 'g1'], [tw.bl - 0.35, 'g2'], [tw.cc - 0.35, 'g3'], [C.nope, 'nope'], [C.skill, 'ws'], [C.cta, 'cta']];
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
      // no 2D HUD in this reel: everything is 3D
    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.tools];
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
    ['this', 'whole', 'reel', 'is', 'code'].forEach((k, i) => sfx.push([i === 4 ? 'bass' : 'whoosh', T_[k] + 0.12, i === 4 ? 0.6 : 0.22], [i === 4 ? 'thud' : 'tick', T_[k] + 0.3, 0.5]));
    sfx.push(['whoosh', C.tools, 0.45], ['riser', C.tools + 0.2, 0.22]);
    [T_.bl - 0.35, T_.cc - 0.35, C.nope].forEach(x => sfx.push(['scratch', x + 0.05, 0.3], ['zap', x, 0.2]));
    sfx.push(['bass', T_.nope + 0.02, 0.9], ['thud', T_.nope + 0.02, 0.8], ['buzz', T_.nope + 0.05, 0.2]);
    sfx.push(['whoosh', C.skill, 0.35], ['chime', C.skill + 0.3, 0.25]);
    sfx.push(['whoosh', T_.cam - 0.5, 0.3], ['kaching', T_.cam, 0.25]);
    sfx.push(['beep', T_.lig, 0.3], ['beep', T_.lig + 0.13, 0.3], ['beep', T_.lig + 0.26, 0.3]);
    sfx.push(['bass', T_.snd, 0.6], ['boing', T_.snd + 0.05, 0.2]);
    sfx.push(['whoosh', C.cta, 0.3], ['thud', C.cta + 0.45, 0.4]); [0, 1, 2, 3].forEach(i => sfx.push(['ding', T_.ccode + i * 0.14, 0.2]));
    sfx.push(['chime', T_.files, 0.25], ['whoosh', C.follow, 0.25], ['pop', C.follow + 0.9, 0.5], ['ding', C.follow + 0.95, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
