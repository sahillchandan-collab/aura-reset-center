# SALT v3: Instagram trial reel

Status: **PUBLISHED** as a trial reel on Tue 15 Dec 2026, 21:13 Dubai time.
- **Link:** https://www.instagram.com/reel/Dg-inPGg-7C/
- **72-hour review:** Fri 18 Dec, about 21:15.
- **Metricool post:** 469820482 (was 469819406). Planner: https://app.metricool.com/planner/calendar?blogId=7944625&openWithPostUuid=-158077407378126829
- **Settings:** long caption, @findsalt people tag, cover at 6.5 s, AI-content label.
- **Not shared to the grid automatically.** After 72 hours, decide whether to share it to followers.
- **Rights:** Sahill chose to post now and to tell SALT afterwards by DM (see "DM to SALT").
- **Instagram is connected.** Metricool brand **7944625** (foundertales.ae, a Professional account, Dubai time).
- **SALT has no episode yet.** All 106 uploads were checked on 15 Dec 2026 (`../playbook/existing-episodes.md`).
- **Best time to post:** a weekday at 10:00 Dubai time. Wednesday and Friday are the strongest days.
- **Still waiting on Sahill's decision about the photo rights** (see "Before posting").
- **Length:** the film is 1:48, while the account's reels hold viewers for 5–26 s on average. A trial reel is a cheap way to test this. A 45–60 s cut can be made from the same render without spending credits.

## Video

- **File:** https://d2ol7oe51mr4n9.cloudfront.net/user_3NEvdEfOLIoKgY8FDswUQA0kDUN/42297c91-83ee-41f2-8cb7-d2b2a0522a03.mp4
- **Length and format:** 1:48, 9:16, 720p, 41.8 MB.
- **Cover:** frame at 6.5 s (the real photo of Amal and Deem with their name title).

## Caption

```
Two friends from the Gulf were tired of burning burgers in the desert. So they broke the one rule every restaurant in Dubai followed.

This is the story of Amal Al Marri and Deem Al Bassam, the founders of @findsalt 🎬

I. Deem: her first venture failed at 19. Then she convinced The Dubai Mall to take an Arab restaurant brand.
II. Amal: an Emirati interior designer who built events and spaces.
III. The Trailer: a vintage Airstream, no address, and a hashtag.
IV. The Test: lockdown, delivery, and a copycat in London.

Whose story should we tell next? Name a founder in the comments 👇

Real photos are credited on screen. AI scenes are illustrations. FounderTales is an independent founder-story publication.

#FounderTales #findsalt #SALT #Dubai #UAE #SaudiArabia #FounderStory #WomenInBusiness #Entrepreneur #StartupStory #DubaiFood #MadeInTheUAE
```

- **Length:** 851 characters and 12 hashtags. Instagram allows 2,200 characters and 30 hashtags.
- **Disclaimer:** we drop "Not affiliated with or endorsed by SALT" once SALT has approved the film.

## Short version (matches the account's house style)

```
Every restaurant in Dubai opened in a mall. Two friends opened in a trailer with no address instead. How did @findsalt end up at the Louvre Abu Dhabi? 🎬

#FounderTales #findsalt #StartupStory #WomenInBusiness
```

The recent @foundertales.ae posts use a one-line hook, a question and 3–4 hashtags (see `../playbook/existing-episodes.md`). Use this version to match them, or the long one above for more context.

## First comment

```
Full story on the FounderTales site: {article_link}
```

Use it only once the article is live. Otherwise leave the first comment empty.

## Tags

| Who | Handle | How | Status |
|---|---|---|---|
| SALT (brand) | @findsalt | People tag on the reel and a mention in the caption | Confirmed. The National credits photos to "Instagram @findsalt" |
| Amal Al Marri | – | People tag | No public handle found. Don't guess |
| Deem Al Bassam | – | People tag | No public handle found. Don't guess |
| SALT as a collaborator | @findsalt | Collab invite. The reel then shows on both profiles | Optional. Only if SALT agrees first |

