#!/bin/bash
# Repo 1 — Hunyuan3D-2: one picture -> textured 3D model. Kaggle GPU T4/P100 (16 GB).
set -x
cd /kaggle/working
nvidia-smi --query-gpu=name,memory.total --format=csv
[ -d Hunyuan3D-2 ] || git clone -q --depth 1 https://github.com/Tencent-Hunyuan/Hunyuan3D-2.git
cd Hunyuan3D-2
cp assets/demo.png /kaggle/working/kaggle3d/inputs/demo.png 2>/dev/null
pip install -q -r requirements.txt 2>&1 | tail -3
pip install -q -e . 2>&1 | tail -2
pip install -q "transformers==4.51.3" "diffusers==0.33.1" 2>&1 | tail -1   # newer transformers renamed the DINOv2 weights -> load error
export CUDA_HOME=${CUDA_HOME:-/usr/local/cuda}
# texture extensions (CUDA builds; take a few minutes)
(cd hy3dgen/texgen/custom_rasterizer && python setup.py install >/tmp/rast.log 2>&1; tail -2 /tmp/rast.log)
(cd hy3dgen/texgen/differentiable_renderer && python setup.py install >/tmp/dr.log 2>&1; tail -2 /tmp/dr.log)
python /kaggle/working/kaggle3d/step1_run.py
