---
name: make-voice
description: Get the voiceover for a reel or video, from the user's own recording or an AI voice, and turn it into timed captions, or save it as an audio-only MP3. Use when a video needs a voice, narration, captions or subtitles, or the user wants audio.
---

# Make a voice

Start from an approved script. If a `voiceover/` folder in the user's working folder, or the content's `assets/voiceover/`, already has audio for this script, use it without asking. If there are several, ask which.

Otherwise ask the user once which one they want:

- **Their own recording:** give them the spoken words alone, and ask them to record it, or make an MP3 from it in a tool such as ElevenLabs, and put it in `voiceover/`. Wait for the file.
- **An AI voice:** use a connected voice tool, such as ElevenLabs. It uses the user's credits, so first tell them the number of characters and ask. Use a stock voice, or a clone of the user's own voice. Never clone or imitate anyone else. Generate one short line first, so they can judge the voice. Some platforms ask people to label AI content: remind them when they post.
- **No voice:** the on-screen text carries it.

If no voice tool is connected, say so, and suggest `/dev-social-toolkit:setup`.

## Audio only

When the audio is the finished piece, offer only their own recording or an AI voice, since "No voice" leaves nothing to make. Save it as an MP3:

```bash
ffmpeg -i VOICE OUT_FOLDER/audio.mp3
```

It goes in `<platform>/audio/`. Make captions only if the user wants them.

## Captions and timing

Get the length and the pauses, and start each scene where a phrase starts:

```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 VOICE
ffmpeg -i VOICE -af silencedetect=noise=-32dB:d=0.18 -f null -
```

Then get the words:

```bash
uv run "${CLAUDE_PLUGIN_ROOT}/scripts/transcribe.py" VOICE OUT_FOLDER
```

It runs Whisper on this computer and writes `NAME.srt` for uploading as subtitles, and `NAME.words.json` with the start and end of every word in seconds, for timing scenes and on-screen captions. The first run downloads a model of about 500 MB.

Whisper mishears product names and code. Compare the captions with the script and correct the words in both files, but keep their times.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. The voice and its caption files go in `assets/voiceover/`.

## Return

The path and length of the voice, the two caption files, and the words you corrected. You can't hear it, so ask the user to listen once.
