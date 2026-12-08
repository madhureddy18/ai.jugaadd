/* reel: Sanchar Saathi CEIR — block a lost/stolen phone on every network. Source: PIB 30 Apr 2026 (PRID 2256945): 50,48,516 blocked, 10,25,928 recovered. Steps: CEIR user manual (ceir.sancharsaathi.gov.in). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… my dad's phone got *stolen*. Police said, \"we'll see.\"", "[sigh] Hey Claude... my dad's phone got stolen. Police said, we'll see.", { id: 'hook', gap: 0 }),
  LN('claude', "Over *50 lakh* stolen phones are blocked in India. Over *10 lakh* came back.", "Over fifty lakh stolen phones are blocked in India. Over ten lakh came back.", { id: 'num', gap: 0.18 }),
  LN('maddie', "Wait… *how*?!", "[surprise-oh] Wait... how?!", { id: 'how', gap: 0.18 }),
  LN('claude', "*Sanchar Saathi*. Free, from the government. Step one: police complaint, and a new SIM on his number.", "Sanchar Saathi. Free, from the government. Step one: police complaint, and a new SIM on his number.", { id: 's1', gap: 0.18 }),
  LN('claude', "Step two: tap *Block lost phone*. Enter the *IMEI* from the box.", "Step two: tap Block lost phone. Enter the I M E I from the box.", { id: 's2', gap: 0.18 }),
  LN('claude', "Now it's *blocked* on every network in India. Any new SIM, and it gets *traced*.", "Now it's blocked on every network in India. Any new SIM, and it gets traced.", { id: 'dead', gap: 0.18 }),
  LN('maddie', "And if we get it *back*?", "[question-en] And if we get it back?", { id: 'back', gap: 0.18 }),
  LN('claude', "Step three: save the *request ID*. That's how you *unblock* it.", "Step three: save the request I D. That's how you unblock it.", { id: 's3', gap: 0.18 }),
  LN('claude', "Comment *BLOCK*. I'll DM you the link.", "Comment BLOCK. I'll D M you the link.", { id: 'cta', gap: 0.18 }),
];
