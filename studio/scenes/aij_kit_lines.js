/* RAW Maddie clip for the ChatGPT-vs-Claude editing test (style-kit version). One continuous natural take, no pause trimming. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "ChatGPT's new 6.3 Astra just dropped… and people are saying it edits better than Claude. So I gave both of them this exact video, with the same prompt and the same style kit. 3D glass cards, glowing text, and big words flying past my face. One try each. No fixing allowed. And honestly? A good edit isn't about how many effects you use. It's about knowing which ones to use… and when. Comment SYSTEM, and I'll send you the exact prompt and style kit for both ChatGPT and Claude, with setup steps. Follow… tomorrow I'm testing the next one.", "", { id: 'all', gap: 0 }),
];
