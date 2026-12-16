/* "5 free Claude Code plugins" — Maddie solo, inspired by @nick_saraev's format; our own verified picks (Dec 2026):
   claude-mem (thedotmack, open source), Headroom (headroom-ai, open source), claude-code-setup + claude-md-management (official, claude-plugins-official), task-observer (rebelytics, open source).
   Swapped out OmniRoute (free-provider proxy: security/terms concerns). Install commands blurred in reel, sent by DM (p/plugins/). */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "If you use Claude Code without these *5 free plugins*… you're doing *double the work*.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "*Save this reel* right now… you'll need it.", "", { id: 'save', gap: 0.1 }),
  LN('maddie', "Number one: *Claude Mem*. Claude forgets everything when you close it. This gives it *memory* across every session.", "", { id: 'mem', gap: 0.15 }),
  LN('maddie', "Number two: *Headroom*. It squeezes what Claude reads before it's sent… so the same work uses *fewer tokens*.", "", { id: 'head', gap: 0.15 }),
  LN('maddie', "Number three: *Claude Code Setup*. This one's *official*, from Anthropic. It scans your project and tells you exactly which skills, hooks and tools to add.", "", { id: 'setup', gap: 0.15 }),
  LN('maddie', "Number four: *CLAUDE.md Management*. Also official. It keeps the file Claude reads first *clean and up to date*.", "", { id: 'md', gap: 0.15 }),
  LN('maddie', "And number five: *Task Observer*. It watches how you work… and suggests *better skills* over time.", "", { id: 'obs', gap: 0.15 }),
  LN('maddie', "Want all five with the exact install commands? Comment *PLUGIN*… or *send this reel* to my DMs.", "", { id: 'cta', gap: 0.15 }),
  LN('maddie', "And *follow* for more free AI tools.", "", { id: 'follow', gap: 0.15 }),
];
