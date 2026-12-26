# prep name src ss dur vf
p(){ ffmpeg -y -v error -ss $3 -t $4 -i $2 -an -vf "$5,fps=30" -c:v libx264 -preset veryfast -crf 11 -g 1 -pix_fmt yuv420p c/$1.mp4; }
R180="hflip,vflip"
p hook src/sunrise.mp4 9.5 6.5 "crop=1215:2160:1700:0,$R180,scale=1296:2304:flags=lanczos" &
p cyg src/cyg.mp4 3 7 "crop=1215:2160:1500:0,scale=1296:2304:flags=lanczos" &
wait
p storm src/storm1.mp4 4 6 "crop=1215:2160:1850:0,$R180,scale=1296:2304:flags=lanczos" &
p italy src/italy.mp4 3 7 "crop=1215:2160:1000:0,scale=1296:2304:flags=lanczos" &
wait
p aurora src/aurora1.mp4 5 7 "crop=1215:2160:1650:0,$R180,scale=1296:2304:flags=lanczos" &
p red src/red.mp4 1 12 "crop=1215:2160:1500:0,$R180,scale=1296:2304:flags=lanczos" &
wait
p sunr src/sunr2.mp4 8.5 5.5 "crop=1215:2160:2500:0,$R180,scale=1296:2304:flags=lanczos" &
p limb src/limb.mp4 0 13 "crop=1215:2160:1400:0,$R180,scale=1296:2304:flags=lanczos" &
wait
p milky mk/4148.mp4 0 8 "crop=608:1080:700:0,scale=1296:2304:flags=lanczos" &
p live src/limb.mp4 2 8 "scale=1280:-2" &
wait
