// node record.js <page.html> <frames> <outdir> [startFrame]  — deterministic frame capture at 540x620 css, dpr 2 → 1080x1240
const { chromium } = require('/home/claude/insideyou-shorts/codevid/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
(async () => {
  const [page_, n, out, every, vw, vh, from] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const srv = http.createServer((q, r) => { const f = path.join('/home/claude/demos', decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.ttf') ? 'font/ttf' : 'text/html' }); r.end(d); }); }).listen(8765);
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +(vw || 540), height: +(vh || 620) }, deviceScaleFactor: 2 });
  p.on('console', m => console.log('console:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8765/' + page_); await p.waitForFunction('window.ready === true', null, { timeout: 120000 });
  const N = +n, E = +(every || 1), t0 = Date.now();
  for (let i = +(from || 0); i < N; i++) { await p.evaluate(i => window.frame(i), i); if (i % E === 0) await p.screenshot({ path: `${out}/${String(i).padStart(4, '0')}.png` }); }
  console.log('done', N, ((Date.now() - t0) / 1000).toFixed(1) + 's'); await b.close(); srv.close();
})();
