# Repo rules

This repo is a Claude Code plugin called `devsocial`. It creates content, and the user posts it.

- **Never post.** Nothing here publishes, schedules or uploads, and nothing needs a posting key. Ask before changing that.
- **Names:** a skill is `<verb>-<object>`, with `write` for words and `make` for rendered files. Its `name:` equals its folder's name. In text, write it as `devsocial:<name>`.
- **`commands/create.md`** only calls skills in order and asks for approvals. The work belongs in the skills, and each skill also works alone.
- **Platform facts** live only in `platforms.json`. Skills read them from there and never repeat the numbers.
- **Look and voice** live only in `brand/`.
- **Paths:** write repo files as `${CLAUDE_PLUGIN_ROOT}/...`, since the working folder can be any folder.
- **Documents:** say "a connected tool that can open it", and never name an MCP server.
- After changing a script, a template or `platforms.json`, run `npm test`.
- When you add or rename a skill or a platform, update `README.md`.
