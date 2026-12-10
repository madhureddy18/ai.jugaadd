/* reel: RBI UDGAM (free, RBI's official portal) — search unclaimed deposits across banks in one place. Sources: RBI FAQ on UDGAM (rbi.org.in FAQ Id=166: search by name + bank + PAN/DL/voter ID/passport/DOB, claim at the bank); RBI press release 5 Oct 2023 (30 banks, ~90% of DEA Fund by value); Rajya Sabha reply by MoS Finance Pankaj Chaudhary, 11 Aug 2026: ₹98,073 crore unclaimed deposits in RBI's DEA Fund as of 31 Jan 2026. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[a-z-]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… Thatha had *old bank accounts*. Nobody knows what's *in them*.", "[sigh] Hey Claude... Thatha had old bank accounts. Nobody knows what's in them.", { id: 'hook', gap: 0 }),
  LN('claude', "Banks have handed *₹98,073 crore* of unclaimed money to the *RBI*. Nobody came for it.", "Banks have handed ninety eight thousand crore rupees of unclaimed money to the R B I. Nobody came for it.", { id: 'num', gap: 0.18 }),
  LN('maddie', "*Ninety-eight thousand crore?!* How do I even check?", "[surprise-wa] Ninety eight thousand crore?! How do I even check?", { id: 'shock', gap: 0.18 }),
  LN('claude', "*UDGAM*. Free, from the *RBI* itself. Step one: open *udgam.rbi.org.in* and sign up with your *mobile*.", "Udgam. Free, from the R B I itself. Step one: open udgam dot R B I dot org dot in, and sign up with your mobile.", { id: 's1', gap: 0.18 }),
  LN('claude', "Step two: type the *account holder's name*, pick the *banks*, add *PAN* or *date of birth*.", "Step two: type the account holder's name, pick the banks, and add PAN or date of birth.", { id: 's2', gap: 0.18 }),
  LN('claude', "Step three: found a match? Take it to *that bank*. They *pay it back*.", "Step three: found a match? Take it to that bank. They pay it back.", { id: 's3', gap: 0.18 }),
  LN('maddie', "Wait… even for *Thatha's* account?", "[question-en] Wait... even for Thatha's account?", { id: 'wow', gap: 0.18 }),
  LN('claude', "Yes. Family can claim with the *right papers*. And *never pay* anyone to find it.", "Yes. Family can claim, with the right papers. And never pay anyone to find it.", { id: 'safe', gap: 0.18 }),
  LN('claude', "Link's in the *first comment*. Send this to your *parents*.", "Link's in the first comment. Send this to your parents.", { id: 'cta', gap: 0.18 }),
];
