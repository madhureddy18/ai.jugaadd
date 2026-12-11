#!/bin/bash
# overlay the Lemo-Opuscar demo clips into the card frame drawn by the HUD (x 90..990, y 330..836 at 1080x1920)
# usage: overlay_film.sh in.mp4 out.mp4
set -e
IN=$1; OUT=$2; C=/home/claude/clips
# windows: hook 0.30-3.45 impasto, 3.45-6.62 ukiyoe ; repo 11.90-14.00 impasto, 14.00-16.10 ukiyoe, 16.10-18.25 lowpoly
prep() { # $1 clip $2 start-in-clip $3 dur -> scaled, 30fps, faded
  echo "trim=start=$2:duration=$3,setpts=PTS-STARTPTS,fps=30,scale=900:506,format=yuva420p,fade=t=in:st=0:d=0.2:alpha=1,fade=t=out:st=$(echo "$3-0.2" | bc):d=0.2:alpha=1"; }
ffmpeg -y -v error -i "$IN" -i $C/impasto.mp4 -i $C/ukiyoe.mp4 -i $C/lowpoly-island.mp4 -i $C/impasto.mp4 -i $C/ukiyoe.mp4 -filter_complex "
[1:v]$(prep x 0 2.95),setpts=PTS+0.45/TB[a];
[2:v]$(prep x 0 2.95),setpts=PTS+3.55/TB[b];
[4:v]$(prep x 0.5 1.95),setpts=PTS+11.95/TB[c];
[5:v]$(prep x 0.5 1.95),setpts=PTS+14.05/TB[d];
[3:v]$(prep x 0 1.95),setpts=PTS+16.15/TB[e];
[0:v][a]overlay=90:330:eof_action=pass[v1];[v1][b]overlay=90:330:eof_action=pass[v2];[v2][c]overlay=90:330:eof_action=pass[v3];[v3][d]overlay=90:330:eof_action=pass[v4];[v4][e]overlay=90:330:eof_action=pass[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT"
