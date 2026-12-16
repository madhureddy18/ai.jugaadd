/* ChatGPT video editor setup tutorial — Maddie solo; edit done by ChatGPT. Comment EDITOR → p/editor/ */
const LN = (who, text, say, o = {}) => { const sy = say || text.replace(/\*/g, ''); return { who, text, say: sy.replace(/\[[^\]]+\]\s*/g, ''), omni: o.omni || sy, ...o }; };
window.JR_LINES = [
  LN('maddie', "ChatGPT just became a faster video editor than Claude.", "", { id: 'hook', gap: 0 }),
  LN('maddie', "Its new 6.3 Astra model edited this whole reel from one prompt, in about seven minutes.", "", { id: 'proof', gap: 0.1 }),
  LN('maddie', "This is the only setup you'll ever need to make it edit for you.", "", { id: 'only', gap: 0.1 }),
  LN('maddie', "And you don't even need to comment. Just screenshot as we go.", "", { id: 'shot', gap: 0.1 }),
  LN('maddie', "First, open ChatGPT and switch to Work.", "", { id: 's1', gap: 0.1 }),
  LN('maddie', "Make a new project, call it Video Editor, and open a new chat inside it.", "", { id: 's2', gap: 0.1 }),
  LN('maddie', "Pick 6.3 Astra, and set the effort as high as your plan allows.", "", { id: 's3', gap: 0.1 }),
  LN('maddie', "Now paste this setup prompt. It installs three things: ffmpeg for cutting, a motion graphics kit, and faster-whisper for captions from your own voice.", "", { id: 's4', gap: 0.1 }),
  LN('maddie', "Then give it my free style pack: effects, caption styles, and motion presets.", "", { id: 's5', gap: 0.1 }),
  LN('maddie', "Next, use this prompt to make an instructions file. It'll ask for your brand colours and your style.", "", { id: 's6', gap: 0.1 }),
  LN('maddie', "Open a new chat, drop in your raw video, and a reel you love as a reference.", "", { id: 's7', gap: 0.1 }),
  LN('maddie', "Tell it exactly what you like about that reference.", "", { id: 's8', gap: 0.1 }),
  LN('maddie', "Ask for a storyboard first, so you can change things before you export.", "", { id: 's9', gap: 0.1 }),
  LN('maddie', "Want every prompt and my style pack? Comment Editor... or send this reel to my DMs.", "", { id: 'cta', gap: 0.1 }),
  LN('maddie', "And follow for more.", "", { id: 'follow', gap: 0.1 }),
];
