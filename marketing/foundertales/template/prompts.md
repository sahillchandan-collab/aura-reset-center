# FounderTales prompt formulas (storyline format)

Fill the `{braces}` from the research. Append the **style bible** to every image prompt and the
**safety guard** to every image and motion prompt. These are the prompts that worked for SALT v2
(`stories/salt-v2.json` has the job IDs).

## Style bible (append to every still)

> Photorealistic cinematic documentary still, 35mm film look, natural light, subtle grain,
> vertical 9:16 composition. No readable text, no logos, no watermarks.

When a shot needs one piece of text (a report headline, a door sign), say exactly what it reads
and add "No other readable text": *"…a small hanging sign that reads exactly: CLOSED."*

## Safety guard (append to every prompt)

> No faces visible. No close-up hands. {People are seen from behind or at a distance.}

For motion add: *"No new people appear, no one turns to camera."*

## Matching reality

When an object must look like the real one (the founder's first truck, shopfront or product),
upload one real photo with `media_upload` and pass it as `image_references`, with:

> …a {object}, the same design as the {object} in the reference photo… Use the reference only
> for the {object}'s shape and finish.

## Shot library (stills)

| Beat | Formula | SALT example |
|---|---|---|
| The rule / old way | Interior of {conventional_place}, polished, empty, no people. | Luxury mall restaurant, empty tables |
| The advice | Top-down view of {document} on a desk; headline reads exactly: {HEADLINE}. No hands. | Consultant's report "LOCATION IS EVERYTHING" |
| Nothing there yet | A wide, empty {place} at dawn, nothing built, quiet. | Empty sand lot, skyline in haze |
| The first version | Wide side-on shot from a distance: {first_version} {moving or arriving}. | Airstream towed across sand |
| The campaign | Top-down view of {campaign_object}, no hands. | Crate of salt shakers with blank tags |
| Social proof | A smartphone lying on a table/sand, screen shows {generic content}. No app logos. | Photo grid; map with one pin |
| Life moments | {People} seen from behind at a distance, {setting}, golden hour. | Family picnic on the beach |
| The founders | {N} people in {clothing}, seen from behind at a distance, walking towards {place}. | Two women in abayas walking to the truck |
| The crowd | Wide shot: queue of people seen from behind at a distance at {place}. | Sunset queue at the Airstream |
| The product | Close-up food/product photograph of {product}, no hands, no text. | Two sliders on brown paper |
| The fall | {Place} at night, closed: chairs on tables, sign reads exactly: CLOSED. | Closed restaurant |
| Adapting | {Object of the workaround}, no people, night. | Plain delivery box on a scooter |
| Closing image | Wide shot at dusk: {first_version} alone, lights glowing, no people. | Airstream at dusk |

## Motion (Grok Video 1.5 Lite, `start_image` = a still, 5 s, 720p, 9:16)

Only animate wide shots with nothing close to camera. Describe one simple movement.

| Use | Prompt |
|---|---|
| Arrival | Static wide shot. The {vehicle} slowly moves from left to right, wheels turning, light dust. No people appear. |
| Crowd | Slow cinematic push-in along the queue toward {place}. People stand mostly still, facing away from camera. No new people appear, no one turns to camera. |
| Product | Slow, smooth camera orbit around {product}, thin steam rising. The food does not change. No hands or people appear. |
| The fall | Locked-off static shot. One by one the lights switch off until the room is dark. Nothing else moves. No people appear. |
| Ending | Very slow cinematic push-in toward {place} at dusk. Lights twinkle softly. No people appear. |

Never animate: hands writing or typing, faces, handshakes, people walking toward camera.

## Voice-over

- Engine `elevenlabs_v4_turbo`, narrator preset "Arthur" (`30fc8796-ceb6-4a66-b3a7-4a145ef7f346`), one take.
- 210–230 words. Short sentences and fragments ("Prime spot. Dubai Mall. Luxury.").
  Numbers as digits are fine for this voice ("In 2014").
- Pattern: cold open fact → "This is how {who} {did what}." → chronological beats → setback →
  comeback → today → "{Their} advice: {quote from an interview}." → closing question →
  "Follow FounderTales for more founder stories."

## Captions and titles

- Captions are the script, not the transcript, so names are spelled right ("Ras Al Khaimah").
- Big title: the brand name, with place and year under it ("SALT" / "Dubai, 2014").
- Name lines over the founders' real photo, with "Co-founders" or their title.
- Year stamps on the setback and the twist.
