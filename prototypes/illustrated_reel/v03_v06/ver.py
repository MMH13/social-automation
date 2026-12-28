import json,librosa,subprocess,re
from faster_whisper import WhisperModel
subprocess.run('ffmpeg -v error -y -i reel.mp4 -ac 1 -ar 16000 _v.wav',shell=True)
a,_=librosa.load('_v.wav',sr=16000);s,_=WhisperModel('wsp',compute_type='int8').transcribe(a,word_timestamps=True)
h=[w for x in s for w in x.words];print(''.join(w.word for w in h))
