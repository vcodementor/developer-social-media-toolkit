# Developer Social Media Toolkit

A toolkit for Anthropic Claude Code and GitHub Copilot that creates content for developers: blogs, posts, stories, scripts, images, carousels, slide decks, animations, reels, videos and audio. Name a topic and a platform: it finds what's trending, writes a plan and script, and builds the files once you approve. **You post them yourself.**

## Set up Claude Code

Both integrations need Node.js 20 or newer, Google Chrome and [ffmpeg](https://ffmpeg.org). For this setup path, you also need [Claude Code](https://code.claude.com/docs). For GitHub Copilot, see [Use with GitHub Copilot](#use-with-github-copilot).

```bash
git clone https://github.com/vcodementor/developer-social-media-toolkit.git
cd developer-social-media-toolkit
npm install
claude --plugin-dir .
```

To have it in every folder, install it:

```bash
claude plugin marketplace add vcodementor/developer-social-media-toolkit
claude plugin install dev-social-toolkit@dev-social-toolkit
```

Then run `/dev-social-toolkit:setup` to see which [optional tools](#optional-tools) you have.

## Create your brand first

The toolkit comes without a brand, so everyone makes their own. Do this once, before your first content:

```txt
/dev-social-toolkit:make-brand
```

In Copilot, use `/make-brand`. Attach your logo or give your website, and it takes the colors from there. It asks for your name, colors, font and voice, makes a dark and a light look, and shows you a sample of both before it saves them.

If you skip this, it asks you before it makes your first post, image or video. After that, everything follows your brand. Say "light", "dark" or "both" when you ask for an image or a video.

Your brand is saved on your computer in `~/.dev-social-toolkit/brand/`, not in this repository. It works in every folder, and updates don't change it. To change it, run the command again. For a client or a product with a different look, ask for a brand "only for this project": it's saved in `brand/` where you work, and wins there.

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

`/create-auto` asks once and then works without approvals, `/create-content` asks you to approve the words, and `/show-tools` lists the optional tools. Every skill in the [table below](#skills) is a command too, and Copilot also picks one when you ask in plain words.

Copilot skills rely on the repository being the current workspace so its scripts, templates and platform data are available. Your brand comes from `~/.dev-social-toolkit/brand/`, the same as in Claude Code. Run `/make-brand` to set it.

## Use

```txt
/dev-social-toolkit:create YouTube Short and LinkedIn about AI agents
/dev-social-toolkit:create LinkedIn and X post about the index that fixed our slow query
/dev-social-toolkit:create Instagram carousel from https://example.com/my-article
/dev-social-toolkit:create DEV and Medium blog from ./notes.md
/dev-social-toolkit:create TikTok reel explaining JWT in 30 seconds
/dev-social-toolkit:create LinkedIn slides about code reviews
```

1. It asks which brand to use, and for anything missing: topic, platform, type or language.
2. From a topic name, it shows up to 10 ideas with links and numbers. **You pick one**, and it grills you on it. With your own idea, link or file, it skips this.
3. It asks about 3D, animation and style, then writes the plan, the script and all the words. **You approve them.**
4. It builds the files, checks them against the platform's limits and fixes what it finds.
5. You get one folder for that content, with what to upload and paste where.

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

It asks once, in one message: the language, the brand, which of up to 10 ideas, and what you want for 3D, animation and style. Then it writes, builds, checks and fixes the files without asking for approval. Add `no questions` and it picks the idea and style itself, and asks only about the brand. It never posts, installs anything, or spends credits you didn't agree to. Read the result before you post it, or use `/dev-social-toolkit:create` to approve each step.

### Reels and videos

```
/dev-social-toolkit:reel JWT in 30 seconds
/dev-social-toolkit:reel Instagram reel from ./notes.md, 45 seconds
```

It asks for the topic and length (30 to 45 seconds if you don't say), writes the script, takes your audio from `voiceover/` or an AI voice, adds sound effects and your music, and shows preview frames before the final render. After each of these you can say what to change. In Copilot, use `/create-reel`.

### Paid ads

```txt
/dev-social-toolkit:ads Meta and Google for https://example.com/my-course
/dev-social-toolkit:ads all platforms for my VS Code extension, 10 dollars a day
```

It writes three versions to test for each platform, and builds the images and videos once you approve. It also gives you a campaign setup sheet to follow in each ads manager. In Copilot, use `/create-ads`. **You publish the ads and set the budget yourself.**

Ad limits are included for Google Ads, YouTube, Facebook, Instagram, LinkedIn, X, TikTok, Reddit and Pinterest.

## Skills

Each one also works alone, such as `/dev-social-toolkit:make-image` in Claude Code or `/make-image` in Copilot, or when you ask in plain words.

| Skill | Makes |
|---|---|
| `make-brand` | Your brand's colors in a dark and a light look, fonts, logo, voice, story and chat language, saved under a name. Before each build you choose the previous brand, another one or a new one |
| `find-trends` | Trends, research and brainstormed angles on a topic, from Hacker News, DEV, GitHub and the web, plus Reddit, X and more with last30days |
| `write-post` | Posts, threads, captions and short written stories |
| `write-ad` | Paid ads with versions to test, and a campaign setup sheet |
| `write-blog` | Articles and tutorials in Markdown |
| `write-script` | Timed scripts for reels, videos and animations |
| `check-writing` | A 0 to 100 score of how AI-written a text sounds, with the lines to fix |
| `make-image` | Images, carousels, slide decks, story slides, covers and thumbnails |
| `make-video` | Animations, reels and videos |
| `make-3d` | 3D images and animations with three.js or Blender |
| `make-voice` | A voiceover or audio file, yours or AI, with timed captions from Whisper |
| `write-caption` | Post text and hashtags for each platform, with SEO and marketing skills |
| `make-music` | Sound effects and music, mixed under the voice |

## Agents

In Claude Code, the command you run is the orchestrator: it talks with you and gives each job to one agent.

| Agent | Role |
|---|---|
| `researcher` | Trends, sources and facts |
| `writer` | Scripts, posts, articles and ads |
| `marketer` | Post text and hashtags |
| `designer` | Images, slides, thumbnails and 3D |
| `sound-maker` | Voiceover, sound effects and music |
| `video-maker` | Reels, videos and animations |
| `reviewer` | Checks the finished files |

## Platforms

LinkedIn, X, Instagram, Facebook, Threads, Bluesky, Mastodon, TikTok, YouTube, Pinterest, Reddit, Hacker News, DEV, Medium, Hashnode and Google Ads are in [`platforms.json`](platforms.json), with their limits and sizes. For any other platform you name, your assistant looks up its official limits and shows you the source.

Platforms change their limits often, and some depend on your account. If one rejects a file, correct its number in `platforms.json`.

## Optional tools

The toolkit works without these, and uses each one when you have it. `/dev-social-toolkit:setup` in Claude Code or the `show-tools` skill in Copilot shows what's ready and what you can install. They're separate projects, with their own authors, licenses and terms.

| Tool | Adds |
|---|---|
| [last30days](https://github.com/mvanhorn/last30days-skill) | Trends, research and brainstorming from Reddit, X, YouTube, TikTok and more. Needs Python 3.12. Free without keys, and optional keys can spend credits |
| [Superpowers](https://github.com/obra/superpowers) | Brainstorming an idea with you, and planning a series or campaign |
| [Matt Pocock's skills](https://github.com/mattpocock/skills) | "Grill me": questions that test your idea or plan first |
| [YouTube agent](https://github.com/Jakeschincariol/youtube-agent-skill) | Hooks, titles, thumbnails, chapters and Shorts for YouTube |
| [Claude SEO](https://github.com/AgriciDaniel/claude-seo) | Search words, article briefs and content checks |
| [Marketing skills](https://github.com/coreyhaines31/marketingskills) | Hooks, content ideas, copy editing and ad ideas |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Palettes, font pairs and layouts |
| [Frontend Design](https://github.com/anthropics/claude-plugins-official) | A distinct look for a new brand |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Brands that don't look generic |
| [Astryx](https://github.com/meta/astryx) | Color, type and spacing tokens |
| [Unslop](https://github.com/heydamir/unslop) | Brands and images that don't look AI-made |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Videos with recorded footage, music and motion blocks |
| [Blender](https://www.blender.org) and [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | Realistic 3D, and rigging |
| [Poly Haven](https://polyhaven.com) | Free CC0 models, textures and lighting for 3D. Nothing to install |
| [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | A 3D model from one image, on your computer. Not licensed for the EU, the UK or South Korea |
| [MapAnything](https://github.com/facebookresearch/map-anything) | A 3D scene from photos. Slow without an NVIDIA GPU |
| [uv](https://docs.astral.sh/uv/), which runs [Whisper](https://github.com/SYSTRAN/faster-whisper) | Captions from a voice, on your computer |
| [ElevenLabs](https://elevenlabs.io/mcp) | AI voiceover. Uses your credits |
| [Canva](https://www.canva.com) | Designs you can keep editing |
| [UniRig](https://github.com/VAST-AI-Research/UniRig) | Automatic 3D skeletons. Needs an NVIDIA GPU, so not on a Mac |

three.js and [GSAP](https://gsap.com) come with `npm install`. GSAP has its own [license](https://gsap.com/standard-license).

## MCP servers and keys

None are required. To start from a private document, such as a Notion page, use a connected tool that can open it, or paste the text.

## Limits

- It doesn't post, schedule or upload, and it doesn't publish ads or spend money.
- Recorded footage needs HyperFrames, and an AI voice needs ElevenLabs.
- The AI score counts habits of AI writing in English. It can't prove who wrote a text, and other detectors may disagree.
- Trends come from public pages, and from any source you turn on in last30days, so they show what developers discuss, not what each platform's own algorithm promotes.

## Develop

`npm test` checks the limits and scoring code and renders a sample carousel, video and 3D scene.

## License

MIT. See [`LICENSE`](LICENSE).
