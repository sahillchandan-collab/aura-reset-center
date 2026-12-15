#!/usr/bin/env python3
"""FounderTales reel assembler. Runs in the Higgsfield sandbox (ffmpeg + Python).

    python3 render.py path/to/story.json

Media paths in the story file are relative to the story file. Writes
<story dir>/out/<slug>.mp4 and <slug>-sheet.jpg (4-frame contact sheet).

The voice track is never cut: act boundaries are placed in the narrator's own
pauses, found with ffmpeg silencedetect, so no word can be clipped.
"""
import json, os, re, subprocess, sys

W, H, FPS = 1080, 1920, 30
INK, AMBER = "111111", "3AA4F0"  # ASS colours are BGR: amber #f0a43a -> 3AA4F0
LEAD_IN = 1.0      # seconds of hook before the narrator starts
END_CARD = 4.0


def run(cmd):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"ffmpeg failed: {cmd[:160]}\n{r.stderr[-800:]}")
    return r.stdout + r.stderr


def duration(path):
    return float(run(f"ffprobe -v error -show_entries format=duration -of csv=p=0 '{path}'").strip())


def silences(path):
    out = run(f"ffmpeg -hide_banner -i '{path}' -af silencedetect=noise=-35dB:d=0.18 -f null -")
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(starts, ends))


def act_bounds(voice, lines):
    """Return [(start, end)] speech spans per line, split at real pauses."""
    total = duration(voice)
    sil = silences(voice)
    speech_start = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    speech_end = sil[-1][0] if sil and sil[-1][1] >= total - 0.05 else total
    gaps = [((a + b) / 2, b - a) for a, b in sil if speech_start < a and b < speech_end]
    weights = [len(l) for l in lines]
    cuts, used, acc = [], set(), 0
    for w in weights[:-1]:
        acc += w
        expect = speech_start + (speech_end - speech_start) * acc / sum(weights)
        best = min((g for g in gaps if g[0] not in used), key=lambda g: abs(g[0] - expect) - 0.6 * g[1])
        used.add(best[0])
        cuts.append(best[0])
    cuts.sort()
    edges = [speech_start] + cuts + [speech_end]
    return [(edges[i], edges[i + 1]) for i in range(len(lines))], total


def ts(t):
    t = max(0.0, t)
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def esc(s):
    return s.replace("{", "(").replace("}", ")").replace("\n", " ")


def build_ass(story, spans, total_len):
    hdr = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Montserrat,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,4,1,2,90,90,380,1
Style: Act,Montserrat,46,&H00{AMBER},&H00{AMBER},&H00000000,&H64000000,1,0,0,0,100,100,6,0,1,4,3,8,70,70,170,1
Style: Label,Montserrat,42,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,1,0,1,4,3,8,70,70,236,1
Style: Hook,Montserrat,84,&H00FFFFFF,&H00FFFFFF,&H00{INK},&H96000000,1,0,0,0,100,100,0,0,1,6,3,5,110,110,0,1
Style: End,Montserrat,110,&H00{AMBER},&H00{AMBER},&H00000000,&H00000000,1,0,0,0,100,100,10,0,1,0,0,5,60,60,0,1
Style: EndS,Montserrat,40,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,2,0,1,0,0,5,60,60,0,1
Style: Fine,Montserrat,24,&H00C8C8C8,&H00C8C8C8,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,2,60,60,90,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = []
    acts = story["acts"]
    # hook over the opening
    ev.append(f"Dialogue: 2,{ts(0)},{ts(LEAD_IN + 1.8)},Hook,,0,0,0,,{{\\fad(150,250)}}{esc(story['hook'])}")
    for i, (a, b) in enumerate(spans):
        a += LEAD_IN; b += LEAD_IN
        act = acts[i]
        ev.append(f"Dialogue: 1,{ts(a)},{ts(b)},Act,,0,0,0,,{{\\fad(200,200)}}{esc(act['title'])}")
        if act.get("label"):
            ev.append(f"Dialogue: 1,{ts(a + 0.15)},{ts(b)},Label,,0,0,0,,{{\\fad(200,200)}}{esc(act['label'])}")
        # captions: script words, 4 per chunk, timed by character share of the span
        words = act["vo"].split()
        chunks = [" ".join(words[k:k + 4]) for k in range(0, len(words), 4)]
        lens = [len(c) for c in chunks]
        t = a
        for c, n in zip(chunks, lens):
            d = (b - a) * n / sum(lens)
            ev.append(f"Dialogue: 0,{ts(t)},{ts(t + d - 0.02)},Cap,,0,0,0,,{esc(c)}")
            t += d
    e0 = total_len - END_CARD
    ev.append(f"Dialogue: 1,{ts(e0 + 0.2)},{ts(total_len)},End,,0,0,0,,{{\\fad(300,0)\\pos({W//2},{H//2 - 60})}}FOUNDERTALES")
    ev.append(f"Dialogue: 1,{ts(e0 + 0.4)},{ts(total_len)},EndS,,0,0,0,,{{\\fad(300,0)\\pos({W//2},{H//2 + 60})}}Read {esc(story['first_name'])}'s full story")
    fine = story.get("fine_print") or (
        "Spec preview made by FounderTales from public sources. Not affiliated with or endorsed by the founder."
        if story.get("mode") == "spec" else "Made with AI by FounderTales with the founder's approval.")
    ev.append(f"Dialogue: 1,{ts(e0 + 0.4)},{ts(total_len)},Fine,,0,0,0,,{{\\fad(300,0)}}{esc(fine)}")
    return hdr + "\n".join(ev) + "\n"


