/* F1 chase written in code — Maddie solo, ChatGPT-built film. Comment F1 → p/f1/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "This F1 chase… is written in *code*. Even the *sound*.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "Listen. *Engines* only.", "", { id: 'eng', gap: 0.5 }),
  LN('maddie', "Same shot. Just the *tires*.", "", { id: 'tir', gap: 1.6 }),
  LN('maddie', "Now listen for *eight little bumps*. Those are the kerbs… and the code hits the *rear wheels* a split second later.", "", { id: 'fol', gap: 1.6 }),
  LN('maddie', "To change the whole soundtrack… I change *one setting*.", "", { id: 'set', gap: 1.4 }),
  LN('maddie', "Want the code? Comment *F1*… or send this reel to my DMs.", "", { id: 'cta', gap: 0.5 }),
  LN('maddie', "*Follow* for more.", "", { id: 'follow', gap: 0.35 }),
];
