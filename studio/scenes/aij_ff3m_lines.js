/* Freefall v3 — direct topic + how-it-works demo. Maddie solo. ChatGPT-edited. Comment FREEFALL → p/freefall/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "OpenAI's new *Skydive* lets you talk to your computer… and it does the work for you.", "OpenAI's new Skydive lets you talk to your computer… and it does the work for you.", { id: 'hook', gap: 0 }),
  LN('maddie', "But it costs *a hundred dollars a month*. Now there's a *free* version. *Thirteen thousand stars* on GitHub in three days.", "But it costs a hundred dollars a month. Now there's a free version. Thirteen thousand stars on GitHub, in three days.", { id: 'price', gap: 0.1 }),
  LN('maddie', "Here's how it works. Just open it and *talk*… *'email Rahul the report.'*", "Here's how it works. Just open it and talk… Email Rahul the report.", { id: 'how', gap: 0.1 }),
  LN('maddie', "And watch. It opens Mail… types the email… attaches the file… and *sends it by itself*.", "And watch. It opens Mail… types the email… attaches the file… and sends it, by itself.", { id: 'watch', gap: 0.1 }),
  LN('maddie', "It can open apps, fill forms, find files… *anything* you'd do with a mouse.", "", { id: 'more', gap: 0.1 }),
  LN('maddie', "Works on *Mac and Windows*… with ChatGPT, Claude, Gemini, or a *free AI* on your own laptop.", "", { id: 'any', gap: 0.1 }),
  LN('maddie', "Want the setup? Comment *FREEFALL*… or send this reel to my DMs.", "Want the setup? Comment Freefall… or send this reel to my DMs.", { id: 'cta', gap: 0.1 }),
  LN('maddie', "And *follow* for more free AI tools.", "", { id: 'follow', gap: 0.1 }),
];
