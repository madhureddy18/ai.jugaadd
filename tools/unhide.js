// Ask Instagram to show every comment on one reel (hide=false), even those the API does not list as hidden. Deletes nothing.
const G = 'https://graph.instagram.com/v26.0', TOK = process.env.IG_TOKEN, CODE = process.env.CODE;
const ig = async (p, method = 'GET') => { const r = await fetch(`${G}/${p}${p.includes('?') ? '&' : '?'}access_token=${TOK}`, { method }); const d = await r.json(); if (d.error) throw new Error(d.error.message); return d; };
(async () => {
  const m = (await ig('me/media?fields=id,permalink&limit=25')).data.find(x => x.permalink.includes(CODE)); if (!m) throw new Error('reel not found');
  let next = `${m.id}/comments?fields=id,text,hidden&limit=50`, n = 0, bad = 0;
  while (next) { const c = await ig(next); for (const x of c.data || []) { const r = await ig(`${x.id}?hide=false`, 'POST').catch(e => ({ e: e.message })); r.e ? bad++ : n++; console.log(`"${(x.text || '').slice(0, 20)}" hidden=${x.hidden} -> ${JSON.stringify(r)}`); }
    next = c.paging && c.paging.next ? c.paging.next.replace(G + '/', '').replace(/[&?]access_token=[^&]+/, '') : null; }
  console.log(`shown ${n}, failed ${bad}`);
})().catch(e => { console.error('error:', e.message); process.exit(1); });
