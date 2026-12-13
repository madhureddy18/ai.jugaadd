#!/bin/bash
# Repo 2 — UniRig: auto skeleton + skin weights for a 3D model. Needs >= 8 GB GPU.
set -x
cd /kaggle/working
python -V; python -c "import torch;print(torch.__version__, torch.version.cuda)"
[ -d UniRig ] || git clone -q --depth 1 https://github.com/VAST-AI-Research/UniRig.git
cd UniRig
grep -v -E "^(flash_attn|bpy)" requirements.txt > /tmp/req.txt
pip install -q -r /tmp/req.txt 2>&1 | tail -3
pip install -q bpy==4.2.0 2>&1 | tail -2
CU=$(python -c "import torch;print(torch.version.cuda.replace('.',''))"); TV=$(python -c "import torch;print(torch.__version__.split('+')[0])")
pip install -q spconv-cu${CU} 2>&1 | tail -2 || pip install -q spconv-cu124
pip install -q torch_scatter torch_cluster -f https://data.pyg.org/whl/torch-${TV}+cu${CU}.html 2>&1 | tail -2
python -c "import spconv, torch_scatter, torch_cluster, bpy; print('deps ok')"
echo "--- flash-attention uses:"; grep -rn "flash" --include=*.py --include=*.yaml . | grep -v "^./\.git" | head -30
