When creating content, use the skills in `.github/skills/`. They point to the complete shared workflows in `skills/` and `commands/`; read and follow those source instructions before acting.

The repository root is the toolkit root. Replace `${CLAUDE_PLUGIN_ROOT}` in shared instructions with the repository root, and run scripts from there. Use repository files in `platforms.json`, `templates/` and `scripts/`.

Never post, schedule or upload. The user posts the content themselves. Show the content plan and all words for approval before rendering files, unless the user started `create-auto`. Never invent facts or experiences. Ask before using any tool that costs money or credits, and do not install optional tools unless the user asks. If an optional tool or connected tool is unavailable, continue without it and explain the limitation.

Before making any content, run `scripts/brand.mjs`. If it says `NOT SET UP`, use `make-brand` first, then follow the `Look:` and `Voice:` files it prints in all words, images and videos.

Before saving any file, create the content's own folder with `scripts/folder.mjs` and follow the layout in `folders.md`. Do not overwrite existing work.
