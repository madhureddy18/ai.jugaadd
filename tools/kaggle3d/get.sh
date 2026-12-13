#!/bin/bash
# Kaggle: fetch these scripts (pinned to the newest commit, so GitHub's 5-min raw cache can't serve old files).
mkdir -p /kaggle/working/kaggle3d/inputs /kaggle/working/kaggle3d/shim/flash_attn/modules && cd /kaggle/working/kaggle3d
SHA=$(curl -s https://api.github.com/repos/madhureddy18/ai.jugaadd/commits/main | python3 -c "import sys,json;print(json.load(sys.stdin)['sha'])" 2>/dev/null || echo main)
echo "scripts @ $SHA"
B=https://raw.githubusercontent.com/madhureddy18/ai.jugaadd/$SHA/tools/kaggle3d
for f in step1_hunyuan.sh step1_run.py turntable.py animrender.py step2_unirig.sh step3_motion.py rigtest.py shim/flash_attn/__init__.py shim/flash_attn/modules/__init__.py shim/flash_attn/modules/mha.py inputs/maddie.png inputs/claude_bot.png; do curl -sfL "$B/$f" -o $f || echo "missing $f"; done
