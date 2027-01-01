# Developer Social Media Toolkit

A Claude Code plugin that creates content for developers: blogs, posts, stories, scripts, images, carousels, animations, reels and videos. Name any social media or blog platform, approve the words, and get files ready to upload. **You post them yourself.**

## Set up

You need [Claude Code](https://code.claude.com/docs), Node.js 20 or newer, Google Chrome and [ffmpeg](https://ffmpeg.org).

```bash
git clone https://github.com/vcodementor/developer-social-media-toolkit.git
cd developer-social-media-toolkit
npm install
claude --plugin-dir .
```

Then fill in [`brand/voice.md`](brand/voice.md), and set your colors and fonts in [`brand/style.css`](brand/style.css).

To have it in every folder, install it:

```bash
claude plugin marketplace add vcodementor/developer-social-media-toolkit
claude plugin install devsocial@devsocial
```

An installed plugin is a copy. To use your own brand with it, put a `brand/` folder where you work, which wins over the toolkit's.

## Use

```txt
/devsocial:create LinkedIn and X post about the index that fixed our slow query
/devsocial:create Instagram carousel from https://example.com/my-article
/devsocial:create DEV and Medium blog from ./notes.md
/devsocial:create TikTok reel explaining JWT in 30 seconds
```

1. It reads your idea, link or file, and asks for facts it's missing.
2. It writes the words. **You approve them.**
3. It makes the images and videos, and checks them against the platform's limits.
4. You get `output/<date>-<topic>/<platform>/`, with what to upload and paste where.

## Skills

Each one also works alone, such as `/devsocial:make-image`, or when you ask in plain words.

| Skill | Makes |
|---|---|
| `write-post` | Posts, threads, captions and short written stories |
| `write-blog` | Articles and tutorials in Markdown |
| `write-script` | Timed scripts for reels, videos and animations |
| `make-image` | Images, carousels, story slides, covers and thumbnails |
| `make-video` | Animations, reels and videos, with your recorded voice if you have one |

## Platforms

LinkedIn, X, Instagram, Facebook, Threads, Bluesky, Mastodon, TikTok, YouTube, Pinterest, Reddit, Hacker News, DEV, Medium and Hashnode are in [`platforms.json`](platforms.json), with their limits and sizes. For any other platform you name, Claude looks up its official limits and shows you the source.

Platforms change their limits often, and some depend on your account. If one rejects a file, correct its number in `platforms.json`.

## MCP servers and keys

None are required. To start from a private document, such as a Notion page, connect that service to Claude Code, or paste the text.

## Limits

- It doesn't post, schedule or upload.
- It draws videos from text, code, diagrams and still images. It doesn't edit recorded footage or generate a voice.

## Develop

`npm test` checks the limits code and renders a sample carousel and video.

## License

MIT. See [`LICENSE`](LICENSE).
