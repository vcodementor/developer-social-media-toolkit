---
name: write-ad
description: Write paid ads for a named platform, such as Google, YouTube, Facebook, Instagram, LinkedIn, X, TikTok, Reddit or Pinterest, with several versions to test, within the platform's ad limits, plus a campaign setup sheet. Use when the user wants an ad, ad copy, headlines or a campaign. For posts that aren't paid, use write-post.
---

# Write an ad

Write ads that the user enters in the platform's ads manager. Never open an ad account, publish, or spend money.

Read the platform's ad entries in `${CLAUDE_PLUGIN_ROOT}/platforms.json`: the ones that start with `ad-`, `search-` or `display-`. Their `maxChars` is what shows without being cut off, which can be shorter than what the platform accepts. Follow each `note`. If the platform has no ad entries, look up its official ad specs and show the links, or say that it doesn't sell ads.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make, with the voice in the `Voice:` file that `brand.mjs` prints.

## Ask once

Ask for what's missing, in one message:

- **Offer:** what is advertised, and the page people land on. Read that page.
- **Goal:** visits, sign-ups, sales, installs or views.
- **Audience:** who it's for, and the countries and languages.
- **Budget:** per day or in total, and for how long. Never choose an amount for the user.
- **Proof:** numbers, reviews or results they can back up.

## Write

1. Choose 3 different angles, such as the problem, the result and the proof. Each one is a different reason to click, not the same line in other words.
2. Write one full ad for each angle, with every text the format needs. Say one thing per ad, and name the next step.
3. Match the landing page: the same offer, price and words. If the page doesn't say it, the ad can't.
4. **Google Search:** write headlines and descriptions that make sense in any order, since Google mixes them. Group the keywords by what the person wants, and list words to exclude.
5. **Image or video ads:** write the words on the image, or the script, with the hook in the first 2 seconds. `make-image`, `write-script` and `make-video` build them.

If they're available, use `ad-creative` for more angles and `ads` for campaign structure. The rules here win over theirs.

## Keep out

- Claims, discounts, deadlines, reviews or results the user didn't give you
- Words that say you know something personal about the reader, such as their health, money, religion or age
- Another company's name or logo, unless the user confirms they may use it
- Clickbait, and "guaranteed" results

Ads for jobs, housing, credit, health, politics, gambling or alcohol have extra rules, and some need approval first. Say so, and link to the platform's official policy. If a real-looking person or scene is AI-made, tell the user to check the platform's disclosure rule.

## Campaign setup sheet

Write one for each platform, in the order its ads manager asks: goal, audience, countries, budget and dates from the user, placements, each ad with its files and texts, the button, and the landing page link with UTM tags. Then add what to measure, and when there's enough data to compare the versions. Mark what the user must decide, and don't promise results.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Once approved, save in `<platform>/ad/` one text file for each entry and version, such as `ad-text-a.txt`. An entry with `maxLines` takes one text per line, such as `search-headline.txt`. The setup sheet goes in `source/campaign-<platform>.md`.

## Return

Each ad in its own code block, labelled with its platform, angle and entry. Check every file with `scripts/check.mjs PLATFORM ENTRY FILE`, and never count by eye.
