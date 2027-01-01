# Guided Create Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/create` asks, grills and waits for approval; `/auto` asks once; `/auto ... no questions` asks nothing new.

**Architecture:** Markdown instructions only. New steps live in `commands/create.md`, `commands/auto.md` holds only what differs, and each skill also works alone.

**Tech Stack:** Claude Code plugin (Markdown), Node test runner (`npm test`).

**Spec:** `docs/superpowers/specs/2027-01-01-guided-create-flow-design.md`

## Global Constraints

- Nothing posts, publishes, schedules or uploads.
- No new command, and no new dependency except `gsap`.
- Anything with a `cost` needs the user's yes first.
- Other plugins' skills are named only with "if it's available".
- Platform numbers stay in `platforms.json`; folder layout stays in `folders.md`.
- No personal brand in the repo.

These are instruction files, so there is no new unit test. Each task ends with `npm test` (expected: all pass) and a read of the diff.

## Review Focus

- A saved brand with no story: ask once; never invent one; `no questions` skips it.
- A topic with little proof: fewer than 10 ideas, never padded.
- A specific idea, link or file: no top 10, and grilling only if vague or asked.
- `/auto` with no brand yet: brand questions still come first, then the one message.
- Audio or slides on a platform that can't take them: say so and suggest the closest type.

---

### Task 1: Top 10 ideas and brand story

**Files:** Modify `skills/find-trends/SKILL.md`, `skills/make-brand/SKILL.md`, `templates/brand/voice.md`

**Produces:** a `- **Story:**` line in `voice.md`; `find-trends` returns up to 10 ideas.

- [ ] `find-trends`: "Up to 5 ideas" becomes "Up to 10 ideas". Add that fewer is right when proof is thin. In "Brainstorm", "about ten angles" becomes "about twenty angles".
- [ ] `voice.md` template: add `- **Story:**` after `- **Topics I know first-hand:**`.
- [ ] `make-brand` "Ask": add question 7, **Story:** why they do this and what they want to be known for. Under "Write": never invent it. Under "Check", **READY**: if the chosen `voice.md` has no filled `Story:` line, ask for it in the same message, once, and save it after their answer; "skip" is fine.
- [ ] Run `npm test`, then commit: `feat: ask for a brand story and show up to 10 ideas`

### Task 2: Audio and slides

**Files:** Modify `skills/make-voice/SKILL.md`, `skills/make-image/SKILL.md`

**Produces:** types `audio` (`<platform>/audio/audio.mp3`) and `slides` (`<platform>/slides/` PNGs plus `slides.pdf`).

- [ ] `make-voice`: description also covers audio-only files. Add "Audio only": same voice choice (no "No voice"), convert with `ffmpeg -i VOICE audio.mp3`, save as above, captions optional.
- [ ] `make-image`: description also covers slide decks. "Plan the slides" gets a **Slide deck** bullet: title slide, one point per slide, takeaway last. "Render" gets `--size 1920x1080 --pdf OUT_FOLDER/slides.pdf`, unless the platform's entry gives a document size.
- [ ] Run `npm test`, then commit: `feat: add audio-only files and slide decks`

### Task 3: The two commands

**Files:** Modify `commands/create.md`, `commands/auto.md`

**Consumes:** Tasks 1 and 2.

- [ ] `create.md` front matter and Input: add `audio|slides` to the types. Ask for a missing topic, platform or type in one message (type: offer the current defaults as the suggestion).
- [ ] Step 1: show up to 10 ideas. After the pick, grill: use `grilling` if it's available, otherwise ask in one message, until the point, reader, angle and proof are clear.
- [ ] Step 4: before the plan, ask one question about 3D, animation and creative style (skip parts that don't fit the type). Table: add **Audio** → `write-script`, **Slide deck** → `make-image` "Plan the slides". Before showing the words, run a marketing check (`copy-editing` or `social`) and an SEO check for blogs and YouTube (`seo-content`), if available, then `check-writing`.
- [ ] Steps 5 and 6: add audio → `make-voice`, slides → `make-image`. `check.mjs` runs only where the platform has a matching entry; say what wasn't checked.
- [ ] `auto.md` argument-hint and rules: default mode sends **one** message with the brand choice, the brand story if missing, up to 10 ideas (only for a bare topic), and the 3D, animation and style question, then never stops again and never grills. If the input says `no questions`, choose the idea, 3D, animation and style itself (current behaviour). Add one line that "Before you start" applies to `/auto` too. "Still stop for" stays.
- [ ] Run `npm test`, then commit: `feat: guide /create and ask once in /auto`

### Task 4: GSAP in videos and 3D scenes

**Files:** Modify `package.json`, `package-lock.json`, `scripts/render.mjs`, `skills/make-video/SKILL.md`, `skills/make-3d/SKILL.md`, `tests/toolkit.test.mjs`

**Produces:** pages load GSAP with `<script src="https://toolkit.local/gsap/gsap.min.js"></script>`.

GSAP runs on its own clock, which the renderer does not record. A page must build `gsap.timeline({ paused: true })` and call `timeline.seek(ms / 1000)` in `window.renderAt(ms)`.

- [ ] Write a failing test beside the existing sample renders: a 1-second page with a paused timeline that moves a box; assert the render succeeds and the first and last frames differ. Run `npm test`, expect FAIL.
- [ ] `npm install gsap@^3.15.1`.
- [ ] `render.mjs`: serve `https://toolkit.local/gsap/**` from `node_modules/gsap/dist`, the same way as the three.js route.
- [ ] `make-video` step 2 and `make-3d` "three.js": allow CSS `@keyframes` or a paused GSAP timeline, with the script tag and the `seek` rule above. No `gsap.to` outside that timeline.
- [ ] Run `npm test`, expect PASS, then commit: `feat: support GSAP timelines in videos and 3D scenes`

### Task 5: Docs

**Files:** Modify `README.md`, `commands/setup.md`

- [ ] README: intro lists audio and slides; "Use" steps mention the top 10, grilling and the style question; "Fully automatic" describes asking once and `no questions`; skills table updated for `make-brand`, `make-image`, `make-voice`.
- [ ] `setup.md` table: `auto` "The whole job, asking once at the start"; `create` drops "Say grill me"; `make-image` adds slide decks; `make-voice` adds audio files; the Programs row for `playwright-core` and `three` adds `gsap`. README says `gsap` and `three` come with `npm install`.
- [ ] `grep -rn "without approvals\|grill me\|Up to 5" README.md commands skills .github` and fix stale lines.
- [ ] Run `npm test`, then commit: `docs: describe the guided create flow`
