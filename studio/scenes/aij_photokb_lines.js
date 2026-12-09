/* reel (series A, Day 1): Claude builds a form photo & signature resizer → paisamap.online/photo-kb/. Sources: PIB 29 Jul 2026 (Ministry of Railways, "Indian Railways Strengthens Workforce Through Mission-Mode Recruitment"): approximately 4.5 crore candidates appeared in CBTs in the 2024 and 2025 exam cycle. Bank preset 200×230 px 20–50 KB / signature 140×60 px 10–20 KB: IPPB online application guidelines (Nov 2025, IBPS-style). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… my form got *rejected*. Again. *Photo size* wrong!", "[dissatisfaction-hnn] Hey Claude... my form got rejected. Again. Photo size wrong!", { id: 'hook', gap: 0 }),
  LN('claude', "About *4.5 crore* people sat *railway exams* in just two years. Every form wants an *exact* photo size.", "About four and a half crore people sat railway exams, in just two years. Every form wants an exact photo size.", { id: 'num', gap: 0.18 }),
  LN('maddie', "Can't you just… *build* something?", "[question-en] Can't you just... build something?", { id: 'ask', gap: 0.18 }),
  LN('claude', "Give me two minutes. A tool that hits the *exact size*. Pixels *and* KB.", "Give me two minutes. A tool that hits the exact size. Pixels, and K B.", { id: 'b1', gap: 0.18 }),
  LN('claude', "Crop to the form's box, *whiten* the background, and it finds the right *quality* by itself.", "Crop to the form's box, whiten the background, and it finds the right quality by itself.", { id: 'b2', gap: 0.18 }),
  LN('claude', "Done. It's *live*, and it's *free*.", "Done. It's live, and it's free.", { id: 'live', gap: 0.18 }),
  LN('maddie', "Okay, bank form. *200 by 230*, under *50 KB*.", "Okay, bank form. Two hundred by two thirty, under fifty K B.", { id: 'use1', gap: 0.18 }),
  LN('claude', "Pick the *preset*, drop your photo, drag it to fit.", "Pick the preset, drop your photo, drag it to fit.", { id: 'use2', gap: 0.18 }),
  LN('maddie', "Whoa! *Exact size*, white background, *under 50*!", "[surprise-oh] Whoa! Exact size, white background, under fifty!", { id: 'wow', gap: 0.18 }),
  LN('claude', "Signatures too. And your photo *never leaves* your phone.", "Signatures too. And your photo never leaves your phone.", { id: 'safe', gap: 0.18 }),
  LN('claude', "Comment *SIZE*, and I'll send you the *link*.", "Comment SIZE, and I'll send you the link.", { id: 'cta', gap: 0.18 }),
];
