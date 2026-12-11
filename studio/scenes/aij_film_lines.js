/* reel: Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar, open source, by Lemomo / LemoLab) — 99 film styles for Claude; pick a style + a topic and Claude makes the film in code. README checked 11 Dec 2026 ("99 film styles"). Style clips on screen = short silent cuts of its demo films Impasto "The Colour of Rain", Ukiyo-e "Toward the Mountain", Low-poly Island "The Island That Grew" (CC BY 4.0, Lemo-Opuscar by Lemomo (LemoLab), trimmed + framed). The pressure-cooker teardown is our own 3D. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Hey Claude… can you make *these videos*? Is it *easy*? Is it *free*? Do I need *editing skills*?", "[curious, excited] Hey Claude... can you make these kind of videos? Is it easy? Is it free? Do I need editing skills?", { id: 'hook', gap: 0 }),
  LN('claude', "*Yes.* *Yes.* *Yes.* And… *no.*", "[dry, deadpan, British accent] Yes. Yes. Yes. And... no.", { id: 'yes', gap: 0.18 }),
  LN('maddie', "That's *too good*. Show me.", "[suspicious, half laughing] That's too good. Show me.", { id: 'show', gap: 0.18 }),
  LN('claude', "One free repo: *Lemo-Opuscar*. *99 film styles*. Give me a topic… and *pick a style*.", "[calm, proud, British accent] One free repo. Lemo Opuscar. Ninety-nine film styles. Give me a topic... and pick a style.", { id: 'repo', gap: 0.18 }),
  LN('maddie', "Okay… how a *pressure cooker* works. *Teardown* style.", "[testing, playful] Okay... how a pressure cooker works. Teardown style.", { id: 'test', gap: 0.18 }),
  LN('claude', "*Done.*", "[smug, British accent] Done.", { id: 'done', gap: 0.18 }),
  LN('maddie', "No *editing app*? No *timeline*? *Nothing?*", "[amazed, laughing] No editing app? No timeline? Nothing?", { id: 'wow', gap: 1.6 }),
  LN('claude', "Scenes, camera, music. I write *all of it in code*. You just bring *the idea*.", "[warm, British accent] Scenes, camera, music. I write all of it in code. You just bring the idea.", { id: 'code', gap: 0.18 }),
  LN('maddie', "Comment *FILM*… I'll send you *the repo*.", "[friendly, excited] Comment FILM... I'll send you the repo.", { id: 'cta', gap: 0.18 }),
  LN('claude', "And send this to the friend *still editing for hours*.", "[dry, teasing, British accent] And send this to the friend still editing for hours.", { id: 'send', gap: 0.18 }),
];
