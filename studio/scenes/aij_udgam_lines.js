/* reel: RBI UDGAM (free, RBI's official portal) — search unclaimed deposits across banks in one place. Sources: RBI FAQ on UDGAM (rbi.org.in FAQ Id=166: search by name + bank + PAN/DL/voter ID/passport/DOB, claim at the bank); RBI press release 5 Oct 2023 (30 banks, ~90% of DEA Fund by value); Rajya Sabha reply by MoS Finance Pankaj Chaudhary, 11 Aug 2026: ₹98,073 crore unclaimed deposits in RBI's DEA Fund as of 31 Jan 2026. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… Thatha had *old bank accounts*. What's *in them*?", "[sigh] Hey Claude... Thatha had old bank accounts. What's in them?", { id: 'hook', gap: 0 }),
  LN('claude', "Banks gave *₹98,073 crore* of unclaimed money to the *RBI*.", "Banks gave ninety eight thousand crore rupees of unclaimed money to the R B I.", { id: 'num', gap: 0.18 }),
  LN('maddie', "*Ninety-eight thousand crore?!* How do I check?", "[surprise-wa] Ninety eight thousand crore?! How do I check?", { id: 'shock', gap: 0.18 }),
  LN('claude', "*UDGAM*. Free, from the *RBI*. Step one: open *udgam.rbi.org.in*, sign up with your *mobile*.", "Udgam. Free, from the R B I. Step one: open udgam dot R B I dot org dot in, sign up with your mobile.", { id: 's1', gap: 0.18 }),
  LN('claude', "Step two: the *account holder's name*, the *banks*, and *PAN* or *date of birth*.", "Step two: the account holder's name, the banks, and PAN or date of birth.", { id: 's2', gap: 0.18 }),
  LN('claude', "Step three: got a *match*? Claim it at *that bank*.", "Step three: got a match? Claim it at that bank.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Even for *Thatha*?", "[surprise-oh] Even for Thatha?", { id: 'wow', gap: 0.18 }),
  LN('claude', "Yes, family can claim with the *right papers*. *Never pay* an agent.", "Yes, family can claim, with the right papers. Never pay an agent.", { id: 'safe', gap: 0.18 }),
  LN('claude', "Link's in the *first comment*. Send this to your *parents*.", "Link's in the first comment. Send this to your parents.", { id: 'cta', gap: 0.18 }),
];
