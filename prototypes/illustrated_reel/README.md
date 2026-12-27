# Illustrated story reel (prototype)

Test format for Psychology Tube: two original animated characters, a scene change every
3-6 seconds, word-by-word captions in a band above the art, expressive Chatterbox narration.
To publish: copy the finished mp4 to `assets/pt_videos/` and add a `"type": "video"` item to
`scheduled_pt/content.json`. Only `src/post_pt.py` (Psychology Tube) reads that type.

Rules from Mamun (2026-12-27):
- Psychology Tube only. Never post these videos on another page.
- At least 90 seconds (`duet.py` refuses anything shorter).
- Tell a story: a hook in the first seconds, an open question paid off near the end, named characters.
- One narrator per video, never both. Half the videos are male and half female (15 and 15 in 30 days),
  alternating by day, to test which voice does better. Build with `VOICE=F` or `VOICE=M`, and set
  `"narrator"` on the queue item so results can be compared.

Run from this folder (Python 3.11):

1. `pip install chatterbox-tts faster-whisper`
2. Download `ve.safetensors`, `t3_cfg.safetensors`, `s3gen.safetensors`, `tokenizer.json`, `conds.pt` from
   Hugging Face `ResembleAI/chatterbox` into `cb/`, and all files of `Systran/faster-whisper-small.en` into `wsp/`.
3. `python emo.py 1 1,2,...,15` and again with seed 2 (about 10s of CPU per second of speech), then
   `python pick.py && python snap.py` - best take per scene, pauses, `voice.wav`, `timing.json`
   Female voice: `ref_female.py` makes a synthetic reference clip (needs `kokoro-onnx` and its model files);
   pass `ref_f.wav` as the last argument to `emo.py` and run `PACE=3.3 CENTER=200 python pick.py`.
   Two voices: keep one chosen take per scene in `takes_male/` and `takes/` (female), then run `python duet.py`
   instead of `pick.py`. `SPLIT` in that file says who speaks each caption card and `ORDER` sets the scene order.
4. `node render.js stills` - preview frames in `st/`; `node render.js full` - all frames (needs Playwright)
5. `bash mix.sh ../../assets/music/calm_ambient.mp3 out.mp4`

Spoken lines and emotion settings are in `emo.py` (`L`), caption cards in `cards.py` (`S`), pauses in
`pick.py` (`BEAT`). Each scene has a matching hand-written scene in
`draw.js` (`SC`). The font is Baloo 2 (SIL OFL, license included).

## New videos (from video 2 on)
Copy `v02_always_fine/` and change only `story.py` (lines, emotion, caption cards, pauses) and `scenes.js` (drawings).
`emo.py` records takes, `VOICE=M|F TOOLS=.. python build.py` picks the best ones, then `../snap.py`, `render.js full`, `../mix.sh`.
Avoid character names that sound like a word in the script: "Ben" was heard as "been".
