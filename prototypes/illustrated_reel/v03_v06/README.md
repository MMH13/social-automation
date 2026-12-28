# Videos 3 to 6
Shared kit (`kit.js`) plus one folder per video (`story.py` script, `scenes.js` drawings, `timing.json` word times).

| Video | Voice | Story | Music |
|---|---|---|---|
| v3 | female | Nora replays "you too" at 3am (spotlight effect) | meditation_ambient |
| v4 | male | Leo feels guilty when he rests (contingent self-worth) | modern_classical |
| v5 | female | Rosa: peacekeeper or people pleaser (fawn response) | calm_ambient |
| v6 | male | Clara misses someone who hurt her (intermittent reinforcement) | calm_dreamscape |

Order: `rec.py` (record takes), `voice.sh vN F|M` (pick takes, time words), `prev.sh vN` (still previews), `fin.sh vN <music>` (render, mix, checks).
The scripts point at the working folders they were run from (`../work`, `../v2`); those tools are in the parent folder here.
