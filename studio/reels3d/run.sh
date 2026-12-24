# run.sh reel parity nchunks
cd /home/claude/r; mkdir -p $1/seg; for i in $(seq $2 2 $(($3-1))); do s=$((i*2)); e=$((s+2)); [ $i = $(($3-1)) ] && e=end; f=$1/seg/$(printf %02d $i).mp4; [ -f $f ] || node film.js $1 render $s $e $f > $1/seg/$i.log 2>&1; done
