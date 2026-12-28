# prev.sh <vN>: preview one still per caption card with fake timing
v=$1; T=$(python3 fake.py $v); rm -rf $v/st; node render.js $v stills $T; n=$(ls $v/st | wc -l)
for k in 0 1 2; do ffmpeg -v error -y -start_number $((k*27)) -i $v/st/%02d.jpg -vf "scale=230:-1,tile=9x3:padding=4" -frames:v 1 $v/s$k.jpg; done; echo $v $n
