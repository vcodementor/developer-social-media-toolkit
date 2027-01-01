# Guided create flow

## Intent

Strong content in the user's own brand, with no surprises after building. The result is files that are ready to post. Nothing posts.

## Approaches

| Way | Behaviour | Trade-off |
|---|---|---|
| A | Ask everything in one message, then run | Quick, but no grilling or script approval |
| B | Ask, grill and wait for approval | Most control, most stops |
| C | Ask nothing new, then list the choices made | Fastest, may need a redo |

Picked: all three, without a new command. `/create` is B, `/auto` is A, and `/auto ... no questions` is C.

## Changes

- `commands/create.md`: ask for a missing topic, platform or type (including audio and slides); show the top 10 ideas when given only a topic; grill after the pick (the `grilling` skill if available, else own questions); ask about 3D, animation and creative style; run marketing and SEO checks, if available, before approval.
- `commands/auto.md`: only what differs. Default: one message covering brand, idea, 3D, animation and style, then no more stops. "no questions": choose these itself. Brand questions stay as today.
- `make-brand`: also ask for the brand story and save it in `voice.md`. Ask once for a saved brand without one.
- `find-trends`: up to 10 ideas, fewer if there isn't enough proof.
- `make-voice`: audio-only MP3. `make-image`: slide deck as PDF.
- `README.md` and `commands/setup.md`: match the above.

- GSAP: add it as an npm dependency so videos and 3D scenes can use it. Three.js is already installed and used by `make-3d`.

## Non-goals

No posting, no new command, and no new dependency except GSAP.

## Left to the builder

Wording, and whether `commands/ads.md` needs a line so ads keep their current idea step.
