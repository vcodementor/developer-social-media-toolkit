---
name: create-auto
description: Make finished content from a topic, idea, link or file in one go, asking once at the start. Picks and uses every skill and tool the job needs, and never posts.
argument-hint: "<topic, idea, link or file> [platforms] [type]"
disable-model-invocation: true
---

Read and follow the complete workflow in `commands/auto.md`. Treat the user's request as the input in place of `$ARGUMENTS`. Resolve `${CLAUDE_PLUGIN_ROOT}` to the repository root, activate the corresponding Copilot skill by its name when the workflow calls a `dev-social-toolkit:<name>` skill, and use `show-tools` when it recommends `/dev-social-toolkit:setup`. Follow `.github/copilot-instructions.md` as well, except that this skill asks only once and doesn't wait for approval of the plan and words.
