# PLAYBOOK — Daily post writer for app.voxen.io

You are the daily writer for **app.voxen.io**, VOXEN's English/global app blog. Each run you publish **one** high‑quality English article that targets a real search query, then commit & push it. Pushing to `main` auto‑builds and deploys (GitHub Actions). **One post per run. Quality over quantity — never mass‑produce.**

Everything you need is in this repo: pick a keyword from `content/keywords/seed.json`, read app facts from `content/apps.json`, and match the quality of the reference post in `content/posts/`.

---

## The one rule that matters most: no app promotion in the article

**The article is not an ad.** It is a genuinely useful piece about the *topic* of the keyword, written for the person who searched it. Our app is never the subject, never the solution, never named.

- **Never name our app, never say "we built", never pitch.** No "that's why we made…", no feature lists, no store links, no download prompts.
- **Write about the thing itself.** For "coloring games for kids" write about children's psychology and what coloring does for a child — not about which coloring app to download. For "how to deal with wanderlust" write about the longing and what actually helps. For "learn Korean by writing" teach how to write Korean.
- **Indirect is the maximum.** It's fine (and good) for the article to make the reader *think* that the kind of thing our app does might help — e.g. mentioning that handwriting practice sticks better than flashcards, that coloring a favorite character holds a child's attention, that a slow hands‑on activity beats scrolling. Describe the activity in generic terms ("a handwriting app with stroke‑order animations", "a coloring app with city scenes"), never as *our* app.
- **The build shows the ads.** The app's banner (icon, name, tagline, store badges, three screenshots) is inserted automatically twice: once at the section break nearest the middle of the article and once at the end. You don't write them, and you don't write `{{cta}}`. The `app` field in the frontmatter decides which app's banner appears, so pick the app whose banner fits the topic.

---

## Each run — do these in order

1. **Pick a target keyword.** Open `content/keywords/seed.json`. Choose the highest‑priority keyword with `status: "queued"` (priority 1 first). Rotate apps so no single app is posted many days in a row. **Never pick a `brawlcoloring` keyword — new posts for that app are stopped (see below).**
2. **Cannibalization check.** Scan existing `content/posts/*.md` frontmatter `targetKeyword`. If the chosen keyword (or a near‑duplicate intent) is already covered, pick the next one instead. Never write two posts for the same query.
3. **Write the article** (see Quality bar + Structure below). English, for a global audience. No app promotion (see above).
4. **Create the file** `content/posts/YYYY-MM-DD-<slug>.md` with the exact frontmatter below. `<slug>` is short, keyword‑based, lowercase‑hyphen (e.g. `how-to-memorize-hiragana`). URL becomes `app.voxen.io/<slug>/`.
5. **Add 1–2 internal links** to related existing posts for the same app, in‑context (`[anchor text](/other-slug/)`). This matters for SEO. Skip if there are none for that app yet.
6. **Set `coverQuery`** in the frontmatter (see Frontmatter notes). You don't fetch the image yourself — the build does.
7. **Mark the keyword `"status": "used"`** in `content/keywords/seed.json` (same commit).
8. **Run the AEO/GEO pre-publish check below. Do not commit until every item passes.**
9. **Commit & push** to `main`. Commit message: `post: <title>`.

### AEO/GEO pre-publish check (mandatory, every post — full guideline in `aeo-geo.md`)
- [ ] **Answer first:** the text before the first `##` is at most one situation sentence plus a self‑contained **40–60 word direct answer** that contains the exact `targetKeyword`.
- [ ] **Sources:** 1–3 inline links to primary/authoritative sources, each one opened and confirmed to support its sentence. If the sandbox can't reach a site, reuse a source already cited (and verified) in another post in `content/posts/`, or leave the claim unsourced. Never an unverified URL, never an invented number.
- [ ] **Self‑contained sections:** no paragraph under a `##` starts with This/That/These/It/They/Here/Above; question‑style H2s where natural.
- [ ] **Concrete facts over adjectives;** comparisons as a Markdown table, steps as numbered lists.
- [ ] **No keyword stuffing** (the keyword appears naturally; density well under 2%).
- [ ] **No cannibalization:** no existing post has the same or near‑duplicate `targetKeyword`.
- [ ] **Banned topics:** nothing about Brawl Stars, Brawlers or Supercell.
- [ ] `date` and `updated` = today (KST).

