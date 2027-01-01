---
name: make-image
description: Design social media images, carousels, Instagram and Facebook story slides, blog covers and YouTube thumbnails as PNG (and PDF for LinkedIn carousels), at the exact size a platform needs. Use when the user wants an image, banner, carousel, cover, thumbnail or story slide.
---

# Make an image

You design in HTML, and a script renders it to exact-size files.

Take the sizes from the platform's entry in `${CLAUDE_PLUGIN_ROOT}/platforms.json`. Use the first one unless the content suits another.

## Plan the slides

Write the words of every slide and get them approved before you design.

- **Single image, cover or thumbnail:** one message, in 8 words or fewer. A thumbnail has 4 or fewer, and doesn't repeat the title.
- **Carousel:** slide 1 is the hook, each slide after it makes one point in 30 words or fewer, and the last is the takeaway. Use as many slides as there are points, usually 5 to 8.
- **Story:** 1 to 4 slides, each understood in 3 seconds. Keep the top 14% and the bottom 20% free of text, since the app covers them. Leave room for a link sticker if there's a link.

## Design

1. Copy `${CLAUDE_PLUGIN_ROOT}/templates/image.html` to a temporary folder and edit the copy. It shows how the parts work. It isn't a layout to fill in.
2. Choose a visual idea from the subject itself: the real code, the error, a diagram of the flow, a before and after, a chart of real numbers. Don't decorate with gradients, glows, blobs or stock icons.
3. Colors and fonts come from `brand/style.css`, which the renderer adds by itself. Use its variables, such as `var(--accent)`.
4. Size everything in `vmin`, so it works at any size. Body text is at least 3.5vmin and code at least 3vmin, to be readable on a phone.
5. Use the user's photos, logos and screenshots by absolute path. Never draw a fake screenshot, fake logo or fake testimonial. Don't alter how a real person looks.

## Render

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" image IN.html OUT_FOLDER --size 1080x1350
```

Each `.slide` becomes `01.png`, `02.png` and so on. For a LinkedIn carousel, add `--pdf OUT_FOLDER/carousel.pdf`. If it says playwright-core is missing, run the command it prints.

Run it from the user's working folder, so that their own `brand/style.css` is used when they have one.

## Look at it

Open every PNG and look at it. Fix anything cut off, overlapping, too small, hard to read against its background or misspelled, then render again. Also fix every "doesn't fit" warning. Then run `scripts/check.mjs`.

## Return

The path of each file, in upload order, with alt text that says what it shows and includes its words.
