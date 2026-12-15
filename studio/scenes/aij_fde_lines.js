/* reel: "The $300K job nobody knows about" — Maddie solo (no bot). Inspired by @dan.ai.telugu's FDE reel. Course names/links NOT shown (blurred/locked) — sent by DM.
   Facts (checked 15 Dec 2026): Anthropic FDE posted base $200k–$320k (tryexponent). Claude Frontier Academy: $100M, 10,000 Frontier Deployed Engineers by end of 2027 (anthropic.com/news/claude-frontier-academy, 2 Oct 2026).
   FDE learning path: 11 free self-paced courses ~9.5 h on the partner site (Claude Partner Network members); shares 9 courses with the free Claude Developer path; next step Claude Certified Developer – Foundations exam.
   Fine print (partner-only path, paid exam, nominated academy) goes on the DM page p/fde/, per Maddyy. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "Anthropic just released a *free course path*… for a job that pays *$200,000 to $300,000* a year.", "[hyped, leaning in, fast] Anthropic just released a free course path... for a job that pays two to three hundred thousand dollars a year.", { id: 'hook', gap: 0 }),
  LN('maddie', "Most people don't even know this job exists. *Forward Deployed Engineer*. *FDE*.", "[surprised] Most people don't even know this job exists. Forward Deployed Engineer. F. D. E.", { id: 'title', gap: 0.08 }),
  LN('maddie', "You walk into a company… and make *Claude* work in their *real business*. Banks. Hospitals. Shops.", "[explaining, energetic] You walk into a company... and make Claude work in their real business. Banks. Hospitals. Shops.", { id: 'what', gap: 0.08 }),
  LN('maddie', "Very few people have this skill. That's why Anthropic is putting *$100 million* into it… to train *10,000 engineers* by the end of *2027*.", "[serious, impressed] Very few people have this skill. That's why Anthropic is putting one hundred million dollars into it... to train ten thousand engineers by the end of twenty twenty-seven.", { id: 'money', gap: 0.08 }),
  LN('maddie', "The FDE path has *11 courses*. *Free*.", "[excited] The F. D. E. path has eleven courses. Free.", { id: 'courses', gap: 0.08 }),
  LN('maddie', "From the *basics*… all the way to building your own *AI agents*.", "[building up] From the basics... all the way to building your own AI agents.", { id: 'path', gap: 0.08 }),
  LN('maddie', "And the real point? This path gets you ready for the *Claude Certified Developer* exam.", "[confident, pointing] And the real point? This path gets you ready for the Claude Certified Developer exam.", { id: 'exam', gap: 0.08 }),
  LN('maddie', "Want all the free course links and the exam details? Comment *FDE*… or *send this reel* to my DMs.", "[excited, leaning in] Want all the free course links and the exam details? Comment F. D. E.... or send this reel to my DMs.", { id: 'cta', gap: 0.08 }),
  LN('maddie', "And *follow* for more free AI courses like this.", "[friendly] And follow for more free AI courses like this.", { id: 'send', gap: 0.08 }),
];
