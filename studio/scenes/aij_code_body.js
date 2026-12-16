/* @maddiee.makess — Maddie solo: 'This whole reel is code' — Keyboard World theme (3D keycaps), runway gate cutaway, workshop cutaway (camera/lights/sound), CODE keycap wall. */
window.SCENE = {
  setup: { width: 1080, height: 1920, bg: 0x0d1016, fog: [12, 45], fov: 36, bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 } },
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

    const rng = K.rng(745);
    const C = {}; window.SCENE.lines.forEach(l => C[l.id] = B(l.id) - 0.1);
    const RY = 0.82; const dummy = new THREE.Object3D();
    // ================= HOME SET =================

    const WT = Object.assign({}, {"this": ["hook", 0.0], "whole": ["hook", 0.229], "reel": ["hook", 0.61], "is": ["hook", 1.029], "code": ["hook", 1.806], "ae": ["tools", 0.686], "bl": ["tools", 2.152], "cc": ["tools", 3.19], "nope": ["nope", 0.057], "one": ["skill", 0.095], "cam": ["skill", 2.352], "lig": ["skill", 3.352], "snd": ["skill", 4.105], "ccode": ["cta", 0.724], "files": ["cta", 2.333]});
    const lt = (id, f) => B(id) + (E(id) - B(id)) * f;
    const W_ = (k, id, f) => (WT[k] != null ? B(WT[k][0]) + WT[k][1] : lt(id, f));
    const tw = { this: W_('this', 'hook', 0.0), whole: W_('whole', 'hook', 0.2), reel: W_('reel', 'hook', 0.42), is: W_('is', 'hook', 0.7), code: W_('code', 'hook', 0.82),
      ae: W_('ae', 'tools', 0.38), bl: W_('bl', 'tools', 0.66), cc: W_('cc', 'tools', 0.86), nope: W_('nope', 'nope', 0.0),
      one: W_('one', 'skill', 0.0), cam: W_('cam', 'skill', 0.6), lig: W_('lig', 'skill', 0.76), snd: W_('snd', 'skill', 0.9),
      ccode: W_('ccode', 'cta', 0.22), files: W_('files', 'cta', 0.85) };
    window.__TW = tw;
    // ---------- keycap factory ----------
    const KF = '"Archivo Black", "Anton", "DejaVu Sans"';
    const kTex = (s, bg, fg, w, hh, sub) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; const x = c.getContext('2d');
      const e = document.createElement('canvas'); e.width = w; e.height = hh; const ex = e.getContext('2d'); ex.fillStyle = bg; ex.fillRect(0, 0, w, hh);
      x.fillStyle = bg; x.fillRect(0, 0, w, hh); const g = x.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); x.fillStyle = g; x.fillRect(0, 0, w, hh);
      let fs = hh * (sub ? 0.5 : 0.62); const setF = () => { x.font = ex.font = `${fs}px ${KF}`; }; setF(); while (x.measureText(s).width > w * 0.84) { fs *= 0.94; setF(); }
      [x, ex].forEach(z => { z.textAlign = 'center'; z.textBaseline = 'middle'; z.fillStyle = z === ex ? '#000000' : fg; z.fillText(s, w / 2, hh / 2 + (sub ? -hh * 0.06 : fs * 0.02)); });
      if (sub) { x.font = `${hh * 0.13}px ${KF}`; x.fillStyle = 'rgba(255,255,255,0.55)'; x.textAlign = 'left'; x.fillText(sub, w * 0.08, hh * 0.86); }
      const mk = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }; return [mk(c), mk(e)]; };
    const PAL = { cream: [0xf1e6d2, '#f1e6d2', '#2b2622'], orange: [0xff7a1a, '#ff7a1a', '#1d0f05'], teal: [0x1fb8a8, '#1fb8a8', '#04201d'], ink: [0x23252d, '#23252d', '#f1e6d2'], red: [0xe8323c, '#e8323c', '#ffffff'], navy: [0x1b2440, '#1b2440', '#7ff3e6'] };
    const KC = (s, w, hh, pal, o = {}) => { const [hex, bg, fg0] = PAL[pal]; const fg = o.fg || fg0; const G = new THREE.Group(); S.add(G);
      const dark = new THREE.Color(hex).multiplyScalar(0.55);
      rbox(w, hh, 0.2, new THREE.MeshPhysicalMaterial({ color: dark, roughness: 0.45, clearcoat: 0.6 }), 0, 0, 0, Math.min(w, hh) * 0.16, G);
      rbox(w * 0.86, hh * 0.84, 0.1, new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 }), 0, 0.01, 0.09, Math.min(w, hh) * 0.12, G);
      const [map, em] = kTex(s, bg, fg, 512, Math.round(512 * hh / w), o.sub);
      const fm = new THREE.MeshStandardMaterial({ map, roughness: 0.35, emissive: 0xffffff, emissiveMap: em, emissiveIntensity: o.glow || 0 });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, hh * 0.78), fm); face.position.set(0, 0.01, 0.142); G.add(face);
      G.userData = { fm, w, hh }; return G; };
    // ---------- studio (dark slate, orange + teal neon) ----------
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ color: 0x0f1218, roughness: 0.3, metalness: 0.25 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), new THREE.MeshStandardMaterial({ color: 0x141a24, roughness: 0.85 })); back.position.set(0, 2.5, -2.3); back.receiveShadow = true; S.add(back);
    // pegboard dots on the back wall
    { const dg = new THREE.CircleGeometry(0.018, 8), dm = new THREE.MeshBasicMaterial({ color: 0x0a0d13 }); const inst = new THREE.InstancedMesh(dg, dm, 600); let n = 0; for (let i = 0; i < 30; i++) for (let j = 0; j < 20; j++) { dummy.position.set(-3 + i * 0.2, 0.3 + j * 0.2, -2.29); dummy.updateMatrix(); inst.setMatrixAt(n++, dummy.matrix); } S.add(inst); }
    const neonO = new THREE.MeshBasicMaterial({ color: 0xff8a2a, toneMapped: false }), neonT = new THREE.MeshBasicMaterial({ color: 0x2ee6d6, toneMapped: false });
    [[-1.7, 3.15, neonO], [1.6, 3.0, neonT]].forEach(([x, y, m]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.03, 0.03), m); n.position.set(x, y, -2.25); S.add(n); });
    [[-2.5, neonT], [2.5, neonO]].forEach(([x, m]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.4, 0.03), m); n.position.set(x, 1.9, -2.25); S.add(n); });
    const ol = new THREE.PointLight(0xff8a2a, 1.8, 4.5, 1.6); ol.position.set(-1.6, 2.7, -1.6); S.add(ol);
    const tl = new THREE.PointLight(0x2ee6d6, 1.5, 4.5, 1.6); tl.position.set(1.5, 2.5, -1.6); S.add(tl);
    // falling mini keycaps behind Maddie (ambient)
    const MINI = []; const SYM = ['{', '}', '<', '>', ';', '/', '=', '(', ')', '[', ']', 'fn', 'if', '&&', '#', '01', '=>', '*', 'Ctrl', 'Alt', 'Tab', '⌘', '$', '%'];
    for (let i = 0; i < 22; i++) { const pal = ['cream', 'orange', 'teal', 'ink', 'navy'][i % 5]; const s = 0.17 + (i % 3) * 0.05; const k = KC(SYM[i % SYM.length], s, s, pal); k.scale.setScalar(1);
      MINI.push({ k, x: -1.9 + (i * 0.183) % 3.8 + 0.1 * Math.sin(i), z: -1.75 - (i % 4) * 0.12, ph: (i * 0.618) % 1, sp: 0.16 + (i % 5) * 0.03, r: [i * 0.7, i * 1.3] }); }
    // stool
    cyl(0.22, 0.22, 0.06, SM(0x2a2c34, 0.4), -0.2, 0.48, -0.95, 24); cyl(0.03, 0.03, 0.46, SM(0x55585f, 0.3, { metalness: 0.7 }), -0.2, 0.23, -0.95, 10);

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

    const hemi = new THREE.HemisphereLight(0xcfe0ff, 0x2a2030, 0.55); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e0, 1.1); key.position.set(1.8, 2.8, 2.0); key.target.position.set(0, 0.9, -0.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3.5; key.shadow.camera.bottom = -3; S.add(key); S.add(key.target);
    const front = new THREE.DirectionalLight(0xf2f6ff, 0.55); front.position.set(0.4, 1.6, 3); front.target.position.set(0, 1.4, -0.8); S.add(front); S.add(front.target);

    // ================= EXPLAINER WORLD =================

    // Maddie solo: hide the hover-bot
    S.children.filter(o => o.isGroup && Math.abs(o.position.x - 0.4) < 1e-3 && Math.abs(o.rotation.y + 0.6) < 1e-3).forEach(o => o.visible = false);
    // ===== HOOK words on big keycaps (behind Maddie) =====
    const HOOK = [['THIS', 'cream', -0.62, 2.95, 0.78, tw.this], ['WHOLE', 'teal', 0.28, 2.98, 0.95, tw.whole], ['REEL', 'ink', -0.6, 2.47, 0.82, tw.reel], ['IS', 'cream', 0.15, 2.44, 0.5, tw.is], ['CODE', 'orange', 0.02, 2.06, 1.25, tw.code]]
      .map(([s, p, x, y, w, t0], i) => { const hh = s === 'CODE' ? 0.5 : 0.42; const g = KC(s, w, hh, p, { sub: ['01', '02', '03', '04', '05'][i] }); return { g, x, y, z: -1.45 + (i % 2) * 0.05, t0: t0 - 0.12, i }; });
    // ===== NOPE: giant red ESC key =====
    const ESC = KC('NOPE', 0.95, 0.72, 'red', { sub: 'ESC' }); ESC.scale.setScalar(1.0);
    // ===== CTA: COMMENT bar + C O D E keys =====
    const CBAR = KC('COMMENT', 1.5, 0.36, 'ink', { fg: '#ff8a2a' });
    const CODEK = [['C', 'cream', -0.33, 2.52], ['O', 'orange', 0.33, 2.52], ['D', 'teal', -0.33, 1.94], ['E', 'cream', 0.33, 1.94]].map(([s, p, x, y], i) => ({ g: KC(s, 0.56, 0.52, p), x, y, i }));
    // ===== RUNWAY world (cutaway, x = 40) =====
    const RX = 40;
    { const geo = new RB(0.42, 0.12, 0.42, 2, 0.05); const mat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.1 });
      const cols = 9, rows = 80; const inst = new THREE.InstancedMesh(geo, mat, cols * rows); let n = 0; const cc = new THREE.Color();
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { dummy.position.set(RX - 2.0 + c * 0.5, 0, 8 - r * 0.5); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); inst.setMatrixAt(n, dummy.matrix);
        const lane = c === 0 || c === cols - 1; cc.setHex(lane ? 0x1a1d26 : ((r + c) % 7 === 0 ? 0xff7a1a : (r + c) % 5 === 0 ? 0x1fb8a8 : 0x2a2d38)); inst.setColorAt(n++, cc); }
      S.add(inst); }
    const RUNL = [];
    [-2.35, 2.35].forEach((dx, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 44), i ? neonT : neonO); m.position.set(RX + dx, 0.1, -14); S.add(m); });
    // speed streaks
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 1.6), i % 2 ? neonT : neonO); S.add(m); RUNL.push({ m, x: RX - 2.2 + (i * 0.37) % 4.4, y: 0.15 + (i % 5) * 0.35 + (i % 2) * 1.8, ph: (i * 0.618) % 1 }); }
    const rp1 = new THREE.PointLight(0xff8a2a, 3, 12, 1.4); rp1.position.set(RX - 1.5, 2.5, -4); S.add(rp1);
    const rp2 = new THREE.PointLight(0x2ee6d6, 3, 12, 1.4); rp2.position.set(RX + 1.5, 2.5, -12); S.add(rp2);
    const rp3 = new THREE.PointLight(0xff8a2a, 3, 12, 1.4); rp3.position.set(RX, 2.5, -20); S.add(rp3);
    const GATES = [['AFTER EFFECTS?', 0, 'navy'], ['BLENDER?', -8, 'orange'], ['CAPCUT?', -16, 'teal']].map(([s, z, p], i) => {
      const fr = new THREE.Group(); S.add(fr); const pm = SM(0x1b1e27, 0.5, { metalness: 0.4 });
      rbox(0.3, 3.2, 0.3, pm, RX - 2.4, 1.6, z, 0.05, fr); rbox(0.3, 3.2, 0.3, pm, RX + 2.4, 1.6, z, 0.05, fr); rbox(5.1, 0.3, 0.3, pm, RX, 3.25, z, 0.05, fr);
      [[RX - 2.24, 1.6, 0.04, 3.0], [RX + 2.24, 1.6, 0.04, 3.0]].forEach(([x, y, w, hh]) => { const n = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.04), i % 2 ? neonT : neonO); n.position.set(x, y, z + 0.16); fr.add(n); });
      const lab = KC(s, 3.0, 0.8, p, { sub: 'GATE / 0' + (i + 1) }); lab.position.set(RX, 2.35, z + 0.05);
      const SH = []; for (let k = 0; k < 18; k++) { const m = rbox(0.28 + (k % 3) * 0.08, 0.22, 0.12, new THREE.MeshPhysicalMaterial({ color: PAL[p][0], roughness: 0.3, clearcoat: 1 }), RX, 2.35, z, 0.03); m.visible = false; SH.push({ m, vx: (((k * 37) % 19) / 9 - 1) * 2.6, vy: (((k * 53) % 17) / 8 - 1) * 2 + 1, vz: 2 + (k % 4), rx: k * 1.3, ox: ((k % 6) - 2.5) * 0.5, oy: (Math.floor(k / 6) - 1) * 0.25 }); }
      return { z, lab, SH, brk: null }; });
    // ===== WORKSHOP (cutaway, x = -40): 1 skill -> camera -> lights -> sound =====
    const WX = -40;
    { const g = new THREE.GridHelper(30, 60, 0xff8a2a, 0x1c2a33); g.position.set(WX, 0, -2); S.add(g); }
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({ color: 0x0e1218, roughness: 0.9 })); wb.position.set(WX, 4, -8); S.add(wb);
    const wl1 = new THREE.PointLight(0xff8a2a, 2.4, 9, 1.4); wl1.position.set(WX - 2, 3, 1); S.add(wl1);
    const wl2 = new THREE.PointLight(0x2ee6d6, 2.0, 9, 1.4); wl2.position.set(WX + 2.2, 2.2, 0.5); S.add(wl2);
    const ped = null && cyl(0.9, 1.0, 0.3, SM(0x1d2029, 0.35, { metalness: 0.5 }), WX, 0.15, -1, 40); const pedR = {};
    const SKILLK = KC('1 SKILL', 1.3, 0.62, 'orange', { sub: 'claude / skill.md' });
    const LBL = [['CAMERA', 'cream'], ['LIGHTS', 'teal'], ['SOUND', 'orange']].map(([s, p]) => KC(s, 1.3, 0.42, p));
    // part builder: each part has a final local pos; it assembles from scatter
    const asm = (parts) => parts.map((o, i) => ({ o, fp: o.position.clone(), fr: o.rotation.clone(), sp: new THREE.Vector3(((i * 37) % 11 - 5) * 0.35, ((i * 17) % 9 - 4) * 0.35 + 1.2, ((i * 29) % 7 - 3) * 0.3), sr: [i * 2.1, i * 1.7, i * 0.9] }));
    const mkGroup = () => { const G = new THREE.Group(); G.position.set(WX, 1.25, -1); S.add(G); return G; };
    const CAMG = mkGroup(), body = SM(0x23252d, 0.35, { metalness: 0.3 }), oran = new THREE.MeshPhysicalMaterial({ color: 0xff7a1a, roughness: 0.3, clearcoat: 1 }), cre = new THREE.MeshPhysicalMaterial({ color: 0xf1e6d2, roughness: 0.3, clearcoat: 1 });
    const camParts = [rbox(0.9, 0.55, 0.5, body, 0, 0, 0, 0.08, CAMG), rbox(0.92, 0.12, 0.52, oran, 0, 0.3, 0, 0.04, CAMG)];
    { const l1 = cyl(0.2, 0.24, 0.35, body, 0.62, 0, 0, 30, CAMG); l1.rotation.z = Math.PI / 2; const l2 = cyl(0.17, 0.17, 0.06, new THREE.MeshPhysicalMaterial({ color: 0x0a2a3a, roughness: 0.05, metalness: 0.6, clearcoat: 1 }), 0.81, 0, 0, 30, CAMG); l2.rotation.z = Math.PI / 2; camParts.push(l1, l2);
      [-0.22, 0.25].forEach(x => { const r = cyl(0.24, 0.24, 0.08, cre, x, 0.6, 0, 30, CAMG); r.rotation.x = Math.PI / 2; camParts.push(r); const hb = cyl(0.06, 0.06, 0.1, oran, x, 0.6, 0, 12, CAMG); hb.rotation.x = Math.PI / 2; camParts.push(hb); });
      const rec = sph(0.04, new THREE.MeshBasicMaterial({ color: 0xff3030, toneMapped: false }), -0.3, 0.1, 0.26, CAMG); camParts.push(rec); }
    const CAMA = asm(camParts);
    const LIGG = mkGroup(); const ligParts = [rbox(1.8, 0.08, 0.08, body, 0, 0.55, 0, 0.03, LIGG)]; const LAMPS = [];
    [-0.62, 0, 0.62].forEach((x, i) => { const hd = cyl(0.16, 0.22, 0.32, body, x, 0.3, 0.05, 24, LIGG); hd.rotation.x = Math.PI / 2 - 0.35; const ring = cyl(0.23, 0.23, 0.04, oran, x, 0.24, 0.22, 24, LIGG); ring.rotation.x = Math.PI / 2 - 0.35;
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.19, 24), new THREE.MeshBasicMaterial({ color: 0x332a20, toneMapped: false })); lens.position.set(x, 0.23, 0.25); lens.rotation.x = -0.35; LIGG.add(lens);
      const beam = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(x, -0.6, 0.6); beam.rotation.x = -0.35 + 0.0; LIGG.add(beam);
      LAMPS.push({ lens, beam }); ligParts.push(hd, ring); });
    const LIGA = asm(ligParts);
    const SNDG = mkGroup(); const sndParts = [rbox(0.8, 1.1, 0.5, body, 0, 0.1, 0, 0.08, SNDG)]; const CONES = [];
    [[0.32, 0.17], [-0.17, 0.27]].forEach(([y, r]) => { const c = cyl(r, r * 0.55, 0.12, cre, 0, y, 0.27, 30, SNDG); c.rotation.x = Math.PI / 2; const d = cyl(r * 0.35, r * 0.35, 0.05, oran, 0, y, 0.33, 20, SNDG); d.rotation.x = Math.PI / 2; sndParts.push(c, d); CONES.push(c, d); });
    const EQ = []; for (let i = 0; i < 8; i++) { const b = rbox(0.13, 0.13, 0.13, i % 2 ? new THREE.MeshPhysicalMaterial({ color: 0x1fb8a8, roughness: 0.3, clearcoat: 1 }) : oran, -0.95 + i * 0.27 - (i > 3 ? -0.55 : 0.55) * 0, -0.55, 0.35, 0.03, SNDG); EQ.push(b); }
    EQ.forEach((b, i) => { b.position.x = (i < 4 ? -0.62 - i * 0.0 : 0.62) + (i % 4) * 0 ; });
    EQ.forEach((b, i) => { const side = i < 4 ? -1 : 1; b.position.set(side * (0.62 + (i % 4) * 0.17), -0.5, 0.1); });
    const SNDA = asm(sndParts.concat(EQ));
    const placeAsm = (A, G, t, ta, te) => { const kin = eo(pr(t, ta - 0.55, ta)), kout = ei(pr(t, te, te + 0.3)); G.visible = t > ta - 0.6 && t < te + 0.3;
      if (!G.visible) return; A.forEach(p => { p.o.position.lerpVectors(p.sp, p.fp, kin); p.o.rotation.set(p.fr.x + p.sr[0] * (1 - kin), p.fr.y + p.sr[1] * (1 - kin), p.fr.z + p.sr[2] * (1 - kin)); });
      G.position.set(WX + kout * -3.5, 1.05 + kout * 0.8 + 0.04 * Math.sin(t * 2.2), -1); G.rotation.y = -0.35 + 0.25 * Math.sin((t - ta) * 0.9) + kout * 1.2; G.scale.setScalar(1 - 0.6 * kout); };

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

      const TW = tw;
      // --- mini keys fall slowly behind (studio only matters)
      MINI.forEach((m, i) => { const yy = 3.6 - ((t * m.sp + m.ph) % 1) * 3.4; m.k.position.set(m.x, yy, m.z); m.k.rotation.set(0.4 * Math.sin(t * 0.7 + m.r[0]), 0.5 * Math.sin(t * 0.5 + m.r[1]), 0.6 * Math.sin(t * 0.6 + i)); });
      // --- hook keycaps: drop in on each word, float, get knocked away on NOPE
      HOOK.forEach(k => { const g = k.g; const tn = TW.nope; if (t < k.t0) { g.visible = false; return; } g.visible = t < C.skill;
        const d = pr(t, k.t0, k.t0 + 0.38), e = eb(d); let x = k.x, y = k.y + (1 - e) * 2.4 + 0.025 * Math.sin(t * 1.8 + k.i), z = k.z; let rx = (1 - d) * 1.4 * (k.i % 2 ? 1 : -1), ry = 0.18 * Math.sin(t * 0.9 + k.i) * 0.4 + (k.x > 0 ? -0.12 : 0.12), rz = (1 - d) * 0.6 * (k.i % 2 ? -1 : 1) + 0.04 * Math.sin(t * 1.3 + k.i);
        const sq = 1 + 0.12 * Math.sin(Math.min(1, pr(t, k.t0 + 0.3, k.t0 + 0.55)) * Math.PI) ;
        if (t > tn) { const q = t - tn; x += (k.x >= 0 ? 1 : -1) * (1.2 * q + 0.2) * q * 2; y += 2.2 * q - 6 * q * q; rz += (k.x >= 0 ? -1 : 1) * q * 5; rx += q * 3; }
        g.position.set(x, y, z); g.rotation.set(rx, ry, rz); g.scale.set(sq, 2 - sq, 1);
        g.userData.fm.emissiveIntensity = k.i === 4 ? 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(t * 6)) : 0.0; });
      // --- ESC / NOPE slam
      { const t0 = TW.nope - 0.18; ESC.visible = t > t0 && t < C.skill; if (ESC.visible) { const d = pr(t, t0, t0 + 0.2); const y = 1.95 + (1 - ei(d)) * 3.0; const land = t - (t0 + 0.2); const sq = land > 0 ? 1 - 0.18 * Math.exp(-land * 10) * Math.cos(land * 30) : 1;
        ESC.position.set(0.32, y + 0.25, -0.5); ESC.rotation.set(-0.05, -0.18, -0.08 + (1 - d) * 0.5); ESC.scale.set(2 - sq, sq, 1); ESC.userData.fm.emissiveIntensity = 0.25; }
        if (t > t0 + 0.2 && t < t0 + 0.9) { const q = t - t0 - 0.2; const a = 0.045 * Math.exp(-q * 7); K.cam.position.x += a * Math.sin(q * 70); K.cam.position.y += a * Math.cos(q * 55); } }
      // --- runway streaks + gate shatter
      RUNL.forEach(r => { const zz = 6 - ((t * 0.9 + r.ph) % 1) * 30; r.m.position.set(r.x, r.y, zz); });
      if (!window.__lin) { window.__lin = 1; shots.forEach(s => { if (s.from.pos[0] > 30) s.ease = k => k; }); }
      GATES.forEach(G => { const cz = K.cam.position.z; const inRun = K.cam.position.x > 30; const broken = inRun && cz < G.z + 1.4 && t < C.nope + 0.2;
        if (broken && G.brk == null) G.brk = t; if (!broken && t < (G.brk || 1e9)) G.brk = null;
        const q = G.brk != null ? t - G.brk : -1; G.lab.visible = q < 0; G.lab.position.y = 2.35 + 0.03 * Math.sin(t * 3); G.lab.userData.fm.emissiveIntensity = 0.35;
        G.SH.forEach(s => { s.m.visible = q >= 0 && q < 1.2; if (s.m.visible) s.m.position.set(RX + s.ox + s.vx * q, 2.35 + s.oy + s.vy * q - 4 * q * q, G.z + s.vz * q); s.m.rotation.set(s.rx + q * 6, q * 4, q * 5); }); });
      // --- workshop
      { const ts = C.skill, tc = TW.cam, tl2 = TW.lig, tsn = TW.snd, tend = C.cta;
        SKILLK.visible = t > ts - 0.1 && t < tc - 0.1; if (SKILLK.visible) { const d = eb(pr(t, ts, ts + 0.45)), out = ei(pr(t, tc - 0.45, tc - 0.12)); SKILLK.position.set(WX, 1.4 + (1 - d) * -1.2 + 0.04 * Math.sin(t * 3), -1 + out * 0.3); SKILLK.rotation.set(0.1 * (1 - d), (1 - d) * 3 + 0.25 * Math.sin(t * 1.4), 0); SKILLK.scale.setScalar(Math.max(0.001, d * (1 - out))); SKILLK.userData.fm.emissiveIntensity = 0.4 + 0.3 * Math.sin(t * 8); }
        placeAsm(CAMA, CAMG, t, tc, tl2 - 0.32); placeAsm(LIGA, LIGG, t, tl2, tsn - 0.32); placeAsm(SNDA, SNDG, t, tsn, tend + 0.4);
        LAMPS.forEach((L, i) => { const on = pr(t, tl2 + i * 0.12, tl2 + i * 0.12 + 0.08); L.lens.material.color.setRGB(0.2 + 1.8 * on, 0.16 + 1.5 * on, 0.12 + 1.0 * on); L.beam.material.opacity = 0.16 * on; });
        const beat = Math.max(0, Math.sin((t - tsn) * 13)); CONES.forEach(c => c.scale.set(1 + 0.12 * beat, 1, 1 + 0.12 * beat));
        EQ.forEach((b, i) => { b.scale.y = 1 + 3 * Math.abs(Math.sin(t * (6 + i) + i)) * pr(t, tsn, tsn + 0.3); });
        LBL.forEach((L, i) => { const ta = [tc, tl2, tsn][i] - 0.08, te = [tl2, tsn, tend + 0.4][i] - 0.12; L.visible = t > ta && t < te + 0.3; if (!L.visible) return; const d = eb(pr(t, ta, ta + 0.3)), o = ei(pr(t, te, te + 0.25)); L.position.set(WX + o * 3, 2.02 + (1 - d) * 0.6, -0.6); L.rotation.set(-0.15 + (1 - d) * 1.5, 0, 0); L.scale.setScalar(Math.max(0.001, d)); L.userData.fm.emissiveIntensity = 0.3; });
        pedR.material = neonO; }
      // --- CTA wall
      { const tc0 = C.cta; CBAR.visible = t > tc0; if (CBAR.visible) { const d = eb(pr(t, tc0, tc0 + 0.4)); CBAR.position.set(0, 3.05 + (1 - d) * 2, -1.5); CBAR.rotation.set(0, 0, 0.03 * Math.sin(t * 2)); CBAR.userData.fm.emissiveIntensity = 0.5 + 0.3 * Math.sin(t * 5); }
        const fq = Math.max(0, t - C.follow); CBAR.position.y -= 6 * fq * fq; CODEK.forEach(k => { const t0 = tc0 + 0.08 + k.i * 0.07; k.g.visible = t > t0 && fq < 1.2; if (!k.g.visible) return; const d = eb(pr(t, t0, t0 + 0.42)); k.g.position.set(k.x + (k.x > 0 ? 1 : -1) * fq * 1.5, k.y + (1 - d) * 2.5 + 0.02 * Math.sin(t * 2 + k.i) + 1.5 * fq - 7 * fq * fq, -1.5); k.g.rotation.set((1 - d) * 1.2 + fq * 4, (k.x > 0 ? -0.1 : 0.1), fq * (k.x > 0 ? -3 : 3));
          const lit = pr(t, TW.ccode + k.i * 0.14, TW.ccode + k.i * 0.14 + 0.1); k.g.userData.fm.emissiveIntensity = lit * (0.45 + 0.15 * Math.sin(t * 7 + k.i)); }); }
      // --- Maddie acting
      const LEAN = { hook: 0.12, tools: 0.04, nope: -0.06, skill: 0.08, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.05;
      let lx = 0.03 + 0.03 * Math.sin(t * 1.7), ly = 0.03 + 0.02 * Math.sin(t * 2.3);
      if (t > TW.nope - 0.1 && t < TW.nope + 0.9) lx += 0.32 * Math.sin((t - TW.nope) * 16) * Math.exp(-(t - TW.nope) * 2.5);
      if (cur.id === 'hook' && t > TW.code - 0.3) ly += 0.12; // looks up at CODE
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

      hook: [P([0.05, 1.62, 3.55], [-0.12, 2.12, -1.1], 38), P([-0.05, 1.58, 3.15], [-0.15, 2.1, -1.1], 38)],
      nope: [P([0.25, 1.55, 3.0], [0.1, 1.95, -1.0], 38), P([0.2, 1.55, 2.8], [0.1, 1.95, -1.0], 38)],
      cta: [P([-0.05, 1.62, 3.5], [-0.1, 2.15, -1.2], 38), P([-0.02, 1.6, 3.2], [-0.1, 2.12, -1.2], 38)],
      fol: [P([0.35, 1.5, 2.7], [-0.2, 1.75, -0.95], 34), P([0.3, 1.5, 2.5], [-0.2, 1.75, -0.95], 34)],
      g1: [P([40, 1.5, 11.5], [40, 2.0, -6], 52), P([40, 1.45, -1.0], [40, 1.9, -14], 52)],
      g2: [P([40, 1.45, -1.0], [40, 1.9, -14], 52), P([40, 1.4, -9.0], [40, 1.85, -22], 52)],
      g3: [P([40, 1.4, -9.0], [40, 1.85, -22], 52), P([40, 1.35, -17.0], [40, 1.8, -30], 52)],
      ws: [P([-39.3, 1.65, 3.9], [-40, 1.05, -1], 40), P([-39.55, 1.6, 3.35], [-40, 1.05, -1], 40)],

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

      const W = '#ffffff', Y = '#ffd34a', ORG = '#ff8a2a', TEAL = '#2ee6d6', MUTE = '#9aa3b2', PANEL = 'rgba(14,17,24,0.94)';
      const win = (a, b, fade = 0.18) => (t < a || t >= b) ? 0 : fin(t, a, 0.22) * (1 - pr(t, b - fade, b));
      const panel = (x, y, w, hh, r = 30, stroke = 'rgba(255,138,42,0.6)') => { h.save(); h.shadowColor = 'rgba(0,0,0,0.6)'; h.shadowBlur = 40; rr(x, y, w, hh, r, PANEL); h.restore(); h.save(); h.lineWidth = 3; h.strokeStyle = stroke; h.beginPath(); h.roundRect(x, y, w, hh, r); h.stroke(); h.restore(); };
      const blurBar = (x, y, w, hh = 22, c = 'rgba(220,220,235,0.6)') => { h.save(); h.filter = 'blur(7px)'; rr(x, y, w, hh, 10, c); h.restore(); };
      // SKILL: blurred code window flashes before the camera assembles
      { const a = win(C.skill, tw.cam - 0.05, 0.15); if (a > 0) { h.save(); h.globalAlpha = a; h.translate(0, 330); scaleAt(540, 1120, pop(t, C.skill + 0.05, 0.35), () => { panel(150, 1000, 780, 300, 26, 'rgba(46,230,214,0.5)');
          ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(190 + i * 32, 1035, 10, 0, 7); h.fill(); }); ft('skill.md', 540, 1037, 26, MUTE, 700, 'center');
          const n = Math.floor(6 * pr(t, C.skill + 0.1, tw.cam - 0.2)); for (let i = 0; i < 6; i++) { if (i > n) break; ft(String(i + 1), 190, 1085 + i * 34, 22, MUTE, 700, 'center'); blurBar(225, 1074 + i * 34, 160 + ((i * 131) % 380), 18, i % 3 === 0 ? 'rgba(255,138,42,0.75)' : i % 3 === 1 ? 'rgba(46,230,214,0.7)' : 'rgba(230,230,240,0.6)'); } }); h.restore(); } }
      // CTA: DM chip
      if (t > tw.files - 0.2 && t < C.follow) chip('📩 or send this reel to my DMs', 540, 300, 42, PANEL, Y, win(tw.files - 0.2, C.follow), pop(t, tw.files - 0.2, 0.35), 800);
      // FOLLOW card
      if (t >= C.follow) { const a = fin(t, C.follow, 0.25); h.save(); h.globalAlpha = a; scaleAt(540, 470, pop(t, C.follow + 0.05, 0.4), () => { panel(150, 330, 780, 280, 36, 'rgba(255,255,255,0.25)');
          ft('maddiee.makess', 540, 400, 50, W, 900, 'center'); ft('reels made 100% in code', 540, 455, 30, MUTE, 700, 'center');
          const pressed = t > C.follow + 0.75; rr(300, 495, 480, 86, 24, pressed ? '#2a2d38' : ORG); ft(pressed ? 'Following ✓' : 'Follow', 540, 540, 44, pressed ? W : '#1d0f05', 900, 'center'); }); h.restore(); }

    };
    const vig = document.createElement('canvas'); vig.width = HW; vig.height = HH; { const x = vig.getContext('2d'), gr = x.createRadialGradient(HW / 2, HH * 0.5, HH * 0.3, HW / 2, HH * 0.5, HH * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,10,0.32)'); x.fillStyle = gr; x.fillRect(0, 0, HW, HH); }
    const cuts = [C.tools, C.nope, C.skill, C.cta, C.follow];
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
    ['this', 'whole', 'reel', 'is', 'code'].forEach((k, i) => sfx.push([i === 4 ? 'thud' : 'tick', T_[k] + 0.2, i === 4 ? 0.5 : 0.5], ['pop', T_[k] + 0.22, 0.25]));
    sfx.push(['whoosh', C.tools, 0.4], ['riser', C.tools + 0.2, 0.18]);
    [T_.bl - 0.35, T_.cc - 0.35, C.nope].forEach(x => sfx.push(['scratch', x + 0.05, 0.25], ['pop', x, 0.3]));
    sfx.push(['bass', T_.nope + 0.02, 0.8], ['thud', T_.nope + 0.02, 0.7]);
    sfx.push(['whoosh', C.skill, 0.35], ['zap', C.skill + 0.2, 0.2]);
    sfx.push(['tick', T_.cam - 0.3, 0.4], ['tick', T_.cam - 0.15, 0.4], ['kaching', T_.cam, 0.25]);
    sfx.push(['beep', T_.lig, 0.3], ['beep', T_.lig + 0.12, 0.3], ['beep', T_.lig + 0.24, 0.3]);
    sfx.push(['bass', T_.snd, 0.5], ['boing', T_.snd + 0.05, 0.2]);
    sfx.push(['whoosh', C.cta, 0.3]); [0, 1, 2, 3].forEach(i => sfx.push(['tick', C.cta + 0.25 + i * 0.07, 0.4], ['ding', T_.ccode + i * 0.14, 0.18]));
    sfx.push(['chime', T_.files, 0.3], ['whoosh', C.follow, 0.25], ['ding', C.follow + 0.75, 0.3]);

    return { duration: D, update, shots, sfx, watermark: false, endCard: false, capFont: 'Fredoka Light', capMarginV: 170, capSize: 66 };
  },
};
