---
description: Make a reel or video step by step, chatting and changing things along the way, with voiceover, sound effects and music. I post it myself
argument-hint: "<topic, idea, link or file> [platform] [length]"
disable-model-invocation: true
---

Make a reel or video from this input: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/commands/create.md` and follow its "Your team" and "Before you start" parts and steps 1 to 8, using the input above. Where that file or a skill writes `CLAUDE_PLUGIN_ROOT` as a variable, it means `${CLAUDE_PLUGIN_ROOT}`. These rules replace its own where they differ:

- **Type:** a reel, unless I ask for a long video. With no platform, use Instagram.
- **Ask first:** the topic and the length, if I gave none. The default length is 30 to 45 seconds. For the content language, suggest the brand's `Language:`, or Hinglish if it has none.
- **Chat:** this is a conversation. After the script, the preview and the finished video, ask what I want to change, change only that, and show it again. A changed video is a new version, never an overwrite.
