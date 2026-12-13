# Repo 3 — HY-Motion needs 24+ GB GPU, more than Kaggle's 16 GB T4.
# So we call Tencent's own free online demo (Hugging Face Space) from here and save the FBX moves.
import subprocess, sys, shutil, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'gradio_client'])
from gradio_client import Client
os.makedirs('/kaggle/working/out', exist_ok=True)
c = Client('tencent/HY-Motion-1.0', verbose=False)
P = {'victory': 'A person does a happy victory dance, jumping and pumping both fists in the air.',
     'hiphop': 'A person dances hip hop, bouncing to the beat and swinging their arms.',
     'backflip': 'A person runs forward and does a backflip, landing on both feet.'}
for k, t in P.items():
    try:
        html, files = c.predict(t, t, '7', 5.0, 5.0, api_name='/generate_motion_func')
        fbx = [f for f in files if str(f).endswith('.fbx')]
        shutil.copy(fbx[0], f'/kaggle/working/out/motion_{k}.fbx'); print(k, 'ok', os.path.getsize(fbx[0]) // 1024, 'KB')
    except Exception as e:
        print(k, 'FAILED', str(e)[:200])
