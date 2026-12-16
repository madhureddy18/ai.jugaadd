/* "This whole reel is code" — Maddie solo, Keyboard World theme. Format inspired by @holcdenis's code-film reel; our own visuals/script. Comment CODE → p/code/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "This whole reel… is *code*.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "You think I used *After Effects*? *Blender*? *CapCut*?", "", { id: 'tools', gap: 0.1 }),
  LN('maddie', "*Nope.*", "", { id: 'nope', gap: 0.1 }),
  LN('maddie', "One Claude skill gives you everything. *Camera.* *Lights.* *Sound.*", "", { id: 'skill', gap: 0.1 }),
  LN('maddie', "Comment *CODE*… and I'll send you the files.", "", { id: 'cta', gap: 0.1 }),
  LN('maddie', "*Follow* for more.", "", { id: 'follow', gap: 0.1 }),
];
