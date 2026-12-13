#!/bin/bash
# Repo 2 — UniRig: auto skeleton + skin weights. Patched to run without flash-attn on Kaggle's T4.
W=/kaggle/working; K=$W/kaggle3d
cd $W
python -V; python -c "import torch;print('torch', torch.__version__, torch.version.cuda)"
if [ ! -f $W/.unirig_ok ]; then
  [ -d UniRig ] || git clone -q --depth 1 https://github.com/VAST-AI-Research/UniRig.git
  # UniRig needs Python 3.11 (for bpy 4.2) -> its own env, so Kaggle's Python stays untouched
  pip install -q uv >/dev/null 2>&1; unset UV_SYSTEM_PYTHON UV_PYTHON
  uv python install 3.11 2>&1 | tail -2; rm -rf $W/urenv
  uv venv --python 3.11 $W/urenv 2>&1 | tail -2; export VIRTUAL_ENV=$W/urenv PATH=$W/urenv/bin:$PATH
  python -V; [ "$(python -c 'import sys;print(sys.version_info[1])')" = 11 ] || { echo 'NO PY311 ENV'; exit 1; }
  uv pip install --python $W/urenv/bin/python -q torch==2.5.1 torchvision==0.20.1 --index-url https://download.pytorch.org/whl/cu124 2>&1 | tail -2
  cd UniRig; grep -v -E "^(flash_attn|bpy)" requirements.txt > /tmp/req.txt
  uv pip install --python $W/urenv/bin/python -q -r /tmp/req.txt "bpy==4.2.0" "numpy==1.26.4" spconv-cu124 2>&1 | tail -3
  uv pip install --python $W/urenv/bin/python -q torch_scatter torch_cluster -f https://data.pyg.org/whl/torch-2.5.1+cu124.html 2>&1 | tail -2
  cp -r $K/shim/flash_attn ./flash_attn
  sed -i 's/enable_flash=True/enable_flash=False/g' src/model/pointcept/models/PTv3Object.py
  sed -i 's/_attn_implementation: flash_attention_2/_attn_implementation: sdpa/' configs/model/*.yaml
  sed -i 's/precision: bf16-mixed/precision: 32/' configs/task/*.yaml
  python -c "import torch, spconv.pytorch, torch_scatter, torch_cluster, bpy; print('deps ok', torch.__version__, torch.cuda.is_available(), 'bpy', bpy.app.version_string)" && touch $W/.unirig_ok
  cd $W
fi
export VIRTUAL_ENV=$W/urenv PATH=$W/urenv/bin:$PATH
cd $W/UniRig
for n in maddie claude_bot; do
  src=$W/out/${n}_textured.glb; [ -f $src ] || continue; [ -f $W/out/${n}_rigged.glb ] && continue
  echo "--- rig $n"
  bash launch/inference/generate_skeleton.sh --input $src --output $W/out/${n}_skeleton.fbx 2>&1 | grep -iE "error|Traceback|saved|exception" | tail -8
  bash launch/inference/generate_skin.sh --input $W/out/${n}_skeleton.fbx --output $W/out/${n}_skin.fbx 2>&1 | grep -iE "error|Traceback|saved|exception" | tail -8
  bash launch/inference/merge.sh --source $W/out/${n}_skin.fbx --target $src --output $W/out/${n}_rigged.glb 2>&1 | grep -iE "error|Traceback|exception" | tail -5
  ls -la $W/out/${n}_* | grep -E "skeleton|skin|rigged"
done
