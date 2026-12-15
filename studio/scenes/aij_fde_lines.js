/* reel v2: "11 free courses for a $300K job" — Maddie solo (no bot). Inspired by @dan.ai.telugu's FDE reel. Course names/links NOT shown (blurred/locked) — sent by DM.
   Facts (checked 15 Dec 2026): Anthropic FDE posted base $200k–$320k (tryexponent). Claude Frontier Academy: $100M, 10,000 Frontier Deployed Engineers by end of 2027 (anthropic.com/news/claude-frontier-academy, 2 Oct 2026).
   FDE learning path: 11 free self-paced courses ~9.5 h on the partner site (Claude Partner Network); 7 have public free versions on academy.claude.com; next step Claude Certified Developer – Foundations exam (API, tool use, agents).
   Fine print (partner-only path, paid exam, nominated academy) goes on the DM page p/fde/, per Maddyy. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Anthropic just released *11 free courses*… for a job that pays *$200,000 to $300,000* a year.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "But most people don't even know this job's *name*.", "", { id: 'name', gap: 0.08 }),
  LN('maddie', "It's called *Forward Deployed Engineer*. *FDE*.", "", { id: 'title', gap: 0.08 }),
  LN('maddie', "Simple meaning: a company buys Claude… but doesn't know how to use it. *You go to their office and make it work*.", "", { id: 'what', gap: 0.08 }),
  LN('maddie', "For example, a *bank* wants Claude to answer customers' *loan questions*. You connect Claude to their systems, test it, and *launch it*.", "", { id: 'bank', gap: 0.08 }),
  LN('maddie', "And people with this skill? *Very hard to find*.", "", { id: 'hard', gap: 0.08 }),
  LN('maddie', "That's why Anthropic is putting *$100 million* into it… to train *10,000 engineers* by the end of *2027*.", "", { id: 'money', gap: 0.08 }),
  LN('maddie', "Those 11 courses start simple: what Claude is *good at*, and where it *makes mistakes*… then *Claude Code*, *MCP*, and *AI agents*.", "", { id: 'path', gap: 0.08 }),
  LN('maddie', "And the real point? They get you ready for the *Claude Certified Developer exam*, which tests exactly these. Building with Claude, tools, and agents.", "", { id: 'exam', gap: 0.08 }),
  LN('maddie', "Want all 11 course links and the exam details? Comment *FDE*… or *send this reel* to my DMs.", "", { id: 'cta', gap: 0.08 }),
  LN('maddie', "And *follow* for more free AI courses like this.", "", { id: 'send', gap: 0.08 }),
];
