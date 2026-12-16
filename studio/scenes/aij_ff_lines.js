/* Freefall — free open-source alternative to OpenAI Skydive. Maddie solo, FDE style. Comment FREEFALL → p/freefall/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "OpenAI charges *$100 a month* for this… someone made it *free*.", "OpenAI charges a hundred dollars a month for this… someone made it free.", { id: 'hook', gap: 0 }),
  LN('maddie', "OpenAI just launched *Skydive*. You talk… and it *controls your Mac*.", "", { id: 'what', gap: 0.15 }),
  LN('maddie', "But you only get it on their *Pro plans*. That's *$100 a month*, minimum.", "But you only get it on their Pro plans. That's a hundred dollars a month, minimum.", { id: 'pro', gap: 0.15 }),
  LN('maddie', "So someone built a *free, open-source* version.", "", { id: 'free', gap: 0.15 }),
  LN('maddie', "Almost *11,000 stars* on GitHub… in under *two days*.", "Almost eleven thousand stars on GitHub… in under two days.", { id: 'stars', gap: 0.15 }),
  LN('maddie', "You talk, *it clicks*. Open apps, fill forms, find files… *no mouse, no keyboard*.", "", { id: 'demo', gap: 0.15 }),
  LN('maddie', "And it works with *any AI*. ChatGPT, Claude, Gemini… even one running *free on your own laptop*.", "", { id: 'any', gap: 0.15 }),
  LN('maddie', "Want the link and the setup? Comment *FREEFALL*… or send this reel to my DMs.", "Want the link and the setup? Comment Freefall… or send this reel to my DMs.", { id: 'cta', gap: 0.15 }),
  LN('maddie', "And *follow* for more free AI tools.", "", { id: 'follow', gap: 0.12 }),
];
