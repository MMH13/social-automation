# Illustrated story reel (prototype)

Test format for Psychology Tube: two original animated characters, a scene change every
3-6 seconds, word-by-word captions in a band above the art, `am_adam` narration.
Not connected to the posting queue or any workflow.

Run from this folder:

1. `pip install kokoro-onnx soundfile`
2. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the `model-files-v1.0` release of
   `thewh1teagle/kokoro-onnx` into this folder.
3. `python say.py && python snap.py` - narration (`voice.wav`) and caption timings (`timing.json`)
4. `node render.js stills` - preview frames in `st/`; `node render.js full` - all frames (needs Playwright)
5. `bash mix.sh ../../assets/music/solo_piano_ambient.mp3 out.mp4`

The script lives in `say.py` (`S`); each entry there has a matching hand-written scene in
`draw.js` (`SC`). The font is Baloo 2 (SIL OFL, license included).
