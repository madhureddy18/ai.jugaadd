/* reel "Play games and earn money?!" — make games with AI, publish on Play Store (one-time ~₹2,000 / US$25), earn from ads.
   Voices: graduation-reel clones (maddie_G 0.94x, claude_G 0.98x). Comment GAME or send the reel to @maddiee.makess (shared-reel DM trigger). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.PG_LINES = [
  LN('maddie', 'Hey Claude, I want to earn *money*… but I don\'t know how. I don\'t even know what to do.', "Hey Claude, I want to earn money... but I don't know how. I don't even know what to do.", { omni: "[sigh] Hey Claude, I want to earn money... but I don't know how. I don't even know what to do.", id: 'hook', gap: 0.2 }),
  LN('claude', 'Easy. *Play games.*', 'Easy. Play games.', { id: 'play', gap: 0.2 }),
  LN('maddie', 'WHAT? Play games and earn *money*?!', 'What? Play games and earn money?!', { omni: '[surprise-wa] What? Play games and earn money?!', id: 'what', gap: 0.25 }),
  LN('claude', 'Not play them… *make* them.', 'Not play them... make them.', { omni: '[laughter] Not play them... make them.', id: 'make', gap: 0.2 }),
  LN('maddie', 'Make games? Bro, I don\'t know *game development*.', "Make games? Bro, I don't know game development.", { id: 'nodev', gap: 0.2 }),
  LN('claude', 'You don\'t need to. You give the *idea*. I write the *code*.', "You don't need to. You give the idea. I write the code.", { id: 'code', gap: 0.25 }),
  LN('maddie', 'Okay… a *scooty* dodging Hyderabad *potholes*.', 'Okay... a scooty dodging Hyderabad potholes.', { id: 'idea', gap: 0.2 }),
  LN('maddie', 'Bro, I\'d actually *play* this!', "Bro, I'd actually play this!", { omni: "[laughter] Bro, I'd actually play this!", id: 'fun', gap: 0.25 }),
  LN('claude', 'Now put it on *Play Store*. You pay around *₹2,000*… just *once* in your lifetime.', 'Now put it on Play Store. You pay around two thousand rupees... just once in your lifetime.', { id: 'store', gap: 0.2 }),
  LN('maddie', 'Only *once*? Not every month?', 'Only once? Not every month?', { omni: '[surprise-oh] Only once? Not every month?', id: 'once', gap: 0.2 }),
  LN('claude', 'Once. *For life.* No monthly fee, no yearly fee.', 'Once. For life. No monthly fee, no yearly fee.', { id: 'life', gap: 0.25 }),
  LN('claude', 'People *play* your game… they see *ads*… you get *paid*.', 'People play your game... they see ads... you get paid.', { id: 'ads', gap: 0.2 }),
  LN('maddie', 'Even while I\'m *sleeping*?', "Even while I'm sleeping?", { omni: "[question-en] Even while I'm sleeping?", id: 'sleep', gap: 0.2 }),
  LN('claude', '*Especially* while you\'re sleeping.', "Especially while you're sleeping.", { id: 'esp', gap: 0.3 }),
  LN('maddie', 'Want the full step-by-step? Comment *GAME*… or just *send this reel to me*. I\'ll DM you everything.', "Want the full step by step? Comment game... or just send this reel to me. I'll D M you everything.", { id: 'cta', gap: 0.2 }),
  LN('claude', 'And share it with that one *friend* who plays games all day.', 'And share it with that one friend who plays games all day.', { id: 'share', gap: 0.3 }),
].map(l => ({ ...l, omniSpeed: l.omniSpeed || (l.who === 'claude' ? 0.98 : 0.94) }));
if (!window.SCENE) window.SCENE = { lines: window.PG_LINES };
