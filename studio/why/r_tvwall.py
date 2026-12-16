import sys; sys.path.insert(0,'/home/claude/why'); from gen import build
# Maddie-only layer for the retro TV-wall reel: rendered on magenta (0xff00ff), waist-up at the bottom of the frame,
# then keyed over the TV-wall film (studio/tvwall/tvwall.html). No set, no bot.
SET=r"""
    // nothing: the TV wall is composited behind Maddie afterwards
"""
LIGHTS=r"""
    const hemi = new THREE.HemisphereLight(0xd8c8ff, 0x2a1050, 0.75); S.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0e8, 1.35); key.position.set(1.2, 2.2, 2.6); key.target.position.set(-0.2, 1.3, -0.95); S.add(key); S.add(key.target);
    const fill = new THREE.DirectionalLight(0xb8a8ff, 0.45); fill.position.set(-1.8, 1.4, 1.6); fill.target.position.set(-0.2, 1.3, -0.95); S.add(fill); S.add(fill.target);
    const rimL = new THREE.DirectionalLight(0xb8ff3c, 0.55); rimL.position.set(-2.2, 2.0, -2.6); rimL.target.position.set(-0.2, 1.3, -0.95); S.add(rimL); S.add(rimL.target);
    const rimR = new THREE.DirectionalLight(0x33c8ff, 1.6); rimR.position.set(2.0, 1.8, -2.8); rimR.target.position.set(-0.2, 1.3, -0.95); S.add(rimR); S.add(rimR.target);
"""
WORLD=r"""
    // no explainer world
"""
ACT=r"""
      S.children.forEach(o => { if (o.isGroup && Math.abs(o.position.x - 0.4) < 1e-6 && Math.abs(o.position.z + 0.8) < 1e-6) o.visible = false; });   // no bot in this reel
      // NOPE: tiny head shake;  NO LIGHTS: Maddie's rim lights blink off with the room
      const nl = t >= B('list') + 1.35 && t < B('list') + 1.75; rimL.intensity = nl ? 0 : 0.55; rimR.intensity = nl ? 0 : 1.6; key.intensity = nl ? 0.35 : 1.35;
      const nr = t >= B('nope') && t < E('nope') + 0.3; rimL.color.set(nr ? 0xff3456 : 0xb8ff3c); rimR.color.set(nr ? 0xff3456 : 0x33c8ff);
"""
SHOTS=r"""
      me: [P([-0.2, 1.12, 2.05], [-0.21, 1.72, -0.94], 40), P([-0.2, 1.12, 1.92], [-0.21, 1.72, -0.94], 40)],
      me2: [P([0.08, 1.13, 2.0], [-0.21, 1.72, -0.94], 40), P([0.05, 1.12, 1.88], [-0.21, 1.72, -0.94], 40)],
"""
PLAN="[0, 'me'], [C.ask, 'me2'], [C.nope, 'me'], [C.list, 'me2'], [C.cta, 'me']"
FACE="{ }"
BEATS=r"""
"""
SFX=r"""
    [0.53, 0.75, 1.67, 2.97].forEach(x => sfx.push(['pop', x, 0.25])); sfx.push(['bass', 3.97, 0.35], ['whoosh', 4.5, 0.25]);
    [5.18, 6.98, 8.48].forEach(x => sfx.push(['whoosh', x, 0.3])); sfx.push(['bass', 9.32, 0.45], ['boing', 9.4, 0.2]);
    [10.17, 11.39, 12.77].forEach(x => sfx.push(['pop', x, 0.3])); sfx.push(['whoosh', 13.83, 0.3], ['ding', 14.94, 0.25], ['ding', 15.62, 0.3], ['chime', 17.6, 0.4]);
"""
CUTS="C.ask, C.nope, C.list, C.cta"
build('tvwall',"@maddiee.makess — retro TV-wall 'this whole video is code' (our own take on the word-on-TV format). Maddie-only layer on green; TV wall composited behind.","bg: 0xff00ff, fog: [60, 80]","0.82",SET,WORLD,ACT,SHOTS,PLAN,FACE,BEATS,SFX,CUTS,LIGHTS)
