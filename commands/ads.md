---
description: Create paid ads for every platform I name, with the texts, images, videos and a campaign setup sheet. I publish them and set the budget myself
argument-hint: "<platforms, or all> <product, offer or landing page> [goal] [budget]"
disable-model-invocation: true
---

Create paid ads from this input: $ARGUMENTS

Read `${CLAUDE_PLUGIN_ROOT}/commands/create.md` and follow its "Your team" part and its steps, using the input above. Where that file or a skill writes `CLAUDE_PLUGIN_ROOT` as a variable, it means `${CLAUDE_PLUGIN_ROOT}`. These rules replace its own where they differ:

- **Platforms:** "Meta" means Facebook and Instagram. "All" means every platform in `platforms.json` with entries that start with `ad-`, `search-` or `display-`. If I named none, suggest the two or three that suit the offer and audience, and ask.
- **Step 1, the idea:** skip it, unless I ask for trends. What I'm selling is the source.
- **Step 3, the limits:** use only the entries that start with `ad-`, `search-` or `display-`.
- **Step 4, the words:** use `dev-social-toolkit:write-ad` for all of them, and ask its questions once. Show me the ads and the setup sheets together for approval.
- **Step 5, the files:** use `dev-social-toolkit:make-image` and `dev-social-toolkit:make-video` at the sizes in those entries, with one visual for each angle. Save everything in `<platform>/ad/`. Google Search needs no image.
- **Step 6, the check:** use the entry's name as KIND, such as `ad-image` or `search-headline`.
- **Step 8, the hand-over:** walk me through each platform's setup sheet, and remind me to look at the ad preview and the budget before I publish.

Never sign in to an ad account, publish, change a live campaign, or spend money, even if a connected tool could do it.
