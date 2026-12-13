#!/bin/bash
# Kaggle: fetch these scripts.  Usage in a cell:  !curl -sL https://raw.githubusercontent.com/madhureddy18/ai.jugaadd/main/tools/kaggle3d/get.sh | bash
mkdir -p /kaggle/working/kaggle3d/inputs && cd /kaggle/working/kaggle3d
B=https://raw.githubusercontent.com/madhureddy18/ai.jugaadd/main/tools/kaggle3d
for f in step1_hunyuan.sh step1_run.py render.sh turntable.py animrender.py step2_unirig.sh step3_motion.py inputs/maddie.png inputs/claude_bot.png; do curl -sfL "$B/$f?$(date +%s)" -o $f || echo "missing $f"; done
ls -R
