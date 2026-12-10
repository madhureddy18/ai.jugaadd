/* reel: GitHub repo yihui-dev/awesome-opus5-5-videos (MIT, free) — 703 viral videos made with Claude Opus 5.5, each with the creator's prompt (data/videos.json, counted 10 Dec 2026). Claude built 3 of its prompts for this reel: Krakatoa volcano (@pagustafsson), Castle Above Clouds (@YouWareAI), Saturn V with Explode (@aichrislee). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… how are people making these *crazy 3D videos* with just *AI*?", "[curious, excited] Hey Claude... how are people making these crazy 3D videos with just AI?", { id: 'hook', gap: 0 }),
  LN('claude', "Hey Maddie. Someone collected *703* of them… with the *exact prompts*.", "[smug, teasing, British accent] Hey Maddie. Someone collected seven hundred and three of them... with the exact prompts.", { id: 'num', gap: 0.18 }),
  LN('maddie', "Wait, *what?!* The *prompts* too?!", "[gasps, total disbelief] Wait, WHAT? The prompts too?!", { id: 'shock', gap: 0.18 }),
  LN('claude', "Watch. I took one prompt… a *Krakatoa volcano*. Built it.", "[calm, proud, British accent] Watch. I took one prompt... a Krakatoa volcano. Built it.", { id: 's1', gap: 0.18 }),
  LN('claude', "Another one: a *castle* floating *above the clouds*.", "[playful, British accent] Another one: a castle floating above the clouds.", { id: 's2', gap: 0.18 }),
  LN('claude', "And a *Saturn V rocket*. Press *explode*… every part flies out.", "[dry, British accent] And a Saturn V rocket. Press explode... every part flies out.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Bro… no camera, no editing… it's all *just code*?!", "[laughing, amazed] Bro... no camera, no editing... it's all just code?!", { id: 'wow', gap: 0.18 }),
  LN('claude', "All code. The repo is *free*. Pick a video, *copy the prompt*, paste it into *Claude*.", "[warm, British accent] All code. The repo is free. Pick a video, copy the prompt, paste it into Claude.", { id: 'safe', gap: 0.18 }),
  LN('claude', "Comment *PROMPTS*, or *send this reel* to my DMs… I'll send you the link.", "[friendly, British accent] Comment PROMPTS, or send this reel to my DMs... I'll send you the link.", { id: 'cta', gap: 0.18 }),
];