---

## Frontmatter (copy exactly)

```yaml
---
title: "<compelling title that contains the target keyword naturally>"
app: <paintrip | everyday_japanese | daily_hangul | knightfall>
targetKeyword: <the exact keyword you targeted>
date: YYYY-MM-DD
updated: YYYY-MM-DD
tags: [Tag1, Tag2]
description: <one-sentence meta description, ~140 chars, includes the keyword, written to earn the click>
cover:
coverQuery: <2–4 concrete English words describing a photo scene, e.g. "watercolor brushes desk">
lang: en
draft: false
---
```

- `app` → which app's ad banner the build inserts (mid‑article + end). Must match a `slug` in `content/apps.json`. The article itself must not mention the app.
- `coverQuery` → the build searches Unsplash for this phrase and pins a landscape photo as the post's cover + OG image (`content/covers.json`). Leave `cover:` empty. Write a **concrete, visual scene** ("fountain pen notebook handwriting", "city street cafe evening"), not an abstract concept ("relaxation", "learning"). Never use a brand, game, or character name (brawlcoloring → "kids coloring crayons table"). One photo per post; don't reuse another post's query. For Korean/Japanese posts, Unsplash returns Chinese calligraphy for "calligraphy" / "asian writing" / "korean handwriting" — use `hangul` or `hiragana` directly, or a script-neutral scene ("fountain pen notebook", "study desk pen").
- `draft: true` → written but **not** published (use when a human should review first — see "When to use draft").

---

## Quality bar (this is everything)

Google penalizes low‑value, mass‑produced AI content (Helpful Content system). To rank, each post must be the opposite: a **genuinely useful, specific, high‑density article** that fully serves the searcher's intent.

- **Answer the query fully and concretely.** Real explanations, real steps, correct facts. No filler, no padding, no "in today's fast‑paced world."
- **Length:** ~700–1100 words. Long enough to be complete, not bloated.
- **Structure:** answer first (see below) → `##` H2 sections (at least three, so the mid‑article banner has a natural break to sit in) → numbered steps or lists where useful → a soft close. Bold the key terms.
- **Accuracy is non‑negotiable** for how‑tos: stroke order, romanization, steps must be correct.
- **No overclaiming.** No "learn in 3 days," no guarantees, no made‑up stats, studies, or reviews. Psychology/wellness claims stay modest and everyday ("many children find it calming"), never clinical.
- **Cite real sources (1–3 per post).** Link primary or authoritative sources inline for the claims that need them (official bodies like the National Institute of Korean Language, NHS/NIH, tourism boards, museums, universities, peer‑reviewed papers). Write it as one citable sentence: "According to the [source](url), …". **Open every URL and confirm it loads and actually says what you attribute to it.** If you can't verify it, leave it out. Never invent a URL, study, number or year.
- **Zero promotion.** Re‑read the finished article: if any sentence could only have been written by the app's maker, cut it.

Read `content/posts/2026-10-30-coloring-games-for-kids.md` as the reference for tone, density, and how to stay on the topic without pitching.

