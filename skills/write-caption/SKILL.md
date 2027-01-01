---
name: write-caption
description: Write the post text and hashtags to publish with an image, carousel, video, audio file or blog, for each platform, using SEO and marketing skills. Use when the user wants hashtags, a caption or a description for finished content.
---

# Write a caption

Write what gets pasted next to a finished piece, for each platform by itself. Don't post anything.

Read the platform's `style` and limits in `${CLAUDE_PLUGIN_ROOT}/platforms.json`, and what was made: its script, words or article.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Write

- Put the words people would search for in the first line, in plain sentences.
- Say what the reader gets, then at most one call to action.
- End with hashtags that fit the platform's `style` and limit: a few specific ones beat broad ones. Use none where the platform doesn't use them.
- Use only facts from the piece and its source.

Use these if they're available: `social` or `copywriting` for the hook and hashtags, `seo-content` or `seo-geo` for search words, and `yt-seo` for a YouTube description. Keep only what is true and sounds like the user.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Save it as `post.md` in `<platform>/<type>/`.

## Return

Each platform's text and hashtags in its own code block. Check the length with `scripts/check.mjs` and never count by eye.
