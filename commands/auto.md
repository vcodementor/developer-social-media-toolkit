---
description: Make finished content from a topic in one go, asking once at the start. It picks and uses every skill, plugin and tool the job needs. I post the files myself
argument-hint: "<topic, idea, link or file> [platforms] [type] [no questions]"
disable-model-invocation: true
---

Do the whole job, from this input: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/commands/create.md` and follow its "Your team" and "Before you start" parts and steps 1 to 8, using the input above. Where that file or a skill writes `CLAUDE_PLUGIN_ROOT` as a variable, it means `${CLAUDE_PLUGIN_ROOT}`. The rules below replace its approvals, and those of every skill you use.

## Ask once

First get ready without asking anything: run `brand.mjs`, and for a bare topic, `find-trends`. If it says `NOT SET UP`, ask the `make-brand` questions and save the brand. Then send one message, leaving out whatever is already answered, with:

- which language to chat in and which language to make the content in, unless my input names them
- which brand to use, and the brand story if `make-brand` says to ask for it
- up to 10 ideas to pick from, if I gave only a topic
- what I want for 3D, animation and creative style

After my reply, don't stop again, and don't grill me. Anything I leave unanswered, decide yourself, except my brand story, which you never make up.

For an audio file with no recording and no paid voice I agreed to, ask for one of them in that message. With `no questions`, write the script and say that the audio wasn't made.

If my input says `no questions`, ask only which brand to use, take the language from my input or else the brand's `Language:` or English, and choose the idea, 3D, animation and style yourself.

## Choose the tools yourself

Give the work to the agents in "Your team" without asking me, and answer their questions yourself, as "Decide instead of asking" says. Before each step, look through the skills and connected tools you have now, including ones that aren't in `tools.json`, and use those that clearly improve this piece of content. I shouldn't have to name any. Skip the ones that don't fit: more tools don't make it better. If one is missing or fails, do the step without it and carry on. Never install anything.

## Decide instead of asking

- **No platform:** choose the one or two that suit the topic best.
- **No type:** use the defaults in `create.md`.
- **Only a topic, with no idea picked:** find trends, and take the idea with the best proof that needs nothing from me.
- **`last30days`:** run it with `--agent`. If it asks to be set up, choose Skip, so it uses only its free sources without my browser cookies. If it has a paid key saved, leave it out unless my input agrees to the cost.
- **Brainstorming, grilling and planning skills:** don't use the ones that ask me questions. Choose the angle yourself.
- **Plan, outline, script and words:** don't wait for approval. Check them yourself against the source, the voice and the platform's limits, fix what's weak, then build.
- **A missing fact or personal story:** leave it out, and write from what you can link to. Never invent one.
- **Sound and preview:** add sound effects, and music only from my own files. Don't stop to show preview frames.
- **Voice:** use my recording if I gave one, or one in `voiceover/`. Otherwise make a video silent, with the text on screen. An audio file can't be silent: see "Ask once".
- **A platform that isn't in `platforms.json`:** use the limits from its official pages, and leave the file as it is.
- **A type the platform can't take:** make the closest one that works.

## Still stop for

- **No brand yet:** ask me the `make-brand` questions, once. After I answer, save the brand without waiting for a yes, and show me the sample at the end. If only its dark or light look is missing, add that one and show me the sample at the end.
- **No source at all:** ask what it's about.
- **Money or credits:** take the free way and don't ask. Use a paid tool only if my input names it and agrees to the cost.
- **Posting, uploading, scheduling, or changing or deleting my existing work:** never do these.

## Hand over

Finish as in step 8, and start with the choices you made: the idea, the platforms, the types, and the skills and tools you used. Then list anything you left out or couldn't check, so I can review it before I post.
