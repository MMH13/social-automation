#!/usr/bin/env bash
# voice.sh vN F|M : pick takes, time the words, snap captions to speech
set -e; cd "$(dirname "$0")"; VOICE=$2 cv/bin/python build.py $1 >$1/build.log 2>&1 || { tail -20 $1/build.log; exit 1; }
cd $1; ../cv/bin/python ../../work/snap.py; grep -A0 -E '!!|total' build.log
