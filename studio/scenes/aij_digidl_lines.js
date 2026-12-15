/* reel: DigiLocker (digilocker.gov.in, MeitY, free) — fetch your Driving Licence + vehicle RC as issued documents. MoRTH advisory RT-11036/64/2017-MVL (Aug 2018), via Kerala Police circular 25/2018: documents in DigiLocker/mParivahan "are deemed to be legally recognised at par with the original documents"; no physical seizure. Issued documents only, not uploaded scans. Hook number: DigiLocker "more than 72.43 crore" registered users — MeitY Minister Ashwini Vaishnaw, Rajya Sabha, 12 Aug 2026 (digilocker.gov.in shows "70+ Crore"). Checked 15 Dec 2026. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… *traffic police* stopped me. My *licence is at home!*", "[panicked, out of breath, fast] Hey Claude... traffic police stopped me. My licence is at home!", { id: 'hook', gap: 0 }),
  LN('claude', "It's in your *pocket*. *72 crore+ users* are already on *DigiLocker*.", "[calm, dry, quick, British accent] It's in your pocket. Seventy-two crore users are already on DigiLocker.", { id: 'num', gap: 0.12 }),
  LN('maddie', "*Seventy-two crore?!* Wait… my licence is *on my phone?*", "[surprised, fast] Seventy-two crore?! Wait... my licence is on my phone?", { id: 'shock', gap: 0.12 }),
  LN('claude', "Step one: open *DigiLocker*. Sign in with your *mobile number*.", "[helpful, brisk, British accent] Step one: open DigiLocker. Sign in with your mobile number.", { id: 's1', gap: 0.12 }),
  LN('claude', "Step two: search *Driving Licence*. Enter your *licence number*. Get it.", "[clear, brisk, British accent] Step two: search Driving Licence. Enter your licence number. Get it.", { id: 's2', gap: 0.12 }),
  LN('claude', "Step three: search *Registration*. Add your bike's *RC* too.", "[steady, brisk, British accent] Step three: search Registration. Add your bike's RC too.", { id: 's3', gap: 0.12 }),
  LN('maddie', "And the police *accept that?*", "[doubtful, quick] And the police accept that?", { id: 'doubt', gap: 0.12 }),
  LN('claude', "The *transport ministry* says: treat them like *the originals*. Just show the *issued copy*, not a photo.", "[firm, reassuring, British accent] The transport ministry says: treat them like the originals. Just show the issued copy, not a photo.", { id: 'legal', gap: 0.12 }),
  LN('maddie', "Comment *DIGI*… I'll send you *the steps*.", "[friendly, excited] Comment DIGI... I'll send you the steps.", { id: 'cta', gap: 0.12 }),
  LN('claude', "And send this to your friend who *rides every day*.", "[warm, teasing, British accent] And send this to your friend who rides every day.", { id: 'send', gap: 0.12 }),
];
