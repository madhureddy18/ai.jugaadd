# photo-kb — ready to publish (BUILDS row 1)

Built + tested 2026-12-09 (Playwright 390×844: photo preset → 29 KB 200×230, signature preset → 13 KB 140×60, custom works, 0 console errors).
The scheduled run could not push to `madhureddy18/paisamap` (repo not in its access list), so it is parked here.

To publish: in the paisamap repo
1. copy `index.html` → `photo-kb/index.html`
2. replace `tools.json` with the one here (adds the photo-kb entry on top of money)
3. commit + push to main → https://paisamap.online/photo-kb/ in a minute or two.
Then set `"at"` in `queue/photokb.json` (it is a draft, `at: null`) and it will post.
