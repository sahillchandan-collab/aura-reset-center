# FounderTales content calendar: a trial reel every second day, from 18 Dec 2026

**Sahill's call (18 Dec):** post a trial reel every second day at 10:00 Dubai. He pushes the good ones to the feed by hand. Shorts are made and scheduled without waiting for his approval. A daily check-in (about 11:47 Dubai) logs the metrics, keeps the next two slots filled and improves hooks and style. Goal: 5,000 followers. **Every finished video is shown to Sahill (player and link) as soon as it's uploaded.**

Each film is published twice, on the same day:
- as a **reel on Instagram**, posted as a trial reel first;
- as an **article on the FounderTales website**, using the same research and sources.

Each one links to the other. The article goes in the reel's first comment and in the bio link. The reel is embedded at the top of the article.

## No duplicates (do this first)

FounderTales Instagram already has 60+ founder episodes. They're listed in `existing-episodes.md`, taken from Metricool on 15 Dec 2026.
- **Covered anchors** (Careem, Souq, Property Finder, Aramex, Huda Beauty, Mumzworld, Kitopi, Anghami) are marked `covered` in `founders.json` and are off the calendar.
- **Covered prospects:** SQUATWOLF, Nabta Health and PRYPCO.
- **Before every new film,** check both lists. A founder who already has an episode gets a new film only as a clearly new angle, such as a sequel or an update. Sahill approves those.
- **Post each film once.** Re-uploading the same reel splits its views.

## Hooks

Before any short is rendered, check its frame-one hook against `hooks-and-metrics.md`. A scheduled check-in (Tue, Thu, Sat) logs each reel's skip rate and average watch time, and updates the rules.

## Weekly rhythm (3 shorts a week, 30–40 s each)

| Day | Format | Length | Credits | Behind the scenes |
|---|---|---|---|---|
| **Mon 10:00** | Short | 30–40 s | **≈12** | |
| Tue | | | | Private spec films for outreach (never posted unless the founder says yes) |
| **Wed 10:00** | Short | 30–40 s | **≈12** | |
| **Fri 10:00** | Short | 30–40 s | **≈12** | Review the week's trial reels |

Sahill's call (15 Dec): every post is a short, 30–40 s. It fits the account's 5–26 s average watch time. The 90–110 s "flagship" format (SALT) is now kept for paid features only.

### The 30–40 s short (same pipeline: `template/render_film.py`)

| Time | Beat | Example (SALT) |
|---|---|---|
| 0–3 s | **Hook:** one surprising line plus the strongest image, with no title card first | "In Dubai, the rule was simple: put your restaurant in a mall. Two friends broke it." |
| 3–8 s | **Who:** the founder's name over their real photo | "Amal Al Marri and Deem Al Bassam." |
| 8–28 s | **Three beats:** the struggle, the bet, the turn | Burnt burgers, then an Airstream with no address, then queues on the beach |
| 28–36 s | **Payoff:** where it is now, with one number or landmark | "Today: Riyadh, Qatar, the Louvre Abu Dhabi." |
| 36–40 s | **Question:** to get comments | "Whose story next?" |

**What it uses:**
- 80–100 words of voice-over (≈1.5 credits);
- 4 AI stills (4 credits);
- 1 motion clip (5 credits);
- the founder's real photos where we have the rights;
- music from the Epidemic Sound library (download allowance, no credits);
- no chapter cards;
- burned-in captions on every line, because most people watch muted.

## Trial-reel rule

- Every film goes out as a **trial reel** first. Non-followers see it; the grid doesn't.
- After 72 hours, check views, average watch time and shares in Metricool.
- If it's at or above our median, share it to the grid. If not, leave it as a trial and note what to change in the next film.

## Collab invite (automatic, on every film)

Every film's Metricool post invites the founder or brand as an Instagram **collaborator**:

```json
"instagramData": {
  "type": "TRIAL_REEL",
  "collaborators": [{"username": "<brand or founder handle>", "deleted": false}],
  "carouselTags": {"0": [{"username": "<same handle(s)>"}]},
  "isAiGenerated": true
}
```

- **What Instagram does:** it sends the account an official request: "foundertales.ae invited you to collaborate".
- **If they accept,** the reel appears on both profiles and reaches their followers.
- **If they ignore it,** the people tag still notifies them.
- **Which handles:** only confirmed ones (`instagram` in `founders.json`). Use at most 3, and never a guessed handle.
- **Trial reels:** if Instagram won't take a collaborator on a trial reel, the post fails in Metricool. Then schedule it again without `collaborators`, and add the collab from the app when sharing the reel to followers after 72 hours (Edit, then Invite collaborator).
- **No automated DMs.** Instagram doesn't let a business send the first message through any tool, and DM bots risk a ban. The personal DM is sent by hand from the app (a template is in each film's `*-instagram.md`).

## Real photos and footage (Sahill's call, 18 Dec 2026)

**Every short uses real photos and video of the actual founders and the company**, whatever is available online, whether or not we have permission. AI scenes only fill gaps (years before any photo exists, places, moods). They never stand in for a founder's face.

