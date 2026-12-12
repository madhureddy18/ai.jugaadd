/* reel: free daily credits on AI video tools (names hidden on screen, sent by DM). Body only: the 3 trial hooks (A "done paying", B "how for zero rupees", C "four tools giving free videos") are separate 3-4 s openers joined in post.
   Facts (checked 12 Dec 2026): Google Flow gives non-subscribers 50 credits per day; Veo 3.1 Lite costs 10 credits per clip (4-8 s) -> ~5 videos/day; unused daily credits don't roll over (support.google.com/flow/answer/16526234).
   Kling: free tier ~66 credits every 24 h for eligible accounts, watermarked (kling site "Daily Free Credits"; varies by account). Dreamina (CapCut): daily free credits (120/day for US accounts; other regions vary). Hailuo: small daily bonus credits on the free tier, watermarked.
   Montage clips: Blender Studio open movies (Big Buck Bunny, Caminandes, Sintel; CC BY), credited. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('claude', "Easy. *Free credits.* *Every single day.*", "[calm, smug, British accent] Easy. Free credits. Every single day.", { id: 'easy', gap: 0 }),
  LN('claude', "The first one gives you *fifty credits a day*. That's about *five videos*.", "[excited, British accent] The first one gives you fifty credits a day. That's about five videos.", { id: 'one', gap: 0.08 }),
  LN('claude', "The second one? *Fresh credits* every *twenty-four hours*.", "[British accent] The second one? Fresh credits every twenty-four hours.", { id: 'two', gap: 0.08 }),
  LN('claude', "The third one *refills daily* too. And the fourth… *daily bonus credits*.", "[British accent] The third one refills daily too. And the fourth... daily bonus credits.", { id: 'three', gap: 0.08 }),
  LN('maddie', "Wait… so I get *free AI videos* *every single day?!*", "[amazed, laughing] Wait... so I get free AI videos every single day?!", { id: 'wow', gap: 0.08 }),
  LN('claude', "Every day. *Use them or lose them* — they *reset*.", "[dry, British accent] Every day. Use them or lose them, they reset.", { id: 'reset', gap: 0.08 }),
  LN('maddie', "Want the names? Comment *FREE*… or *send this reel* to my DMs.", "[leaning in, excited] Want the names? Comment FREE... or send this reel to my DMs.", { id: 'cta', gap: 0.08 }),
  LN('claude', "And send it to your friend *who's still paying*.", "[dry, teasing, British accent] And send it to your friend who's still paying.", { id: 'send', gap: 0.08 }),
];
