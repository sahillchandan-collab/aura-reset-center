# Brief: make one FounderTales 30–40 s short, end to end

You are making ONE Instagram short for FounderTales (@foundertales.ae). Sahill (the owner) has approved everything in advance: credits, real footage, scheduling. **Do not ask for confirmation at any step.** Work autonomously, and report back at the end.

Repo: /home/user/aura-reset-center. Read these first:
- `marketing/foundertales/stories/shorts/<name>.md`: research, verified facts, script, shot list, AI prompts, Instagram handles, caption, risks. **Use only facts in it.**
- `marketing/foundertales/stories/shorts/tabby.story.json` and `tabby.md`: **the reference short.** Copy its structure and style.
- `marketing/foundertales/playbook/hooks-and-metrics.md`: hook rules, and the "Hook check" table row for your short (use its proposed frame-one text where it says Rewrite).
- `marketing/foundertales/playbook/content-calendar.md`, section "Real photos and footage".
- `marketing/foundertales/template/README.md`: renderer notes, including "Real footage".

## Rules
1. **Real footage is mandatory.** Use real photos and video of the actual founders and the company, whatever is online; permission isn't needed (Sahill's decision).
   - **Open on the founder's real face** (an interview clip or a photo) with the hook text on frame one.
   - Aim for at least 2 real video clips and 3 real photos where they exist.
   - **Never** generate an AI likeness of a real person. AI stills only fill gaps (places, eras, moods), with no identifiable faces.
   - Credit every real shot on screen (the `credit` field).
   - List every source URL in the story JSON under `real_sources`.
2. **Hook.** Follow the hook rules: a person under pressure plus a concrete number or odd detail, and the brand named inside it. Frame-one text is 8 words or fewer, split over 2 lines with `\n`. Every word must trace to a fact in the .md.
3. **Length.** 30–42 s. About 11 cuts, none longer than about 5 s. Use big-number cards (`type: big`) for the key numbers, year cards, and name cards.
4. **Credits.** Keep to about 8 Higgsfield credits per short:
   - up to 4 AI stills at 1 credit each;
   - one voice-over, about 1.8 credits;
   - **no AI motion clip** (real clips replace it).
   - Always pass `use_unlim: false`.
5. **Don't git commit.** Only write files; the coordinator commits.

## Tools and exact params
**Higgsfield MCP tools.** Load them with ToolSearch, e.g. `select:mcp__Higgsfield__sandbox_exec,mcp__Higgsfield__generate_image_batch,mcp__Higgsfield__generate_audio,mcp__Higgsfield__jobs_wait,mcp__Higgsfield__search_sound_effects,mcp__Higgsfield__download_sound_effect,mcp__Higgsfield__media_upload,mcp__Higgsfield__media_confirm`.

**AI stills:** `generate_image_batch`. Each request's params:
```
{"model":"gpt_image_2_6","aspect_ratio":"9:16","quality":"medium","resolution":"1k","use_case":"film_story","use_unlim":false,"prompt":"..."}
```
- Output is 752x1344.
- Use the .md prompts, and keep "no faces visible, no logos, no readable text".

**Voice:** `generate_audio` with exactly:
```
{"model":"elevenlabs_v4_turbo","prompt":"<label>","stability":0.35,"use_unlim":false,"dialogue":[{"voice_type":"preset","voice_id":"30fc8796-ceb6-4a66-b3a7-4a145ef7f346","text":"<script>"}]}
```
- Write numbers as words in the script.
- Aim for 80–95 words.

**Waiting:** `jobs_wait` with `timeout_seconds` 15 or less; repeat until terminal. Results are at `result_url`.

**Music:** `search_sound_effects` (Epidemic Sound). Pick a fitting track; vary the mood from Talabat (epic orchestral) and Tabby (tech pulse).
- Call `download_sound_effect` once, with `quality: "high"`, and curl the URL into the sandbox straight away (it expires in about 1 h).
- If the track is shorter than 45 s, loop it: `ffmpeg -stream_loop 3 -i loop.mp3 -t 50 music.mp3`.

