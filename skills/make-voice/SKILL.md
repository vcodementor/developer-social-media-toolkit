---
name: make-voice
description: Get the voiceover for a reel or video, from the user's own recording or an AI voice, and turn it into timed captions. Use when a video needs a voice, narration, captions or subtitles.
---

# Make a voice

Start from an approved script. Ask the user once which one they want:

- **Their own recording:** give them the spoken words alone, and wait for the file. It sounds most like them.
- **An AI voice:** use a connected voice tool, such as ElevenLabs. It uses the user's credits, so first tell them the number of characters and ask. Use a stock voice, or a clone of the user's own voice. Never clone or imitate anyone else. Generate one short line first, so they can judge the voice. Some platforms ask people to label AI content: remind them when they post.
- **No voice:** the on-screen text carries it.

If no voice tool is connected, say so, and suggest `/dev-social-toolkit:setup`.

## Captions and timing

```bash
uv run "${CLAUDE_PLUGIN_ROOT}/scripts/transcribe.py" VOICE OUT_FOLDER
```

It runs Whisper on this computer and writes `NAME.srt` for uploading as subtitles, and `NAME.words.json` with the start and end of every word in seconds, for timing scenes and on-screen captions. The first run downloads a model of about 500 MB.

Whisper mishears product names and code. Compare the captions with the script and correct the words in both files, but keep their times.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. The voice and its caption files go in `assets/voiceover/`.

## Return

The path and length of the voice, the two caption files, and the words you corrected. You can't hear it, so ask the user to listen once.
