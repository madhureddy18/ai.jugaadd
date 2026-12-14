/* reel: LocalSend (localsend.org, github.com/localsend/localsend) — free, open-source (Apache-2.0) AirDrop alternative for Android, iOS, Windows, macOS, Linux; sends files over the local Wi-Fi, works offline, no account, no ads. Checked 14 Dec 2026. Hook number: "35M+ Downloads" on localsend.org (checked 14 Dec 2026). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… *200 photos*. My *Android* to my friend's *iPhone*. *No cable*. Help.", "[frustrated, sighing] Hey Claude... two hundred photos. My Android to my friend's iPhone. No cable. Help.", { id: 'hook', gap: 0 }),
  LN('claude', "Easy. *LocalSend*. *35 million+ downloads*… and it's *free*.", "[dry, confident, British accent] Easy. LocalSend. Thirty-five million downloads... and it's free.", { id: 'num', gap: 0.1 }),
  LN('maddie', "*Thirty-five million?!* How have I *never heard* of it?", "[surprised] Thirty-five million?! How have I never heard of it?", { id: 'shock', gap: 0.1 }),
  LN('claude', "Step one: install *LocalSend* on *both phones*. Laptops too.", "[helpful, British accent] Step one: install LocalSend on both phones. Laptops too.", { id: 's1', gap: 0.1 }),
  LN('claude', "Step two: *same Wi-Fi*. It doesn't even need *the internet*.", "[calm, British accent] Step two: same Wi-Fi. It doesn't even need the internet.", { id: 's2', gap: 0.1 }),
  LN('maddie', "Okay… *both open*.", "[curious, quick] Okay... both open.", { id: 'ok', gap: 0.1 }),
  LN('claude', "Step three: tap *Send*, pick the *photos*, tap your *friend's phone*.", "[clear, British accent] Step three: tap Send, pick the photos, tap your friend's phone.", { id: 's3', gap: 0.1 }),
  LN('maddie', "*Whoa!* Two hundred photos… *full quality*. *Done!*", "[amazed, laughing] Whoa! Two hundred photos... full quality. Done!", { id: 'wow', gap: 0.1 }),
  LN('claude', "*Open source*. *No ads*. *No account*.", "[warm, proud, British accent] Open source. No ads. No account.", { id: 'safe', gap: 0.1 }),
  LN('maddie', "Link's in the *first comment*. Send this to that friend with an *iPhone*.", "[friendly, excited] Link's in the first comment. Send this to that friend with an iPhone.", { id: 'cta', gap: 0.1 }),
];
