---
name: write-blog
description: Write a blog article or technical tutorial in Markdown for a named blog platform such as DEV, Medium, Hashnode or the user's own site. Use when the user wants a blog, an article, a tutorial, or an existing draft adapted to another blog platform.
---

# Write a blog

Write an article that solves a real problem for a developer. Don't publish anything.

Read the platform's `style` and limits in `${CLAUDE_PLUGIN_ROOT}/platforms.json`, and the voice in the `Voice:` file that `brand.mjs` prints.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Outline first

Agree on this with the user before writing the article, unless they gave you a draft:

- **Reader and outcome:** who it's for, and what they can do afterwards
- **Title:** three options, with the words people would search for
- **Sections:** one line each, in the order the reader needs them

If they're available, use `seo-content-brief` for the search words and the questions readers ask, and `content-strategy` to choose between angles. Without them, search the web for the topic and see what the top pages miss.

## Write

- The first paragraph states the problem and the result. No history of the technology.
- One idea per section. Each heading says what the section gives, not "Introduction" or "Overview".
- Show code right where it's needed: complete enough to run, with its language on the fence, and the expected output when it helps.
- Run every code sample you can, in a temporary folder. List the ones you couldn't run.
- Check versions, flags and API names in the official docs, and link to them.
- Say what doesn't work or what it costs. Honest limits earn trust.
- End with what to do next, not a summary of what was just said.

Then, if they're available, check the finished text with `seo-content`, and with `seo-geo` for how well AI assistants can quote it. Take a suggestion only if it also helps the reader.

## Format

Start the file with front matter, for every platform:

```markdown
---
title: The title
description: One sentence for search results and previews
tags: postgres, database, performance
canonical_url:
---
```

Fill `canonical_url` with the original's address when the article is already published elsewhere. Ask where it's published first if you don't know and there is more than one blog platform.

- **DEV:** paste the whole file into the basic Markdown editor. Add `published: false` to the front matter, so it's saved as a draft. Tags have no spaces or hyphens.
- **Medium and Hashnode:** the front matter isn't pasted. Tell the user which field each value goes in. Medium doesn't read Markdown, so for an article already published elsewhere suggest its import page, https://medium.com/p/import, which takes the address.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Save the article as `article.md` in `<platform>/article/`.

## Return

The article as one Markdown file, and the list of anything you couldn't verify.
