---
description: Show which tools and plugins the toolkit can use are ready, and install the ones I choose
disable-model-invocation: true
---

Run this, and show me the result as a short table: ready, missing, or needs something from me.

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/tools.mjs"
```

It can't check the ones marked "by hand". For those, look at whether you have a matching connected tool or skill now.

For everything that isn't ready, tell me what I'd gain, what happens without it, and its `cost` from `${CLAUDE_PLUGIN_ROOT}/tools.json` if it has one. Of these, only ffmpeg is required. The script doesn't check Node.js, Google Chrome or the npm packages, so check those yourself. Before installing `last30days`, also check for Python 3.12 or newer, and tell me that it adds a hook that saves its reports after each answer.

Ask me which to install. These are other people's plugins and run with my permissions, so install only the ones I name, with the commands shown, one at a time. Never ask for a key or password in the chat: give me the sign-in step to do myself.

For `elevenlabs` marked "added, not connected", run `claude mcp get elevenlabs` and compare its address with the one in `tools.json`. If it differs, show me both and ask before replacing it.

At the end, remind me to restart Claude Code or run `/reload-plugins`.

If I ask what the toolkit uses, show me the lists below.

## Brand

Also run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` and tell me whether my brand is set up. If it isn't, offer to do it now with `dev-social-toolkit:make-brand`. If it is, tell me whether it's this project's brand or mine for every folder, from the path it prints.

## Where files are saved

If I ask where my files go, explain the layout in `${CLAUDE_PLUGIN_ROOT}/folders.md`. There's nothing to set up: each piece of content gets its own folder in `output/`, in the folder I'm working in.

## What this toolkit uses

Install commands, costs and what happens without each one are in `${CLAUDE_PLUGIN_ROOT}/tools.json`.

### Its own commands and skills

| Name | Does | Can also use |
|---|---|---|
| `auto` | The whole job, asking once at the start | Everything below |
| `create` | The whole job, with grilling and approvals | Everything below, `mattpocock-skills` and `superpowers` |
| `ads` | Paid ads for each platform, with a campaign setup sheet | Everything below |
| `reel` | A reel or video, changed by chatting, with voiceover, sound effects and music | Everything below |
| `setup` | Checks and installs the tools | |
| `make-brand` | Saves your colors, fonts, voice and story, and asks before each build which saved brand to use, or a new one | `ui-ux-pro-max`, `frontend-design`, `taste-skill`, `astryx`, `unslop` |
| `find-trends` | Finds trends, researches a topic and brainstorms ideas | `last30days`, `superpowers`, `youtube-agent` |
| `write-post` | Posts, threads and captions | `marketing-skills`, `youtube-agent` |
| `write-caption` | Post text and hashtags for each platform | `marketing-skills`, `claude-seo`, `youtube-agent` |
| `write-ad` | Paid ads, with versions to test | `marketing-skills` |
| `write-blog` | Articles and tutorials | `claude-seo`, `marketing-skills` |
| `write-script` | Timed video scripts | `youtube-agent` |
| `check-writing` | Scores how AI-written a text sounds | |
| `make-image` | Images, carousels, slide decks, covers and thumbnails | `ui-ux-pro-max`, `unslop`, `canva` |
| `make-video` | Reels, videos and animations | `ffmpeg`, `hyperframes` |
| `make-3d` | 3D images and animations | `blender`, `mcp-for-blender`, `poly-haven`, `hunyuan3d-2`, `mapanything`, `unirig`, `ffmpeg` |
| `make-voice` | Voiceover, audio files and timed captions | `uv`, `elevenlabs` |
| `make-music` | Sound effects and music under the voice | `ffmpeg`, `elevenlabs` |

### Agents

`create`, `auto`, `ads` and `reel` give the work to these agents: `researcher`, `writer`, `marketer`, `designer`, `sound-maker`, `video-maker` and `reviewer`.

### Plugins

| Plugin | Skills it adds |
|---|---|
| `last30days` | `last30days` |
| `superpowers` | `brainstorming`, `writing-plans` |
| `mattpocock-skills` | `grilling` |
| `youtube-agent` | `yt-viral`, `yt-script`, `yt-package`, `yt-seo`, `yt-chapters`, `yt-shorts`, `yt-retention` |
| `claude-seo` | `seo-content-brief`, `seo-content`, `seo-geo` |
| `marketing-skills` | `social`, `content-strategy`, `copywriting`, `copy-editing`, `ad-creative`, `ads` |
| `ui-ux-pro-max` | `ui-ux-pro-max`, `banner-design`, `brand` |
| `frontend-design` | `frontend-design` |
| `taste-skill` | `design-taste-frontend` |
| `astryx` | `astryx` |
| `unslop` | `unslop` |
| `hyperframes` | `hyperframes`, `media-use`, `hyperframes-registry` |
| `mcp-for-blender` | None: it adds an MCP server |

### MCP servers and connections

| Name | Used for | To connect |
|---|---|---|
| `elevenlabs` | AI voiceover, with your credits | Add it, then sign in with `/mcp` |
| `canva` | Designs you can keep editing | Your claude.ai connector settings |
| `mcp-for-blender` | Working in an open Blender | In Blender's 3D Viewport sidebar: MCP for Blender, Connect to MCP server |

### Programs

| Name | Used for | Needed |
|---|---|---|
| Node.js 20 or newer | Running the scripts | Yes |
| Google Chrome | Rendering images and video | Yes |
| `playwright-core`, `three` and `gsap` | Controlling Chrome, 3D scenes and animation. Installed by `npm install` in the toolkit's folder | Yes |
| `ffmpeg` | Encoding and checking video | Yes |
| Python 3.12 or newer | Running `last30days` | No |
| `uv` | Running Whisper for captions. The first run downloads about 500 MB | No |
| `blender` | Realistic 3D | No |
| `poly-haven` | Free 3D models, textures and lighting. A website, so there's nothing to install | No |
| `hunyuan3d-2` | A 3D model from one image. Needs 6 to 16 GB of graphics memory. Not licensed for the EU, the UK or South Korea | No |
| `mapanything` | A 3D scene from photos. Slow without an NVIDIA GPU | No |
| `unirig` | Automatic 3D skeletons. Needs an NVIDIA GPU, so not on a Mac | No |
