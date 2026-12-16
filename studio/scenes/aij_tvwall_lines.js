/* reel: retro TV-wall "this whole video is code" — our own take on the word-on-TV format (violet + lime + electric blue), Maddie only, waist-up at the bottom; TV wall rendered separately (studio/tvwall/tvwall.html) and composited behind him. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "This… whole… video… is… *code*.", "[amazed, slow dramatic reveal, a beat between each word] This... whole... video... is... code.", { id: 'hook', gap: 0 }),
  LN('maddie', "No *After Effects*? No *Blender*? No *Premiere*?", "[playful, teasing, like asking the audience] No After Effects? No Blender? No Premiere?", { id: 'ask', gap: 0.2 }),
  LN('maddie', "*Nope.*", "[confident smirk] Nope.", { id: 'nope', gap: 0.2 }),
  LN('maddie', "No *camera*. No *lights*. Just *Claude* writing *code*.", "[proud, punchy] No camera. No lights. Just Claude... writing code.", { id: 'list', gap: 0.2 }),
  LN('maddie', "Comment *CODE* and I'll send you how we made it.", "[friendly, excited] Comment CODE, and I'll send you how we made it.", { id: 'cta', gap: 0.2 }),
];
