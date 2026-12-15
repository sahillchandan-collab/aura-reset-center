# FounderTales reel template

One founder story becomes one 40–50 s vertical reel, made in Higgsfield at the lowest credit spend
that still looks cinematic. The same template runs in two modes.

| Mode | Used for | Who appears on screen | Voice | Credits |
|---|---|---|---|---|
| **Spec** | Cold outreach. Sent privately to the founder, never posted. | An actor-character who does **not** resemble the founder: seen from behind, in silhouette, hands, wide shots | FounderTales house narrator (preset voice) | **≈ 25** |
| **Feature** | Paid clients, after the founder signs the release | The founder, built from photos they send | House narrator, or the founder's own cloned voice if they consent | **≈ 45–60** |

Why two modes: making an AI video of a real person's face and voice before they agree is a
likeness/personality-rights and defamation risk in the UAE, and a deepfake in a cold pitch tends
to put founders off. The spec reel shows the craft and their real, public story; the feature
upgrade is what they pay for.

## The 7 acts (≈ 45 s)

| # | Act | Length | On screen | Motion |
|---|---|---|---|---|
| 0 | Hook | 3 s | One-line claim in big type over act 1's shot | — |
| 1 | Origin | 6 s | Where and how it started | Motion clip (5 cr) |
| 2 | Struggle | 6 s | The hard part | Still + slow zoom (free) |
| 3 | Turning point | 6 s | The decision or idea | Motion clip (5 cr) |
| 4 | Breakthrough | 6 s | First win, funding, launch | Still + slow zoom (free) |
| 5 | Today | 7 s | Scale, team, cities, numbers | Motion clip (5 cr) |
| 6 | Lesson | 6 s | The founder's lesson, in quotes | Still + slow zoom (free) |
| 7 | End card | 4 s | FOUNDERTALES · Read the full story | Free |

## Credit budget per reel (Higgsfield quotes, 15 Dec 2026)

| Item | Model | Spec | Feature |
|---|---|---|---|
| Character sheet (consistency anchor) | GPT Image 2.6 | 1 | 1–2 |
| 6 story stills, 9:16 | GPT Image 2.6 @ 1 cr | 6 | 6 |
| Motion shots, 5 s, 720p | Grok Video 1.5 Lite @ 5 cr | 3 × 5 = 15 | 6 × 5 = 30 |
| Voice-over (~110 words) | ElevenLabs v4 Turbo | 2–3 | 2–3 |
| Retake allowance | — | ~2 | ~5–10 |
| Assembly, captions, titles | Higgsfield sandbox (`render.py`) | 0 | 0 |
| **Total** | | **≈ 25** | **≈ 45–60** |

With the Plus plan's 1,200 credits a month you could make about 40 spec reels, or a mix such as
20 spec + 8 feature reels (≈ 980 cr) and still keep room for Botany videos.

## Workflow

1. **Research** the founder from public sources only. Fill `story.example.json` → `stories/<slug>.json`.
   Every fact needs a source link in `sources`. No invented numbers or quotes.
2. **Script**: 6 voice lines, 14–20 words each, plain words, present tense where possible.
3. **Character sheet**: one GPT Image still of the actor-character (spec) or the founder from
   their photos (feature). Reuse it as `image_references` for every still so the person stays consistent.
4. **Stills**: one per act from `prompts.md`, all with the style bible appended.
5. **Motion**: Grok Video 1.5 Lite, `start_image` = the act's still, 5 s, 720p, 9:16.
6. **Voice**: `generate_audio` with `elevenlabs_v4_turbo`, the narrator voice, the 6 lines in one take.
7. **Assemble** in the Higgsfield sandbox: `python3 render.py stories/<slug>.json` → `out/<slug>.mp4`.
   Whisper timings drive captions and cut points. It never cuts inside speech: pauses are left as recorded.
8. **Check** the 4 contact-sheet frames the script writes, and listen through once.
9. **Spec**: upload privately and send the link in outreach. **Feature**: founder approves, then publish.

## Rules

- Spec reels are never posted publicly, never use the founder's face or voice, and say
  "Spec preview, made by FounderTales from public sources" in the end-card small print.
- Feature reels need the signed release (likeness, voice, story approval) before generation.
- Paid placements in other publications are labelled as sponsored. FounderTales never promises
  editorial coverage it does not control.
