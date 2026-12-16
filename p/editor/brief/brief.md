# Brief: @maddiee.makess reel — "Make ChatGPT your video editor"

You are editing a 9:16 Instagram reel (1080x1920, 30fps, ~55.4s). YOU do the full edit. All files are in this folder (same URL base as this brief).

## Files
- voice.wav — final voice-over, 55.4s. Use it exactly as the timeline. Do not retime it.
- words.json — {"lines": line start times (s), "words": [word, start, end]} transcribed from voice.wav. Build captions ONLY from these words.
- maddie.mp4 — the presenter (3D character "Maddie", blue tee) talking, lip-synced to voice.wav, on a dark navy background. 1080x1920, 55.4s, no audio.
- maddie_matte.mp4 — white = Maddie, black = background. Use it as the alpha to cut Maddie out.
- step*.jpg — REAL screenshots of the ChatGPT steps (dark UI). Use them for the step visuals.
- prompts.md — the prompts (only show a few lines of each on screen).

## Layout (every frame)
- Bottom ~45%: Maddie (keyed with the matte), feet/hands may go off the bottom edge. Scale so his head sits around y≈1150. He stays the whole reel. Sometimes slide/zoom him slightly for energy (e.g. punch-in on the hook, small bounce on CTA).
- Top ~55%: the visuals for each line (windows, cards, icons) — motion graphics area.
- Captions: word-by-word / 2-3 word chunks, bold white with a YELLOW (#FFD23F) highlight on key words, placed between the visuals and Maddie's head (y≈1000). Never cover his face.
- Background: dark studio look — deep navy/black gradient with subtle moving grid or soft light streaks, faint film grain. NOT sky, NOT flat. Accent colours: electric cyan #3DF5FF and orange #FF8A3D.
- Step chip: top-left round badge with the step number, glows when it changes.
- No watermark, no logos except what's inside the screenshots, no extra text that isn't in this brief.

## Style
Premium, fast "screen-tutorial" motion graphics: floating rounded UI windows with soft shadows, animated cursor + click ripples, punch-in zooms on the important button, glitch/RGB-split cuts between steps (2-4 frames), whooshes on transitions, small pops on icons, a riser into the CTA. Light low background music (lo-fi/electronic) ducked well under the voice. Everything eased (no linear moves). Every line must have something moving.

## Timeline (line start in seconds → what's on top)
- **0.45s** — "ChatGPT just became a faster video editor than Claude."
  - HOOK. Big kinetic title "ChatGPT > Claude at editing?" — slam in with glitch + shake. Quick flash of a timeline UI being auto-cut.
- **3.72s** — "Its new 6.3 Astra model edited this whole reel from one prompt, in about seven minutes."
  - Fake-but-clean "edited in 7:00" timer counter ticking up beside a mini timeline; "6.3 Astra" badge pops. Word "ONE prompt" highlighted.
- **8.88s** — "This is the only setup you'll ever need to make it edit for you."
  - Card: "The only setup you need" with 5 numbered steps preview stacking in (1-5), then they collapse.
- **11.72s** — "And you don't even need to comment. Just screenshot as we go."
  - Camera-shutter flash + big "📸 SCREENSHOT THIS" stamp. Small hint "no need to comment".
- **14.43s** — "First, open ChatGPT and make a new project. Call it Video Editor."
  - STEP 1. Use step1_projects_plus.jpg then step1_name_video_editor.jpg inside a floating rounded window (soft shadow), animated cursor clicking "+" then typing "Video Editor". Step chip "1".
- **18.06s** — "Open a new chat inside that project."
  - STEP 2. step2_project_new_chat.jpg, zoom into the "New chat in Video Editor" box with a pulse ring. Chip "2".
- **19.92s** — "Pick 6.3 Astra, and slide the effort all the way up."
  - STEP 3. step3_pick_model.jpg → highlight "GPT-6.3 Astra"; then step3_effort_extra_high.jpg — punch-in zoom on the slider as it slides to "Extra High" with a whoosh. Chip "3".
- **22.94s** — "Now paste this setup prompt. It installs three things: ffmpeg for cutting, a motion graphics kit, and faster-whisper for captions from your own voice."
  - STEP 4. step4_paste_setup_prompt.jpg; then 3 icon tiles fly in on the words: "ffmpeg" (scissors), "motion kit" (sparkles), "faster-whisper" (caption bubble). Chip "4".
- **31.15s** — "Then give it my free style pack: effects, caption styles, and motion presets."
  - STEP 5. A zip/folder icon "Free Style Pack" opens and 3 cards fan out: Effects / Caption styles / Motion presets. Chip "5".
- **34.91s** — "Next, use this prompt to make an instructions file. It'll ask for your brand colours and your style."
  - STEP 6. Prompt card titled "Instructions file" (show 3 lines of the prompt from prompts.md #2, rest fades out) + colour swatches and font chips popping as "brand colours and style" is said. Chip "6".
- **39.50s** — "Open a new chat, drop in your raw video, and a reel you love as a reference."
  - STEP 7. Two file tiles drop into a chat box: "raw_video.mp4" and "reference_reel.mp4". Chip "7".
- **43.24s** — "Tell it exactly what you like about that reference."
  - STEP 8. Typed chat bubble: "I love the big yellow captions + zoom on every click". Chip "8".
- **45.38s** — "Ask for a storyboard first, so you can change things before you export."
  - STEP 9. A storyboard table (time | what I say | on screen) builds row by row, a red pen ticks a change, then an "Export" button lights up. Chip "9".
- **48.43s** — "Want every prompt and my style pack? Comment Editor... or send this reel to my DMs."
  - CTA. Huge word "EDITOR" in a comment bubble with bounce; small paper-plane "or send to DMs" icon. Keep 1.5s hold.
- **52.79s** — "And follow for more."
  - Follow button tap animation, end card.

## Steps for you
1. Download every file here. Check durations (voice.wav and maddie.mp4 are 55.4s).
2. Plan a storyboard per line from the timeline above (write it out briefly), then build it — do not wait for my approval.
3. Render with ffmpeg + Python (pillow/numpy/opencv/moviepy). Key Maddie with maddie_matte.mp4. Captions from words.json. Mix voice.wav (main) + music (−20 dB under voice) + SFX.
4. Check 8 frames across the video and the audio sync. Fix anything off-screen, unreadable, or overlapping Maddie's face.
5. Export final MP4: 1080x1920, 30fps, H.264, AAC, file name **editor_reel.mp4**, and give me the download.
