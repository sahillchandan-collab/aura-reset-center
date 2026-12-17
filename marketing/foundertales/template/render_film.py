#!/usr/bin/env python3
"""FounderTales film renderer (v3 "founder film" format).

Builds on render_story.py (v2) and adds what makes it feel like a short film:
  - chapter cards (black, "CHAPTER I / Deem") cut into the narration as real pauses,
  - shots placed by anchor phrases in the script instead of hand-typed seconds,
  - dips to black around chapter cards, a film grade (warm, grain, vignette),
  - a music score ducked under the voice, plus sound effects placed on phrases or cards.

Usage: python3 render_film.py story.json
"""
import json, os, re, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render_story import (W, H, FPS, GOLD, AMBER, sh, probe, ts, esc, real_composite,
                          endcard_bg, align_words, caption_lines)

NORM = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def kenburns(img, out, dur, i, fin=0.0, fout=0.0):
    n = max(1, round(dur * FPS))
    z = f"1+0.08*on/{n}" if i % 2 == 0 else f"1.08-0.08*on/{n}"
    dx = ["0", "0.04", "-0.04"][i % 3]
    vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
          f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)+iw*{dx}*on/{n}':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}")
    vf += fades(dur, fin, fout) + ",format=yuv420p"
    sh(["ffmpeg", "-y", "-v", "error", "-i", img, "-vf", vf, "-frames:v", str(n),
        "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-r", str(FPS), out])


def clip(src, out, dur, start=0.0, fin=0.0, fout=0.0):
    avail = probe(src) - start
    f = max(1.0, dur / max(0.1, avail - 0.05))
    vf = (f"setpts={f:.4f}*(PTS-STARTPTS),scale={W}:{H}:force_original_aspect_ratio=increase,"
          f"crop={W}:{H},fps={FPS}" + fades(dur, fin, fout) + ",format=yuv420p")
    sh(["ffmpeg", "-y", "-v", "error", "-ss", f"{start}", "-i", src, "-vf", vf, "-t", f"{dur:.3f}", "-an",
        "-c:v", "libx264", "-crf", "18", "-preset", "medium", out])


def black(out, dur):
    sh(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"color=black:s={W}x{H}:r={FPS}",
        "-t", f"{dur:.3f}", "-vf", "format=yuv420p", "-c:v", "libx264", "-crf", "18", out])


def fades(dur, fin, fout):
    s = ""
    if fin:
        s += f",fade=t=in:st=0:d={fin}"
    if fout:
        s += f",fade=t=out:st={max(0, dur - fout):.3f}:d={fout}"
    return s


def find(sw, phrase, nth=1):
    """Index of the first word of the nth occurrence of phrase in the script words."""
    p = [NORM(x) for x in phrase.split()]
    a = [NORM(x) for x in sw]
    hits = [i for i in range(len(a) - len(p) + 1) if a[i:i + len(p)] == p]
    if len(hits) < nth:
        raise SystemExit(f"anchor not found: {phrase!r}")
    return hits[nth - 1]


