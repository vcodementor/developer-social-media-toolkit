---
name: write-script
description: Write a timed script for a reel, short, video or animation, with the spoken words, the on-screen text and the visuals of every scene. Use when the user wants a video script, reel script, storyboard or voiceover text.
---

# Write a script

Write a script that someone can record from, and that `make-video` can turn into scenes.

Read the platform's `style` and `maxSeconds` in `${CLAUDE_PLUGIN_ROOT}/platforms.json`, and the voice in the `Voice:` file that `brand.mjs` prints.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Length

If the user gives none: 30 to 45 seconds for a reel or short, 5 to 15 seconds for an animation, and 3 to 6 minutes for a video. Speech runs at about 2.5 words a second, so count the words with a tool and check that each scene's words fit its time.

## Structure

1. **Hook, the first 2 seconds:** show the result or the problem. No greeting and no logo.
2. **Body:** one step or point per scene, each leading to the next. One line is one idea.
3. **End:** the takeaway. A call to action only if the user has one.

It must make sense without sound, since many people watch muted: the on-screen text carries the point by itself, in 8 words or fewer per scene. Don't put the whole voiceover on screen.

For YouTube, if `yt-script` is available, use it to write and score several hooks, and keep the best. Its score is a hint, not a promise. For Shorts from a long video, use `yt-shorts` with the transcript. Give these skills the brand's `voice.md` as the voice file.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Save the script as `source/script.md`.

## Return

| Time | Voice | On screen | Visual |
|---|---|---|---|
| 0:00-0:03 | The spoken words | The text shown | What is seen and how it moves |

Say whether each visual is something `make-video` can draw (text, code, diagrams, shapes, still images), a 3D scene for `make-3d`, or footage the user has to record. After the table, give the spoken words alone in a code block, ready to read aloud.
