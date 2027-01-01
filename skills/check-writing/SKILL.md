---
name: check-writing
description: Score how AI-written a text sounds, from 0 to 100, show the lines that cause it, and rewrite them in the user's voice. Use when the user asks for an AI check, AI detector or AI score, or wants a post, article or script to sound less like AI.
---

# Check writing

Save the text to a temporary file if it isn't in one, then run:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/score.mjs" FILE...
```

It runs on this computer, uses no credits and sends the text nowhere. 0 to 19 means few signs, 20 to 49 some, and 50 or more many. The signs are for English, so for another language skip the score and only do the reading below.

## Read it too

The script finds known phrases and patterns. Read the text yourself for what it can't see: claims with no detail behind them, lists of three for rhythm, paragraphs that all have the same shape, and an ending that repeats the start. Compare it with the voice in `brand/voice.md` from the working folder, or `${CLAUDE_PLUGIN_ROOT}/brand/voice.md`.

## Fix

If the user asked only for a score, show it and offer to fix the text. Otherwise:

1. Rewrite the weak lines with what really happened: the tool, the number, the error. Use only facts the user or the source gave, and never invent one to sound human. If a line has nothing behind it, cut it.
2. Keep the meaning, the quotes and the technical terms. A flagged word that is the exact term stays.
3. Score it again. Aim for under 20, but stop when the text is good: a clear sentence matters more than the number. Never add mistakes or odd words to lower it.

## Return

The score before and after, and each changed line with its reason. Say that this is a style score: it can't prove who wrote a text, and other AI detectors can give a different result.
