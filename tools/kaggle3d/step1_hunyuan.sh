#!/bin/bash
# MASTER (cell 1 runs this). Each stage is skipped once done, so re-running continues where it stopped.
# Full log: /kaggle/working/log.txt   Results: /kaggle/working/out  (+ *_sheet.png previews)
W=/kaggle/working; K=$W/kaggle3d; LOG=$W/log.txt; mkdir -p $W/out
exec > >(tee -a $LOG) 2>&1
say(){ echo "=== $(date +%H:%M:%S) $*"; }
export CUDA_HOME=${CUDA_HOME:-/usr/local/cuda}
nvidia-smi --query-gpu=name,memory.total --format=csv,noheader

# ---------- Repo 1: Hunyuan3D-2 (picture -> textured 3D) ----------
cd $W
if [ ! -f $W/.h3d_ok ]; then
  say "install Hunyuan3D-2"
  [ -d Hunyuan3D-2 ] || git clone -q --depth 1 https://github.com/Tencent-Hunyuan/Hunyuan3D-2.git
  cd Hunyuan3D-2; cp assets/demo.png $K/inputs/demo.png 2>/dev/null
  pip install -q -r requirements.txt >/dev/null 2>&1; pip install -q -e . >/dev/null 2>&1
  pip install -q "transformers==4.51.3" "diffusers==0.33.1" "huggingface_hub<1.0" >/dev/null 2>&1
  (cd hy3dgen/texgen/custom_rasterizer && python setup.py install >/tmp/rast.log 2>&1; tail -1 /tmp/rast.log)
  (cd hy3dgen/texgen/differentiable_renderer && python setup.py install >/tmp/dr.log 2>&1; tail -1 /tmp/dr.log)
  python -c "import diffusers, transformers, huggingface_hub as h; print('versions', diffusers.__version__, transformers.__version__, h.__version__)"
  touch $W/.h3d_ok
fi
if ! ls $W/out/*_shape.glb >/dev/null 2>&1; then
  say "run Hunyuan3D-2"; cd $W/Hunyuan3D-2 && python $K/step1_run.py 2>&1 | grep -vi warn | tail -25
fi

# ---------- Repo 3: HY-Motion (text -> moves) via Tencent's online demo ----------
if ! ls $W/out/motion_*.fbx >/dev/null 2>&1; then say "HY-Motion via online demo"; python $K/step3_motion.py 2>&1 | tail -6; fi

# ---------- Repo 2: UniRig (auto skeleton) ----------
say "UniRig"; bash $K/step2_unirig.sh 2>&1 | tail -40

# ---------- Blender renders ----------
cd $W
if [ ! -d blender ]; then
  say "get Blender"; wget -q https://download.blender.org/release/Blender4.2/blender-4.2.3-linux-x64.tar.xz && tar xf blender-4.2.3-linux-x64.tar.xz && mv blender-4.2.3-linux-x64 blender && rm -f blender-4.2.3-linux-x64.tar.xz
  apt-get -qq install -y libxi6 libxkbcommon0 libsm6 libxrender1 libxfixes3 libgl1 >/dev/null 2>&1
fi
for v in out/*.mp4; do [ -f "${v%.mp4}_sheet.png" ] || rm -f "$v"; done
for f in out/*.glb out/*.fbx; do
  [ -f "$f" ] || continue; v="${f%.*}.mp4"; [ -f "$v" ] && continue
  case "$f" in *_skeleton.fbx|*_skin.fbx) continue;; *.fbx) S=animrender.py;; *_rigged.glb) S=rigtest.py;; *) S=turntable.py;; esac
  say "render $f"; rm -f /tmp/r.mp4; ./blender/blender -b -P $K/$S -- "$f" /tmp/r.mp4 2>&1 | grep -E "DEVICES|Saved|Error|rror" | tail -3
  [ -s /tmp/r.mp4 ] && mv /tmp/r.mp4 "$v"
  [ -f "$v" ] && ffmpeg -v error -y -i "$v" -vf "select=not(mod(n\,12)),scale=240:-1,tile=4x3" -frames:v 1 "${f%.*}_sheet.png"
done

cd $W && rm -f results.zip && python -c "import shutil; shutil.make_archive('results', 'zip', 'out')" && ls -la results.zip
say "DONE"; ls -la out
