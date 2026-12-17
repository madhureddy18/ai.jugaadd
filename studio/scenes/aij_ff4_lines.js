/* Freefall v4 — repo-focused, premium. Maddie solo. Comment FREEFALL → p/freefall/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "OpenAI's new *Skydive* lets you talk to your computer… and it does the work for you.", "OpenAI's new Skydive lets you talk to your computer… and it does the work for you.", { id: 'hook', gap: 0 }),
  LN('maddie', "But it costs *a hundred dollars a month*. Now there's a *free* version. *Thirteen thousand stars* on GitHub in three days.", "But it costs a hundred dollars a month. Now there's a free version. Thirteen thousand stars on GitHub, in three days.", { id: 'price', gap: 0.1 }),
  LN('maddie', "Here's how it works. Just open it and *talk*… *'email Rahul the report.'*", "Here's how it works. Just open it and talk… Email Rahul the report.", { id: 'how', gap: 0.1 }),
  LN('maddie', "And watch. It opens Mail… types the email… attaches the file… and *sends it by itself*.", "And watch. It opens Mail… types the email… attaches the file… and sends it, by itself.", { id: 'watch', gap: 0.1 }),
  LN('maddie', "And this GitHub repo is crazy. It's *fully open source*… *free forever*.", "And this GitHub repo is crazy. It's fully open source… free forever.", { id: 'repo', gap: 0.1 }),
  LN('maddie', "Use *any AI*: ChatGPT, Claude, Gemini, DeepSeek… or a *local AI*, so nothing leaves your laptop.", "Use any AI. ChatGPT, Claude, Gemini, DeepSeek… or a local AI, so nothing leaves your laptop.", { id: 'anyai', gap: 0.1 }),
  LN('maddie', "It *never reads your passwords*… and it *asks you first* before it sends, deletes or pays.", "It never reads your passwords… and it asks you first, before it sends, deletes, or pays.", { id: 'safe', gap: 0.1 }),
  LN('maddie', "It even plugs into *Claude Code* and *Cursor*. Works on *Mac and Windows*.", "It even plugs into Claude Code and Cursor. Works on Mac and Windows.", { id: 'plug', gap: 0.1 }),
  LN('maddie', "Want the setup? Comment *FREEFALL*… or send this reel to my DMs.", "Want the setup? Comment Freefall… or send this reel to my DMs.", { id: 'cta', gap: 0.1 }),
  LN('maddie', "And *follow* for more free AI tools.", "", { id: 'follow', gap: 0.1 }),
];
