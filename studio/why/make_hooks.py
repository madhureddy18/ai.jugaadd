"""Build the 3 trial-reel hook openers (A/B/C): film-clip montage + big hook text + word captions + Maddie's voice.
Each opener is joined in front of the rendered body later."""
import subprocess, json, os
F = '/home/claude/films'; V = '/home/claude/vo/freec'; OUT = '/home/claude/hooks'; SFX = '/home/claude/insideyou-shorts/codevid/out/sfx'
os.makedirs(OUT, exist_ok=True)
head = open('/home/claude/insideyou-shorts/codevid/out/aij_rig3d_work/caps.ass', encoding='utf8').read().split('[Events]')[0]
Y = '{\\c&H0036C8FF&}'; W = '{\\c&H00FFFFFF&}'
HOOKS = {
  'A': ('hA', 'STOP PAYING\\Nfor AI videos', ['Hey Claude, I\'m', f'{Y}done paying{W} for', 'AI videos.']),
  'B': ('hB', 'AI videos\\Nfor ₹0?', ['Hey Claude…', 'how are people', 'making AI videos', f'for {Y}zero rupees?{W}']),
  'C': ('hC', '4 tools =\\NFREE AI videos daily', ['Hey Claude…', f'{Y}four{W} AI video tools', f'are giving {Y}free videos{W}', 'every day?']),
}
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
def ts(s): h = int(s // 3600); m = int(s % 3600 // 60); return f"{h}:{m:02d}:{s % 60:05.2f}"
for key, (wav, big, chunks) in HOOKS.items():
    vf = f'{V}/{wav}.wav'; vd = dur(vf); lead = 0.2; D = round(lead + vd + 0.25, 2)
    # captions: chunks weighted by word count across the voice
    nw = [len(c.replace('{','').split()) for c in chunks]; tot = sum(nw); ev = []; t = lead
    for c, n in zip(chunks, nw):
        d = vd * n / tot; ev.append(f"Dialogue: 1,{ts(t)},{ts(t + d - 0.03)},Raju,,0,0,0,,{{\\fscx80\\fscy80\\t(0,110,\\fscx100\\fscy100)}}{c}"); t += d
    ev.append(f"Dialogue: 3,{ts(0.0)},{ts(D)},Big,,0,0,0,,{{\\fscx40\\fscy40\\t(0,160,\\fscx108\\fscy108)\\t(160,280,\\fscx100\\fscy100)}}{big}")
    ass = f'{OUT}/{key}.ass'; open(ass, 'w', encoding='utf8').write(head + '[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n' + '\n'.join(ev) + '\n')
    # montage: 3 clips split evenly, hard cuts
    third = D / 3
    cmd = ['ffmpeg', '-y', '-v', 'error', '-i', f'{F}/seg3/h1.mp4', '-i', f'{F}/seg3/h2.mp4', '-i', f'{F}/seg3/h3.mp4', '-i', vf, '-i', f'{SFX}/whoosh.wav', '-i', f'{SFX}/bass.wav',
           '-filter_complex',
           f"[0:v]trim=0:{third:.3f},setpts=PTS-STARTPTS,setsar=1[a];[1:v]trim=0:{third:.3f},setpts=PTS-STARTPTS,setsar=1[b];[2:v]trim=0:{D - 2 * third:.3f},setpts=PTS-STARTPTS,setsar=1[c];"
           f"[a][b][c]concat=n=3:v=1:a=0,fps=30,subtitles={ass},format=yuv420p[v];"
           f"[3:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.6,adelay={int(lead*1000)}|{int(lead*1000)},apad[vo];[4:a]volume=0.25,apad[w];[5:a]volume=0.3,apad[bs];"
           f"[vo][w][bs]amix=inputs=3:normalize=0:duration=first,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11[aout]",
           '-map', '[v]', '-map', '[aout]', '-t', str(D), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', f'{OUT}/{key}.mp4']
    subprocess.run(cmd, check=True); print(key, D, 'ok')
