# Repo rules

This repo is a Claude Code plugin called `dev-social-toolkit`. It creates content, and the user posts it.

- **Agents:** `agents/` holds one role each. An agent only says which skills it uses. `create.md` is the orchestrator and the only one that talks with the user. When you add an agent, add it to the table there and to `README.md` and `commands/setup.md`.
- **Never post.** Nothing here publishes, schedules or uploads, and nothing needs a posting key. Ask before changing that.
- **Names:** a skill is `<verb>-<object>`, with `find` for research, `write` for words, `make` for rendered files and `check` for reviews. Its `name:` equals its folder's name. In Claude-facing text, write it as `dev-social-toolkit:<name>`; in Copilot-facing text, use its skill name.
- **`commands/create.md`** only calls skills in order and asks for approvals. The work belongs in the skills, and each skill also works alone.
- **`commands/auto.md`** runs `create.md`, asking once at the start, or only about the brand with `no questions`. It holds only what differs, so change the steps in `create.md`.
- **`commands/reel.md`** runs `create.md` for reels and videos, and holds only what differs.
- **`commands/ads.md`** runs `create.md` for paid ads, and holds only what differs. It never publishes an ad, signs in to an ad account or spends money.
- **Platform facts** live only in `platforms.json`. Skills read them from there and never repeat the numbers.
- **Where files are saved** is described only in `folders.md`. A skill that saves files points there and says only which of its folders it uses.
- **Look and voice** come from the files that `scripts/brand.mjs` prints: the one chosen for the working folder, then the project's, then the user's in `~/.dev-social-toolkit/brand/`, then the blank starter in `templates/brand/`. This repo holds no brand: never add anyone's name, logo or colors to it. `make-brand` writes the user's, and every skill that makes content checks `scripts/brand.mjs` first.
- **Paths:** write repo files as `${CLAUDE_PLUGIN_ROOT}/...`, since the working folder can be any folder.
- **Other plugins and services** are listed in `tools.json`, each with what happens without it. They are optional, so never add them to `dependencies` in `plugin.json`: one missing plugin would stop this one from loading. A skill names another plugin's skill only with "if it's available", and never copies its text.
- **Money:** anything that uses credits needs the user's yes first, and a `cost` in `tools.json`.
- **Documents:** say "a connected tool that can open it", and never name an MCP server.
- After changing a script, a template, `tools.json` or `platforms.json`, run `npm test`.
- When you add or rename a skill or a platform, update `README.md`. For a skill or a tool, also update the lists in `commands/setup.md`.

## Command steps

A short map only. `create.md` and `auto.md` are the source, so update this table when their steps change.

| Step | `/create` | `/auto` |
|---|---|---|
| Before you start | Brand, brand story and chat language. Asks for a missing topic, platform, type or content language | One message: content language, brand, brand story, chat language, idea, and 3D, animation and style. With `no questions`, only the brand |
| 1. Find the idea | Up to 10 ideas, I pick one, then grilling | Uses the idea I picked, or picks one. No grilling |
| 2. Understand the source | Reads it. Uses only proven facts | Same. Leaves out what is missing |
| 3. Look up each platform | Reads `platforms.json` | Same. Picks one or two if I named none |
| 4. Plan and write | Asks about 3D, animation and style. Marketing, SEO and writing checks. Waits for my approval | Same checks, no approval |
| 5. Build | Images, slide decks, video with sound, audio, 3D and text. Preview frames before the final video | Same, no preview |
| 6. Check | Platform limits, and a look at every image and video | Same |
| 7. Auto fix | Fixes what step 6 found, up to three rounds. Shows changes to approved words | Same, and lists what it fixed |
| 8. Hand over | Files and what to post where | Also lists every choice it made |

## Chat language

- Always reply to the user in proper, simple English, unless they chose another chat language in their brand: full sentences, correct grammar and everyday words. Keep replies short and direct.
- This applies even when the user writes in another language or with typos, and even when a plugin asks for a clipped style such as "caveman".
- Work out what the user means from the context. If a message could mean two different things, ask one short question.
- This is only about chat. Content follows the brand's `voice.md` and the language the user asks for.
