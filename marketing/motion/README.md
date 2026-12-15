# Botany Properties motion graphics

Educational reels for Yasir Salah in an isometric data-explainer style: kinetic headline at the top, isometric scene in the middle, data card at the bottom, stamps for the punchline, Botany end card. Brand colours: deep green, pale sage, gold.

## Files

| Path | What it is |
|---|---|
| `engine.js` | Timeline, isometric drawing (blocks, towers, houses, palms, domes, runways, planes), kinetic headline |
| `ui.js` | Pills, stamps, counters and the bottom data card |
| `style.css`, `fonts/` | Frame and overlay styles; Poppins and Cormorant Garamond, stored locally |
| `player.js` | Live preview controls when an episode page is opened in a browser |
| `render.js` | Exports stills or the MP4 |
| `episodes/ep01-second-dubai.js` | Episode 1: cues (voice-over lines) and scenes |
| `out/` | Rendered videos |

## Render

```bash
NODE_PATH=/opt/node22/lib/node_modules node render.js episodes/ep01-second-dubai.html out/ep01.mp4            # silent
NODE_PATH=/opt/node22/lib/node_modules node render.js episodes/ep01-second-dubai.html out/ep01-vo.mp4 --vo vo/ # with voice
NODE_PATH=/opt/node22/lib/node_modules node render.js episodes/ep01-second-dubai.html stills/ --stills mid     # one still per cue
```

Voice-over: one recording per numbered line, named `01.m4a`, `02.m4a` … in the `vo/` folder. Each scene stretches to the length of its recording plus a short pause, and the audio is mixed in at the right moments.

## New episode

Copy `episodes/ep01-second-dubai.html` and `.js`, rewrite the `cues` (one line each, `em` is the phrase boxed in the headline) and the `shots` (which scene draws during which cues). Every number on screen needs a source in the episode file's header comment.