Each tagged account gets a notification. So the first time SALT hears from us would be a public post about them. The plan is to show them the film privately first.

## Metricool post (the payload we'll send once connected)

```json
{
  "providers": [{"network": "instagram"}],
  "text": "<caption above>",
  "media": ["https://d2ol7oe51mr4n9.cloudfront.net/user_3NEvdEfOLIoKgY8FDswUQA0kDUN/42297c91-83ee-41f2-8cb7-d2b2a0522a03.mp4"],
  "instagramData": {
    "type": "TRIAL_REEL",
    "carouselTags": {"0": [{"username": "findsalt"}]},
    "videoCoverMilliseconds": 6500
  },
  "isAiGenerated": true,
  "autoPublish": true,
  "publicationDate": {"dateTime": "<weekday>T10:00:00", "timezone": "Asia/Dubai"}
}
```

**What a trial reel does:** Instagram shows it to non-followers first. It doesn't appear on the profile grid or to followers. After about 72 hours, look at its views, shares and watch time. Then either share it to the profile or leave it as a trial.

## Collab invite for SALT (by hand, in the Instagram app)

This reel was scheduled before the collab rule existed, so add the invite once it's live:
1. Open the reel.
2. Tap ⋯, then **Edit**, then **Invite collaborator**.
3. Choose **@findsalt**.

If Instagram doesn't offer this on a trial reel, do it after the 72-hour review, when sharing the reel to followers.

## DM to SALT (send from @foundertales.ae once the reel is live)

Send it to @findsalt and paste in the reel link. Metricool can't send Instagram DMs, so it has to go from the Instagram app.

```
Hi Amal and Deem 👋

We're FounderTales (@foundertales.ae), a Dubai page that tells the stories behind the region's founders.

Your journey, from burning burgers in the desert to an Airstream with no address to the Louvre Abu Dhabi, inspired us so much that we made a short film about it. We've posted it as a feature, completely free of charge:
https://www.instagram.com/reel/Dg-inPGg-7C/

Real photos are credited on screen. If anything should be corrected or removed, just tell us and we'll fix it straight away.

If you like it, a share to your story or a collab on the post would mean a lot and would really help our page grow. Thank you for building something so inspiring 🙏

Sahill
FounderTales
```

## Before posting (decided: option 3, with the DM above)

1. **Recommended: ask SALT first.**
   - Send Amal and Deem the private link, using the outreach email in `../sales-playbook.md`.
   - Ask in the same message: "may we post it on FounderTales and tag you?"
   - If they say yes, the photos are cleared, the tags are welcome and they may repost it.
   - That reply is also our way into the PR package.
2. **Post now as a trial without the press photos.**
   - Re-render with only AI scenes plus SALT's own Instagram images, which we'd still need permission for.
   - This weakens the film. The real photos are what make it work.
3. **Post now as it is.**
   - Sahill accepts the takedown risk: copyright claims from Gulf News, The National, About Her and others.
   - The founders also see it in public before they've seen it in private.

## Results: first day (Metricool, read 16 Dec 2026)

Compared against the account's 53 reels from 19 Oct to 2 Dec. Their numbers are lifetime totals; SALT's cover under a day.

| Metric | SALT trial reel | Account median | Reading |
|---|---|---|---|
| Views | 432 | 1,266 | Day one only, shown to non-followers only |
| Reach | 343 | 979 | |
| Average watch time | **21.6 s** | 13.9 s | Better than 94% of the account's reels. But it's only 20% of the 108 s film |
| 3-second view rate | 47% | 52% | |
| Skip rate (gone within 3 s) | **53%** | 48% | Worse than 70% of the reels. **The opening is the weak spot** |
| Shares + saves per 1,000 reached | **14.6** | 6.4 | More than double. People who stay value it |
| Likes per 1,000 reached | 14.6 | 21.4 | Usual for non-follower trial audiences |

**What we learned for the 30–40 s shorts:**
- Put the hook as on-screen text in the first frame.
- Open on the strongest image: the real founders' photo or the queue, not a slow establishing shot.
- Get to the founders' names within 3 seconds.