def main(story_path):
    st = json.load(open(story_path))
    base = os.path.dirname(os.path.abspath(story_path))
    work = os.path.join(base, "work")
    os.makedirs(work, exist_ok=True)
    lead, hold = st.get("lead", 0.3), st.get("hold", 3.4)
    P = lambda p: os.path.join(base, p)

    # ---- narration: script words -> times in the tightened voice ----
    sw, times = align_words(st["script"], json.load(open(P(st["words"]))))
    anchor = lambda ph: times[find(sw, *ph) if isinstance(ph, list) else find(sw, ph)][0]

    # ---- pauses (chapter cards) cut into the voice ----
    cuts = []
    for b in st.get("breaks", []):
        i = find(sw, b["after"]) + len(b["after"].split()) - 1
        c = (times[i][1] + times[i + 1][0]) / 2
        cuts.append(dict(c=c, g=b["gap"], card=b.get("card")))
    cuts.sort(key=lambda x: x["c"])
    ed = lambda t: t + sum(x["g"] for x in cuts if t >= x["c"])
    T = lambda t: lead + ed(t)

    voice = P(st["voice"])
    vd = probe(voice)
    edges = [0.0] + [x["c"] for x in cuts] + [vd]
    parts = []
    for k in range(len(edges) - 1):
        pad = int(cuts[k]["g"] * 44100) if k < len(cuts) else 0
        parts.append(f"[0:a]atrim={edges[k]:.3f}:{edges[k+1]:.3f},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono"
                     + (f",apad=pad_len={pad}" if pad else "") + f"[p{k}]")
    fc = ";".join(parts) + ";" + "".join(f"[p{k}]" for k in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1[o]"
    voice_ed = os.path.join(work, "voice_ed.wav")
    sh(["ffmpeg", "-y", "-v", "error", "-i", voice, "-filter_complex", fc, "-map", "[o]", voice_ed])
    vend = lead + probe(voice_ed)
    total = vend + hold

    # ---- shots ----
    shots = []
    for s in st["shots"]:
        a = 0.0 if s.get("at") == 0 else T(anchor(s["at"])) + s.get("off", 0.0) - 0.08
        shots.append(dict(s, start=a))
    for k, x in enumerate(cuts):
        if x["card"]:
            gs = lead + x["c"] + sum(y["g"] for y in cuts[:k])  # gap start, edited timeline
            shots.append(dict(kind="card", start=gs + 0.05, card=x["card"], src=""))
    shots.append(dict(kind="end", src=st["end_bg"], start=vend + st.get("end_after", 0.5)))
    shots.sort(key=lambda s: s["start"])
    shots[0]["start"] = 0.0
    starts = [s["start"] for s in shots]
    ends = starts[1:] + [total]

    segs = []
    for i, s in enumerate(shots):
        d = ends[i] - starts[i]
        if d < 0.3:
            raise SystemExit(f"shot {i} too short ({d:.2f}s): {s}")
        prev_card = i > 0 and shots[i - 1]["kind"] == "card"
        next_card = i + 1 < len(shots) and shots[i + 1]["kind"] in ("card",)
        fin = 0.35 if (prev_card or i == 0 or s["kind"] == "end") else 0.0
        fout = 0.3 if next_card else 0.0
        out = os.path.join(work, f"seg{i:02d}.mp4")
        src = P(s["src"]) if s["src"] else ""
        if os.path.exists(out) and not os.environ.get("FORCE") and abs(probe(out) - d) < 0.05:
            segs.append(out)
            continue
        if s["kind"] == "ai":
            if s.get("crop"):
                cp = os.path.join(work, f"crop{i:02d}.png")
                sh(["convert", src, "-gravity", s.get("gravity", "center"), "-crop", s["crop"], "+repage", cp])
                src = cp
            kenburns(src, out, d, i, fin, fout)
        elif s["kind"] == "real":
            comp = os.path.join(work, f"real{i:02d}.png")
            if s.get("fill"):  # full-bleed crop of the real photo (stronger first frame)
                crop = ["-gravity", "center", "-crop", s["focus"], "+repage"] if s.get("focus") else []
                sh(["convert", src, *crop, "-resize", f"{W}x{H}^", "-gravity", "center", "-extent", f"{W}x{H}", comp])
            else:
                real_composite(src, comp, s.get("focus"))
            kenburns(comp, out, d, 0, fin, fout)
        elif s["kind"] == "clip":
            clip(src, out, d, s.get("start_at", 0.0), fin, fout)
        elif s["kind"] == "card":
            black(out, d)
        elif s["kind"] == "end":
            bgp = os.path.join(work, "endbg.png")
            endcard_bg(src, bgp)
            kenburns(bgp, out, d, 0, 0.6, 0)
        segs.append(out)
        print(f"shot {i:02d} {s['kind']:4s} {starts[i]:6.2f}-{ends[i]:6.2f} {os.path.basename(src)}", flush=True)

    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in segs))
    joined = os.path.join(work, "joined.mp4")
    sh(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined])

    # ---- overlay ----
    caps = caption_lines(sw, times, st.get("max_words", 5))
    endcard_t = [starts[i] for i, s in enumerate(shots) if s["kind"] == "end"][0]
    cards = [(starts[i], ends[i], s["card"]) for i, s in enumerate(shots) if s["kind"] == "card"]
    ass = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 0", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
        "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Cap,DM Serif Display,72,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,0,0,0,100,100,0.5,0,1,4,3,2,70,70,380,1",
        f"Style: Big,Montserrat,200,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,8,0,1,6,4,5,60,60,0,1",
        f"Style: Sub,DM Serif Display,60,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,1,0,0,100,100,1,0,1,3,2,5,60,60,0,1",
        f"Style: Name,Montserrat,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,3,0,1,4,3,8,60,60,300,1",
        f"Style: Label,Montserrat,38,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,3,0,1,2,1,7,60,60,110,1",
        f"Style: Credit,Montserrat,28,&H00DDDDDD,&H00DDDDDD,&H00000000,&H96000000,0,0,0,0,100,100,1,0,1,2,1,7,60,60,160,1",
        f"Style: Year,DM Serif Display,96,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,0,0,0,100,100,6,0,1,4,3,8,60,60,190,1",
        f"Style: Hook,Montserrat,{st.get('hook_size', 84)},&H00FFFFFF,&H00FFFFFF,&H50000000,&H50000000,1,0,0,0,100,100,1,0,3,22,0,5,70,70,0,1",
        f"Style: Chap,Montserrat,36,&H00{GOLD},&H00{GOLD},&H00000000,&H00000000,1,0,0,0,100,100,16,0,1,0,0,5,60,60,0,1",
        f"Style: ChapT,DM Serif Display,150,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,2,0,1,0,0,5,60,60,0,1",
        f"Style: Brand,Montserrat,92,&H00{AMBER},&H00{AMBER},&H00000000,&H96000000,1,0,0,0,100,100,10,0,1,4,3,5,60,60,0,1",
        f"Style: Top,Montserrat,40,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,4,0,1,2,2,5,60,60,0,1",
        f"Style: Small,Montserrat,28,&H00CCCCCC,&H00CCCCCC,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,1.5,1,2,90,90,120,1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    ev = lambda st_, a, b, txt, layer=0: ass.append(f"Dialogue: {layer},{ts(a)},{ts(b)},{st_},,0,0,0,,{txt}")
    rep = st.get("caption_replace", {})
    for a, b, txt in caps:
        a2, b2 = T(a), T(b)
        if a2 >= endcard_t - 0.05:
            continue
        for k, v in rep.items():
            txt = txt.replace(k, v)
        nxt_card = min([c[0] for c in cards if c[0] > a2] + [endcard_t])
        ev("Cap", a2, min(b2, nxt_card), "{\\fad(80,60)}" + esc(txt))
    for i, s in enumerate(shots):
        if s["kind"] == "real" or (s["kind"] == "clip" and s.get("credit")):
            lab = "ORIGINAL FOOTAGE" if s["kind"] == "clip" else "ORIGINAL PHOTO"
            ev("Label", starts[i] + 0.1, ends[i], "{\\fad(150,100)}" + lab, 1)
            ev("Credit", starts[i] + 0.1, ends[i], "{\\fad(150,100)}" + esc(s["credit"]), 1)
    for a, b, (top, title) in cards:
        ev("Chap", a + 0.15, b - 0.1, "{\\pos(540,850)\\fad(250,250)}" + esc(top), 2)
        ev("ChapT", a + 0.3, b - 0.1, "{\\pos(540,990)\\fad(300,250)\\fscx108\\fscy108\\t(0,900,\\fscx100\\fscy100)}" + esc(title), 2)
    for t in st.get("titles", []):
        a = t.get("off", 0.0) if t["at"] == 0 else T(anchor(t["at"])) + t.get("off", 0.0)
        b = a + t["d"]
        if t["type"] == "hook":  # frame-one on-screen text for shorts
            ev("Hook", a, b, "{\\pos(540," + str(t.get("y", 560)) + ")\\fad(0,250)}" + esc(t["text"]), 2)
        elif t["type"] == "big":
            ev("Big", a, b, "{\\pos(540,400)\\fad(200,200)\\fscx115\\fscy115\\t(0,600,\\fscx100\\fscy100)}" + esc(t["text"]), 2)
            if t.get("sub"):
                ev("Sub", a + 0.3, b, "{\\pos(540," + str(t.get("sub_y", 540)) + ")\\fad(250,200)}" + esc(t["sub"]), 2)
        elif t["type"] == "names":
            ev("Name", a, b, "{\\fad(200,200)}" + esc(t["text"]), 2)
            if t.get("sub"):
                ev("Sub", a + 0.2, b, "{\\pos(540," + str(t.get("sub_y", 480)) + ")\\fad(250,200)}" + esc(t["sub"]), 2)
        elif t["type"] == "year":
            ev("Year", a, b, "{\\fad(150,200)}" + esc(t["text"]), 2)
    ev("Top", endcard_t + 0.3, total, "{\\pos(540,700)\\fad(300,0)}" + esc(st.get("end_top", "")), 3)
    ev("Brand", endcard_t + 0.5, total, "{\\pos(540,820)\\fad(300,0)}FOUNDERTALES", 3)
    ev("Sub", endcard_t + 0.8, total, "{\\pos(540,940)\\fad(300,0)}" + esc(st["end_line"]), 3)
    ev("Small", endcard_t + 0.8, total, "{\\fad(300,0)}" + esc(st["small_print"]), 3)
    assp = os.path.join(work, "overlay.ass")
    open(assp, "w").write("\n".join(ass) + "\n")

    # ---- audio: voice + ducked music + sound effects ----
    inputs = ["-i", joined, "-i", voice_ed,
              "-f", "lavfi", "-i", f"color=black:s={W}x420:d=1,format=rgba,geq=r=0:g=0:b=0:a='140*pow(1-Y/H\\,1.6)'",
              "-f", "lavfi", "-i", f"color=black:s={W}x760:d=1,format=rgba,geq=r=0:g=0:b=0:a='175*pow(Y/H\\,1.5)'"]
    afc, mix = [], []
    d0 = int(lead * 1000)
    afc.append(f"[1:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={d0}|{d0},apad,atrim=0:{total:.3f},asplit[vo][vk]")
    mix.append("[vo]")
    n_in = 4
    m = st.get("music")
    if m:
        inputs += ["-i", P(m["src"])]
        md = probe(P(m["src"]))
        tempo = min(1.0, max(0.9, md / (total + 0.5)))
        afc.append(f"[{n_in}:a]aformat=sample_rates=44100:channel_layouts=stereo,atempo={tempo:.4f},volume={m.get('vol', 0.3)},"
                   f"afade=t=in:d=1.0,apad,atrim=0:{total:.3f},afade=t=out:st={total-2.5:.3f}:d=2.5[mu]")
        afc.append(f"[mu][vk]sidechaincompress=threshold={m.get('duck_threshold', 0.03)}:ratio={m.get('duck_ratio', 6)}:attack=30:release=500[md]")
        mix.append("[md]")
        n_in += 1
    else:
        afc.append("[vk]anullsink")
    card_times = [c[0] for c in cards]
    for j, fx in enumerate(st.get("sfx", [])):
        inputs += ["-i", P(fx["src"])]
        if "card" in fx:
            at = card_times[fx["card"]] + fx.get("off", 0.0)
        elif fx.get("at") == 0:
            at = fx.get("off", 0.0)
        else:
            at = T(anchor(fx["at"])) + fx.get("off", 0.0)
        dur, fd = fx.get("dur", 3.0), fx.get("fade", 0.4)
        ms = max(0, int(at * 1000))
        afc.append(f"[{n_in}:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim={fx.get('from', 0)}:{fx.get('from', 0)+dur:.3f},asetpts=PTS-STARTPTS,"
                   f"afade=t=in:d={fd},afade=t=out:st={max(0, dur-fd):.3f}:d={fd},volume={fx.get('vol', 0.3)},adelay={ms}|{ms}[x{j}]")
        mix.append(f"[x{j}]")
        n_in += 1
    afc.append("".join(mix) + f"amix=inputs={len(mix)}:duration=first:dropout_transition=0,volume={len(mix)},"
               f"alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100,atrim=0:{total:.3f}[a]")
    grade = st.get("grade", "eq=contrast=1.06:saturation=0.92,colorbalance=rs=0.03:bs=-0.03:rh=0.04:bh=-0.04,"
                            "vignette=angle=PI/5,noise=alls=6:allf=t")
    vfc = (f"[0:v]{grade}[gr];[gr][2:v]overlay=0:0:eof_action=repeat[g0];[g0][3:v]overlay=0:{H-760}:eof_action=repeat[g];"
           f"[g]ass='{assp}':fontsdir='{st['fontsdir']}'[v]")
    out = P(st["out"])
    sh(["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", vfc + ";" + ";".join(afc),
        "-map", "[v]", "-map", "[a]", "-t", f"{total:.3f}",
        "-c:v", "libx264", "-crf", str(st.get("crf", 21)), "-preset", "medium", "-pix_fmt", "yuv420p",
        "-maxrate", st.get("maxrate", "3200k"), "-bufsize", st.get("bufsize", "6400k"),
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out])
    print("DONE", out, round(probe(out), 2))


if __name__ == "__main__":
    main(sys.argv[1])
