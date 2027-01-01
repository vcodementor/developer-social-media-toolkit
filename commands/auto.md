---
description: Make finished content from a topic in one go, with no approvals. It picks and uses every skill, plugin and tool the job needs. I post the files myself
argument-hint: "<topic, idea, link or file> [platforms] [type]"
disable-model-invocation: true
---

Do the whole job without stopping, from this input: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/commands/create.md` and follow its steps 1 to 7, using the input above. Where that file or a skill writes `CLAUDE_PLUGIN_ROOT` as a variable, it means `${CLAUDE_PLUGIN_ROOT}`. The rules below replace its approvals, and those of every skill you use.

## Choose the tools yourself

Before each step, look through the skills and connected tools you have now, including ones that aren't in `tools.json`, and use those that clearly improve this piece of content. I shouldn't have to name any. Skip the ones that don't fit: more tools don't make it better. If one is missing or fails, do the step without it and carry on. Never install anything.

## Decide instead of asking

- **No platform:** choose the one or two that suit the topic best.
- **No type:** use the defaults in `create.md`.
- **Only a topic:** find trends, and take the idea with the best proof that needs nothing from me.
- **`last30days`:** run it with `--agent`. If it asks to be set up, choose Skip, so it uses only its free sources without my browser cookies. If it has a paid key saved, leave it out unless my input agrees to the cost.
- **Brainstorming, grilling and planning skills:** don't use the ones that ask me questions. Choose the angle yourself.
- **Plan, outline, script and words:** don't wait for approval. Check them yourself against the source, the voice and the platform's limits, fix what's weak, then build.
- **A missing fact or personal story:** leave it out, and write from what you can link to. Never invent one.
- **Voice:** use my recording if I gave one. Otherwise make the video silent, with the text on screen.
- **A platform that isn't in `platforms.json`:** use the limits from its official pages, and leave the file as it is.
- **A type the platform can't take:** make the closest one that works.

## Still stop for

- **No brand yet:** ask me the `make-brand` questions, once. After I answer, save the brand without waiting for a yes, and show me the sample at the end. When the brand is ready, still ask me once, before building, whether to use the previous brand, another saved one or a new one, as `make-brand` says under "Check". If only its dark or light look is missing, add that one and show me the sample at the end.
- **No source at all:** ask what it's about.
- **Money or credits:** take the free way and don't ask. Use a paid tool only if my input names it and agrees to the cost.
- **Posting, uploading, scheduling, or changing or deleting my existing work:** never do these.

## Hand over

Finish as in step 7, and start with the choices you made: the idea, the platforms, the types, and the skills and tools you used. Then list anything you left out or couldn't check, so I can review it before I post.
