/* reel: "Stuck at 200 views?" — genuine version of the viral "views stuck at 200" format (no fake "secret setting"/support-message fix).
   Facts (checked 14 Dec 2026): Account Status shows if your content can't be recommended to non-followers (help.instagram.com/653964212890722).
   Adam Mosseri: "The top three signals that matter most for ranking are watch time, likes and sends" and sends matter more for unconnected content (socialmediatoday, 2025).
   Trial reels: shown to non-followers first. Our FREE trial reel got 31 comments, most of any reel since Nov 2026. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… every reel I post is *stuck at 200 views*. Is my account *dead?*", "[frustrated, fed up] Hey Claude... every reel I post is stuck at two hundred views. Is my account dead?", { id: 'ask', gap: 0 }),
  LN('claude', "*Not dead.* First, check *one real setting*.", "[calm, reassuring, British accent] Not dead. First, check one real setting.", { id: 'not', gap: 0.08 }),
  LN('claude', "Settings… *Account Status*. If it says some posts *can't be recommended*, that's your answer. *Fix or remove* those first.", "[British accent] Settings... Account Status. If it says some of your posts can't be recommended, that's your answer. Fix or remove those first.", { id: 'status', gap: 0.08 }),
  LN('claude', "*All green?* Then the problem isn't your account. It's *the reel*.", "[British accent] All green? Then the problem isn't your account. It's the reel.", { id: 'green', gap: 0.08 }),
  LN('claude', "Instagram's boss said it himself. *Watch time*, *likes* and *sends* decide your reach. And *sends* matter most for *new people*.", "[British accent, building up] Instagram's boss said it himself. Watch time, likes and sends decide your reach. And sends matter most for reaching new people.", { id: 'signals', gap: 0.08 }),
  LN('maddie', "Wait… so people have to *send my reel* to their *friends?*", "[shocked, amazed] Wait... so people have to send my reel to their friends?", { id: 'wow', gap: 0.08 }),
  LN('claude', "Exactly. And *test before you post*. *Trial reels* show it to strangers first. We tried it. The winner got our *most comments* in weeks.", "[smug, British accent] Exactly. And test before you post. Trial reels show it to strangers first. We tried it. The winner got our most comments in weeks.", { id: 'trial', gap: 0.08 }),
  LN('maddie', "Want the full stuck-at-200 checklist? Comment *STUCK*.", "[excited, leaning in] Want the full stuck-at-two-hundred checklist? Comment STUCK.", { id: 'cta', gap: 0.08 }),
  LN('claude', "And send this to your friend *who's stuck too*.", "[dry, teasing, British accent] And send this to your friend who's stuck too.", { id: 'send', gap: 0.08 }),
];
