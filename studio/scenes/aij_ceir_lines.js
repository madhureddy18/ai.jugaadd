/* reel: Sanchar Saathi CEIR — block a lost/stolen phone on every network. Source: PIB 30 Apr 2026 (PRID 2256945): 50,48,516 blocked, 10,25,928 recovered. Steps: CEIR user manual (ceir.sancharsaathi.gov.in). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… my dad's phone got *stolen*. Police just said, \"we'll see.\"", "[sigh] Hey Claude... my dad's phone got stolen. Police just said, we'll see.", { id: 'hook', gap: 0 }),
  LN('claude', "Over *50 lakh* stolen phones are already blocked in India. Over *10 lakh* came back.", "Over fifty lakh stolen phones are already blocked in India. Over ten lakh came back.", { id: 'num', gap: 0.18 }),
  LN('maddie', "Wait… *how*?!", "[surprise-oh] Wait... how?!", { id: 'how', gap: 0.18 }),
  LN('claude', "*Sanchar Saathi*. A free government site. Step one: police complaint, and a new SIM on his old number.", "Sanchar Saathi. A free government site. Step one: police complaint, and a new SIM on his old number.", { id: 's1', gap: 0.18 }),
  LN('claude', "Step two: tap *Block lost phone*. Enter the *IMEI* from the box, and the complaint number.", "Step two: tap Block lost phone. Enter the I M E I from the box, and the complaint number.", { id: 's2', gap: 0.18 }),
  LN('claude', "Now that phone is *blocked* on every network in India. Put in any SIM, and it gets *traced*.", "Now that phone is blocked on every network in India. Put in any SIM, and it gets traced.", { id: 'dead', gap: 0.18 }),
  LN('maddie', "And if we get it *back*?", "[question-en] And if we get it back?", { id: 'back', gap: 0.18 }),
  LN('claude', "Step three: save the *request ID*. Found it? Use that ID to *unblock*.", "Step three: save the request I D. Found it? Use that I D to unblock.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Why did *nobody* tell my dad this?!", "[dissatisfaction-hnn] Why did nobody tell my dad this?!", { id: 'nobody', gap: 0.18 }),
  LN('claude', "Comment *BLOCK*, and I'll DM you the link.", "Comment BLOCK, and I'll D M you the link.", { id: 'cta', gap: 0.18 }),
];
