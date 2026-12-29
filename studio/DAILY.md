# @maddiee.makess — automated series runbook (source of truth)

Set up 2026-12-07. Goal: **476 → 1,000 followers**. Maddyy approved fully automatic posting for both series;
do not wait for his approval. He only reviews series A builds after they post.
This file overrides older notes ("plan first, build on 'build it'", "no scheduling") for these two series only.


## ⛔ Skip days (Maddyy's instruction — check first)
- **13 Dec 2026: NO scheduled reel.** Maddyy asked on 12 Dec: "don't create any reel tomorrow from schedule". On 13 Dec, don't make or queue a reel (series A or B); just tell him in one line that today was skipped as he asked. The hand-made rig3d reel is already queued for 13 Dec 12:00 IST.

## What the numbers say (stats.json, refresh it every run)
- Winners = **useful freebie + comment/DM**: "Claude made this v2" 25.4K views · 457 shares · 1,060 saves · 644 comments;
  "13 free Claude skills" 38 shares · 75 saves; "Replica apps" 53 saves.
- Losers = generic "Why?" facts (rupee lines, biscuit holes, milk, train X): ~1–1.5K views, **0 shares, ~0 saves, ~0 comments → no follows.** Don't make those.
- Instagram ranks reels on watch time, then **sends per reach** (DM shares — the strongest signal for reaching non-followers), then likes per reach. Saves matter too.
  So every reel must be something a viewer would **send to a friend/parent** or **save for later**.
- Midday posts did as well or better than 7:30 PM ones.

