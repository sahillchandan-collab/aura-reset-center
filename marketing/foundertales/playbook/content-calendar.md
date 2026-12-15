# FounderTales content calendar: Dec 2026 to Feb 2027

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

## Weekly rhythm

| Day | Public | Behind the scenes |
|---|---|---|
| Wed 10:00 | **Founder film** (anchor) as a trial reel, plus its **article** | |
| Tue | | 2 private spec films for outreach (never posted unless the founder says yes) |
| Fri 10:00 | **Carousel**: "5 things you didn't know about {founder}", taken from the same article (0–4 credits) | Review Wednesday's trial reel numbers |
| Fri | **Feature** slot, used only when a spec founder has approved their film | Outreach follow-ups |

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

| Post date | Film | Founder(s) | Why this week | Rights ask by | Credits |
|---|---|---|---|---|---|
| Once SALT says yes (Wed 16 Dec or Fri 18 Dec, 10:00) | **SALT** (made) | Amal Al Marri & Deem Al Bassam | Done. Not covered yet | Now | 0 (spent) |
| Wed 6 Jan 2027 | **Kayali** | Mona Kattan | A women founder story, and her handle is known (@monakattan). Huda had 1.8k views, so her sister's story has an audience | 23 Dec | ≈45 |
| Wed 13 Jan | **Tabby** | Hosam Arab, with Daniil Barkalov | Gulf fintech | 30 Dec | ≈45 |
| Wed 20 Jan | **Talabat** (new, to research) | Founders to confirm | A household name in the Gulf, not covered | 6 Jan | ≈45 |
| Wed 27 Jan | **Bil Arabi** | Nadine Kanso | An Arabic-design jewellery story (a small brand, easy to say yes) | 13 Jan | ≈45 |
| Wed 3 Feb | **Tamara** (new, to research) | Founders to confirm | Saudi fintech, not covered | 20 Jan | ≈45 |
| Wed 10 Feb | **Sarwa** (new, to research) | Founders to confirm | A Dubai investing app, not covered | 27 Jan | ≈45 |
| Wed 17 Feb | **Swvl** (new, to research) | Founders to confirm | Cairo to Dubai to Nasdaq, not covered | 3 Feb | ≈45 |
| Wed 24 Feb | **A prospect who approved their private film** | from `founders.json` (priority A) | Turns outreach into public features | 10 Feb | ≈45 |

Only four anchors in `founders.json` are uncovered: SALT, Kayali, Tabby and Bil Arabi. The new names above aren't in any of the 106 uploads. Each gets a `founders.json` entry once it has been researched and its sources checked.

**Weekly production for each Wednesday film:**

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
| 8 films from Jan to Feb, ≈45 each | ≈360 |
| A month at this pace | ≈180 public + 360 spec (playbook plan) |
| Balance today | 284.77 |

The balance covers about 6 films. The January plan refills it.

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
