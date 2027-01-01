---
name: make-music
description: Add music and sound effects such as whoosh, pop, typing click and ding to a reel or video, mixed softly under the voiceover. Use when the user wants music, background sound or sound effects.
---

# Make the sound track

One file holds the voice, the effects and the music, and `make-video` puts it in the video.

## Effects

`whoosh` for a scene change, `pop` when a card or step appears, `click` for typing, `ding` for a checked item. Put each at the time its picture appears. Use them lightly: not every element needs one.

## Music

Ask once which the user wants, and say that no music is fine:

- **Their own file:** one they have the right to use, copied into `assets/music/`.
- **Generated:** a connected tool, such as ElevenLabs. It uses credits, so ask first.
- **Added in the app** when posting, where it is licensed.

Never download or use copyrighted music.

## Mix

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/mix.mjs" OUT.m4a --seconds 30 --voice VOICE.mp3 --music MUSIC.mp3 --sfx whoosh@0,pop@3.2,click@6,ding@14
```

`--voice`, `--music` and `--sfx` are each optional. The music dips while the voice speaks.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. The mix and any music go in `assets/music/`.

## Return

The path of the mix, and where each effect plays. You can't hear it, so ask the user to listen once.
