/* reel: 3 free GitHub repos for 3D characters (names hidden on screen, sent by DM): Hunyuan3D-2 (github.com/Tencent/Hunyuan3D-2, image → 3D model), UniRig (github.com/VAST-AI-Research/UniRig, Tsinghua + Tripo, auto skeleton/skinning), HY-Motion 1.0 (github.com/Tencent-Hunyuan/HY-Motion-1.0, text → 3D motion, 200+ motion categories). PUBG Mobile is co-developed by Tencent's LightSpeed Studios and Krafton → "two of them came from the company that co-made PUBG Mobile". Checked 12 Dec 2026. Montage clips: Big Buck Bunny + Caminandes: Gran Dillama (Blender Foundation / Blender Studio, CC BY), credited on screen + caption; framed as 'videos like these', not as made by the repos. */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('claude', "Hey Maddie… want *videos like these*? These *3 free GitHub repos* are where it starts. For *zero rupees*.", "[smug, British accent] Hey Maddie... want videos like these? These three free GitHub repos are where it starts. For zero rupees.", { id: 'hook', gap: 0 }),
  LN('maddie', "*WAIT.* Who made these?", "[shocked] WAIT. Who made these?", { id: 'who', gap: 0.08 }),
  LN('claude', "Two of them came from the company that *co-made PUBG Mobile*.", "[proud, British accent] Two of them came from the company that co-made PUBG Mobile.", { id: 'pubg', gap: 0.08 }),
  LN('claude', "The first one… drop in *one drawing*, and it becomes a *full 3D model*.", "[excited, British accent] The first one... drop in one drawing, and it becomes a full 3D model.", { id: 'one', gap: 0.08 }),
  LN('maddie', "Cool… but it's a *statue*. It can't *move*.", "[unimpressed] Cool... but it's a statue. It can't move.", { id: 'statue', gap: 0.08 }),
  LN('claude', "The second one gives it a *skeleton*. In *seconds*.", "[smug, British accent] The second one gives it a skeleton. In seconds.", { id: 'two', gap: 0.08 }),
  LN('maddie', "Okay… and the *moves*?", "[curious] Okay... and the moves?", { id: 'moves', gap: 0.08 }),
  LN('claude', "The third one? Just type *\"victory dance\"*…", "[smug, British accent] The third one? Just type victory dance...", { id: 'three', gap: 0.08 }),
  LN('maddie', "From *typing?!*", "[laughing] From typing?!", { id: 'typing', gap: 0.5 }),
  LN('claude', "Over *two hundred* kinds of moves. And I can *set them all up* for you.", "[proud, British accent] Over two hundred kinds of moves. And I can set them all up for you.", { id: 'many', gap: 0.08 }),
  LN('maddie', "Want the names? Comment *SKILL*… or *send this reel* to my DMs. I'll send you *all three*.", "[leaning in, excited] Want the names? Comment SKILL... or send this reel to my DMs. I'll send you all three.", { id: 'cta', gap: 0.08 }),
  LN('claude', "And share it with *your squad*. They'll ask you anyway.", "[dry, teasing, British accent] And share it with your squad. They'll ask you anyway.", { id: 'send', gap: 0.08 }),
];
