# FounderTales prompt formulas

Fill the `{braces}` from the story file. Always append the **style bible** to every image and
video prompt, and the **spec-mode guard** in spec mode.

## Style bible (append to every prompt)

> Cinematic 35mm film still, vertical 9:16. Warm amber practical light against deep ink-black
> shadows, shallow depth of field, soft film grain, gentle halation on highlights. Grounded,
> documentary realism, believable locations in {city}. No text, no letters, no logos, no watermarks.

## Spec-mode guard (append in spec mode)

> The person is an anonymous actor and must not resemble any real individual. Show them from
> behind, in silhouette against a window, as hands at work, or small in a wide shot. Face never
> clearly visible.

## Character sheet (1 image)

> Character reference sheet of {character_description}: front-facing three-quarter view on the
> left, back view on the right, neutral grey studio background, even soft light, full outfit
> visible. {spec_guard_or_nothing}

- Spec: `character_description` = age range, build, clothing, hair from the behind, e.g.
  "a woman in her early thirties, dark hair in a low bun, cream linen shirt, gold watch".
- Feature: "the person in the reference photos", with the founder's photos as `image_references`.

## Act stills (6 images, character sheet as `image_references`)

| Act | Prompt formula |
|---|---|
| 1 Origin | {character} in {origin_place}, {origin_year_era} details, {origin_action}. Early-morning light. |
| 2 Struggle | {character} alone at {struggle_place}, late at night, {struggle_detail}. Low light, one lamp. |
| 3 Turning point | Close on {character}'s hands {turning_action}; out-of-focus {turning_place} behind. |
| 4 Breakthrough | {breakthrough_scene}: {character} with {who_celebrates}, warm light, real joy, candid. |
| 5 Today | Wide shot of {today_scene} in {city}, busy and alive, {character} small in frame looking on. |
| 6 Lesson | {character} at a window above {city} at golden hour, back to camera, calm. |

## Motion prompts (Grok Video 1.5 Lite, `start_image` = the act still, 5 s)

| Act | Motion prompt |
|---|---|
| 1 Origin | Slow push in. {character} continues {origin_action}. Natural small movements. |
| 3 Turning point | Hands move with purpose, {turning_action}. Gentle rack focus to the background. |
| 5 Today | Slow lateral dolly across {today_scene}; people move naturally through frame. |

Feature mode also animates acts 2, 4 and 6:

| Act | Motion prompt |
|---|---|
| 2 | Very slow push in; lamp light flickers slightly; {character} exhales. |
| 4 | Handheld, people embrace or shake hands, light catches faces. |
| 6 | Slow push toward the window; city lights begin to switch on. |

## Voice-over

- Engine: `elevenlabs_v4_turbo`, FounderTales narrator voice (one preset chosen once and reused).
- One take with all 6 lines, separated by full stops. Write numbers as words ("twenty nineteen").
- Target 105–120 words in total.

Example line pattern:
1. "In {year}, {first_name} was {origin_situation}."
2. "{struggle_sentence}."
3. "Then {turning_point_sentence}."
4. "{breakthrough_sentence}."
5. "Today, {company} {today_sentence}."
6. "{first_name}'s lesson: {lesson}."

## Hook (big type over act 1, first 3 s)

Formulas that work:
- "{Number} {unit}. {Twist}." e.g. "One home kitchen. Forty branches."
- "They said {doubt}. {Founder} {answer}."
- "From {start} to {now}."