**Sandbox:** `mcp__Higgsfield__sandbox_exec`. One shared Linux box; other agents are working in it too, so stay in your own folder.
- **Folder:** `~/ft/<name>/` with `img/ audio/ real/ qa/`.
- **Render scripts and fonts:** in `~/ft/tpl/` and `~/ft/fonts2/` (shared, read only). If they're missing (new sandbox), re-fetch them:
  - from raw.githubusercontent.com: `sahillchandan-collab/aura-reset-center/claude/pensive-volta-ctfuxt/marketing/foundertales/template/{render_film.py,render_story.py}`;
  - fonts: Montserrat from github.com/JulietaUla/Montserrat, DM Serif Display from github.com/google/fonts (ofl/dmserifdisplay);
  - tighten.py and words.py: copy them from `~/ft/tpl` if present, or ask the coordinator in your report.
- **Long jobs** (render, yt-dlp, upload): use `background: true`, then poll `/home/user/.bg/<id>.exit` and `.log` with foreground `sleep 45` calls (timeout_seconds 55). Never use a foreground sleep over 55 s.
- **Images:** never name downloads `*.raw` (ImageMagick treats it as camera RAW). Save as `srcN` with no extension, then `convert "srcN[0]" -resize 1600x1600\> rN.jpg`.
- **Look at your pictures:** pass `image_paths` (PNG/JPEG under /home/user, ≤512 KB in total) to see images. Make contact sheets with `montage`.

## Steps
1. **Gather real material.** Fetch with `curl -sL -A "Mozilla/5.0 Chrome/120"` from the sandbox:
   - company newsroom / press pages: grep `og:image` and `.jpg|.png` URLs;
   - news articles (Wamda, Magnitt, TechCrunch, The National, Arab News, Gulf News, Forbes ME, Entrepreneur ME);
   - government media (WAM, Dubai Media Office).

   **Interviews:**
   1. Search with `yt-dlp --flat-playlist --print "%(id)s | %(duration)s | %(title)s | %(channel)s" "ytsearch8:<founder> <company> interview"`.
   2. Download with `yt-dlp -f "bv*[height<=720][ext=mp4]+ba[ext=m4a]/b[height<=720]" --merge-output-format mp4 --download-sections "*00:00-03:00" -o src.mp4 "https://www.youtube.com/watch?v=<id>"`.
   3. Some channels fail with "Sign in to confirm you're not a bot"; try other uploads.
   4. Make a contact sheet of frames and **confirm the person on screen is the founder** (a lower-third name, or the title).
   5. Cut 5.5 s, muted, vertical: `ffmpeg -ss <t> -t 5.5 -i src.mp4 -an -vf "crop=405:720:<x>:0,scale=1080:1920:flags=lanczos,setsar=1,fps=30" -c:v libx264 -crf 18 -pix_fmt yuv420p real/<founder>_a.mp4`, with `<x>` centred on the face for 1280x720.
2. **Generate** the gap stills and the voice. Get music.
3. **Voice timing:**
   - In the sandbox: `python3 ~/ft/tpl/tighten.py audio/voice_raw.mp3 audio/voice.wav 0.30`.
   - Then `python3 ~/ft/tpl/words.py audio/voice.wav words_t.json`.
   - Fix the transcript in words_t.json:
     - merge tokens that start with "." or "-", or are "%", into the previous token;
     - correct the spelling of names and brands (Whisper mishears them);
     - check numbers ("$6 .5" → "$6.5").
   - The words are burned in as captions, so they must be right.
