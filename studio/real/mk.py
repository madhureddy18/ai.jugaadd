import subprocess,re,sys
from concurrent.futures import ThreadPoolExecutor as E
def f(k):
    h=subprocess.run(['curl','-sL','-m','25','-A','Mozilla/5.0',f'https://mixkit.co/free-stock-video/x-{k}/'],capture_output=True,text=True).stdout
    free='Stock Video Free License' in h and 'Restricted License' not in h
    if not free:return k,'restricted'
    for q in('1080','720'):
        c=subprocess.run(['curl','-s','-m','90','-A','Mozilla/5.0','-o',f'mk/{k}.mp4','-w','%{http_code}',f'https://assets.mixkit.co/videos/{k}/{k}-{q}.mp4'],capture_output=True,text=True).stdout
        if c=='200':
            i=subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,r_frame_rate,duration','-of','csv=p=0',f'mk/{k}.mp4'],capture_output=True,text=True).stdout.strip()
            subprocess.run(['ffmpeg','-y','-v','error','-i',f'mk/{k}.mp4','-vf',f"fps=4/{float(i.split(',')[-1]):.2f},scale=300:300:force_original_aspect_ratio=decrease,pad=300:300,drawtext=text='{k}':fontsize=30:fontcolor=yellow:x=4:y=4,tile=4x1",'-frames:v','1',f'mk/{k}.jpg']);return k,i
    return k,'nodl'
for r in E(6).map(f,sys.argv[1:]):print(*r)
