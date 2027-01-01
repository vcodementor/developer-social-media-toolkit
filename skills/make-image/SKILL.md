---
name: make-image
description: Design social media images, carousels, Instagram and Facebook story slides, blog covers, YouTube thumbnails and slide decks as PNG (and PDF for decks and LinkedIn carousels), at the exact size a platform needs. Use when the user wants an image, banner, carousel, cover, thumbnail, story slide or slides.
---

# Make an image

You design in HTML, and a script renders it to exact-size files.

Take the sizes from the platform's entry in `${CLAUDE_PLUGIN_ROOT}/platforms.json`. Use the first one unless the content suits another.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Plan the slides

Write the words of every slide and get them approved before you design.

- **Single image, cover or thumbnail:** one message, in 8 words or fewer. A thumbnail has 4 or fewer, and doesn't repeat the title.
- **Carousel:** slide 1 is the hook, each slide after it makes one point in 30 words or fewer, and the last is the takeaway. Use as many slides as there are points, usually 5 to 8.
- **Story:** 1 to 4 slides, each understood in 3 seconds. Keep the top 14% and the bottom 20% free of text, since the app covers them. Leave room for a link sticker if there's a link.
- **Slide deck:** a title slide, then one point per slide, and the takeaway last.

## Design

1. Copy `${CLAUDE_PLUGIN_ROOT}/templates/image.html` to the content's `source/` folder and edit the copy. It shows how the parts work. It isn't a layout to fill in.
2. Choose a visual idea from the subject itself: the real code, the error, a diagram of the flow, a before and after, a chart of real numbers. Don't decorate with gradients, glows, blobs or stock icons.
3. Colors and fonts come from the brand's `style.css`, which the renderer adds by itself. Use its variables, such as `var(--accent)`, and no other colors or fonts, except inside the user's own pictures. Follow "How it looks" in the brand's `voice.md`, including any extra colors it describes, and use the logo named there, which sits in the same folder, when the design has room for one.
4. Size everything in `vmin`, so it works at any size. Body text is at least 3.5vmin and code at least 3vmin, to be readable on a phone.
5. Use the user's photos, logos and screenshots by absolute path. Never draw a fake screenshot, fake logo or fake testimonial. Don't alter how a real person looks.

If they're available, use `ui-ux-pro-max` to compare palettes, font pairs and layouts when the brand leaves them open, and `unslop` on the finished HTML to remove what looks AI-made. The brand file wins over both. For 3D, use `make-3d`.

**Canva:** only when the user wants a design they can keep editing there, and a Canva tool is connected. Create it from the approved words, and give them the link. It's their Canva account, so don't change or delete designs already in it.

## Render

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" image IN.html OUT_FOLDER --size 1080x1350
```

Each `.slide` becomes `01.png`, `02.png` and so on. For a LinkedIn carousel, add `--pdf OUT_FOLDER/carousel.pdf`. For a slide deck, use `--size 1920x1080 --pdf OUT_FOLDER/slides.pdf` in `<platform>/slides/`. Keep that size even where the platform has a `carousel` entry, unless the user asks for another. If it says playwright-core is missing, run the command it prints.

Add `--theme dark` or `--theme light` when the user asks for that look. Without it, the brand's default is used. For both, render twice, into `<type>-dark/` and `<type>-light/`, and check each one. Use the logo that suits the background.

Run it from the user's working folder, so that a project's own brand is used when it has one.

## Look at it

Open every PNG and look at it. Fix anything cut off, overlapping, too small, hard to read against its background or misspelled, then render again. Also fix every "doesn't fit" warning. Then run `scripts/check.mjs`.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Finished images go in `<platform>/<type>/`, the HTML in `source/`, and the pictures it uses in `assets/images/`.

## Return

The path of each file, in upload order, with alt text that says what it shows and includes its words.
