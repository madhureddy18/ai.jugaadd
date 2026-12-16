/* RAW Maddie talking clip for the "editing system" reel (v3 of ChatGPT vs Claude). Graphics are added in post (hooks/sys_build.py). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Creators… thank me later. I made ChatGPT and Claude edit the same video.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "First try, with a normal prompt… they just added subtitles. Boring.", "", { id: 'r1', gap: 0.12 }),
  LN('maddie', "Then I gave them my editing system. Scenes, motion graphics, sound effects, transitions… all in one message.", "", { id: 'r2', gap: 0.12 }),
  LN('maddie', "Same AI. Just look at the difference.", "", { id: 'diff', gap: 0.12 }),
  LN('maddie', "Now, ChatGPT versus Claude. Same system. Who won?", "", { id: 'battle', gap: 0.12 }),
  LN('maddie', "Want my full editing system? Comment SYSTEM… or send this reel to my DMs. And follow for part two.", "", { id: 'cta', gap: 3.2 }),
];