Where to look, best first:
1. **The company's newsroom or press kit,** and its own YouTube channel.
2. **Government media offices** (Dubai Media Office, WAM, SPA) for listings, ceremonies and official visits.
3. **TV and conference interviews on YouTube** (CNBC, Bloomberg, Al Arabiya, Step, Web Summit, GITEX, Atlantic Council). Download them with `yt-dlp` in the sandbox and cut 2–4 s of the founder talking or reacting. Keep it muted under our voice-over.
4. **News articles' lead images** (Wamda, Magnitt, TechCrunch, The National, Arab News, Gulf Business, Forbes ME).
5. **The founder's or the company's own Instagram and LinkedIn posts.**

Rules that keep the account safer:
- **Credit every real photo or clip on screen** ("Photo: Wamda", "Video: CNBC").
- **Frame one should be a real face** (the founder) or a real, recognisable moment, full-bleed.
- **Use short excerpts only:** a few seconds of any one clip, with our own voice-over, edit and commentary on top.
- **If anyone asks us to remove something, replace it straight away.** Log it in the short's file.
- **Never** alter a founder's face, put words in their mouth, or generate an AI likeness of a real person.

**Risk Sahill accepted:** using material without permission can bring copyright claims or takedowns against the account. Repeated strikes can limit it. The credits and short excerpts reduce the risk but don't remove it.

## Calendar

Every slot is a 30–40 s short (≈12 credits), posted every second day. Everything below has **no episode yet** in the 106 uploads. Names marked "to verify" are checked again during research.

| Date | Slot | Subject | Founder(s) | Notes |
|---|---|---|---|---|
| Tue 15 Dec | (film) | **SALT** | Amal Al Marri & Deem Al Bassam | **Posted** (trial reel) |
| Fri 18 Dec 01:06 | S | **Talabat** | Abdulaziz Al Loughani (ran it 2007–10) | **Posted early** (trial reel, Sahill asked for it now) |
| Sun 20 Dec | S | **Tabby** | Hosam Arab, with Daniil Barkalov | **Scheduled** (trial reel). v2 with real interview footage and photos |
| Tue 22 Dec | S | **Tamara** | to verify | **Scheduled** (trial reel, post 473596232), v1 |
| Thu 24 Dec | S | **Sarwa** | to verify | **Scheduled** (trial reel, post 473930143), v2 inspiring rewrite |
| Sat 26 Dec | S | **Bil Arabi** | Nadine Kanso | **Scheduled** (trial reel, post 473596258), v1 |
| Mon 28 Dec | S | **Swvl** | to verify | **Scheduled** (trial reel, post 473930163), v2 inspiring rewrite |
| Wed 30 Dec | S | **Foodics** | to verify | **Scheduled** (trial reel, post 473930181), v2 inspiring rewrite |
| Fri 1 Jan | S | **Kayali** | Mona Kattan (@monakattan) | **Scheduled** (trial reel, post 473943519), v2 inspiring rewrite |
| Sun 3 Jan | S | **Namshi** | to verify | **Scheduled** (trial reel, post 473951235), v2 inspiring rewrite |
| Tue 5 Jan | S | **Jahez** | to verify | **Scheduled** (trial reel, post 473964139), v2 inspiring rewrite |
| Thu 7 Jan | S | **Chalhoub Group** | Michel & Widad Chalhoub; CEO Michael Chalhoub | **Scheduled** (trial reel, post 473961083), v2 inspiring rewrite |
| Sat 9 Jan | S | **Yalla Group** | to verify | **Scheduled** (trial reel, post 473960132), v2 inspiring rewrite |

**Pipeline after 9 Jan** (verify each one, then fill in the next weeks): Lean Technologies, Ziina, Baraka, Calo, Vezeeta, Brands For Less, Al Ghurair, Jumbo Electronics.

**Lead times:**

| Format | When | Step |
|---|---|---|
| Short | T-14 days | Ask the company about photos and tagging |
| Short | T-5 | Research and script |
| Short | T-3 | Make it |
| Short | T-2 | Sahill approves |
| Short | T-1 | Scheduled in Metricool, with the collab invite |

## Credits

| Item | Credits |
|---|---|
| A week: 3 shorts | ≈36 |
| A month | ≈155 |
| Balance today (after SALT) | 284.77 |

The balance covers about **7–8 weeks**, to around mid-February. That leaves room for Botany.

## Article template (website)

1. **Title:** "{Company}: {the turning point in five words}", e.g. "SALT: The Trailer That Beat the Mall".
2. **Standfirst:** two sentences on who they are and the rule they broke.
3. **Embedded reel.**
4. **The story:** one section per chapter of the film, 120–180 words each. Every fact links to its source.
5. **In their words:** one or two published quotes, each attributed.
6. **Timeline:** year by year.
7. **Sources:** the list.
8. **Footer CTA:** "Are you a founder with a story? Get featured", which leads to the PR package.

The articles are ready to paste once we know where the website lives. The first one is `../stories/salt-v3-article.md`.
