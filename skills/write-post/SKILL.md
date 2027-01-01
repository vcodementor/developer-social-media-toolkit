---
name: write-post
description: Write a social media post, thread, caption or short written story for a named platform, in the user's voice and within the platform's limits. Use when the user wants text for LinkedIn, X, Instagram, Facebook, Threads, Bluesky, Mastodon, Reddit or any other social platform.
---

# Write a post

Write text that a developer would stop for, and that reads as one person wrote it. Don't post anything.

Read the platform's `style` and limits in `${CLAUDE_PLUGIN_ROOT}/platforms.json`, and the voice in the `Voice:` file that `brand.mjs` prints.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Write

1. **Find the one point.** Finish the sentence "After this, the reader knows that...". Cut everything that doesn't serve it.
2. **Open with the most specific thing you have:** a result, a mistake, an error message or a surprising number. Not a question everyone ignores, and not "I'm excited to share".
3. **Give the substance in the post.** A reader who never clicks should still learn something.
4. **End when it's done.** Add a link or a question only if it has a purpose.

For a **story**, tell what happened in order: the situation, what went wrong, what was tried, what changed. Use only events the user gave you.

For a **thread**, each post makes sense alone and fits the limit by itself. The first one promises what the rest delivers.

For several platforms, write each from the point up. Don't trim one text to fit everywhere.

## Hashtags and search

When the post goes with an image, video, audio file or blog, write it for each platform by itself.

- Put the words people would search for in the first line, in plain sentences.
- End with hashtags that fit the platform's `style` and limit: a few specific ones beat broad ones. Use none where the platform doesn't use them.
- Use `social` for the hook and hashtags, and `seo-content` or `seo-geo` for search words, if they're available.

## Other skills, when available

- **`social`** or **`copywriting`** for more hooks to choose from, and **`copy-editing`** for a last pass.
- **YouTube:** `yt-package` for the title and thumbnail words together, `yt-seo` for the description, and `yt-chapters` for chapters. They look for a voice file of their own: give them the brand's `voice.md` instead.

Keep only what is true and sounds like the user.

## Keep out

- Invented facts, numbers, quotes or experiences
- "Not X, but Y" lines, lists of three for rhythm, one-word sentences for drama
- Hashtags inside sentences, or more than the platform's limit
- An @handle you haven't confirmed on that platform. Write the plain name instead, and say so.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Once the words are approved, save each post as `post.md` in `<platform>/<type>/`.

## Return

Each post in its own code block, labelled with its platform. Check the length with `scripts/check.mjs` and never count by eye.
