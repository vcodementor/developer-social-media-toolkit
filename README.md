# Developer Social Media Toolkit

A toolkit for Anthropic Claude Code and GitHub Copilot that creates content for developers: blogs, posts, stories, scripts, images, carousels, animations, reels and videos. Name a topic and a platform: it finds what's trending, writes a plan and script, and builds the files once you approve. **You post them yourself.**

## Set up Claude Code

Both integrations need Node.js 20 or newer, Google Chrome and [ffmpeg](https://ffmpeg.org). For this setup path, you also need [Claude Code](https://code.claude.com/docs). For GitHub Copilot, see [Use with GitHub Copilot](#use-with-github-copilot).

```bash
git clone https://github.com/vcodementor/developer-social-media-toolkit.git
cd developer-social-media-toolkit
npm install
claude --plugin-dir .
```

The first time you create something, it asks about your brand: name, colors, font and voice. It saves the answers, and everything you make follows them. To set or change it at any time, run `/dev-social-toolkit:make-brand`.

To have it in every folder, install it:

```bash
claude plugin marketplace add vcodementor/developer-social-media-toolkit
claude plugin install dev-social-toolkit@dev-social-toolkit
```

An installed plugin is a copy. Your brand is saved in a `brand/` folder where you work, which wins over the toolkit's, so each project can have its own.

Then run `/dev-social-toolkit:setup` to see which [optional tools](#optional-tools) you have.

## Use with GitHub Copilot

Open this repository as the workspace in VS Code with GitHub Copilot enabled, or start Copilot CLI from the repository root. The `.github/skills/` entries expose the same workflows as the Claude Code plugin and point to their shared instructions in `skills/` and `commands/`.

Install the toolkit dependencies first:

```bash
npm install
```

Then type `/` in Copilot Chat or Copilot CLI and choose a command:

```txt
/create-auto AI agents
/create-content LinkedIn post about the index that fixed our slow query
/make-image Instagram carousel from ./notes.md
/check-writing ./post.md
```

`/create-auto` works without approvals, `/create-content` asks you to approve the words, and `/show-tools` lists the optional tools. Every skill in the [table below](#skills) is a command too, and Copilot also picks one when you ask in plain words.

Copilot skills rely on the repository being the current workspace so its scripts, templates and platform data are available. Copilot reads `brand/voice.md` and `brand/style.css` from this repository; edit them to set your defaults.

## Use

```txt
/dev-social-toolkit:create YouTube Short and LinkedIn about AI agents
/dev-social-toolkit:create LinkedIn and X post about the index that fixed our slow query
/dev-social-toolkit:create Instagram carousel from https://example.com/my-article
/dev-social-toolkit:create DEV and Medium blog from ./notes.md
/dev-social-toolkit:create TikTok reel explaining JWT in 30 seconds
```

1. From a topic name, it finds trends with links and numbers. **You pick an idea.** With your own idea, link or file, it skips this.
2. It writes the plan, the script and all the words. **You approve them.**
3. It builds the images and videos, and checks them against the platform's limits.
4. You get one folder for that content, with what to upload and paste where.

### Your files

Each piece of content gets its own folder, so nothing is mixed:

```txt
output/<date>-<content name>/
├── source/       plan, script and editable files
├── assets/       images, voiceover, music, video, animation, 3d
└── <platform>/   finished files, ready to post
```

Only the folders a piece needs are created. See [`folders.md`](folders.md) for the full layout.

### Fully automatic

```txt
/dev-social-toolkit:auto AI agents
/dev-social-toolkit:auto LinkedIn carousel from ./notes.md
```

One command does everything: it picks the idea, the platforms and the skills and plugins you have, then writes, builds and checks the files without asking for approval. It never posts, installs anything, or spends credits you didn't agree to. Read the result before you post it, or use `/dev-social-toolkit:create` to approve each step.

## Skills

Each one also works alone, such as `/dev-social-toolkit:make-image` in Claude Code or `/make-image` in Copilot, or when you ask in plain words.

| Skill | Makes |
|---|---|
| `make-brand` | Your brand's colors, fonts, logo and voice, asked once and used everywhere |
| `find-trends` | Trending angles on a topic, from Hacker News, DEV, GitHub and the web |
| `write-post` | Posts, threads, captions and short written stories |
| `write-blog` | Articles and tutorials in Markdown |
| `write-script` | Timed scripts for reels, videos and animations |
| `check-writing` | A 0 to 100 score of how AI-written a text sounds, with the lines to fix |
| `make-image` | Images, carousels, story slides, covers and thumbnails |
| `make-video` | Animations, reels and videos |
| `make-3d` | 3D images and animations with three.js or Blender |
| `make-voice` | A voiceover, yours or AI, with timed captions from Whisper |

## Platforms

LinkedIn, X, Instagram, Facebook, Threads, Bluesky, Mastodon, TikTok, YouTube, Pinterest, Reddit, Hacker News, DEV, Medium and Hashnode are in [`platforms.json`](platforms.json), with their limits and sizes. For any other platform you name, your assistant looks up its official limits and shows you the source.

Platforms change their limits often, and some depend on your account. If one rejects a file, correct its number in `platforms.json`.

## Optional tools

The toolkit works without these, and uses each one when you have it. `/dev-social-toolkit:setup` in Claude Code or the `show-tools` skill in Copilot shows what's ready and what you can install. They're separate projects, with their own authors, licenses and terms.

| Tool | Adds |
|---|---|
| [YouTube agent](https://github.com/Jakeschincariol/youtube-agent-skill) | Hooks, titles, thumbnails, chapters and Shorts for YouTube |
| [Claude SEO](https://github.com/AgriciDaniel/claude-seo) | Search words, article briefs and content checks |
| [Marketing skills](https://github.com/coreyhaines31/marketingskills) | Hooks, content ideas and copy editing |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Palettes, font pairs and layouts |
| [Unslop](https://github.com/heydamir/unslop) | Images that don't look AI-made |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Videos with recorded footage, music and motion blocks |
| [Blender](https://www.blender.org) and [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | Realistic 3D, and rigging |
| [Poly Haven](https://polyhaven.com) | Free CC0 models, textures and lighting for 3D. Nothing to install |
| [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | A 3D model from one image, on your computer. Not licensed for the EU, the UK or South Korea |
| [MapAnything](https://github.com/facebookresearch/map-anything) | A 3D scene from photos. Slow without an NVIDIA GPU |
| [uv](https://docs.astral.sh/uv/), which runs [Whisper](https://github.com/SYSTRAN/faster-whisper) | Captions from a voice, on your computer |
| [ElevenLabs](https://elevenlabs.io/mcp) | AI voiceover. Uses your credits |
| [Canva](https://www.canva.com) | Designs you can keep editing |
| [UniRig](https://github.com/VAST-AI-Research/UniRig) | Automatic 3D skeletons. Needs an NVIDIA GPU, so not on a Mac |

three.js comes with `npm install`.

## MCP servers and keys

None are required. To start from a private document, such as a Notion page, use a connected tool that can open it, or paste the text.

## Limits

- It doesn't post, schedule or upload.
- Recorded footage needs HyperFrames, and an AI voice needs ElevenLabs.
- The AI score counts habits of AI writing in English. It can't prove who wrote a text, and other detectors may disagree.
- Trends come from public pages, so they show what developers discuss, not what each platform's own algorithm promotes.

## Develop

`npm test` checks the limits and scoring code and renders a sample carousel, video and 3D scene.

## License

MIT. See [`LICENSE`](LICENSE).
