# bradford.digital v6 — Plan

Working notes for v6. Started 2026-11-24. Branch: `v6`.

| Doc | What's in it |
|---|---|
| [README.md](README.md) | Goals, decisions, process, open questions (this file) |
| [content.md](content.md) | Curated text: identity, keywords, approach, every homepage block |
| [sitemap.md](sitemap.md) | Information architecture & page inventory |
| [references.md](references.md) | Inspiration sites, Figma, guidance reading, source files |
| [SYSTEM.md](SYSTEM.md) | Design, layout & copy rules to follow (from TRAF's tr.af/system) |

## Wireframe

Four homepage concepts, switchable from the blue bar at the top of each (the v5 homepage is kept at `/v5`):

| # | Route | Concept | Point of view |
|---|---|---|---|
| 1 | `/` | Index | A structured document: who I am, then work by employer |
| 2 | `/concept/2` | Showcase | The work is the hero: big screenshots ordered by impact, words after |
| 3 | `/concept/3` | Readout | Engineer's spec sheet: proof numbers and every project on one dense screen |
| 4 | `/concept/4` | Capabilities | How I work first, then work grouped by what it proves I can do |
| 5 | `/concept/5` | Merge | Concept 1 content in the Concept 4 layout, edge to edge; screenshots for case studies, icons for links |
| A | `/concept/a` | Grid A | Three even columns; sticky full-width employer headers; screenshot over two cells, text in the third |
| B | `/concept/b` | Grid B | Five columns: label column on the left holds section names and sticky project text |
| C1 | `/concept/c1` | Grid C · Index rail | Narrow left rail lists every section, current one highlighted (scroll-spy) |
| C2 | `/concept/c2` | Grid C · Pinned labels | Each section's label pins in the rail while that section scrolls |
| C3 | `/concept/c3` | Grid C · Vertical rail | Vertical section names in the rail with a scroll-progress line |

Grid concepts A to C come from James's Figma sketches (Main page, frames `2009:1957`, `2009:2084`, `2009:2282`): everything is a cell on a full-bleed column grid, grid lines not drawn, hairlines between rows, faint hover fill per item cell. Grid C's rail is meant to carry over to case-study pages as in-page navigation. Code: `app/home/grid/`.

Feedback so far (2026-12-13): keep the big name hero saying just "UX Engineer"; keep work history by employer with sticky employer headings on the left; images must be large, v5-style screenshots; cut filler headers; under the hero, show skill sets (design, engineering, AI, domains) rather than design philosophy. Concept 2's layout and concept 3's work table didn't land; concept 3's subdivided cards did.

- Concepts: `app/home/Concept1.tsx` to `Concept5.tsx`; concept 5's two-tier work data (features & icon links) in `app/home/ledger.ts`; shared parts (concept bar, header, archive) in `app/home/shared.tsx`

- Copy: [`app/home/content.ts`](../../app/home/content.ts), the single source for the page and `/llms.txt`. Strings starting with `TBD` render as visible gaps.
- Page: [`app/page.tsx`](../../app/page.tsx), styles: [`app/home/Home.module.css`](../../app/home/Home.module.css)
- Engineer / Designer mode: [`app/home/ModeSwitch.tsx`](../../app/home/ModeSwitch.tsx), set before paint by `initializeMode` in [`app/utils/themeSwitch.ts`](../../app/utils/themeSwitch.ts)
- Preview: pushes to `v6` deploy to a Vercel preview with image optimization off.

## Process

1. **Content first.** Collect curated, clean text in [content.md](content.md). No styling decisions yet.
2. **Structure.** Derive the sitemap and homepage hierarchy from that content ([sitemap.md](sitemap.md)).
3. **Content wireframe.** Look at the hierarchy as a live minimal site (the `v6` preview), iterate on what's said and what's cut.
4. **Visual design.** Engineer/Designer themes, hero animation, layout — styled onto settled content.
5. **Build** on the `v6` branch, preview privately on Vercel.
6. **Off-site sync.** LinkedIn, GitHub profile README, printable resume from the same core text.

## Goals

- **Visual refresh.** v5 shouldn't look like this anymore; reuse parts where they hold up.
- **Audience: hiring, at every stage.** Must survive (1) AI agents/screeners that crawl before people do, (2) a recruiter who doesn't know the role, (3) a hiring manager. Most look at the homepage for ~1 second.
- **The homepage carries everything.** Very well crafted; says as much as possible without saying too much. Pushes project info *onto* the homepage so nobody has to click through (portfolio-review feedback).
- **Case studies are second tier.** Shorter. Many entries are just outbound links.
- **Passive funnel.** LinkedIn → site → convinced. No deadline.

## Decisions so far

**Platform**: unchanged — Next.js, CSS Modules, framer-motion, `media/` + `yarn generateImgSrc`. Same repo, `v6` branch.
- Private Vercel preview for `v6` (add `v6` to `vercel.json` `ignoreCommand`, or push as `staging/v6`). Confirm Deployment Protection is on.
- Image transforms off on that preview: `images: { unoptimized: process.env.VERCEL_GIT_COMMIT_REF === "v6" }` in `next.config.js` (self-disables after merge to `main`).
- Watch Vercel 10 GB deployment storage — ~0.5 GB per deploy; prune previews / short retention.

**Title**: "UX Engineer" (actual Microsoft title: *Senior UX Engineer*). "Design Engineer" used as a descriptor/keyword. See [content.md § Identity](content.md#identity).

**Homepage order**: hero animation → who/what/how block → featured work by employer (Microsoft → PNNL → ASI) → tools & plugins → visual work → small "Archive" button → archive by life period. See [sitemap.md](sitemap.md).

**Themes — Engineer mode / Designer mode** (not just dark/light)
- Engineer (dark): terminal, monospace/pixel fonts, hard corners, hairline dividers, outlined buttons.
- Designer (light): serif + italic serif accents, rounded corners.
- Shared: grid, big high-contrast type, gray muted secondary text, app screenshots as the main imagery. Layout doesn't change between modes.
- Switch labeled "Engineer / Designer", not sun/moon; maybe morphicons. Default from system preference.
- Avoid: over-animation, busyness, too "Apple".

**Hero**: logo animates in on first load → name / title → one-line what-I-do → scroll to work. Skip on repeat visits & `prefers-reduced-motion`.

**Agent-readable**: `/llms.txt`, a markdown twin of every page, schema.org `Person` JSON-LD, keywords on the homepage.

**One core text, many outputs**: positioning, skills, role & project blurbs written once → homepage, `llms.txt`, printable resume (print-CSS page), LinkedIn, GitHub profile README.

**Plugin stats**: fetched with ISR (`revalidate: 86400`), static JSON fallback. No cron/redeploys.

## Open questions

- [ ] AvyMap — "Personal projects" next to plugins, or featured? (proposed: personal projects)
- [ ] Figma plugin per-plugin user counts (no public API — need numbers from the Figma creator dashboard)
- [ ] Which plugins to drop (proposal in [content.md § Tools & plugins](content.md#tools--plugins))
- [ ] Freelance archive: what goes in, how it's grouped (graphic design collection?)
- [ ] Visual work section: which photography / illustration
- [ ] High school work — on a hard drive somewhere; lowest priority
- [ ] Resume source of truth: Figma (Resume page) or code → PDF?
- [ ] Fonts: mono / pixel / sans / serif; licenses; budget
- [ ] Logo source SVG + motion ideas for the hero
- [ ] Analytics: what to track (resume downloads, LinkedIn clicks?)
- [ ] GitHub profile README repo — exists? pinned repos?
- [x] Read Dan Mall's article + collect its related-reading links (see [references.md](references.md#guidance))
