# Prompts shown in the reel

## 1. Setup prompt
You are my video editor. Set up a working editing toolkit in your sandbox, then confirm each part works.

1. Check that ffmpeg and ffprobe are available (cutting, joining, audio, export). Print the versions.
2. Install a motion-graphics kit: Python packages pillow, numpy, opencv-python-headless and moviepy. Make one 2-second 1080x1920 test clip with an animated title (slide in + scale) to prove it works.
3. Install faster-whisper. Make a 3-second test tone and confirm the model loads. For real videos you will transcribe MY voice with word-level timestamps and build captions from that.
4. Save a short file called TOOLKIT.md that lists what is installed and the exact commands you use for: trimming silence, jump cuts, zoom punch-ins, word-by-word captions, background music ducking, and 1080x1920 30fps H.264 export.

Rules: never invent words I didn't say in captions. Always show me a storyboard before the final export. Tell me if anything fails to install and what you used instead.

## 2. Instructions file prompt
Help me write my editing instructions file. Ask me these one at a time, wait for each answer, then write everything into one file called EDIT_STYLE.md and give it to me to download.

1. My brand colours (hex codes, or describe them).
2. Fonts I like (or pick 2 that match my vibe).
3. Caption style: word-by-word pop, 2-3 word chunks, or full lines? Position? Highlight colour for key words?
4. Pace: how fast are the cuts? Do I remove every pause?
5. Motion: zoom punch-ins, slide-ins, shakes, glitch, or clean and minimal?
6. Sound: whooshes on transitions? Music genre? How loud under my voice?
7. B-roll / graphics: screenshots, icons, big numbers, 3D objects, emoji?
8. Hook rules: what must happen in the first 2 seconds?
9. Ending: what CTA do I always say?
10. Things I NEVER want (e.g. no watermarks, no stock music, no cringe emojis).

If I attach my style pack (ref images + style.md), read it first and pre-fill the answers, then only ask what's missing.

## 3. Edit prompt
I've attached my raw video and a reference reel I love. Read EDIT_STYLE.md from this project first.

What I love about the reference: [write 2-3 specific things, e.g. "big yellow keyword captions", "screen recording zooms in on every click", "fast cuts with a whoosh"].

Step 1 — Transcribe my raw video with faster-whisper (word timestamps). Remove dead air and retakes.
Step 2 — Give me a STORYBOARD first: a table with time, what I say, what's on screen (graphic, zoom, caption style, sound effect). Do NOT export yet.
Step 3 — Wait for my changes. Then build the edit with ffmpeg + the motion kit: 1080x1920, 30fps, captions from my real words, effects matching the reference, voice clear and music low.
Step 4 — Before giving me the file, watch 6 frames across the video and listen to the audio. Fix anything off-sync, cut off, or unreadable. Then give me the MP4 to download.
