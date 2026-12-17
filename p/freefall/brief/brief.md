# Brief: @maddiee.makess reel — "Free Skydive" (PREMIUM EDIT)

9:16 reel, 1080x1920, 30fps, ~42s. YOU make the full edit. This must look PREMIUM — like a top tech-creator / Apple-keynote-level motion edit, not a template. Files are in this folder (same URL base as this brief).

## Files
- voice.wav — final voice-over (timeline master, do not retime).
- words.json — line start times + word timestamps. Captions ONLY from these words.
- maddie.mp4 + maddie_matte.mp4 — presenter "Maddie" (3D character, blue tee), lip-synced; matte white = Maddie. Key him out.
- freefall_real_demo.mp4 — 5s of the REAL app (talk → it clicks). Use it in "how".
- style_ref_v1_*.jpg — the previous version the creator loved (dark studio, glass windows, neon chips). Match and EXCEED this quality. Do not copy its captions.

## Layout
- Maddie bottom ~42% (head around y≈1150), always present; small energy moves (punch-in on hook, bounce on CTA). He can briefly shrink to a corner bubble during the "watch" demo so the Mail demo gets more space, then return.
- Top ~55%: motion graphics. Captions between visuals and Maddie's head (y≈1000), never on his face.

## Premium look (must have)
- Background: deep black-navy studio with soft volumetric light beams, slow parallax bokeh, subtle film grain. Accent cyan #3DF5FF + orange #FF6A2B (Freefall orange).
- UI as glassmorphism windows: rounded 28px, frosted blur, 1px light border, big soft shadow, slight 3D tilt/perspective that settles.
- Motion: every move eased (expo/back easing), overshoot on pops, directional motion blur on fast moves, whip-pans and glitch/RGB cuts between sections (3-4 frames), light sweeps on titles, camera push-ins.
- Captions: bold, 2-3 word chunks, white with key words in yellow #FFD23F, pop-scale in, soft shadow.
- Sound design: whoosh on every transition, pops/clicks on UI actions, typing ticks during typing, bass hit on price, riser into CTA, light modern electronic music −20 dB under voice.
- No watermark, no real logos, NEVER show the GitHub repo name/owner/URL.

## Timeline (line start → visuals)
- **0.45s** — "OpenAI's new Skydive lets you talk to your computer… and it does the work for you."
  - HOOK (0–1s must stop the scroll). Open on a sleek dark macOS desktop that tilts in 3D toward camera; a glowing mic orb pulses and the words "talk to your computer" become a live waveform. Kinetic title: "TALK → IT WORKS" slams in, light sweep across it. Badge "OpenAI · Skydive". Fast push-in, motion blur.
- **5.71s** — "But it costs a hundred dollars a month. Now there's a free version. Thirteen thousand stars on GitHub in three days."
  - Glass price card "$100 / month" drops with weight + bass hit, then a red slash rips through it → "$0" with RGB glitch. "FREE VERSION" neon chip. Then a GitHub-style star counter spins 0 → 13,000 with particle stars bursting. NEVER show the repo name/owner/URL — blur any text that could identify it.
- **12.46s** — "Here's how it works. Just open it and talk… 'email Rahul the report.'"
  - "HOW IT WORKS" title wipe. Use freefall_real_demo.mp4 (real app footage) inside a floating glass laptop/window frame with a soft reflection, then cut to: Maddie's spoken words appear as a chat bubble typed live: "Email Rahul the report" with a glowing mic pill.
- **16.53s** — "And watch. It opens Mail… types the email… attaches the file… and sends it by itself."
  - THE MONEY SHOT — a realistic macOS recreation (build it yourself, premium): Dock → Mail icon bounces & opens (scale from icon), New Message window, "To: Rahul" types itself, subject + body type letter-by-letter with a ghost cursor moving on its own (no hand), a "report.pdf" file flies in and attaches with a pop, cursor glides to Send → click ripple → window swooshes away → big ✓ "SENT" stamp. Sync each action to the words: opens Mail / types / attaches / sends. Punch-in zooms on each action.
- **23.54s** — "It can open apps, fill forms, find files… anything you'd do with a mouse."
  - Fast 3-panel montage (0.8s each) of more auto actions: an app launching, a form filling itself, a Finder search finding a file. Each on a tilted glass card, whip-pan transitions.
- **28.80s** — "Works on Mac and Windows… with ChatGPT, Claude, Gemini, or a free AI on your own laptop."
  - Two OS chips "Mac" and "Windows" slide in, then 4 model chips orbit/pop: ChatGPT, Claude, Gemini, "Local AI (free)". Use simple generic icons/wordmark text only, no official logos.
- **34.73s** — "Want the setup? Comment FREEFALL… or send this reel to my DMs."
  - Huge "FREEFALL" in a comment bubble with bounce + shimmer, paper-plane "or send to DMs". Riser into it. Hold 1.5s readable.
- **39.24s** — "And follow for more free AI tools."
  - Follow button tap with confetti sparkle, end card. Clean.

## Your steps
1. Download everything, check durations.
2. Write a short storyboard per line, then build it (don't wait for approval).
3. Render (ffmpeg + Python: pillow/numpy/opencv/moviepy, or anything you prefer). Key Maddie with the matte. Mix voice + music + SFX.
4. QA: check at least 20 frames + audio sync; fix anything off-screen, unreadable, cheap-looking, or covering Maddie's face. Make sure no repo name/URL is visible.
5. Export freefall_reel.mp4 (1080x1920, 30fps, H.264 + AAC) and give me the download.
