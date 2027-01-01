---
name: create-content
description: Create content for social media or a blog from a topic, idea, link, file or repository. Finds trends when given only a topic, prepares words for approval, then builds and checks the requested files without posting.
---

Read and follow the complete workflow in `commands/create.md`. Treat the user's request as the input in place of `$ARGUMENTS`. Resolve `${CLAUDE_PLUGIN_ROOT}` to the repository root, activate the corresponding Copilot skill by its name when the workflow calls a `dev-social-toolkit:<name>` skill, and use `show-tools` when it recommends `/dev-social-toolkit:setup`. Follow `.github/copilot-instructions.md` as well.
