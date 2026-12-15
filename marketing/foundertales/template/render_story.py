#!/usr/bin/env python3
"""FounderTales storyline renderer (v2 format).

Builds a ~90 s 9:16 reel from a story JSON:
  - many short shots (AI stills with Ken Burns, AI clips, real photos on a blurred backdrop),
  - gold serif captions timed to the narration (word timings from words.json),
  - "Original photo" labels with credits on real shots,
  - title cards, year stamps, an end card with the spec small print.

Usage: python3 render_story.py story.json
Shot and title times in the JSON are in narration time (seconds into the voice file
named by "voice"). The voice is never cut; "tempo" speeds the whole voice up evenly.
"""
import json, os, re, subprocess, sys, difflib

W, H, FPS = 1080, 1920, 30
GOLD = "37AFD4"     # ASS BGR for #D4AF37
AMBER = "1EA0F5"    # ASS BGR for #F5A01E


def sh(cmd):
    subprocess.run(cmd, check=True)


def probe(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                 "-of", "csv=p=0", path], capture_output=True, text=True).stdout)


def ts(t):
    t = max(0.0, t)
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def esc(s):
    return s.replace("{", "(").replace("}", ")").replace("\n", "\\N")


def real_composite(src, out, focus=None):
    """Blurred, darkened full-bleed backdrop + the whole photo with a thin border."""
    bg, fg = out + ".bg.png", out + ".fg.png"
    sh(["convert", src, "-resize", f"{W}x{H}^", "-gravity", "center", "-extent", f"{W}x{H}",
        "-blur", "0x28", "-modulate", "55,80", bg])
    crop = ["-gravity", "center", "-crop", focus, "+repage"] if focus else []
    sh(["convert", src, *crop, "-resize", "1000x1250", "-bordercolor", "white", "-border", "6", fg])
    sh(["convert", bg, "(", fg, "(", "+clone", "-background", "black", "-shadow", "70x18+0+12", ")",
        "+swap", "-background", "none", "-layers", "merge", "+repage", ")",
        "-gravity", "center", "-geometry", "+0-40", "-composite", out])
    for p in (bg, fg):
        os.remove(p)


def kenburns(img, out, dur, i):
    n = max(1, round(dur * FPS))
    zin = i % 2 == 0
    z = f"1+0.07*on/{n}" if zin else f"1.07-0.07*on/{n}"
    dx = ["0", "0.04", "-0.04"][i % 3]
    vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
          f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)+iw*{dx}*on/{n}':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS},"
          "format=yuv420p")
    sh(["ffmpeg", "-y", "-v", "error", "-i", img, "-vf", vf, "-frames:v", str(n),
        "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-r", str(FPS), out])


def clip(src, out, dur, start=0.0):
    avail = probe(src) - start
    f = max(1.0, dur / max(0.1, avail - 0.05))
    vf = (f"setpts={f:.4f}*(PTS-STARTPTS),scale={W}:{H}:force_original_aspect_ratio=increase,"
          f"crop={W}:{H},fps={FPS},format=yuv420p")
    sh(["ffmpeg", "-y", "-v", "error", "-ss", f"{start}", "-i", src, "-vf", vf, "-t", f"{dur:.3f}", "-an",
        "-c:v", "libx264", "-crf", "18", "-preset", "medium", out])


def endcard_bg(src, out):
    sh(["convert", src, "-resize", f"{W}x{H}^", "-gravity", "center", "-extent", f"{W}x{H}",
        "-blur", "0x30", "-modulate", "35,70", out])


def align_words(script_text, words):
    """Give every script word a time, using whisper word timings (never used for cutting)."""
    norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
    sw = script_text.split()
    a = [norm(x) for x in sw]
    b = [norm(x["w"]) for x in words]
    times = [None] * len(sw)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (words[blk.b + k]["s"], words[blk.b + k]["e"])
    # fill gaps by interpolation
    for i in range(len(sw)):
        if times[i] is None:
            prev = next((times[j] for j in range(i - 1, -1, -1) if times[j]), (0.0, 0.0))
            nxt = next((times[j] for j in range(i + 1, len(sw)) if times[j]), (prev[1] + 0.4, prev[1] + 0.6))
            times[i] = (prev[1], max(prev[1] + 0.1, min(nxt[0], prev[1] + 0.4)))
    return sw, times


