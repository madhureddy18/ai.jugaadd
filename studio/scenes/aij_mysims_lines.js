/* reel: Sanchar Saathi (DoT, free) — "Know Mobile Connections in Your Name" (tafcop.sancharsaathi.gov.in): log in with your mobile + OTP, see every connection taken on your ID across operators, mark "This is not my number" / "Not required" → Report; reported connections are re-verified and disconnected if they fail (sancharsaathi.gov.in FAQ, checked 12 Dec 2026). Hook number: "more than 4 crore citizen requests on knowing mobile connections in their name were resolved" — Ministry of Communications via AIR News (newsonair.gov.in), 5 Oct 2026. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… can someone get a *SIM in MY name*? Without me *even knowing*?", "[worried, whispering, urgent] Hey Claude... can someone get a SIM card in MY name? Without me even knowing?", { id: 'hook', gap: 0 }),
  LN('claude', "They can. That's why *4 crore+ requests* to check this… have already been *resolved*.", "[calm, serious, British accent] They can. That's why over four crore requests to check this... have already been resolved.", { id: 'num', gap: 0.18 }),
  LN('maddie', "*Four crore?!* Okay, how do I *check mine*?", "[shocked] Four crore?! Okay, how do I check mine?", { id: 'shock', gap: 0.18 }),
  LN('claude', "Free government site: *Sanchar Saathi*. Tap *Know mobile connections in your name*.", "[clear, helpful, British accent] Free government site. Sanchar Saathi. Tap: Know mobile connections in your name.", { id: 's1', gap: 0.18 }),
  LN('maddie', "Number… *OTP*… in.", "[focused, quick] Number... OTP... in.", { id: 's2', gap: 0.18 }),
  LN('claude', "Every number taken on *your ID*. *Every network*. One list.", "[steady, British accent] Every number taken on your ID. Every network. One list.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Wait… I've *never seen* this number.", "[alarmed, suspicious] Wait... I've never seen this number.", { id: 'wow', gap: 0.18 }),
  LN('claude', "Tap *Not my number*. *Report*. They re-verify it, and if it's fake, it gets *cut*.", "[firm, reassuring, British accent] Tap: Not my number. Report. They re-verify it, and if it's fake, it gets cut.", { id: 's4', gap: 0.18 }),
  LN('maddie', "*Send this reel* to my DMs… I'll send you *the link*.", "[friendly, excited] Send this reel to my DMs... I'll send you the link.", { id: 'cta', gap: 0.18 }),
  LN('claude', "And send it to your *family group*. It takes *one minute*.", "[warm, teasing, British accent] And send it to your family group. It takes one minute.", { id: 'send', gap: 0.18 }),
];
