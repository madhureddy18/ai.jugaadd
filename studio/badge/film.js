// node film.js stills 1,2,3 | node film.js render a b out.mp4
const fs=require('fs'),path=require('path'),http=require('http'),{spawn}=require('child_process');const ROOT='/home/claude/insideyou-shorts/codevid';const {chromium}=require(ROOT+'/node_modules/playwright');
const [mode,A,B,O]=process.argv.slice(2);const FPS=30;
(async()=>{const ty={'.js':'text/javascript','.html':'text/html','.json':'application/json','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u.startsWith('/@scene/')?'/'+u.slice(8).replace(/^\//,''):path.join(ROOT,u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':ty[path.extname(f)]||'application/octet-stream'});r.end(b)})});await new Promise(k=>srv.listen(0,'127.0.0.1',k));
const br=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGE ERROR',e.stack));p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('PAGE',m.text().slice(0,600))});
await p.goto(`http://127.0.0.1:${srv.address().port}/page.html?scene=/@scene/home/claude/badge/scene.js`);await p.waitForFunction('window.sceneLoaded||window.bootError',null,{timeout:120000});const er=await p.evaluate('window.bootError');if(er)throw Error(er);
await p.addScriptTag({content:fs.readFileSync(__dirname+'/beard.js','utf8')});
await p.evaluate(async()=>{await Promise.all(['80px "Archivo Black"','800 40px "Inter"'].map(f=>document.fonts.load(f)))});
const T=JSON.parse(fs.readFileSync(__dirname+'/timing.json'));await p.evaluate(t=>K.boot(t),T);fs.writeFileSync(__dirname+'/impacts.json',JSON.stringify(await p.evaluate('window.IMPACTS')));
const g=async t=>Buffer.from((await p.evaluate(t=>window.grab(t),t)).split(',')[1],'base64');
if(mode==='stills'){fs.mkdirSync('/tmp/bs',{recursive:true});for(const f of fs.readdirSync('/tmp/bs'))fs.unlinkSync('/tmp/bs/'+f);const t0=Date.now();const ts=A.split(',').map(Number);for(const t of ts)fs.writeFileSync(`/tmp/bs/${t.toFixed(2).padStart(6,'0')}.jpg`,await g(t));console.log('ms/frame',(Date.now()-t0)/ts.length)}
else{const a=Math.round(+A*FPS),b=Math.round((B==='end'?T.D:+B)*FPS);const tmp=O.replace('.mp4','.part.mp4');const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-color_range','tv','-vf','scale=out_range=tv',tmp],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<b;i++){if(!ff.stdin.write(await g(i/FPS)))await new Promise(k=>ff.stdin.once('drain',k));if(i%60===0)console.log(i,'/',b)}ff.stdin.end();const c=await new Promise(k=>ff.on('close',k));if(c)throw Error('ff '+c);fs.renameSync(tmp,O);console.log('DONE',O)}
await br.close();srv.close()})().catch(e=>{console.log(e.stack);process.exit(1)});
