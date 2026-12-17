# FounderTales reel template: storyline format (v2)

One founder story becomes one ~90 s vertical storyline reel that mixes **real photos and footage**
with **AI scenes**, cut every 2–3 seconds and captioned in gold serif. It replaced the 45 s
seven-act format on 15 Dec 2026, after the Sooner pilot showed that format was too thin on story
and that close-up AI hands go wrong. The first reel made this way is SALT (`stories/salt-v2.md`).

| Mode | Used for | Faces on screen | AI scenes | Voice | Credits |
|---|---|---|---|---|---|
| **Spec** | Cold outreach. Sent privately to the founder, never posted. | Only the founder's **real published photos and footage**, credited | Places, objects, people from behind or far away. Never an AI face. | House narrator | **≈ 45**, ceiling 55 |
| **Anchor** | Public posts that build the audience | Real photos **only if we have the rights** (brand-supplied, licensed or freely licensed) | Same as spec | House narrator | **≈ 45**, ceiling 55 |
| **Feature** | Paid clients, after the signed release | Their real photos and footage, **plus AI shots with their face** built from photos they send | Any, incl. the founder at earlier ages | House narrator, or their cloned voice with consent | **≈ 60–75** |

Why: an AI video of a real person's face before they agree is a likeness-rights and defamation
risk in the UAE and puts founders off. Real photos make the story credible; AI fills the
moments nobody photographed.

## Story structure (~90 s, 25–35 shots)

| Beat | Length | What it does | Typical shots |
|---|---|---|---|
| Cold open | 8–10 s | Present-day glory or a striking fact, then "this is how…" | Real photo + big name title, a fast cut of today |
| The founders | 2–3 s | Who they are | Real photo, name titles |
| The rule / the problem | 8–10 s | What everyone said, or what was broken | AI stills of the old way |
| The idea | 8–10 s | The contrarian bet | AI motion of the first version |
| Launch | 8–12 s | First customers, how people found it | AI stills, then a real launch photo if one exists |
| Rise | 10–15 s | Expansion, numbers, cities | Real photos with city or number text |
| The fall | 6–10 s | The setback (lockdown, failed round, copycat, lawsuit) | AI motion with a year stamp |
| The twist / comeback | 6–10 s | How they got through it | Real photos |
| Today | 4–6 s | Where it stands now | Real photo, text list |
| Lesson | 4–6 s | Their own words, quoted from an interview | Real photo of the founder |
| Closing question | 4–5 s | A question that invites comments | AI motion, wide |
| End card | 3–5 s | FOUNDERTALES · Follow for more founder stories + spec small print | Free |

## Credit budget per reel (Higgsfield prices, 15 Dec 2026)

| Item | Model | Spec / anchor | Feature |
|---|---|---|---|
| Real photos and footage | Press, brand, founder, interviews | 0 | 0 |
| AI stills, 9:16, 1k (Ken Burns move in the renderer) | GPT Image 2.6 @ 1 cr | 14–16 | 14–16 |
| AI motion, 5 s, 720p | Grok Video 1.5 Lite @ 5 cr | 5 × 5 = 25 | 8 × 5 = 40 |
| Voice-over, 210–245 words | ElevenLabs v4 Turbo | ≈ 4.5 | ≈ 4.5 (or clone) |
| Retake allowance, only if a shot fails the check | — | up to 10 | up to 10 |
| Assembly, captions, titles, labels | Higgsfield sandbox (`render_story.py`) | 0 | 0 |
| **Planned / ceiling** | | **≈ 45 / 55** | **≈ 60 / 75** |

Actual: SALT v2 cost **44.35** credits (15 stills, 5 clips, voice; no retakes).

## Workflow

1. **Research** (2–3 h). Read every source in full (sandbox `curl` works for most UAE news
   sites). Log each fact with its source. Where sources conflict, leave the detail out.
2. **Collect real media.** Press photos with their credit lines, the brand's own
   photos, interview videos. Store them in the sandbox only, never in git. Record the credit for each.
   YouTube blocks the sandbox, so interview clips must be downloaded by hand and uploaded.
3. **Script**: 210–230 words of short sentences (the house narrator "Arthur" reads at about
   2.2 words a second raw; the renderer tightens pauses). Write a shot list beat by beat.
4. **Quote** the credits and get approval before generating anything.
5. **Stills** from `prompts.md`. When an object must match reality (a truck, a shopfront), upload
   one real photo and pass it as `image_references`.
6. **Motion**: Grok Video 1.5 Lite, `start_image` = a still, 5 s, 720p, 9:16. Wide shots only.
7. **Voice**: `elevenlabs_v4_turbo`, narrator preset `30fc8796-ceb6-4a66-b3a7-4a145ef7f346`, one take.
8. **Check every AI shot** before assembly: contact sheet of stills, and every clip at
   ~1 frame a second plus full-size frames of anything with people. Reject extra or merged hands,
   faces turning to camera, warped text. Redo failures from the retake allowance.
