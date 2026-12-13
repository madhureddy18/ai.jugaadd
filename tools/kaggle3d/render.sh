#!/bin/bash
# Turntable videos of every .glb in /kaggle/working/out, with Blender (Cycles on the GPU)
cd /kaggle/working
[ -d blender ] || { wget -q https://download.blender.org/release/Blender4.2/blender-4.2.3-linux-x64.tar.xz && tar xf blender-4.2.3-linux-x64.tar.xz && mv blender-4.2.3-linux-x64 blender && rm blender-4.2.3-linux-x64.tar.xz; }
apt-get -qq install -y libxi6 libxkbcommon0 libsm6 libxrender1 libxfixes3 >/dev/null 2>&1
for f in out/*.glb; do ./blender/blender -b -P kaggle3d/turntable.py -- "$f" "${f%.glb}.mp4" 2>&1 | grep -E "Saved|Error|rror" | tail -2; done
ls -la out
