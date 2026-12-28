#!/usr/bin/env bash
# fin.sh vN music : render, mix, then check length, loudness, transcript, word order, frames
set -e; cd "$(dirname "$0")"; node render.js $1 full; cd $1; bash ../../v2/mix.sh /home/user/social-automation/assets/music/$2.mp3 reel.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 reel.mp4
ffmpeg -i reel.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):'
../cv/bin/python ../../v2/ver.py 2>/dev/null
python3 -c "
import json;d=json.load(open('timing.json'));p=-1;b=0
for s in d['scenes']:
  for c in s['cards']:
    for w in c:
      b+=w[1]<p-.02 or w[2]<w[1];p=w[1]
print('order errors',b)"
ffmpeg -v error -y -i reel.mp4 -vf "fps=1/2.2,scale=150:-1,tile=14x4:padding=3" -frames:v 1 sheet.jpg