def main(path):
    story = json.load(open(path))
    base = os.path.dirname(os.path.abspath(path))
    p = lambda rel: os.path.join(base, rel)
    slug = story["slug"]
    out_dir = p("out"); work = p(f"out/.{slug}"); os.makedirs(work, exist_ok=True)
    media = story["media"]
    voice = p(media["voice"])
    lines = [a["vo"] for a in story["acts"]]
    spans, vo_len = act_bounds(voice, lines)

    # shot windows on the final timeline (lead-in belongs to act 1)
    edges = [0.0] + [LEAD_IN + s for s, _ in spans[1:]] + [LEAD_IN + vo_len + 0.4]
    segs = []
    for i, act in enumerate(story["acts"]):
        d = edges[i + 1] - edges[i]
        seg = f"{work}/s{i}.mp4"
        clip = media.get("clips", {}).get(str(act["id"]))
        if act.get("motion") == "clip" and clip:
            src = p(clip)
            f = max(1.0, min(1.35, d / max(0.1, duration(src) - 0.05)))
            run(f"ffmpeg -v error -y -i '{src}' -vf \"setpts={f:.4f}*PTS,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},tpad=stop_mode=clone:stop_duration=3,format=yuv420p\" -t {d:.3f} -an -c:v libx264 -crf 18 -preset medium '{seg}'")
        else:
            still = p(media["stills"][i])
            n = int(round(d * FPS)); z0, z1 = (1.0, 1.12) if i % 2 == 0 else (1.12, 1.0)
            run(f"ffmpeg -v error -y -loop 1 -i '{still}' -vf \"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},zoompan=z='{z0}+({z1}-{z0})*on/{n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s={W}x{H}:fps={FPS},format=yuv420p\" -frames:v {n} -c:v libx264 -crf 18 -preset medium '{seg}'")
        segs.append(seg)
    end = f"{work}/end.mp4"
    run(f"ffmpeg -v error -y -f lavfi -i color=c=0x{INK}:s={W}x{H}:d={END_CARD}:r={FPS} -vf format=yuv420p -c:v libx264 -crf 18 '{end}'")
    segs.append(end)
    open(f"{work}/list.txt", "w").write("\n".join(f"file '{s}'" for s in segs))
    run(f"ffmpeg -v error -y -f concat -safe 0 -i '{work}/list.txt' -c copy '{work}/video.mp4'")
    total_len = duration(f"{work}/video.mp4")

    open(f"{work}/overlay.ass", "w").write(build_ass(story, spans, total_len))
    final = f"{out_dir}/{slug}.mp4"
    run(f"ffmpeg -v error -y -i '{work}/video.mp4' -i '{voice}' -f lavfi -i \"color=black:s={W}x440:d=1,format=rgba,geq=r=0:g=0:b=0:a='150*pow(1-Y/H\\,1.6)'\" -filter_complex \"[1:a]adelay={int(LEAD_IN*1000)}:all=1,highpass=f=60,loudnorm=I=-14:TP=-1.5:LRA=9,apad[a];[0:v][2:v]overlay=0:0:eof_action=repeat[g];[g]ass='{work}/overlay.ass'[v]\" -map [v] -map [a] -t {total_len:.3f} -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart '{final}'")

    shots = [1.2, edges[2] + 0.8, edges[4] + 0.8, total_len - 1.5]
    for k, t in enumerate(shots):
        run(f"ffmpeg -v error -y -ss {t:.2f} -i '{final}' -frames:v 1 -vf scale=270:480 '{work}/c{k}.jpg'")
    run(f"ffmpeg -v error -y -i '{work}/c0.jpg' -i '{work}/c1.jpg' -i '{work}/c2.jpg' -i '{work}/c3.jpg' -filter_complex hstack=4 '{out_dir}/{slug}-sheet.jpg'")
    print(json.dumps({"out": final, "seconds": round(total_len, 2),
                      "acts": [[round(LEAD_IN + a, 2), round(LEAD_IN + b, 2)] for a, b in spans]}))


if __name__ == "__main__":
    main(sys.argv[1])