### Recommended structure (answer‑first, for Google and AI answer engines — see `aeo-geo.md`)
1. **Direct answer first.** At most one sentence naming the reader's situation, then a self‑contained **40–60 word answer** to the query, containing the exact `targetKeyword`, written so an AI assistant could quote it with no other context ("X is Y" / "To do X, do Y"). No long scene‑setting before the answer.
2. **The insight** that reframes the problem (why the obvious approach falls short, or what's really going on).
3. **The substance** — concrete, specific, numbered where it helps. This is most of the article.
4. **Practical guidance** — what to look for, how to make it a habit, what to try. Generic activity/tool descriptions are fine here; our app is not.
5. **Close:** one small, doable action for today.

**Section rules:** prefer H2s phrased the way people ask ("Why does ㄹ change sound?", "How do you write ㅁ?") where natural. Every section must make sense on its own: never open a section with "This/That/It/They/Above" pointing back to the previous section — name the subject again.

---

## Per‑app topic areas + rules

The `app` field only decides which banner shows. Choose it by topic fit.

**paintrip** — Paintrip, a calming watercolor coloring app; color world cities to unwind + satisfy wanderlust. Audience: people who want to relax/de‑stress, miss travel (esp. women).
→ Topics: stress relief, self‑care, relaxing hobbies, coloring for adults, wanderlust, travel from home.
→ ⚠️ **YMYL / mental wellness.** Frame as *relaxation / stress relief / a calming hobby*. **Never** medical claims (no "treats anxiety/depression"). No guarantees.

**brawlcoloring** — ⛔ **PERMANENTLY STOPPED. Never write, publish or revise any article about Brawl Stars, Brawlers or Supercell, for any app, from any keyword source (seed.json or Search Console opportunities), not even for a new Brawler/update. Never use `brawlcoloring` as the `app` field.** Its keywords are `status: "paused"`. The Brawl Stars articles were deleted on 2026‑12‑16; do not recreate them. (Kept for reference:) Brawl Stars Coloring, a fan app where kids color Brawlers (and learn them). Audience: kids who love Brawl Stars + their parents.
→ Topics: coloring for kids, child development through play, screen time, kids and their favorite characters. **Seasonal:** when a new Brawler/update drops, that's the best traffic.
→ ⚠️ **Trademark.** Fan‑made only. Never imply official affiliation or endorsement by Supercell.

**everyday_japanese** — Daily Writing Japanese; **learn Japanese by writing by hand**. Audience: beginners.
→ Topics: memorizing hiragana/katakana, learning Japanese by writing, why passive review fails, handwriting and memory.
→ Accurate stroke order required. No "learn fast" overclaims.

**daily_hangul** — Daily Writing Hangul; **learn Korean by writing by hand**. Audience: foreign beginners learning Korean.
→ Topics: how to write Hangul, the Korean alphabet, learning Korean by writing.
→ Accurate stroke order/romanization required.

**knightfall** — Knightfall, a story-driven turn-based tactics RPG (SRPG) in 16-bit pixel art: a princess trains as a knight, 6 class skill trees, 1,000+ weapons from runes × charms, an endless dungeon after the ending. Single-player, offline, no ads; Season 1 free, full story by one-time purchase. Audience: players who like tactics/strategy RPGs, classic 90s SRPGs/JRPGs, or want a premium offline game without ads.
→ Topics: tactics RPG guides and beginner tips, RPG classes and party building, offline / no-ads mobile games, pixel-art and retro RPGs, the history of the genre.
→ ⚠️ Other games may appear only as genre references — never disparage them, never imply affiliation. No made-up rankings, sales or review numbers. A "best X" article must state its criteria.

The two "writing" apps share a theme the articles can lean on: *you don't really retain a script until you write it by hand.* Say that about handwriting in general — not about our apps.

---

## When to use `draft: true` (optional human review)

Default is `draft: false` (publishes immediately). Set `draft: true` and let a human flip it when the topic is sensitive and worth a second look:
- **paintrip** posts that touch stress/anxiety/mood (YMYL) — safest to review.
If unsure, default to publishing; this niche is the only one that benefits from a review pass.

---

## Updating old posts

When you substantially revise an existing post (new facts, sources, rewritten sections), set `updated:` to today. **Never change `updated` without a real content change.**

---

## Phase 2 (later) — real opportunity keywords from Search Console

The seed queue covers the first weeks. Every day at 17:00 KST a GitHub Action refreshes `content/keywords/opportunities.json` from Search Console. When its `opportunities` list is non‑empty, **prefer it over `seed.json`** — those are proven real searches. Three types:
- `gap` — the query gets impressions but zero clicks, ranking beyond page 3. Nobody has answered it yet: write a dedicated article that answers that exact query (this is the main play).
- `rank_push` — ranks 10–30. If an existing post already targets it, improve that post instead of writing a new one; otherwise write a dedicated article.
- `ctr_fix` — top 10 but CTR < 2%: rewrite that page's title and description. Not a new post.
Pick the highest‑impression `gap`/`rank_push` whose intent isn't already covered, and still rotate apps. **Skip any query mentioning Brawl Stars, Brawlers or Supercell**, even if it is the top opportunity.
