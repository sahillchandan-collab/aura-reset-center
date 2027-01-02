# Hooks and metrics: learning from every reel

Every short gets measured, and what we learn changes the next hook. This file holds the rules, the evidence behind them, and a log of each new short.

## The loop

1. **Post** a short as a trial reel at 10:00 Dubai (Mon, Wed, Fri).
2. **24 h check** (next day, about 11:45 Dubai). Pull the reel's numbers from Metricool and log them below.
3. **72 h check.** Pull the numbers again. This is the verdict for the reel.
   - **Keep** if skip rate is under 40% and views are above the account median (≈1,400). Share it to the grid.
   - **Fix** if skip rate is 40–50%. The story works, but the opening is soft. Rewrite the next hook.
   - **Drop** if skip rate is 50% or more. The hook failed. Write down why, and don't use that hook type again.
4. **Apply.** Before the next short is rendered, check its hook against the rules below. Hook text and the first image cost 0 credits to change (it's a re-render). Changing the first spoken line costs about 1.8 credits (new voice).

A daily check-in runs this loop at about 11:47 Dubai (scheduled task "FounderTales daily: metrics + next shorts"). It also keeps the next two every-second-day slots made and scheduled, without waiting for approval (Sahill's call, 18 Dec).

### Metrics we pull (Metricool, brand 7944625)

| Code | Metric | What it tells us |
|---|---|---|
| IGRE30 | **Skip rate** | % of viewers who swiped away in the first 3 s. **The hook score.** Target: under 40% |
| IGRE28 | 3 s view rate | 100 − skip rate |
| IGRE24 | Average watch time (s) | Does the story hold once people are in? Compare it with the video's length |
| IGRE23 / IGRE11 | Views / reach | Distribution. Instagram gives reels more reach when fewer people skip them |
| IGRE21 / IGRE12 | Shares / saves | Was it worth sending to someone? This drives follows |
| IGRE10 / IGRE07 | Likes / comments | Comments answer the closing question |

Metricool gives no second-by-second retention curve for these reels (IGRE27 comes back empty). Skip rate and average watch time are what we have.

## What 89 past reels show (pulled 17 Dec 2026)

All founder reels from 19 Oct to 15 Dec 2026. Full data: `getAnalyticsDataByMetrics`, brand 7944625.

**1. Skip rate decides reach.** When few people skip, Instagram keeps showing the reel.

| Skip rate | Reels | Median views | Median avg watch | Reels past 1,000 views |
|---|---|---|---|---|
| Under 35% | 19 | 1,591 | 20.7 s | **19 of 19** |
| 35–50% | 39 | 1,449 | 14.9 s | 29 of 39 |
| 50% or more | 31 | **309** | 8.6 s | 6 of 31 |

The two outliers are both from 30–31 Oct. Kris Fade got 21.5k views with a 75% skip rate, and Stanford→Dubai got 4.1k with 65%. A wide test audience can push views up even when most people skip. They're exceptions.

**2. The best hooks open on a person under pressure, with one odd, concrete detail.**

| Hook (caption line) | Skip |
|---|---|
| Kylie Jenner "turned her biggest insecurity into" a $1.2B brand | 21–24% |
| "Arrived with $500. Washed dishes for $1.20/hr. Now owns an NFL team." | 24–30% |
| Ryan Reynolds "took a stake" instead of a paycheck | 27–33% |
| Scale AI: "wanted to catch whoever kept stealing food from his MIT fridge" | 27–29% |
| Telegram: "said no to the Russian government… Then France arrested him" | 28–30% |
| Ben Sulayem: "family didn't want him racing, so he raced under another name" | 28% |

**3. The worst hooks open on a company, a place or a building, with nothing at stake.**

| Hook (caption line) | Skip |
|---|---|
| "It started in a tiny jewelry store in Kerala." | 73% |
| "Binghatti could have been just another Dubai developer." | 66% |
| "The son of a pearl trader… went on to build the world's tallest tower." | 62% |
| "Everyone in Dubai has been to Ski Dubai…" | 60% |
| "He already sold one company. Then he gambled on…" (SellAnyCar) | 60% |

**4. A famous Gulf brand alone doesn't hold people.** Gulf brands people use every day had a median skip rate of 50%; globally famous names had 38%. The brand has to sit inside a human conflict.

**5. SALT (15 Dec, the first doc-style short):**
- skip rate 52.9%;
- **average watch 26.6 s**, the best of all 89 reels.

The story and the film style hold people. The cinematic, slow opening ("Two friends from the Gulf were tired of burning burgers…") loses half of them before second three.

**Caveat:** most October reels were globally famous names, and most November reels were Gulf names. So "October vs November" (38% vs 50% median skip) mixes the hook with the subject and the visual style. The rules below come from comparing hooks inside the same month too, but each new short is the real test.

## Hook rules (use for every short)

1. **Start with a person, not a company.** He / She / They / a name. "He sold Talabat" beats "Talabat once made".
2. **Put a conflict in it:** debt, rejection, a family saying no, an arrest, being laughed at, starting over.
3. **Add one concrete number or odd detail,** ideally a small-to-huge contrast ($500 → an NFL team).
4. **Name the brand viewers know inside that line,** not as the subject.
5. **On-screen text is on frame one, at most 8 words,** in a boxed caption in the middle third. The voice starts by 0.3 s. No title card, no slow establishing shot first.
6. **The first image is the strongest one:** the founder's real face (photo or interview clip) or a real, recognisable moment, full-bleed. Don't open on a skyline or an AI scene. Real material comes first in every short (see the real-photos rule in `content-calendar.md`).
8. **Lead with identity and emotion, not money (28 Dec data).** Bil Arabi ("They hid their identity. / She wore it in gold.") got 1,702 views and 36% skip; the valuation hooks (Tabby, Tamara, Sarwa) got 155-289 views and 60-65% skip. Put pride, belonging, culture or a personal sacrifice first; keep the big number for later in the reel. **Confirmed 2 Jan:** Kayali ("She spent her first paycheck / on perfume. At 14.") hit 1,194 views in 24 h with 36% skip and 13.2 s avg watch. Both breakouts are women founders opened on a personal, emotional detail; every money-led open has stalled at 155-290 views. Prioritise women founders and personal-story openings for the next batch.
7. **Never open with** "It started in…", "From X to Y", "This [company]…", "Everyone knows…", or a question with no stakes.

## Hook check for the scheduled shorts

Checked 17 Dec against the rules. "Rewrite" = change the on-screen text (free) and, where noted, the first voice line. Every rewrite must still trace to the facts table in that short's file. Check this when making the short.

| Date | Short | Planned frame-one text | Verdict | Proposed |
|---|---|---|---|---|
| Fri 18 Dec | Talabat | Talabat once made just $10,000 a month. | **Rewritten (v3)** | He sold Talabat. / Then it raised $2 billion. (F5, F9) |
| Sun 20 Dec | Tabby | He left his own startup. Then built a $6.5B one. | **Made** | He left Namshi. / Then built a $6.5B company. (F2, F9) |
| Tue 22 Dec | Tamara | Saudi Arabia's first homegrown fintech unicorn started part-time. | **Made** | They built it part-time. / Now Tamara's a unicorn. |
| Thu 24 Dec | Sarwa | They said retail investing would never work here. | **Made** | They said it'd never work. / Sarwa hit $1 billion. |
| Sat 26 Dec | Bil Arabi | They hid their identity. She wore it in gold. | **Made** | They hid their identity. / She wore it in gold. |
| Mon 28 Dec | Swvl | From Cairo's traffic to the Nasdaq opening bell | **Made** | He rang Nasdaq's bell. / Then Swvl's shares fell 95%. |
| Wed 30 Dec | Foodics | One iPad menu job led to a $170M raise. | **Made** | They took one small job. / Foodics raised $170M. |
| Fri 1 Jan | Kayali | She spent her first paycheck on perfume. At 14. | **Made** | She spent her first paycheck / on perfume. At 14. |
| Sun 3 Jan | Namshi | Noon paid $335M for a startup its own leaders co-founded. | **Made** | He co-founded Namshi. / Then Noon paid $335M. |
| Tue 5 Jan | Jahez | This Riyadh delivery app listed at $2.4 billion | **Made** | His app, Jahez, went public / worth $2.4 billion. |
| Thu 7 Jan | Chalhoub | Turmoil forced this family business to move three times | **Made** | They started over 3 times. / Chalhoub kept building. |
| Sat 9 Jan | Yalla | This Dubai app turned the Arab majlis into voice chat | **Made** | He bet on voice, not text. / Yalla: $148M profit. |

## Style log (what changes from one short to the next)

Change one or two things per short, so the metrics can show which change helped.

| Short | Style changes | Why |
|---|---|---|
| SALT v3 (15 Dec) | ≈100 s documentary, chapter cards, slow cinematic open | Baseline |
| Talabat v3 (18 Dec) | 39 s; boxed hook text on frame one; full-bleed real photo first; voice at 0.3 s; epic orchestral bed | SALT lost 53% in the first 3 s |
| Tabby v2 (20 Dec) | Opens on a **real interview clip of the founder**; 11 cuts (none longer than 5 s); 3 real clips + 4 real photos; faster tech-pulse music; big-number cards (400–500%, UNICORN, $6.5B) | Test pace and music; compare its skip rate and avg watch with Talabat's |

| 8 inspiring rewrites (24 Dec – 9 Jan) | New voice-overs with an underdog arc: setback, grit, turning point, payoff, then an uplifting closing line before the question (Sarwa, Swvl, Foodics, KAYALI, Namshi, Jahez, Chalhoub, Yalla) | Sahill asked for more inspiring storylines (18 Dec). Compare avg watch and shares with Tamara and Bil Arabi (v1 scripts) |

| Lesson (28 Dec) | Bil Arabi is the only short to break out (1,702 views, 14.8 s avg watch, 36% skip). Its open is emotional and cultural, not financial | Next new shorts lead with identity / emotion (hook rule 8). The rewrites already scheduled to 9 Jan keep their money-led hooks, so they also serve as a comparison |

Ideas queued (try one at a time once Talabat and Tabby have 72 h data): a sound hit on the hook card; word-by-word captions with the key word highlighted; a 1 s motion clip as the very first shot; a pattern-interrupt cut at about 15 s; ending on the payoff number instead of the end card.

## Per-reel log

Add a row at 24 h and at 72 h. Verdict at 72 h: Keep / Fix / Drop (see the loop).

| Posted (Dubai) | Reel | Length | Frame-one hook | Check | Views | Reach | Avg watch | Skip | Shares | Saves | Verdict / lesson |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 Dec 21:13 | SALT v3 (trial) [link](https://www.instagram.com/reel/Dg-inPGg-7C/) | ≈100 s | Slow cinematic open, no frame-one text | 24 h | 432 | 343 | 21.6 s | 53% | – | – | – |
| | | | | 41 h (17 Dec) | 1,376 | 1,177 | 26.6 s | 52.9% | 17 | 6 | Story holds (best avg watch ever), hook fails. Lesson: frame-one text, a person in conflict, the voice by 0.3 s |
| | | | | ≈86 h (Sat 19 Dec check-in) | | | | | | | |
| 18 Dec 01:06 | Talabat v3 (trial) [link](https://www.instagram.com/reel/DhEGy3XM05b/) | 39.4 s | He sold Talabat. / Then it raised $2 billion. | 24 h | | | | | | | |
| | | | | 72 h | | | | | | | |
| 20 Dec 10:00 | Tabby v2 (trial) | 41.6 s | He left Namshi. / Then built a $6.5B company. | 24 h | | | | | | | |
| | | | | as of 28 Dec (8 days) | 155 | 131 | 6.3 s | 59.6% | 0 | 2 | **Fix.** Exit-and-valuation hook didn't stop the scroll; real interview clip open didn't save it |
| Tue 22 Dec 10:00 | Tamara (v1, trial) | 41.8 s | They built it part-time. / Now Tamara's a unicorn. | 24 h | | | | | | | |
| | | | | as of 28 Dec (6 days) | 289 | 254 | 7.3 s | 63.2% | 1 | 1 | **Fix.** "Unicorn" and part-time angle too abstract; money hooks keep losing ~60% in 3 s |
| Thu 24 Dec 10:00 | Sarwa (v2, trial) | 41.2 s | They said it'd never work. / Sarwa hit $1 billion. | 24 h | | | | | | | |
| | | | | as of 28 Dec (4 days) | 176 | 130 | 5.1 s | 65.0% | 0 | 3 | **Drop the framing.** "They said it'd never work" + $1B is generic; worst avg watch so far |
| Sat 26 Dec 10:00 | Bil Arabi (v1, trial) | 41.4 s | They hid their identity. / She wore it in gold. | 24 h | | | | | | | |
| | | | | as of 28 Dec (2 days) | 1,702 | 1,474 | 14.8 s | 36.0% | 8 | 6 | **Keep.** 6-10x the views of every other short, best skip rate. Identity and pride beat money: a woman, a culture, a feeling. 43 likes, 6 comments |
| Mon 28 Dec 10:00 | Swvl (v2, trial) | 44.1 s | He rang Nasdaq's bell. / Then Swvl's shares fell 95%. | 24 h | 193 | 172 | 6.4 s | 50.6% | 0 | 0 | Comeback hook (fall then rebuild) did better than pure valuation hooks on skip (51% vs 60-65%), but avg watch is still short |
| | | | | 72 h | 212 | 190 | 6.9 s | 49.5% | 0 | 0 | **Fix.** Comeback angle cuts the 3 s drop to ~50% (best after Bil Arabi), but avg watch stays under 7 s: the middle of the reel loses people |
| Wed 30 Dec 10:00 | Foodics (v2, trial) | 40.8 s | They took one small job. / Foodics raised $170M. | 24 h | 198 | 174 | 7.4 s | 56.3% | 1 | 3 | Small-job-to-$170M hook; in line with the money-led shorts |
| | | | | 72 h | 234 | 208 | 7.1 s | 57.6% | 1 | 3 | **Fix.** Money-led hook again; same ceiling (~200-290 views) as Tabby, Tamara, Sarwa, Swvl |
| Fri 1 Jan 10:00 | Kayali (v2, trial) | 45.0 s | She spent her first paycheck / on perfume. At 14. | 24 h | 1,194 | 1,053 | 13.2 s | 36.0% | 3 | 1 | Second breakout. A woman founder and a personal detail (first paycheck, age 14) on frame one, same 36% skip as Bil Arabi |
| | | | | 72 h | | | | | | | |
| Sun 3 Jan 10:00 | Namshi (v2, trial) | 42.2 s | He co-founded Namshi. / Then Noon paid $335M. | 24 h | | | | | | | |
| | | | | 72 h | | | | | | | |
| Tue 5 Jan 10:00 | Jahez (v2, trial) | 42.0 s | His app, Jahez, went public / worth $2.4 billion. | 24 h | | | | | | | |
| | | | | 72 h | | | | | | | |
| Thu 7 Jan 10:00 | Chalhoub (v2, trial) | 44.0 s | They started over 3 times. / Chalhoub kept building. | 24 h | | | | | | | |
| | | | | 72 h | | | | | | | |
| Sat 9 Jan 10:00 | Yalla Group (v2, trial) | 39.8 s | He bet on voice, not text. / Yalla: $148M profit. | 24 h | | | | | | | |
| | | | | 72 h | | | | | | | |