def caption_lines(sw, times, max_words=5):
    """Break at punctuation; split long phrases into even pieces (no one-word orphans)."""
    phrases, cur = [], []
    for w, t in zip(sw, times):
        cur.append((w, t))
        if re.search(r"[.,?!:]$", w):
            phrases.append(cur)
            cur = []
    if cur:
        phrases.append(cur)
    lines = []
    for ph in phrases:
        k = -(-len(ph) // max_words)
        size = -(-len(ph) // k)
        lines += [ph[j:j + size] for j in range(0, len(ph), size)]
    out = []
    for i, ln in enumerate(lines):
        s = ln[0][1][0]
        e = lines[i + 1][0][1][0] if i + 1 < len(lines) else ln[-1][1][1] + 0.6
        e = min(e, ln[-1][1][1] + 0.9)
        out.append((s, e, " ".join(w for w, _ in ln)))
    return out


def main(story_path):
    st = json.load(open(story_path))
    base = os.path.dirname(os.path.abspath(story_path))
    work = os.path.join(base, "work")
    os.makedirs(work, exist_ok=True)
    tempo, lead = st.get("tempo", 1.0), st.get("lead", 0.3)
    T = lambda t: lead + t / tempo
    voice = os.path.join(base, st["voice"])
    vdur = probe(voice) / tempo
    total = lead + vdur + st.get("hold", 2.6)

    shots = st["shots"]
    starts = [T(s["t"]) if i else 0.0 for i, s in enumerate(shots)]
    ends = starts[1:] + [total]
    segs = []
    for i, (s, a, b) in enumerate(zip(shots, starts, ends)):
        d = b - a
        out = os.path.join(work, f"seg{i:02d}.mp4")
        src = os.path.join(base, s["src"])
        if os.path.exists(out) and not os.environ.get("FORCE") and abs(probe(out) - d) < 0.1:
            segs.append(out)
            continue
        if s["kind"] == "ai":
            kenburns(src, out, d, i)
        elif s["kind"] == "real":
            comp = os.path.join(work, f"real{i:02d}.png")
            real_composite(src, comp, s.get("focus"))
            kenburns(comp, out, d, 0)  # gentle push-in on real photos
        elif s["kind"] == "clip":
            clip(src, out, d, s.get("start", 0.0))
        elif s["kind"] == "end":
            bgp = os.path.join(work, "endbg.png")
            endcard_bg(src, bgp)
            kenburns(bgp, out, d, 0)
        segs.append(out)
        print(f"shot {i:02d} {s['kind']:4s} {a:6.2f}-{b:6.2f} {os.path.basename(src)}", flush=True)

    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in segs))
    joined = os.path.join(work, "joined.mp4")
    sh(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined])

    # ---------- overlay ----------
    sw, times = align_words(st["script"], json.load(open(os.path.join(base, st["words"]))))
    caps = caption_lines(sw, times)
    endcard_t = starts[[i for i, s in enumerate(shots) if s["kind"] == "end"][0]]
    ass = [
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 0", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
        "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        f"Style: Cap,DM Serif Display,78,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,0,0,0,100,100,0.5,0,1,4.5,3,2,70,70,380,1",
        f"Style: Big,Montserrat,200,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,8,0,1,6,4,5,60,60,0,1",
        f"Style: Sub,DM Serif Display,60,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,1,0,0,100,100,1,0,1,3,2,5,60,60,0,1",
        f"Style: Name,Montserrat,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,3,0,1,4,3,8,60,60,300,1",
        f"Style: Label,Montserrat,38,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,3,0,1,2,1,7,60,60,110,1",
        f"Style: Credit,Montserrat,28,&H00DDDDDD,&H00DDDDDD,&H00000000,&H96000000,0,0,0,0,100,100,1,0,1,2,1,7,60,60,160,1",
        f"Style: Year,DM Serif Display,96,&H00{GOLD},&H00{GOLD},&H00000000,&H96000000,0,0,0,0,100,100,6,0,1,4,3,8,60,60,190,1",
        f"Style: Brand,Montserrat,92,&H00{AMBER},&H00{AMBER},&H00000000,&H96000000,1,0,0,0,100,100,10,0,1,4,3,5,60,60,0,1",
        f"Style: Small,Montserrat,28,&H00CCCCCC,&H00CCCCCC,&H00000000,&H96000000,0,0,0,0,100,100,0,0,1,1.5,1,2,90,90,120,1",
        "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]
    ev = lambda st_, a, b, txt, layer=0: ass.append(f"Dialogue: {layer},{ts(a)},{ts(b)},{st_},,0,0,0,,{txt}")
    for a, b, txt in caps:
        a2, b2 = T(a), T(b)
        if a2 >= endcard_t - 0.05:
            continue
        ev("Cap", a2, min(b2, endcard_t), "{\\fad(80,60)}" + esc(txt))
    for i, s in enumerate(shots):
        if s["kind"] == "real":
            ev("Label", starts[i] + 0.1, ends[i], "{\\fad(150,100)}ORIGINAL PHOTO", 1)
            ev("Credit", starts[i] + 0.1, ends[i], "{\\fad(150,100)}" + esc(s["credit"]), 1)
    for t in st.get("titles", []):
        a, b = T(t["t"]), T(t["t"]) + t["d"]
        if t["type"] == "big":
            ev("Big", a, b, "{\\pos(540,400)\\fad(200,200)\\fscx115\\fscy115\\t(0,600,\\fscx100\\fscy100)}" + esc(t["text"]), 2)
            if t.get("sub"):
                ev("Sub", a + 0.3, b, "{\\pos(540,540)\\fad(250,200)}" + esc(t["sub"]), 2)
        elif t["type"] == "names":
            ev("Name", a, b, "{\\fad(200,200)}" + esc(t["text"]), 2)
            if t.get("sub"):
                ev("Sub", a + 0.2, b, "{\\pos(540,560)\\fad(250,200)}" + esc(t["sub"]), 2)
        elif t["type"] == "year":
            ev("Year", a, b, "{\\fad(150,200)}" + esc(t["text"]), 2)
    ev("Brand", endcard_t + 0.2, total, "{\\pos(540,820)\\fad(300,0)}FOUNDERTALES", 3)
    ev("Sub", endcard_t + 0.5, total, "{\\pos(540,940)\\fad(300,0)}" + esc(st["end_line"]), 3)
    ev("Small", endcard_t + 0.5, total, "{\\fad(300,0)}" + esc(st["small_print"]), 3)
    assp = os.path.join(work, "overlay.ass")
    open(assp, "w").write("\n".join(ass) + "\n")

    out = os.path.join(base, st["out"])
    delay = int(lead * 1000)
    fc = (f"[1:a]atempo={tempo},adelay={delay}|{delay},apad,atrim=0:{total:.3f}[a];"
          f"[0:v][2:v]overlay=0:0:eof_action=repeat[g0];[g0][3:v]overlay=0:{H-760}:eof_action=repeat[g];[g]ass='{assp}':fontsdir='{st['fontsdir']}'[v]")
    sh(["ffmpeg", "-y", "-v", "error", "-i", joined, "-i", voice,
        "-f", "lavfi", "-i", f"color=black:s={W}x420:d=1,format=rgba,geq=r=0:g=0:b=0:a='140*pow(1-Y/H\\,1.6)'",
        "-f", "lavfi", "-i", f"color=black:s={W}x760:d=1,format=rgba,geq=r=0:g=0:b=0:a='175*pow(Y/H\\,1.5)'",
        "-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-t", f"{total:.3f}",
        "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out])
    print("DONE", out, round(probe(out), 2))


if __name__ == "__main__":
    main(sys.argv[1])
