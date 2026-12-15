# FounderTales content calendar: 3 posts a week, from 21 Dec 2026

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

## Weekly rhythm (3 posts a week)

| Day | Format | Length | Credits | Behind the scenes |
|---|---|---|---|---|
| **Mon 10:00** | **Short**: one founder, one turning point | 45–60 s | **≈15** | |
| Tue | | | | Private spec films for outreach (never posted unless the founder says yes) |
| **Wed 10:00** | **Flagship film**: the full movie, as with SALT | 90–110 s | **≈45** | |
| **Fri 10:00** | **Short** | 45–60 s | **≈15** | Review the week's trial reels |

**Why this mix:**
- Metricool shows 10:00 on weekdays is the account's best time, and Wednesday and Friday are the strongest days.
- Viewers watch these reels for 5–26 s on average. Shorter films should hold them better, and the trial reels will show whether they do.
- Three flagships a week would cost about 135 credits a week, roughly 585 a month, and leave nothing for Botany.

**What goes into a short** (same pipeline, `template/render_film.py`):
- about 120 words of voice-over (≈2 credits);
- 5 AI stills (5 credits);
- 1 motion clip (5 credits);
- the founder's real photos where we have the rights;
- music from the Epidemic Sound library (download allowance, no credits), not a custom score;
- no chapter cards.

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

## Rights rule for public films

Public films may use only photos we have the rights to (`../template/README.md`). For each anchor, try these routes in order:
1. **Ask the company**, two weeks ahead, for permission to use its photos and to tag it. That ask is also our first contact for the PR package.
2. **Official press kit or newsroom photos** that are offered for editorial use. Check the terms and credit them on screen.
3. **No real photos.** The film then uses AI scenes (no faces), title cards and archive-style text. It's weaker, so use it only if routes 1 and 2 fail.

## Calendar

S = short (≈15 credits), F = flagship film (≈45 credits). Everything below has **no episode yet** in the 106 uploads. Names marked "to verify" are checked again during research.

| Date | Slot | Subject | Founder(s) | Notes |
|---|---|---|---|---|
| Tue 15 Dec | F | **SALT** | Amal Al Marri & Deem Al Bassam | **Posted** (trial reel) |
| Mon 21 Dec | S | **Talabat** | to verify | A household name across the Gulf |
| Wed 23 Dec | F | **Tabby** | Hosam Arab, with Daniil Barkalov | Ask Tabby about photos now |
| Fri 25 Dec | S | **Tamara** | to verify | Saudi fintech |
| Mon 28 Dec | S | **Sarwa** | to verify | A Dubai investing app |
| Wed 30 Dec | F | **Bil Arabi** | Nadine Kanso | Arabic-design jewellery. A small brand, likely to say yes |
| Fri 1 Jan | S | **Swvl** | to verify | Cairo to Dubai to Nasdaq |
| Mon 4 Jan | S | **Foodics** | to verify | Saudi restaurant tech |
| Wed 6 Jan | F | **Kayali** | Mona Kattan (@monakattan) | Huda had 1.8k views, so her sister's story has an audience |
| Fri 8 Jan | S | **Namshi** | to verify | UAE fashion e-commerce |
| Mon 11 Jan | S | **Jahez** | to verify | Saudi delivery app, listed on the Saudi exchange |
| Wed 13 Jan | F | **A prospect who approved their private film**, or **Chalhoub Group** | | |
| Fri 15 Jan | S | **Yalla Group** | to verify | A Dubai voice-chat app |

**Pipeline after 15 Jan** (verify each one, then fill in the next weeks): Lean Technologies, Ziina, Baraka, Calo, Vezeeta, Brands For Less, Al Ghurair, Jumbo Electronics.

**Lead times:**

| Format | When | Step |
|---|---|---|
| Short | T-5 days | Research |
| Short | T-3 | Make it |
| Short | T-2 | Sahill approves |
| Short | T-1 | Scheduled in Metricool |
| Flagship | T-14 days | Research and the rights ask (the rest follows the steps below) |

**Weekly production for each flagship film:**

| When | Step |
|---|---|
| T-14 days | Research and the rights ask |
| T-7 | Script and stills |
| T-5 | Render |
| T-3 | Sahill approves |
| T-1 | Article and caption written; scheduled in Metricool |
| T0 | Posted |
| T+3 | Review the numbers |

## Credits

| Item | Credits |
|---|---|
| A week: 2 shorts + 1 flagship | ≈75 |
| A month | ≈325 |
| Balance today (after SALT) | 284.77 |

The balance covers about **3½ weeks**, up to around 11 Jan. Top up before then. Botany work comes out of the same balance.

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
