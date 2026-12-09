/* reel: Squoosh (Google Chrome Labs, free, open source) — shrink a photo under 50 KB for exam/govt forms, in the browser. Sources: github.com/GoogleChromeLabs/squoosh README (local processing, no upload); PIB 3 May 2026 (Ministry of Education): NEET (UG) 2026 for nearly 23 lakh registered candidates. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… the form says photo under *50 KB*. Mine is *4 MB*!", "[dissatisfaction-hnn] Hey Claude... the form says photo under fifty K B. Mine is four M B!", { id: 'hook', gap: 0 }),
  LN('claude', "Nearly *23 lakh* students registered for NEET this year. Every form wants a *tiny photo*.", "Nearly twenty three lakh students registered for NEET this year. Every form wants a tiny photo.", { id: 'num', gap: 0.18 }),
  LN('maddie', "So I pay the *cyber cafe* again?", "[question-en] So I pay the cyber cafe again?", { id: 'cafe', gap: 0.18 }),
  LN('claude', "Nope. *Squoosh*. Free, made by *Google*. Step one: open *squoosh.app*, and drop your photo in.", "Nope. Squoosh. Free, made by Google. Step one: open squoosh dot app, and drop your photo in.", { id: 's1', gap: 0.18 }),
  LN('claude', "Step two: pick *MozJPEG*, and turn on *Resize* to shrink it.", "Step two: pick M O Z JPEG, and turn on Resize to shrink it.", { id: 's2', gap: 0.18 }),
  LN('claude', "Step three: slide the *quality* down, till the size says under *50 KB*. *Download*.", "Step three: slide the quality down, till the size says under fifty K B. Download.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Whoa… under *50*! And it still looks *clear*!", "[surprise-oh] Whoa... under fifty! And it still looks clear!", { id: 'wow', gap: 0.18 }),
  LN('claude', "And your photo never gets *uploaded*. It all happens on your *phone*.", "And your photo never gets uploaded. It all happens on your phone.", { id: 'safe', gap: 0.18 }),
  LN('claude', "*Send* this reel to me in a DM, and I'll send you the *link*.", "Send this reel to me, in a D M. And I'll send you the link.", { id: 'cta', gap: 0.18 }),
];
