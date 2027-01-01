---
name: make-video
description: Make animations, reels, shorts and videos as MP4 from an approved script, with animated text, code, diagrams and images, and the user's recorded voice if there is one. Use when the user wants a reel, short, animation, motion graphic or explainer video made. It doesn't edit recorded footage.
---

# Make a video

You animate an HTML page, and a script renders it frame by frame to MP4. It suits text, code, diagrams, charts, shapes and still images. It can't edit recorded footage: say so if the script needs any, and suggest a drawn scene instead.

Start from an approved script. If there is none, use the `write-script` skill first. Take the size and the longest length from the platform's `reel`, `story` or `video` entry in `${CLAUDE_PLUGIN_ROOT}/platforms.json`.

## Voice

Ask once whether the user will record the voiceover. If so, give them the spoken words and wait for the file. Get its length with `ffprobe` and fit the scene times to what is actually said. Without a recording, the video is silent: give each scene enough time to read twice, and suggest adding music in the app, where it's licensed.

## Build

1. Copy `${CLAUDE_PLUGIN_ROOT}/templates/video.html` to a temporary folder and edit the copy. Its comments explain how timing works: `--at` is when a scene starts, and `--for` is how long it stays.
2. Animate with CSS `@keyframes` only. For typing, counting or drawing on a canvas, define `window.renderAt(ms)`, which draws the page from the time alone. CSS transitions, timers and `requestAnimationFrame` don't get recorded correctly.
3. Let movement explain something: a request travelling, a list being sorted, a bar growing to its value. Keep the rest still. Nothing flashes more than 3 times a second.
4. Keep text clear of the top 15% and the bottom 25% of a vertical video, where the app puts its buttons.
5. Colors, fonts, real material and honesty follow the same rules as in the `make-image` skill.

## Render

Try the timing with a quick, rough version first, then render the final one:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" video IN.html OUT.mp4 --size 1080x1920 --seconds 30 --fps 5
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" video IN.html OUT.mp4 --size 1080x1920 --seconds 30 --audio VOICE.m4a
```

The final version has 30 frames a second and takes around 2 seconds of work for each second of video, so run a long one in the background. Leave out `--audio` if there's no voice. Run it from the user's working folder, so that their own `brand/style.css` is used when they have one.

## Look at it

Make a contact sheet and look at it, once for the rough version and once for the final one:

```bash
ffmpeg -y -loglevel error -i OUT.mp4 -vf "fps=1,scale=270:-1,tile=6x6" -frames:v 1 SHEET.png
```

One sheet covers 36 seconds: for a longer video, add `-ss` before `-i` and make more. Check that every scene appears, that nothing overlaps or is cut off, that the words match the script, and that the last frame isn't blank. Then run `scripts/check.mjs`.

## Return

The path and length of the video, and a reminder to watch it once with sound, since you can't hear it.
