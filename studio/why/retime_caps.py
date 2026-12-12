"""Re-time the caption chunks in caps.ass to real word timings (from a whisper transcript of each voice line).
usage: retime_caps.py caps.ass timing.json lines.js words.txt out.ass"""
import sys, re, json
caps, timing, linesjs, wordsf, out = sys.argv[1:6]
T = json.load(open(timing))['lines']
js = open(linesjs, encoding='utf8').read()
texts = re.findall(r"LN\('(?:\w+)', \"((?:[^\"\\]|\\.)*)\"", js)
words = {}
for ln in open(wordsf, encoding='utf8'):
    m = re.match(r'rig3d_line(\d\d)\.wav (.*)', ln.strip())
    if m: words[int(m.group(1)) - 1] = [float(x) for x in re.findall(r'@([0-9.]+)', m.group(2))]
def ts(s):
    s = max(0, s); h = int(s // 3600); m = int(s % 3600 // 60); return f"{h}:{m:02d}:{s % 60:05.2f}"
rows = open(caps, encoding='utf8').read().split('\n')
caprows = [i for i, r in enumerate(rows) if r.startswith('Dialogue: 1,')]
k = 0
for li, (l, txt) in enumerate(zip(T, texts)):
    ws = txt.split()
    chunks = []; i = 0
    while i < len(ws):
        n = len(ws) - i if len(ws) - i <= 4 else 3
        chunks.append((i, n)); i += n
    W = words.get(li, []); nO = len(ws)
    starts = []
    for (i0, n) in chunks:
        j = min(len(W) - 1, round(i0 * len(W) / nO)) if W else None
        starts.append(l['t'] + (W[j] if W else (l['end'] - l['t']) * i0 / nO))
    for c, (i0, n) in enumerate(chunks):
        st = starts[c]; en = starts[c + 1] - 0.08 if c + 1 < len(chunks) else l["end"] + 0.1
        r = rows[caprows[k]]; parts = r.split(',', 3)
        rows[caprows[k]] = f"{parts[0]},{ts(st - 0.04)},{ts(en)},{parts[3]}"; k += 1
assert k == len(caprows), (k, len(caprows))
def sec(x): h, m, q = x.split(':'); return int(h) * 3600 + int(m) * 60 + float(q)
for a, b in zip(caprows, caprows[1:]):
    pa = rows[a].split(',', 3); nb = sec(rows[b].split(',', 3)[1])
    if sec(pa[2]) > nb - 0.03: pa[2] = ts(nb - 0.03); rows[a] = ','.join(pa)
open(out, 'w', encoding='utf8').write('\n'.join(rows))
print('retimed', k, 'caption chunks')
