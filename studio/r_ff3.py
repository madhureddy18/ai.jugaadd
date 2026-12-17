import sys, json, re; sys.path.insert(0,'/home/claude/why'); from gen import build
src=open('r_ff2.py').read()
ns={}; exec(src.split("SET=SET0+r'''")[0], ns)
SET0, WORLD0, LIGHTS = ns['SET0'], ns['WORLD0'], ns['LIGHTS']
B2=src.split('BEATS=r"""',1)[1].split('"""',1)[0]
HELP=B2.split("const T = tw;")[0]
def sec(name): # grab v2 section body by its header comment
    s=B2.split(name,1)[1]; return s.split('// ============',1)[0]
CTA=sec('8. CTA: comment -> DM arrives ============'); FOL=sec('9. FOLLOW ============')
WT=json.load(open('/tmp/ff3_wt.json'))
SET=SET0+r'''
    const WT = __WT__; const tw = {}; Object.keys(WT).forEach(k => tw[k] = B(WT[k][0]) + WT[k][1]); window.__TW = tw;
'''.replace('__WT__', json.dumps(WT))
WORLD=WORLD0
ACT=r'''
      CUBES.forEach((c, i) => { c.m.position.y = c.y + 0.06 * Math.sin(t * 1.1 + i); c.m.rotation.set(t * 0.4 + i, t * 0.6 + i * 0.5, 0); });
      const LEAN = { hook: 0.1, price: 0.1, how: 0.06, watch: 0.05, more: 0.08, any: 0.07, cta: 0.15, follow: 0.05 }[cur.id] ?? 0.06;
      M.update(t, { talk: mT * 0.95, face: mT > 0.05 ? 'neutral' : 'smile', look: [0.03 + 0.05 * Math.sin(t * 1.7), 0.08 + 0.03 * Math.sin(t * 2.3)], type: 0, lean: LEAN + 0.03 * Math.sin(t * 1.3) });
'''
SHOTS=re.search(r"SHOTS=r'''(.*?)'''", src, re.S).group(1)
PLAN="[0, 'solo'], [C.price, 'solo2'], [C.how, 'solo'], [C.watch, 'solo2'], [C.more, 'solo'], [C.any, 'solo2'], [C.cta, 'solo'], [C.follow, 'solo2']"
BEATS=HELP+r"""
      const T = tw; const CY = '#3df5ff';
      const chip = (s, cx, cy, col, t0, a = 1, size = 34) => { if (t < t0) return; const k = pop(t, t0, 0.35); h.save(); h.globalAlpha *= a * Math.min(1, (t - t0) * 6); h.translate(cx, cy); h.scale(k, k); h.font = `800 ${size}px ${SF}`; const w = h.measureText(s).width + size * 1.4;
        h.shadowColor = col; h.shadowBlur = 26; rr(-w / 2, -size * 0.95, w, size * 1.9, size * 0.95, 'rgba(14,16,24,0.92)'); h.shadowBlur = 0; h.strokeStyle = col; h.lineWidth = 3; h.beginPath(); h.roundRect(-w / 2, -size * 0.95, w, size * 1.9, size * 0.95); h.stroke(); TX(s, 0, 2, size, W, 800, 'center'); h.restore(); };
      const title = (s, cx, cy, size, col, t0, a = 1) => { if (t < t0) return; const k = eo(pr(t, t0, t0 + 0.35)); h.save(); h.globalAlpha *= a * k; h.translate(cx, cy + (1 - k) * 40); h.font = `900 ${size}px ${SF}`; h.shadowColor = col; h.shadowBlur = 30 * k; h.fillStyle = col; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText(s, 0, 0); h.restore();
        const q = pr(t, t0 + 0.2, t0 + 0.8); if (q > 0 && q < 1) { h.save(); h.globalAlpha *= a * 0.8; h.font = `900 ${size}px ${SF}`; const w = h.measureText(s).width; h.beginPath(); h.rect(cx - w / 2, cy - size * 0.6, w, size * 1.2); h.clip(); const sx = cx - w / 2 - 100 + (w + 200) * q; const g = h.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); h.fillStyle = g; h.globalCompositeOperation = 'lighter'; h.fillRect(sx - 60, cy - size, 120, size * 2); h.restore(); } };
      const mailWin = (x, y, w, hh, st) => macWin(x, y, w, hh, 'Mail', false, (W2, H2) => { rr(0, 0, 210, H2, 0, '#eef0f6'); ['Inbox', 'Sent', 'Drafts'].forEach((s, i) => TX(s, 36, 48 + i * 54, 25, i === 0 ? '#1d6cff' : '#4b5163', 600));
        for (let i = 0; i < 5; i++) { rr(228, 18 + i * 112, W2 - 246, 98, 12, i === 0 ? '#e3ecff' : '#fff'); TX(['Priya', 'Team', 'Bank', 'Mom', 'Netflix'][i], 252, 50 + i * 112, 25, INK, 700); rr(252, 76 + i * 112, 300 + (i * 70) % 220, 13, 7, '#c9cede'); } st(W2, H2); });
      // ===== 1. HOOK: SKYDIVE — talk to your computer (calendar) =====
      { const a = 0, b = C.price; if (t < b) { const A = 1 - pr(t, b - 0.12, b); desk(A); h.save(); h.globalAlpha = A; h.translate(0, 200);
          title('SKYDIVE', 540, 215, 96, W, 0.05); TX('by OpenAI · new', 540, 285, 30, MUTE, 600, 'center', fin(t, 0.4, 0.3));
          const k = pop(t, 0.25, 0.45); scaleAt(540, 650, 0.75 + 0.25 * k, () => { macWin(140, 360, 800, 560, 'Calendar', true, (w, hh) => { for (let d = 0; d < 5; d++) { TX(['MON', 'TUE', 'WED', 'THU', 'FRI'][d], 80 + d * 150, 30, 20, MUTE, 700, 'center'); h.fillStyle = '#2c303d'; h.fillRect(10 + d * 150, 50, 1, hh - 60); }
              for (let r = 0; r < 6; r++) { h.fillStyle = '#2c303d'; h.fillRect(10, 60 + r * 72, w - 20, 1); }
              const te = T.work - 0.15; if (t > te) { const kk = pop(t, te, 0.35); h.save(); h.translate(300, 230); h.scale(kk, kk); h.shadowColor = ORG; h.shadowBlur = 30; rr(-65, -34, 140, 124, 14, ORG); h.shadowBlur = 0; TX('Gym', -50, -4, 26, W, 800); TX('7:00 AM', -50, 30, 19, W, 600); h.restore(); } }); });
          sweep(140, 360, 800, 560, 0.6, 0.7);
          micPill(540, 1000, 'Add gym tomorrow at 7 AM', 0.5, T.work - 0.4, fin(t, 0.3, 0.25));
          const te = T.work - 0.15, k2 = eo(pr(t, T.talk - 0.6, te)); if (t > 0.4) { cursor(860 + (440 - 860) * k2, 1180 + (610 - 1180) * k2, 1.15, t > te && t < te + 0.12 ? 1 : 0, k2 > 0 && k2 < 1 ? [860 + (440 - 860) * (k2 - 0.15), 1180 + (610 - 1180) * (k2 - 0.15)] : null); ripple(440, 610, t - te); }
          chip('✓ done by AI', 540, 1150, GRN, te + 0.35, 1, 30);
          h.restore(); glitch(0); } }
      // ===== 2. PRICE $100 -> FREE -> 13k stars =====
      { const a = C.price, b = C.how, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; const ts = T.stars - 0.2;
          if (t < ts) { const tp = T.hundred - 0.12; if (t > tp) { const k = pop(t, tp, 0.3), sc = 1 + 0.8 * (1 - k); h.save(); h.globalAlpha *= Math.min(1, (t - tp) * 6); h.translate(540, 520); h.rotate(-0.05); h.scale(sc, sc);
                shadowBox(-360, -120, 720, 240, 30, '#14070b', 60, 'rgba(255,46,72,0.7)'); h.strokeStyle = RED; h.lineWidth = 6; h.beginPath(); h.roundRect(-360, -120, 720, 240, 30); h.stroke();
                TX('OPENAI SKYDIVE', 0, -62, 32, '#ff9aa6', 800, 'center'); TX('$100 / MONTH', 0, 20, 96, RED, 900, 'center'); h.restore();
                const ks = eo(pr(t, T.free - 0.35, T.free - 0.1)); if (ks > 0) { h.save(); h.strokeStyle = W; h.lineWidth = 18; h.lineCap = 'round'; h.shadowColor = RED; h.shadowBlur = 24; h.beginPath(); h.moveTo(200, 620); h.lineTo(200 + 680 * ks, 620 - 200 * ks); h.stroke(); h.restore(); } }
            stamp('$0 · FREE', 540, 850, 120, GRN, T.free - 0.05, -0.1); chip('open-source version', 540, 1010, CY, T.free + 0.35, 1, 32); }
          else { const k = eo(pr(t, ts, T.days)); const v = 13000 * k, s = v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(Math.round(v)); const kk = pop(t, ts, 0.4);
            scaleAt(540, 330, 0.7 + 0.3 * kk, () => { shadowBox(240, 250, 600, 150, 26, '#21262d', 50); h.strokeStyle = '#3d444d'; h.lineWidth = 2; h.beginPath(); h.roundRect(240, 250, 600, 150, 26); h.stroke();
              h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = k >= 1 ? 40 : 15; TX('★', 300, 327, 66, '#e3b341', 400, 'center'); h.restore(); TX('Star', 390, 327, 46, '#e6edf3', 700); h.fillStyle = '#3d444d'; h.fillRect(530, 270, 2, 110); TX(s, 685, 327, 72, '#e6edf3', 900, 'center'); });
            const cx0 = 120, cy0 = 860, cw = 840, chh = 360; h.strokeStyle = 'rgba(255,255,255,0.12)'; h.lineWidth = 2; for (let i = 0; i <= 4; i++) { h.beginPath(); h.moveTo(cx0, cy0 - i * chh / 4); h.lineTo(cx0 + cw, cy0 - i * chh / 4); h.stroke(); }
            TX('day 1', cx0, cy0 + 40, 26, MUTE, 600); TX('day 3', cx0 + cw, cy0 + 40, 26, MUTE, 600, 'right');
            const pts = 60, lim = Math.floor(pts * k); h.save(); h.shadowColor = '#e3b341'; h.shadowBlur = 25; h.strokeStyle = '#ffd34a'; h.lineWidth = 8; h.lineJoin = 'round'; h.beginPath();
            for (let i = 0; i <= lim; i++) { const u = i / pts, val = Math.pow(u, 2.2); const x = cx0 + cw * u, y = cy0 - chh * val; i ? h.lineTo(x, y) : h.moveTo(x, y); } h.stroke(); h.restore();
            if (lim > 0) { const u = lim / pts; h.fillStyle = '#ffd34a'; h.beginPath(); h.arc(cx0 + cw * u, cy0 - chh * Math.pow(u, 2.2), 12, 0, 7); h.fill(); }
            stamp('IN 3 DAYS', 540, 990, 56, Y, T.days, -0.05); glitch(ts); }
          h.restore(); glitch(a); } }
      // ===== 3. HOW IT WORKS: real demo, then you talk =====
      { const a = C.how, b = C.watch, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; desk(1); h.translate(0, 220); title('HOW IT WORKS', 540, 230, 80, CY, a + 0.02);
          const te = T.email - 0.25; if (t < te) { const k = pop(t, a + 0.1, 0.35); scaleAt(540, 840, 0.8 + 0.2 * k, () => { shadowBox(180, 380, 720, 780, 22, '#f6f7fb'); h.save(); h.beginPath(); h.roundRect(180, 380, 720, 780, 22); h.clip(); h.fillStyle = '#e9ecf3'; h.fillRect(180, 380, 720, 60);
                ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { h.fillStyle = c; h.beginPath(); h.arc(210 + i * 28, 410, 9, 0, 7); h.fill(); }); TX('REAL DEMO', 540, 411, 24, '#4b5163', 800, 'center'); h.fillStyle = '#000'; h.fillRect(180, 440, 720, 720); h.restore(); });
              chip('1 · open it', 330, 1235, ORG, a + 0.9, 1, 30); chip('2 · just talk', 750, 1235, CY, T.talk2 - 0.2, 1, 30); }
          else { const k = pop(t, te, 0.4); h.save(); h.globalAlpha *= Math.min(1, (t - te) * 6); scaleAt(540, 700, 0.85 + 0.15 * k, () => {
                h.save(); h.shadowColor = ORG; h.shadowBlur = 60; h.fillStyle = ORG; h.beginPath(); h.arc(540, 560, 110 + 10 * Math.sin(t * 9), 0, 7); h.fill(); h.restore(); TX('🎙', 540, 566, 100, W, 400, 'center');
                for (let i = 0; i < 3; i++) { const q = ((t - te) * 0.9 + i / 3) % 1; h.save(); h.globalAlpha *= (1 - q) * 0.6; h.strokeStyle = ORG; h.lineWidth = 4; h.beginPath(); h.arc(540, 560, 120 + q * 220, 0, 7); h.stroke(); h.restore(); } });
              const txt = typed('"Email Rahul the report"', te + 0.15, 22); shadowBox(110, 860, 860, 150, 40, 'rgba(255,255,255,0.97)', 50); TX(txt + caret(), 540, 937, 52, INK, 800, 'center'); h.restore(); }
          h.restore(); glitch(a); glitch(te); } }
      // ===== 4. WATCH: Mail opens, types, attaches, sends =====
      { const a = C.watch, b = C.more, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A; desk(1); h.translate(0, 230); const to = T.opens - 0.2, ty = T.types - 0.1, tat = T.attaches - 0.05, tsd = T.sends + 0.05;
          chip('🎙 "Email Rahul the report"', 540, 225, ORG, a, 1, 30);
          // dock
          const dk = 1 - eo(pr(t, to + 0.25, to + 0.6)); if (dk > 0) { h.save(); h.globalAlpha *= dk; shadowBox(170, 1150, 740, 150, 40, 'rgba(255,255,255,0.22)', 40); ['#3d8bff', '#ffd34a', '#ff5fa2', '#2fe39a', '#a77bff'].forEach((c, i) => { const isMail = i === 0, bo = isMail ? Math.abs(Math.sin(pr(t, to - 0.3, to + 0.2) * Math.PI * 2)) * 40 : 0; rr(205 + i * 140, 1170 - bo, 110, 110, 26, c); if (isMail) TX('✉', 260, 1226 - bo, 60, W, 400, 'center'); }); h.restore(); }
          const kw = eo(pr(t, to, to + 0.4)); if (kw > 0) { h.save(); const sx = 260 + (540 - 260) * kw, sy = 1225 + (760 - 1225) * kw, sc = 0.12 + 0.88 * kw; const fly = eo(pr(t, tsd + 0.45, tsd + 0.8)); h.translate(sx, sy - fly * 1400); h.scale(sc, sc); h.rotate(-fly * 0.15); h.translate(-540, -760);
              mailWin(60, 330, 960, 880, (w, hh) => { const kc = eo(pr(t, to + 0.35, to + 0.6)); if (kc <= 0) return; h.save(); h.globalAlpha *= kc; h.translate(0, (1 - kc) * 50); shadowBox(100, 30, w - 140, 760, 18, '#ffffff', 60, 'rgba(0,0,0,0.35)');
                TX('New Message', 130, 72, 30, INK, 800); h.fillStyle = '#dfe3ec'; h.fillRect(130, 104, w - 200, 2); TX('To:', 130, 142, 28, MUTE, 600); TX(typed('Rahul', ty, 12), 185, 142, 28, INK, 700);
                h.fillRect(130, 176, w - 200, 2); TX('Subject:', 130, 214, 28, MUTE, 600); TX(typed('Q3 Report', ty + 0.4, 18), 248, 214, 28, INK, 700); h.fillRect(130, 248, w - 200, 2);
                const body = 'Hi Rahul, here is the report you asked for. Thanks!'; const sb = typed(body, ty + 0.85, 30); const l1 = sb.slice(0, 27), l2 = sb.slice(27); const ed = t < tat;
                TX(l1 + (sb.length <= 27 && ed ? caret() : ''), 130, 300, 32, INK, 500); TX(l2 + (sb.length > 27 && ed ? caret() : ''), 130, 348, 32, INK, 500);
                if (t > tat) { const kf = pop(t, tat, 0.35); h.save(); h.translate(320, 470 + (1 - eo(pr(t, tat, tat + 0.3))) * -300); h.scale(kf, kf); h.shadowColor = RED; h.shadowBlur = 20; rr(-190, -55, 380, 110, 18, '#fff1f1'); h.shadowBlur = 0; h.strokeStyle = '#ffb3b3'; h.lineWidth = 3; h.beginPath(); h.roundRect(-190, -55, 380, 110, 18); h.stroke(); rr(-170, -38, 62, 76, 8, RED); TX('PDF', -139, 0, 20, W, 900, 'center'); TX('report.pdf', -90, -12, 30, INK, 800); TX('2.4 MB', -90, 22, 22, MUTE, 600); h.restore(); TX('📎', w - 200, 142, 36, MUTE, 400, 'center'); }
                const sent = t > tsd; rr(w - 290, 660, 190, 74, 16, sent ? GRN : '#1d6cff'); TX(sent ? 'Sent ✓' : 'Send', w - 195, 698, 32, W, 800, 'center'); h.restore(); });
              h.restore(); }
          // ghost cursor: dock -> To -> clip -> send
          const PP = [[260, 1225], [560, 620], [800, 620], [905, 1000]], TT = [to - 0.7, ty - 0.1, tat - 0.1, tsd - 0.05]; let i = 0; while (i < 3 && t > TT[i + 1] - 0.45) i++;
          const k3 = i === 0 ? eo(pr(t, a + 0.2, TT[0])) : eo(pr(t, TT[i] - 0.45, TT[i])); const P0 = i === 0 ? [700, 1450] : PP[i - 1], P1 = PP[i]; const cx = P0[0] + (P1[0] - P0[0]) * k3, cy = P0[1] + (P1[1] - P0[1]) * k3;
          if (t < tsd + 0.5) { cursor(cx, cy, 1.2, TT.some(x => t > x && t < x + 0.12) ? 1 : 0, k3 > 0.05 && k3 < 0.95 ? [cx - (P1[0] - P0[0]) * 0.18, cy - (P1[1] - P0[1]) * 0.18] : null); TT.forEach((x, j) => ripple(PP[j][0], PP[j][1], t - x)); }
          if (t > tsd + 0.6) { h.save(); h.globalAlpha *= fin(t, tsd + 0.6, 0.25); stamp('SENT ✓', 540, 700, 150, GRN, tsd + 0.65, -0.1); TX('by itself.', 540, 900, 64, W, 900, 'center', fin(t, T.itself - 0.1, 0.25)); TX('0 clicks from you', 540, 990, 34, MUTE, 600, 'center', fin(t, T.itself + 0.2, 0.25)); h.restore(); }
          // step labels
          [['opens Mail', T.opens], ['types', T.types], ['attaches', T.attaches], ['sends', T.sends]].forEach(([s, tt], j) => { if (t > tt - 0.1 && t < tsd + 0.6) { const on = j === [T.opens, T.types, T.attaches, T.sends].filter(x => t > x - 0.1).length - 1; chip(s, 150 + j * 260, 1310, on ? CY : '#3a3f52', tt - 0.1, 1, 26); } });
          h.restore(); glitch(a); glitch(tsd + 0.6); } }
      // ===== 5. MORE: apps / forms / files / no mouse =====
      { const a = C.more, b = C.any; if (t >= a && t < b) { const A = 1 - pr(t, b - 0.12, b); h.save(); h.globalAlpha = A; desk(1); h.translate(0, 190);
          const items = [['Open apps', T.apps], ['Fill forms', T.forms], ['Find files', T.files]]; let idx = 0; items.forEach(([s, tt], i) => { if (t > tt - 0.35) idx = i; });
          const t0 = Math.max(a, items[idx][1] - 0.35), kk = pop(t, t0, 0.3);
          TX(items[idx][0], 540, 260, 84, W, 900, 'center', Math.min(1, (t - t0) * 6)); TX('✓', 540, 350, 56, GRN, 900, 'center', fin(t, t0 + 0.4, 0.2));
          scaleAt(540, 870, 0.85 + 0.15 * kk, () => { macWin(110, 440, 860, 860, ['Launchpad', 'Sign up', 'Finder'][idx], false, (w, hh) => {
            if (idx === 0) { for (let i = 0; i < 12; i++) { const x = 60 + (i % 4) * 195, y = 40 + Math.floor(i / 4) * 230; const hit = i === 5; const s2 = hit ? 1 + 0.15 * pop(t, t0 + 0.35, 0.3) : 1; h.save(); h.translate(x + 70, y + 70); h.scale(s2, s2); rr(-70, -70, 140, 140, 32, ['#ff7a45', '#4fd1ff', '#ffd34a', '#7cff9e', '#ff5fa2', '#a77bff', '#3d8bff', '#ff3b4a', '#2fe39a', '#ffb02e', '#6ad1ff', '#c06bff'][i]); h.restore(); TX(['Mail', 'Maps', 'Notes', 'Music', 'Photos', 'Slack', 'Chrome', 'Calendar', 'Spotify', 'Files', 'Zoom', 'Figma'][i], x + 70, y + 170, 22, INK, 600, 'center'); }
              const tc = t0 + 0.35, k3 = eo(pr(t, t0, tc)); cursor(700 - 270 * k3, 700 - 390 * k3, 1.2, t > tc && t < tc + 0.12 ? 1 : 0); ripple(430, 310, t - tc); }
            if (idx === 1) { [['Name', 'Rahul Sharma'], ['Email', 'rahul@mail.com'], ['Phone', '+91 90000 00000'], ['City', 'Hyderabad']].forEach(([l, v], i) => { TX(l, 60, 55 + i * 150, 26, MUTE, 600); h.strokeStyle = '#b9c2d3'; h.lineWidth = 3; h.strokeRect(60, 80 + i * 150, w - 120, 64); TX(typed(v, t0 + 0.15 + i * 0.12, 40), 80, 113 + i * 150, 30, INK, 600); }); }
            if (idx === 2) { rr(60, 30, w - 120, 64, 32, '#eef0f6'); TX('🔍 ' + typed('invoice december', t0 + 0.1, 30) + caret(), 90, 63, 30, INK, 600); for (let i = 0; i < 6; i++) { const hit = i === 2 && t > t0 + 0.6; rr(60, 125 + i * 110, w - 120, 90, 14, hit ? '#ffe7d6' : '#fff'); rr(80, 145 + i * 110, 50, 50, 8, hit ? ORG : '#c9d2e3'); TX(['report_q3.pdf', 'photos_goa.zip', 'invoice_december.pdf', 'resume_v4.docx', 'notes.txt', 'budget.xlsx'][i], 150, 171 + i * 110, 30, INK, hit ? 800 : 500); } } }); });
          if (t > T.anything - 0.15) { h.save(); h.globalAlpha *= fin(t, T.anything - 0.15, 0.25); rr(0, -200, 1080, 2200, 0, 'rgba(8,9,13,0.82)'); title('ANYTHING', 540, 560, 120, W, T.anything - 0.1); stamp('NO MOUSE NEEDED', 540, 820, 70, RED, T.mouse - 0.1, -0.06); h.restore(); }
          h.restore(); glitch(a); glitch(T.forms - 0.35); glitch(T.files - 0.35); glitch(T.anything - 0.15); } }
      // ===== 6. ANY: Mac + Windows + model picker =====
      { const a = C.any, b = C.cta, A = win2(a, b); if (A > 0) { h.save(); h.globalAlpha = A;
          chip(' Mac', 360, 230, W, T.mac - 0.15, 1, 44); chip('⊞ Windows', 720, 230, CY, T.windows - 0.15, 1, 44);
          const k = pop(t, T.chatgpt - 0.4, 0.4); if (t > T.chatgpt - 0.4) scaleAt(540, 640, 0.8 + 0.2 * k, () => { macWin(170, 370, 740, 560, 'Choose your AI', true, (w, hh) => {
            const opts = [['ChatGPT', 'OpenAI', T.chatgpt], ['Claude', 'Anthropic', T.claude], ['Gemini', 'Google', T.gemini], ['Local AI', 'runs on your laptop · FREE', T.laptop - 0.9]]; let sel = -1; opts.forEach((o, i) => { if (t > o[2] - 0.1) sel = i; });
            opts.forEach(([n, s, tt], i) => { const on = i === sel, y = 30 + i * 118; rr(30, y, w - 60, 100, 16, on ? (i === 3 ? 'rgba(47,227,154,0.18)' : 'rgba(255,122,47,0.16)') : '#262934'); if (on) { h.strokeStyle = i === 3 ? GRN : ORG; h.lineWidth = 3; h.beginPath(); h.roundRect(30, y, w - 60, 100, 16); h.stroke(); }
              TX(n, 70, y + 38, 34, W, 800); TX(s, 70, y + 74, 22, i === 3 ? GRN : MUTE, 600); if (on) TX('✓', w - 80, y + 52, 40, i === 3 ? GRN : ORG, 900, 'center'); }); }); });
          if (t > T.laptop) stamp('FREE', 870, 900, 70, GRN, T.laptop, 0.12);
          h.restore(); glitch(a); } }
      // ===== 7. CTA =====
"""+CTA.replace('T.comment','T.comment')+"""
      // ===== 8. FOLLOW =====
"""+FOL
SFX=r"""
    const T_ = tw;
    sfx.push(['whoosh', 0.05, 0.3], ['thud', 0.1, 0.4], ['riser', T_.talk - 0.5, 0.15], ['tick', T_.work - 0.15, 0.5], ['pop', T_.work - 0.1, 0.45], ['chime', T_.work + 0.2, 0.25]);
    sfx.push(['zap', C.price, 0.3], ['thud', T_.hundred - 0.1, 0.6], ['bass', T_.hundred - 0.1, 0.5], ['scratch', T_.free - 0.35, 0.35], ['kaching', T_.free, 0.4], ['zap', T_.stars - 0.2, 0.3], ['riser', T_.stars - 0.2, 0.2], ['ding', T_.days, 0.35]);
    sfx.push(['zap', C.how, 0.3], ['whoosh', C.how, 0.3], ['pop', T_.talk2 - 0.2, 0.35], ['zap', T_.email - 0.25, 0.3], ['boing', T_.email - 0.2, 0.25]); for (let i = 0; i < 10; i++) sfx.push(['tick', T_.email - 0.1 + i * 0.1, 0.15]);
    sfx.push(['zap', C.watch, 0.3], ['boing', T_.opens - 0.3, 0.3], ['whoosh', T_.opens - 0.2, 0.35]); for (let i = 0; i < 18; i++) sfx.push(['tick', T_.types + i * 0.07, 0.14]); sfx.push(['whoosh', T_.attaches - 0.05, 0.3], ['pop', T_.attaches + 0.1, 0.45], ['tick', T_.sends + 0.05, 0.5], ['whoosh', T_.sends + 0.5, 0.4], ['thud', T_.sends + 0.65, 0.5], ['ding', T_.sends + 0.7, 0.4]);
    sfx.push(['zap', C.more, 0.3]); ['apps', 'forms', 'files'].forEach(k => sfx.push(['whoosh', T_[k] - 0.35, 0.25], ['tick', T_[k], 0.5])); sfx.push(['zap', T_.anything - 0.15, 0.3], ['thud', T_.mouse - 0.1, 0.5]);
    sfx.push(['zap', C.any, 0.3], ['pop', T_.mac - 0.15, 0.35], ['pop', T_.windows - 0.15, 0.35]); ['chatgpt', 'claude', 'gemini'].forEach(k => sfx.push(['tick', T_[k] - 0.1, 0.5])); sfx.push(['chime', T_.laptop, 0.3]);
    sfx.push(['zap', C.cta, 0.3]); for (let i = 0; i < 8; i++) sfx.push(['tick', T_.comment - 0.2 + i * 0.07, 0.2]); sfx.push(['ding', T_.comment + 1.0, 0.35], ['whoosh', C.follow, 0.25], ['pop', T_.fol + 0.7, 0.5], ['ding', T_.fol + 0.75, 0.3]);
"""
CUTS="C.price, C.how, C.watch, C.more, C.any, C.cta, C.follow"
build('ff3',"@maddiee.makess — Freefall v3: direct topic, price slash, stars, how-it-works (real demo + talk), Mail sends itself, apps/forms/files, any OS/AI, comment->DM. FDE dark studio.","bg: 0x0b0c12, fog: [9, 40]","0.82",SET,WORLD,ACT,SHOTS,PLAN,"{}",BEATS,SFX,CUTS,LIGHTS)
p='/home/claude/ai.jugaadd/studio/scenes/aij_ff3_body.js'; s=open(p).read(); s=s.replace("capMarginV: 520","capMarginV: 170").replace("bloom: { strength: 0.45, radius: 0.6, threshold: 0.985 }","bloom: false"); open(p,'w').write(s)