## The two series
**B — "One useful thing a day" (daily, posts 12:30 PM IST).** One real, free, useful thing for people in India:
a government service, a phone/money safety trick, a free AI tool, a GitHub repo, a free website. Pick from `studio/TOPICS.md`
(first `todo` row) unless today's fresh scan (below) finds something clearly better — then add it to the top and use it.
**A — "Claude builds it" (Wed + Sat, posts 7:30 PM IST).** Claude actually builds a small free tool and publishes it on
**paisamap.online/<slug>/** (repo `madhureddy18/paisamap`, GitHub Pages with the custom domain — never on github.io links),
and the reel shows it being built + used. Pick the first `todo` row of `studio/BUILDS.md`.
On-screen chip "Day N" (N = row number) is allowed for A only. No "EP" labels anywhere.

## Fresh scan (B, 5 minutes max)
Web search for something new this week: GitHub trending, Product Hunt, Hacker News, Indian govt service launches (PIB, NPCI, RBI, DoT),
new free AI features. Only take it if it is **free (or has a real free tier), real, works in India, and useful to a normal person**.

## Verify before scripting (never skip — the page is Meta Verified)
- Open the official page (WebFetch). Confirm: it exists, the name/URL is exact, it is free (say "free tier" if limited), it works in India,
  and the 3 steps you will show are correct today. Note the source URL in the topic row.
- No scams, no "earn money fast", no piracy/mod APKs, no tools that need people to upload sensitive documents to unknown sites.
- If anything can't be confirmed, skip to the next topic and mark the row `skip: <reason>`.

## CTA rotation (Maddyy's rule: mix all three)
Look at the CTA of the last 3 queued/posted series reels (posted.json + queue/) and pick so the pattern runs
**COMMENT → SHARE → COMMENT → LINK → COMMENT → SHARE → …** (comments are the main follower engine because the DM has the follow gate).
1. **COMMENT** — caption ends "Comment <WORD> and I'll DM you the link 📩" (WORD = one short word). The reel's last line says
   "Comment <WORD>…" (spoken once, short). Add an automation to `autodm/automations.json` (copy the `game` entry shape):
   `id`, `keywords:[word]`, `caption_has: "#<tag>"`, `any_comment: true`, `follow_gate: true`, link to `p/<slug>/`,
   texts in the same friendly style, `active: true`. Put `#<tag>` (unique, e.g. `#find14`) in the caption.
2. **SHARE** — the reel ends "Send this reel to my DMs and I'll send you the link" + "📤 send it to someone who needs this".
   Same automation entry as COMMENT (shared reels match by `caption_has`), so both comments and DM-shares get the link with the follow gate.
   Caption: "📤 Send this reel to @maddiee.makess in DMs → I'll send the link. Or comment anything."
3. **LINK** — no DM needed: put the exact site/app name + URL in `first_comment` (post.py posts it as the first comment) and say
   "Link's in the first comment 👇" in the caption and the last line. Instagram links in comments aren't clickable, so also write the
   name people can search ("search 'Sanchar Saathi' on Google"). Still add the automation so comments get DMs too.
Every COMMENT/SHARE reel also gets a freebie page `p/<slug>/index.html` (copy the style of `p/game/`): what it is, the official link,
the 3 steps, a one-line safety note, "Follow @maddiee.makess for one useful thing every day".

## Numbers rule (Maddyy, 7 Dec 2026)
- Hooks and on-screen numbers are **big, real, sourced numbers** about the world — "₹78,000 crore unclaimed in Indian banks",
  "1.5 crore stolen phones traced" — checked on an official/news page today, with the source noted in the topic row.
- **Never use Maddyy's own numbers**: not his followers, views, likes, salary, spending, savings, or "my reel got 69 views" style lines.
  The characters can be Maddie and Claude, but the stats are never his.
- Never round up or invent a number. If you can't source it, don't show a number.

## Reel format (both series)
- 30–45 s for B, 45–60 s for A. Full 9:16, no bars, no watermark/handle, captions Fredoka placed high, yellow keywords.
- Maddie (blue tee, little fuller beard, human body, no blush) + the hover-bot mascot with headphones. Opens "Hey Claude…" (or "Hey Maddie…").
- Hook in the first 2 s = the pain ("My dad's phone got stolen…", "₹49,000 is sitting in your old bank account…"), then the find, then
  3 steps acted out as **real 3D scenes** (phone screen only when a step truly needs it), then the CTA. End card line: "📤 Send to someone who …".
- **Every reel looks new**: new set/location, palette and props that fit the topic (Maddyy found the same set every reel boring).
  Never the spiky burst-ray lighting. Log the look in the Look log below.
- Voices (from 2026-12-10): Gemini 3.8 TTS, Maddie = Charon, Claude = Schedar, temp 1.5 — copy `studio/voices/gemini/maddiee_voices.json`, run `voices-gemini.yml` (one request per reel). Old graduation voices `maddie_G`/`claude_G` retired. Emotion cues in [brackets],
  very short gaps between lines, not too fast.
- Cover = a strong frame from the reel (`tools/make_cover.py`). 5 hashtags max.

## How to make it (same kit as every earlier reel)
1. Clone `madhureddy18/insideyou-shorts` (branch `codevid-wip`, folder `codevid`) next to this repo. Use `gh api` REST only (GraphQL is blocked).
2. Write `studio/scenes/aij_<key>_lines.js` + `aij_<key>_body.js`. The quickest base is `studio/why/gen.py` + an `r_<key>.py`
   (see `r_rupee.py`) — change the SET, LIGHTS and WORLD so it looks new.
3. Voices: `studio/voices/aij_<key>.json` → dispatch `voices.yml` with that config → collect `voices-out-0..5` branches right after →
   put the wavs in `codevid/voice/aij_<key>/NN.wav` (+ `.real`). Transcribe (transcribe.yml) if timing needs it.
4. Preview grid with `studio/why/prev.sh <key> "<times>" real`; look at it. Fix anything broken (floating limbs, text off-screen,
   empty shots, overlapping captions). Then render (`node render.js`, CHROME_PATH from prev.sh).
5. Look at a contact sheet of the final MP4 (and listen to the start/end). Never queue a half-made reel.
6. Queue: `queue/<id>.mp4`, `queue/<id>.jpg`, `queue/<id>.json` (fields like `queue/nothing-saved.json`) with
   `"at": "<today>T12:30:00+05:30"` for B (if past 12:15, today 19:30; if a B reel is already queued today, tomorrow 12:30) and
   `"at": "<today>T19:30:00+05:30"` for A. post.yml posts it within 15 min of that time.
7. Mark the row `done <date> <id> <CTA>` in TOPICS.md / BUILDS.md, add the Look log line, commit
   (end messages with "Co-Authored-By: Claude <noreply@anthropic.com>"), pull --rebase, push.
8. Tell Maddyy (SendUserMessage + SendUserFile): topic, the MP4, posting time, CTA type, and one line on the new look.
   For A also the live tool link and "review it when you can". If anything failed, say what in 1–2 lines.

**Kit setup gotchas (learned 2026-12-08):** in `codevid` run `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install` and
`git apply` `studio/render-keywords.patch` + `render-docscore.patch` (without keywords the captions show literal `*stars*`;
`render-cinema.patch` conflicts, skip it). With real voices, copy the wavs (24 kHz mono) into `out/aij_<key>_work/voice/` plus a
`key.json` of `[who, say, speed||0]` per line, or render.js tries local TTS and fails. OmniVoice lines run long: compress pauses with
ffmpeg `silenceremove` (stop_duration 0.24, stop_silence 0.16) and keep B scripts to ~9 short lines (~100 words) to land ≤45 s.
After a caption-only fix, `node render.js <scene> --reuse-frames` re-muxes in seconds.

## Series A build rules
- Clone `madhureddy18/paisamap`. The tool goes in `<slug>/index.html` (static HTML/JS, phone-first, fast). Match the site's
  Fresh Mint look (see root `index.html`: Bricolage font from `/fonts/`, colours #f2f7f3 / #0b8f68 / #10261d), with a
  "← All free tools" link to `/` at the top. Add an entry to `tools.json` (slug, emoji, name, one line, tag, added = today).
  Never touch `/money/` or `CNAME`. Push to main; check https://paisamap.online/<slug>/ is live (GitHub Pages, a minute or two).
- **Nothing the user types or uploads leaves their phone** (no server, no analytics on inputs). Say so on the page.
- Actually useful and correct; cite the source of any numbers (rates, rules) on the page with the date checked.
- Test it in a headless browser (Playwright) at 390×844: it loads, the main flow works, no console errors.
- Footer: "Built with Claude for @maddiee.makess · free · nothing saved · Privacy" (link `/privacy.html`).
- The reel: "Hey Claude, people keep asking for X…" (with a big real number) → building montage (real 3D, code blocks becoming the tool)
  → Maddie uses it → the result → CTA (rotation above; the link is `https://paisamap.online/<slug>/`, say "paisamap dot online" out loud).

## Look log (one line per reel: date · id · set · palette · special prop)
- 2026-12-08 · ceir · rooftop terrace at dusk (parapet, black water tank, clothesline, string lights, tulsi pot, city skyline) + network control-room explainer · teal sky → coral sunset; navy/teal grid world with signal green/red · blue drum under the bot, wall of 154 phones going red/green, towers with beams, 3D complaint paper + SIM
- 2026-12-09 · squoosh · small-town net cafe at night (mustard walls over bottle-green dado, NET CAFE sign board, tube lights, boxy old monitors on a wooden counter, printer on a steel stand, red plastic chair, wall fan) + lilac/peach daylight squeeze studio · mustard/green/cool-white → lilac/peach/mint · spiral tower of 220 falling exam forms, laptop with Squoosh UI, hydraulic press squashing a 4 MB photo brick into a thin card, glass dome + crossed-out cloud
- 2026-12-09 · photokb · railway platform at dawn (maroon-and-cream station wall, yellow FORM NAGAR JN. board, LED train board, steel bench, chai cart, green pillar + railway clock, blue steel trunk + red suitcase under the bot) + butter-sky/terracotta build yard · warm dawn orange + cool blue → butter/sky-blue/terracotta + mint · form train on rails, 72 code tiles assembling a giant phone, crop frame / paint roller / KB dial, golden padlock
- 2026-12-10 · udgam · grandparents' room, late-morning sun (turquoise lime-wash over cream dado, red-oxide floor, grey-green steel almirah, window with green grills + sun patch, garlanded photo of Thatha, teak easy chair, side table with old passbooks + brass lamp, ceiling fan) + emerald/brass forgotten-money vault · turquoise/red-oxide/warm sun → deep emerald + brass + cream · round vault door, mountain of 320 note bundles, giant phone on a brass pedestal (UDGAM register/search), columned BANK with passbook flying in + coins pouring out, brass OFFICIAL seal + crossed-out FEE coin
- 2026-12-11 · film · college hostel room at night (mint-green walls, navy night window with crescent moon, warm fairy lights, blue steel bunk bed, cork board with sticky notes, study desk with laptop + chai under the bot, white plastic chair) + cream drafting-paper teardown table · mint/navy/amber → cream + ink blue · exploded pressure cooker with labels + steam, framed cards with Lemo-Opuscar demo clips (CC BY 4.0) overlaid in post (studio/why/overlay_film.sh)
- 2026-12-12 · mysims · small mobile/SIM/recharge shop in a market lane at night (mustard walls + red band, wall of SIM/5G/recharge posters, half-up rolling shutter onto a neon street, SAI MOBILES board with blinking bulb border, glass counter with phones under the bot, steel stool with red cushion, pegboard of phone covers) + plum night world · mustard/red/neon pink-cyan → plum + saffron + mint · tornado of 420 SIM cards, phone on a saffron pedestal (Sanchar Saathi login/list/report), ID card wired to 3 floating SIMs (unknown one turns red, line snaps, SIM falls)
- 2026-12-12 · ghar · half-built house ground floor at golden hour (half-done red brick wall open to a violet→orange sunset sky, grey RCC columns + beam with rebar, grey block wall with a window, bamboo scaffolding, Maddie on 3 stacked CEMENT bags, brick stack + steel ghamela under the bot, sand heap + shovel, plank table on paint buckets with a blueprint, hanging work bulb) + blueprint world · brick red/concrete grey/sunset violet-orange → navy blueprint grid + saffron ring · town of 420 tiny houses popping up, model house rising floor by floor, ₹ coin stack, red +15% tag, saffron padlock
- 2026-12-12 · rig3d · gamer bedroom at night (deep purple walls, cyan + pink LED strips, neon GG sign, figurine shelf, black/red gaming chair, desk with sunset-game monitor + RGB keyboard, round rug) + studio plinth with transparent doll and glowing bones + parachute supply crate · purple/cyan/pink · Blender Studio film clips (Big Buck Bunny, Caminandes, CC BY) keyed in under a green-screen shot in post
- 2026-12-12 · free (trial hooks A/B/C) · cozy chai café at night (terracotta brick, 3 pendant lamps, chalkboard menu, plants, wooden counter with chai glasses + kettle) · warm amber · Blender Studio clips (Big Buck Bunny, Caminandes, Sintel, CC BY) keyed under opaque tool cards; key = green-dominance alpha (not colorkey 0.22, which ate yellow)
- 2026-12-14 · stuck (STUCK, trial) · dim bedroom studio at night (navy walls, flickering pink neon "200", purple LED strip, ▶/❤ posters, ring light, bed edge, white desk) · cards: Account Status phone, 3 ranking meters, trial-reel A/B/C
- 2026-12-15 · fde (FDE, trial, Maddie SOLO, no bot) · dark creator studio, red neon lines, floating glossy red/white cubes · motion graphics above Maddie: cash rain + $ counters, JOB TITLE slam, company dashboards, $100M stamp + 10,000 crowd, 11 locked course cards, path line, EXAM READY stamp, CTA, Follow card · captions at top (capMarginV 1530)
- 2026-12-14 · lsend · college canteen at lunchtime (powder-blue walls over a lime dado, chalk CANTEEN menu board, red glass-door cold-drink fridge, serving counter with samosas + steel tumblers, sunny window, wall fan, steel table with chai glasses under the bot, green plastic chair, checker floor) + coral/peach-sky world on a deep-teal stage · powder blue/lime/red → coral-peach + teal + mint · globe of 400 tiny phones, two phones on white pedestals joined by a mint Wi-Fi arc + Wi-Fi icon, 200 photo tiles flying across
- 2026-12-15 · digidl · roadside traffic check at noon (asphalt + zebra crossing, Maddie sitting sideways on his sky-blue scooter, yellow-black road divider under the bot with a red helmet, STOP / TRAFFIC CHECK board, traffic signal, cream compound wall with a small DRIVE SAFE ad, neem tree, hot cyan sky, cones) + royal-indigo world on a white road with yellow lane marks · asphalt/yellow-black/cyan → indigo + white + gold · skyline of 30 towers of stacked document cards, phone on a yellow base (DigiLocker sign-in / DL / RC), licence + RC cards popping out, gold VALID seal, crossed-out scanned photo
- 2026-12-16 · emi · electronics showroom at evening (electric-blue wall with 6 glowing TVs, red/yellow NO COST EMI* danglers, fridge + washing machine with 0% EMI tags, white phone display table, white podium with a card machine under the bot, white stool, red shopping bag, glossy white floor) + fine-print world · electric blue/white/sale red-yellow → teal-black + hot-pink ring + gold grid · rain of 460 credit cards piling into a mountain, yellow -₹2,703 discount tag, gold GST 18% stamp, pink ₹299 fee coin, mint padlock
- 2026-12-29 · crazy (CRAZY, trial, Maddie SOLO, no bot) · "This edit can hear me": every effect fires on his word · one real 3D set (studio/maddie3d/crazy.js) · plain room → warm rim-lit studio → rain street → neon Tokyo → space → voice-reactive light tunnel → exploded layers + code → deep orange CTA · accent #ff5a1f, Anton 3D letters · rendered with render3d.yml (18 shards)
