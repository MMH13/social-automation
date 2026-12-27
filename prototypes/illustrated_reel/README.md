# Illustrated story reel (prototype)

Test format for Psychology Tube: two original animated characters, a scene change every
3-6 seconds, word-by-word captions in a band above the art, expressive Chatterbox narration.
Not connected to the posting queue or any workflow.

Run from this folder (Python 3.11):

1. `pip install chatterbox-tts faster-whisper`
2. Download `ve.safetensors`, `t3_cfg.safetensors`, `s3gen.safetensors`, `tokenizer.json`, `conds.pt` from
   Hugging Face `ResembleAI/chatterbox` into `cb/`, and all files of `Systran/faster-whisper-small.en` into `wsp/`.
3. `python emo.py 1 1,2,...,15` and again with seed 2 (about 10s of CPU per second of speech), then
   `python pick.py && python snap.py` - best take per scene, pauses, `voice.wav`, `timing.json`
4. `node render.js stills` - preview frames in `st/`; `node render.js full` - all frames (needs Playwright)
5. `bash mix.sh ../../assets/music/solo_piano_ambient.mp3 out.mp4`

Spoken lines and emotion settings are in `emo.py` (`L`), caption cards in `cards.py` (`S`), pauses in
`pick.py` (`BEAT`). Each scene has a matching hand-written scene in
`draw.js` (`SC`). The font is Baloo 2 (SIL OFL, license included).
