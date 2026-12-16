/* RAW clip for the "ChatGPT vs Claude edit" reel: plain Maddie talking head, NO graphics. This raw file is what gets handed to ChatGPT 6.3 Astra and to Claude with the same prompt. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Creators and editors… thank me later.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "I gave the same raw video, and the same prompt, to ChatGPT's new 6.3 Astra… and to Claude.", "", { id: 'same', gap: 0.08 }),
  LN('maddie', "One prompt. One try. No editing app.", "", { id: 'one', gap: 0.08 }),
  LN('maddie', "So… who edited it better? ChatGPT, or Claude?", "", { id: 'who', gap: 0.08 }),
  LN('maddie', "Honestly? Both did things that would take me hours.", "", { id: 'both', gap: 0.08 }),
  LN('maddie', "Tell me who won in the comments… and comment PROMPT, I'll send you the exact prompt I used.", "", { id: 'cta', gap: 0.08 }),
  LN('maddie', "And follow for more AI tools like this.", "", { id: 'send', gap: 0.08 }),
];