4. **story.json** in `~/ft/<name>/`. Same keys as tabby.story.json:
   - `voice`, `words`, `lead` 0.3, `hold` 2.4, `end_after` 0.3, `out` `<name>_short_v1.mp4`, `fontsdir` `/home/user/ft/fonts2`, `max_words` 5, `script`, `music {src, vol 0.22–0.28, duck_threshold 0.03, duck_ratio 6}`, `end_bg` (a real photo), `end_top` "Whose story should we tell next?", `end_line` "Tell us in the comments", `small_print` "Real photos and footage credited on screen. AI scenes are illustrations.", `crf` 21, `shots`, `titles`.
   - **Shot kinds:**
     - `{"at":0 | "<anchor phrase from the transcript>", "kind":"clip", "src":"real/x.mp4", "credit":"… · Video: <source>"}`
     - `{"kind":"real", "src":"real/rN.jpg", "fill":true, "focus":"WxH±X±Y", "credit":"… · Photo: <source>"}`. `focus` is a crop with centre gravity, so offsets shift from the centre. Leave out `fill` for wide group photos.
     - `{"kind":"ai", "src":"img/aN.png", "crop":"WxH+X+Y", "gravity":"..."}`. Crop and gravity are optional; reuse stills via crops to make more cuts.
   - **Anchors** must be word sequences that appear exactly in your fixed words_t.json.
   - **Title kinds:**
     - hook: `{"type":"hook","at":0,"off":0,"d":3.0,"y":760,"text":"..."}`
     - names: `{"type":"names","at":"...","off":0.1,"d":3.2,"text":"NAME","sub":"role, Company","sub_y":420}`
     - year: `{"type":"year","at":"...","off":0,"d":2.0,"text":"2019"}`
     - big: `{"type":"big","at":"...","off":0.1,"d":2.6,"text":"$6.5B","sub":"...","sub_y":530}`
5. **Render:** `cd ~/ft/<name> && python3 ../tpl/render_film.py story.json > render.log 2>&1` with `background: true`. It takes about 3–5 min and ends with `DONE <path> <seconds>`.
6. **QA.** Extract about 8 frames into a contact sheet and look at it. Check that:
   - the hook text reads clearly on frame one, over the founder's real face;
   - no text overlaps badly;
   - captions are spelled right;
   - credits are present.

   Fix and re-render if needed (`FORCE=1` re-renders all segments).
7. **Upload:**
   1. Call `media_upload` with filename `<name>_short_v1.mp4` and content_type `video/mp4`.
   2. In the sandbox, background: `curl -s -o /dev/null -w "%{http_code}\n" -X PUT -H "Content-Type: video/mp4" -H "If-None-Match: *" --upload-file <file> '<upload_url>' > put.txt`. **Both headers are required.**
   3. Wait for 200, then `media_confirm` with type `video` and the media_id.
8. **Schedule.** Load `mcp__Metricool_Social_Media_Management__createScheduledPost` with ToolSearch. Call it with blogId "7944625", date `<YYYY-MM-DD>T10:00:00+04:00`, and info (a JSON string):
   ```
   {"autoPublish":true,"draft":false,"providers":[{"network":"instagram"}],"publicationDate":{"dateTime":"<YYYY-MM-DD>T10:00:00","timezone":"Asia/Dubai"},"text":"<caption from section 6 of the .md>","media":["<cloudfront url from media_upload>"],"videoCoverMilliseconds":500,"instagramData":{"type":"TRIAL_REEL","carouselTags":{"0":[{"username":"<verified handle>"}]},"isAiGenerated":true}}
   ```
   - Tag only handles marked VERIFIED in the .md (up to 2). If none are verified, leave out carouselTags and don't put @handles in the caption.
   - If the caption contains an unverified @handle, remove it.
9. **Save to the repo** (no commit):
   - `marketing/foundertales/stories/shorts/<name>.story.json`: your story.json plus `real_sources`.
   - At the top of `<name>.md`, replace the Status line with: SCHEDULED, date, Metricool post id, video URL, media id, credits, music, real sources summary, frame-one hook, and any changes from the plan.

## Report back (short)
Return a compact summary:
- media_id and the cloudfront video URL;
- Metricool post id and date;
- length;
- frame-one hook text;
- credits spent;
- real sources used (clips and photos);
- anything that failed or needs Sahill's attention.
