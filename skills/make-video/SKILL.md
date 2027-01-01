---
name: make-video
description: Make animations, reels, shorts and videos as MP4 from an approved script, with animated text, code, diagrams and images, and a voiceover with captions if there is one. Use when the user wants a reel, short, animation, motion graphic or explainer video made.
---

# Make a video

You animate an HTML page, and a script renders it frame by frame to MP4. It suits text, code, diagrams, charts, shapes and still images.

- **Recorded footage or ready-made motion blocks:** use the `hyperframes` skill if it's available. If it isn't, say that footage needs it, and suggest a drawn scene.
- **Sound effects and music:** use `make-music`.
- **3D scenes:** use `make-3d`.

Start from an approved script. If there is none, use the `write-script` skill first. Take the size and the longest length from the platform's `reel`, `story` or `video` entry in `${CLAUDE_PLUGIN_ROOT}/platforms.json`.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Voice

If the plan has a voice, get it with `make-voice` before you build, and set the scene times from its word timings. For on-screen captions, put the words into the page and let `renderAt(ms)` show the line being said: 2 lines at most, at least 5vmin, above the bottom quarter.

Without a voice, give each scene enough time to read twice.

## Sound

Unless the user wants none, add soft sound effects, and music if they want it, with `make-music`. Pass its file to `--audio` instead of the voice.

## Design

Unless the brand or the user says otherwise:

- Scenes alternate between two backgrounds from the brand: `--bg`, and `--accent` with `--bg` colored text.
- Very bold, large text, with the key words highlighted and now and then outlined. At most 3 or 4 lines on screen.
- Step labels such as "STEP 01", cards, a terminal box, checklists and simple icons, where they explain something.
- A progress bar near the bottom of the text area, such as INTRO, STEPS, START.
- Text slides up and fades in, cards pop, and elements arrive one at a time, in time with the voice. Scene changes are quick and clean.

## Build

Plan one scene for each phrase of the voice.

1. Copy `${CLAUDE_PLUGIN_ROOT}/templates/video.html` to the content's `source/` folder and edit the copy. Its comments explain how timing works: `--at` is when a scene starts, and `--for` is how long it stays.
2. Animate with CSS `@keyframes` or GSAP. For typing, counting or drawing on a canvas, define `window.renderAt(ms)`, which draws the page from the time alone. CSS transitions, timers and `requestAnimationFrame` don't get recorded correctly. GSAP is installed too: load it with `<script src="https://toolkit.local/gsap/gsap.min.js"></script>`, build one `gsap.timeline({ paused: true })`, and call `timeline.seek(ms / 1000)` in `renderAt(ms)`. Don't use `gsap.to` outside that timeline, since it runs on its own clock.
3. Let movement explain something: a request travelling, a list being sorted, a bar growing to its value. Keep the rest still. Nothing flashes more than 3 times a second.
4. Keep text clear of the top 15% and the bottom 25% of a vertical video, where the app puts its buttons.
5. Colors, fonts, real material and honesty follow the same rules as in the `make-image` skill.

## Render

Try the timing with a quick, rough version first. Show the user a few of its frames and ask what to change, unless they asked not to be stopped. Then render the final one:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" video IN.html OUT.mp4 --size 1080x1920 --seconds 30 --fps 5
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" video IN.html OUT.mp4 --size 1080x1920 --seconds 30 --audio VOICE.m4a
```

Add `--theme dark` or `--theme light` when the user asks for that look. Without it, the brand's default is used. For both, render twice, into `<type>-dark/` and `<type>-light/`, and check each one.

The final version has 30 frames a second and takes around 2 seconds of work for each second of video, so run a long one in the background. Leave out `--audio` if there's no sound. Run it from the user's working folder, so that a project's own brand is used when it has one.

## Look at it

Make a contact sheet and look at it, once for the rough version and once for the final one:

```bash
ffmpeg -y -loglevel error -i OUT.mp4 -vf "fps=1,scale=270:-1,tile=6x6" -frames:v 1 SHEET.png
```

One sheet covers 36 seconds: for a longer video, add `-ss` before `-i` and make more. Check that every scene appears, that nothing overlaps or is cut off, that the words match the script, and that the last frame isn't blank. Then run `scripts/check.mjs`.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. The finished video goes in `<platform>/<type>/`, the HTML in `source/`, and what it's made from in the matching `assets/` folder.

## Return

The path and length of the video, and a reminder to watch it once with sound, since you can't hear it.
