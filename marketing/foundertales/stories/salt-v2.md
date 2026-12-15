# SALT — storyline reel v2 (spec preview)

Format: about 90 s, 9:16, about 35 shots of 2–3 s. Real photos for every face. AI scenes show places, objects and the founders only from behind or far away. Gold serif captions, one short line at a time.

Status: **made on 15 Dec 2026. 44.35 credits spent (no retakes needed). Reel: 95 s.** Final reel and job IDs are in `salt-v2.json`. Rendered with `template/render_story.py`.

Changes from the plan:
- The voice came out at 110 s. Long pauses were shortened and the voice was sped up evenly (x1.05, then x1.05). No words were cut.
- An extra still (A15, the Airstream at dusk) was made as the start frame for M5.
- The fans' comments screenshot (p14) was dropped because it shows people's usernames.

## Script (narrator "Arthur", 243 words, about 90 s)

| # | Beat | Voice-over | On screen |
|---|---|---|---|
| 1 | Cold open | In 2014, one of Dubai's most talked-about burgers had no address. | REAL p01: the 2014 Airstream queue. Big title **SALT** |
| 2 | | Today it's in four countries. London even got a fake. | REAL p05 Salt Camp, then p15 London cup (fast cuts) |
| 3 | | This is how two friends broke the rule book. | REAL p02: Amal Al Marri and Deem Al Bassam. Name titles |
| 4 | The rule | Deem had already opened a restaurant the way consultants said you should. | AI A1: polished mall restaurant, empty |
| 5 | | Prime spot. Dubai Mall. Luxury. | AI A2: consultant report, "LOCATION IS EVERYTHING" |
| 6 | | For the next idea, they did the opposite. | AI A3: empty sand lot at dawn |
| 7 | | No mall. No address. A vintage Airstream, in the middle of nowhere. | AI motion M1: silver Airstream towed across sand |
| 8 | #findsalt | Before opening, they handed out salt shakers. | AI A5: crate of salt shakers with tags, top-down |
| 9 | | And asked people to photograph the salt of their life. | AI A6: phone grid of simple photos |
| 10 | | The answers were simple. The beach. Books. Family. | AI A7, A8, A9: beach, books, family picnic from behind |
| 11 | Launch | Then SALT opened. And you had to hunt for it. | AI A14: two women from behind, walking to the Airstream |
| 12 | | Follow the Instagram. Find the truck. | AI A10: phone with map pin on a beach, no logos |
| 13 | | Thousands queued on Kite Beach for sliders served in pairs, made for sharing. | REAL p01 (second crop) + AI motion M2: sunset queue, wide |
| 14 | | | AI motion M3: two sliders on brown paper, steam, slow orbit |
| 15 | Rise | The pop-up became permanent. | AI A11: beach-house terrace at golden hour, no people close |
| 16 | | Then Abu Dhabi. Ajman. Al Ain. Ras Al Khaimah. | Text cards over REAL p07 "Welcome Pioneers" |
| 17 | | A fine-dining SALT in Riyadh, with a red carpet and violinists. | REAL p04: Riyadh doormen and red carpet |
| 18 | | Pop-up camps by the Museum of the Future and the Louvre Abu Dhabi. | REAL p08, p11 |
| 19 | Fall | Then lockdown. Every restaurant shut in the blink of an eye. | AI motion M4: empty dining room, lights go off |
| 20 | | They had always refused delivery. | AI A12: chairs stacked on tables, "CLOSED" sign |
| 21 | | Now it was the only way through. So they found a way. | AI A13: plain delivery bag on a scooter at night |
| 22 | Twist | In 2024, a "SALT" opened in London's Leicester Square. | REAL p09: red phone box, SALT bag |
| 23 | | Same name. Same black-and-white look. No connection. | REAL p10 packaging, p15 cup by Big Ben |
| 24 | | | REAL p14 fans' comments (usernames blurred) |
| 25 | Today | Today SALT is in the UAE, Saudi Arabia, Qatar and Kuwait. | Text list over REAL p06 |
| 26 | | Their advice: if you do anything with passion, people will react with passion. | REAL p02 (push in on Amal) |
| 27 | Close | So, is SALT a burger brand, or Dubai's best marketing idea? | AI motion M5: Airstream at dusk, lights on, wide |
| 28 | CTA | Follow FounderTales for more founder stories. | End card |

"REAL" shots get a small "Original photo" label and the credit line in the source list below.

## Fact sources (all read in full)

- Gulf News, Dec 2014, "A pop-up restaurant called SALT": founders, launch in May 2014, Kite Beach Airstream, thousands of visitors, #findsalt and the salt shakers, sliders in pairs.
- Hospitality News Middle East, Apr 2021, interview with Amal Al Marri and Deem Al Bassam: Switch in Dubai Mall on consultants' advice, SALT "a food truck in the middle of nowhere", lockdown, "always against home delivery", the passion quote.
- Khaleej Times, "Worth its Salt": the beach house on Kite Beach, the Wagyu and Cheetos sliders, brown paper bags.
- The National, Feb 2022: Riyadh fine dining (red carpet, violinists), branches across the Emirates, Salt Camp by the Museum of the Future.
- The National, May 2024, and Harper's Bazaar Arabia, May 2024: London copycat in Leicester Square; branches in Saudi Arabia, Qatar and Kuwait.

What the script deliberately avoids:
- the number of salt shakers (sources say 100 or 200);
- 2013 vs 2014 for the idea (the launch is dated 2014 everywhere);
- either founder's nationality (sources conflict);
- branch counts.

## Real photos (kept in the sandbox only, not in git)

| ID | What | Credit |
|---|---|---|
| p01 | 2014 Airstream with queue | Supplied to Gulf News (2014) |
| p02 | Amal Al Marri and Deem Al Bassam | Hospitality News Middle East (2021) |
| p04 | SALT Riyadh entrance | Instagram @findsalt via The National |
| p05–p08 | Salt Camp Dubai 2022 | Pawan Singh / The National |
| p09, p10 | London copycat | salt_ldn / Instagram via The National |
| p11 | Salt Camp, Louvre Abu Dhabi | Khushnum Bhandari / The National |
| p14, p15 | Fans' comments, London cup | Harper's Bazaar Arabia (2024) |

Rights: fine for a private spec preview sent only to SALT. Before anything is posted publicly, we need SALT's written OK and either licensed photos or SALT's own photos and footage. The paid feature should ask SALT for their archive.

Real video: the Endeavor "Independent Foods" profile and the Smashi Business interview with Amal exist on YouTube. The sandbox is blocked by YouTube's bot check, so we can only use them if the clips are downloaded by hand and uploaded.

## AI shots

Rules learned from the Sooner pilot:
- no close-ups of hands in motion clips;
- no faces;
- check every clip frame by frame before assembly, and redo any clip that fails.

Stills (gpt_image_2_6, 1 credit each): A1–A14 = 14 credits.

Motion (grok_video_v15_lite, 5 s, 5 credits each), all wide shots with nothing close to camera:
- M1 Airstream being towed
- M2 sunset queue
- M3 sliders and steam
- M4 lights going off
- M5 Airstream at dusk

Total 25 credits.

## Credit quote

| Item | Credits |
|---|---|
| 14 AI stills | 14 |
| 5 AI motion clips | 25 |
| Voice, 243 words | 4.35 (quoted) |
| **Planned total** | **43.35** |
| Retake allowance (up to 2 clips or 5 stills), only if QA fails | up to 10 |
| **Ceiling** | **53.35** |

Balance before: 383.86.