9. **Tighten the voice**: shorten pauses longer than ~0.4 s (silence detection, never word
   timings), then transcribe with faster-whisper for caption timing only.
10. **Assemble**: `python3 render_story.py stories/<slug>/story.json` in the sandbox (see
    `story.example.json`). Finished segments are cached; `FORCE=1` rebuilds them.
11. **Check** a frame from every beat (titles, captions, labels), then upload privately.

## Renderer (`render_story.py`)

- Real photos: blurred, darkened backdrop, the whole photo framed in the middle, slow push-in,
  "ORIGINAL PHOTO" label and the credit at top left.
- AI stills: Ken Burns zoom in or out with a slight pan, alternating.
- Clips: scaled to fill 1080×1920; slowed evenly if the beat is longer than the clip.
- Captions: DM Serif Display, gold, up to 5 words a line, split at punctuation, with a dark
  fade at the bottom for legibility.
- Titles: big name title, name lines, year stamps; end card with the small print.
- Fonts (static TTFs in the sandbox at `/home/user/ft/fonts2`): Montserrat ExtraBold and
  Medium (JulietaUla/Montserrat), DM Serif Display (Google Fonts). Variable fonts render thin in
  libass, so use static files.
- The old 45 s renderer `render.py` (act-based story files, e.g. `stories/salt.json`) stays for short cut-downs.

## Rules

- Spec reels are never posted and never contain an AI version of the founder's face or voice.
  The end card says "Spec preview made by FounderTales from public sources. Not affiliated with or
  endorsed by …".
- Every real photo carries an on-screen credit. Press photos are fine for a private spec sent only
  to the company; anything posted needs the rights holder's permission or a licence.
- AI scenes are illustrations: no AI faces, no close-up hands in motion, no invented logos.
- Feature reels need the signed release (likeness, voice, story approval) before generation.
- Paid placements in other publications are labelled as sponsored. FounderTales never promises
  editorial coverage it does not control.

## 30–40 s shorts (Dec 2026)

Same renderer, smaller recipe. A worked example is `stories/shorts/talabat.story.json`.

- **Frame-one hook:** a title with `"type": "hook", "at": 0` (optional `y`, default 560; `hook_size` at the top level, default 84). It is white Montserrat on a translucent black box, so it reads over any photo.
- **Full-bleed real photos:** add `"fill": true` to a `real` shot. `focus` then picks the crop (ImageMagick geometry from the centre, e.g. `878x1562+0+0` for a 9:16 slice of a landscape photo). The ORIGINAL PHOTO label and credit still show.
- **Big titles:** `sub_y` moves the subtitle (default 540).
- **No chapter cards** in shorts. `hold` about 2.4 s, `end_after` 0.3. The end card reads "Whose story should we tell next?" / "Tell us in the comments", and the small print says "Real photos credited on screen. AI scenes are illustrations." Never "spec" on public posts.
- **Music:** Epidemic Sound via Higgsfield `search_sound_effects` + `download_sound_effect` (one download per video), `vol` about 0.28.
- **Sandbox helpers:** `tighten.py` (cuts pauses over 0.4 s down to 0.3 s) and `words.py` (faster-whisper word timings) live in `~/ft/tpl/` in the Higgsfield sandbox. The renderer is fetched there from this repo's raw GitHub URL at a commit hash.
- **Uploading the finished MP4:** the signed `upload_url` includes `if-none-match` in its signed headers, so the PUT **must** send `-H "If-None-Match: *"` as well as the content type, or it returns HTTP 400. Run the PUT with `background: true`; a 16 MB file takes about 40 s.

## Real footage (from 18 Dec 2026)

Every short uses real photos and video of the founder and the company (rule in `../playbook/content-calendar.md`).
- **Interview clips:** `yt-dlp -f "bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]" --download-sections "*00:00-03:00" -o src.mp4 <url>` in the sandbox. Some channels (CNBC) hit YouTube's bot check; try another upload of the same interview.
- **Cut to vertical, muted, ~5 s:** `ffmpeg -ss <t> -t 5.5 -i src.mp4 -an -vf "crop=405:720:<x>:0,scale=1080:1920,setsar=1,fps=30" clip.mp4`, with `<x>` centred on the face.
- **In the story JSON:** `{"kind": "clip", "src": "real/clip.mp4", "credit": "… · Video: <source>"}`. A clip with a `credit` gets the "ORIGINAL FOOTAGE" label and the credit line, the same way real photos get "ORIGINAL PHOTO".
- **`real` photos:** `fill: true` + `focus` (a crop geometry; with centre gravity, offsets move from the centre, e.g. `470x840-280+0`). Leave out `fill` for wide group photos that can't be cropped to 9:16.
- When converting a downloaded image, don't name it `*.raw`: ImageMagick treats that as a camera RAW file.
