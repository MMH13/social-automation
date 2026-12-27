#!/usr/bin/env bash
# usage: mix.sh <music.mp3> <out.mp4>   (run after render.js full)
set -e
printf "file part%s.mp4\n" 0 1 2 3 > l.txt; ffmpeg -v error -y -f concat -i l.txt -c copy silent.mp4
L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 silent.mp4); O=$(python3 -c "print($L-1.4)")
ffmpeg -v error -y -i silent.mp4 -i voice.wav -stream_loop -1 -i "$1" -filter_complex "[1:a]highpass=f=70,acompressor=threshold=-16dB:ratio=1.5:attack=15:release=200,asplit=2[s][k];[2:a]volume=0.3,afade=t=in:d=0.6,afade=t=out:st=$O:d=1.4[m];[m][k]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=350[d];[s][d]amix=inputs=2:duration=longest:normalize=0,volume=9.4dB,alimiter=limit=0.84:level=false,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -t $L -movflags +faststart "$2"
