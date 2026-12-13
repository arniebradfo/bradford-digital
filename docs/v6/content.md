# v6 Content

Curated text only — no styling. Everything here is a **draft for iteration**. ✏️ = needs James's input.

---

## Identity

### Title: UX Engineer vs. Design Engineer

**Proposal: lead with the real title, carry "Design Engineer" as a descriptor.**

- **Headline title:** `Senior UX Engineer` — the actual Microsoft title (since Sep 2026). Recruiters and background checks match titles literally; a portfolio title that differs from LinkedIn/resume reads as inflation.
- **Descriptor:** "design engineer" appears in the one-liner, the skills block, `llms.txt`, and JSON-LD `knowsAbout` — so it's still indexed and searched for.
- **The site itself makes the argument.** The Engineer / Designer mode switch *is* the "design engineer" pitch without having to claim the title.
- LinkedIn headline can carry both: `Senior UX Engineer at Microsoft · Design Engineering · Design Systems · AI Prototyping`

Alternatives considered:
- "UX Engineer / Design Engineer" (slash title) — honest but cluttered in a 1-second read.
- "Design Engineer" headline with "Senior UX Engineer at Microsoft" underneath — better title, but mismatches LinkedIn and resume.

### Positioning one-liner (options)

The through-line from all the source material: **design systems + prototyping, now as the guidance AI uses to build.** Replica and the CoreAI Design System are both exactly that.

1. "Senior UX Engineer at Microsoft. I build design systems and the AI prototyping tools that use them."
2. "Design engineer at Microsoft, building the tools that let teams prototype with AI — guided by their design system."
3. "I design and build software. Currently: AI prototyping and design systems at Microsoft."

✏️ Pick one, or mix.

---

## Keywords

Split into **what I do** (functional skills) and **where I've done it** (domains). AI sits in both: AI as a *tool* (how I work) and AI as a *domain* (what I build for).

### Functional skills — what I do

| Group | Keywords |
|---|---|
| Design engineering | UX engineering, design–dev bridge, design-to-code, dev handoff |
| Prototyping | Rapid prototyping, code prototypes, AI-assisted prototyping, LLM code generation, interactive prototypes |
| Design systems | Component libraries, theming, design tokens, Figma libraries, documentation, Fluent |
| Front-end | React, TypeScript, Next.js, CSS, D3.js, Mapbox GL |
| Data visualization | Interactive maps, dashboards, visual analytics |
| UX design | Interaction design, information architecture, UI design, typography, iconography |
| UX research | Interviews, usability studies, heuristic evaluation, UX audits |
| Tooling | Figma plugins, VS Code extensions, WordPress plugins, open source |
| Leadership | Team lead, mentorship, MVP scoping, cross-functional collaboration |

### Domains — where

| Domain | Evidence |
|---|---|
| AI & developer platforms | Microsoft Foundry, GitHub Replica / Copilot |
| Cybersecurity | RedEye (CISA) |
| Geospatial / GIS | Hydropower eLibrary, IrrigationViz, AvyMap, Microsoft Geospatial (2019) |
| Energy & water infrastructure | Hydropower eLibrary, IrrigationViz (DOE WPTO) |
| National security & public health | PNNL apps |
| Autonomous vehicles & robotics | Mobius (ASI) |
| Consumer products | Bestway |

✏️ Machine learning and biosurveillance appear in older resumes — keep?

---

## Approach

Drafted from the planning brain-dump + the old About statement. ✏️ Edit freely.

1. **The experience is the product.** Not the mockup, not the clean code — the experience someone has using the software. It has to be real to count.
2. **Ship early, iterate often.** Get 80% of the way there immediately, put it in front of people, and iterate fast. Don't let perfect be the enemy of good.
3. **Design by subtraction.** Put a lot out there, then take away what doesn't work. Keep only what's essential.
4. **Range multiplies.** Research, design, and engineering each make the others better. Not a jack of all trades — a multiplier.
5. ✏️ **AI makes iteration nearly free.** Turning an idea into something real used to take weeks. My job is now the judgment and the system — the design-system guidance that lets AI build the right thing, and the taste to know what to cut.

Short form (for the homepage): **Real over perfect · Ship, then iterate · Design by subtraction**

### Old About (for reference)

> I build software for people. My final product is not a mockup or clean code, but the experience a person has using our software. I will do anything within my ability to get there: research, design, development, or product leadership. I believe a multi-disciplinary skillset does not make one a "jack of all trades," but has multiplier effect, with each domain providing insight into the others.

---

## Homepage

Order and draft text, block by block. Labels in `[brackets]` are eyebrows.

### 1. Hero

- Logo (animates in)
- **James Bradford**
- **Senior UX Engineer** · Microsoft
- One-liner (from [Positioning](#positioning-one-liner-options))
- Links: LinkedIn · GitHub · Figma · Resume

### 2. Who / what / how

Compact — three short columns or rows, keyword-dense but readable.

- **[What I do]** Design systems · Rapid & AI prototyping · Data visualization · Front-end (React, TypeScript) · UX research
- **[Where]** AI platforms · Cybersecurity · Geospatial · Energy infrastructure · Autonomous vehicles
- **[How]** Real over perfect · Ship, then iterate · Design by subtraction
- **[Experience]** 10+ years · Microsoft · PNNL · Autonomous Solutions

### 3. Featured work (by employer)

Each project block: eyebrow (org / client), name, one line, 2–4 spec bullets, link(s), stat if impressive.

#### Microsoft · 2025–present

**Replica** `[GitHub · open source]`
An open-source tool that turns ideas into interactive prototypes using AI, guided by your team's design system.
- ✓ MIT-licensed, GitHub Copilot integration
- ✓ ★ 578 on GitHub (2026-12-13)
- ✏️ My role: ___
- → github.com/github/replica · intro video
- Status: staged; publish when ready ✏️ (repo is already public — ready now?)

**CoreAI Design System** `[Microsoft Foundry]`
The design system behind Microsoft Foundry (ai.azure.com) and other Azure AI products, built on Fluent.
- ✓ Used across ai.azure.com and other Azure sites
- ✏️ My role / scale (components, teams, users): ___
- → microsoft.github.io/coreai-design-system

#### PNNL · 2019–2025

**RedEye** `[CISA · Cybersecurity]`
Visualizes red-team cyber operations so analysts can replay and report on an engagement.
- ✓ Open source for CISA · ★ 2.8k on GitHub
- → github.com/cisagov/RedEye · case study

**Blueprint Styler + Figma Library** `[Design system]`
Theming for Palantir's Blueprint React library, with a matching Figma component library.
- ✓ ★ 36 · used across 20+ PNNL apps ✏️ verify
- → pnnl.github.io/blueprint-styler · figma.com/@pnnl

**Hydropower eLibrary** `[DOE WPTO · Energy]`
A searchable library of FERC-licensed hydropower projects.
- → hydropowerelibrary.pnnl.gov · case study

**IrrigationViz** `[DOE WPTO · Water · GIS]`
Visualize and compare upgrades to an irrigation district.
- → irrigationviz.pnnl.gov · case study

Summary line: "20+ React apps for federal agencies, 4 as team lead."

#### Autonomous Solutions (ASI) · 2015–2018

**Mobius** `[Autonomous vehicles]` — one primary post, links out to sub-posts
Command software for fleets of autonomous vehicles in mining, agriculture, and automotive testing. Led a small UX team; UX audit → formal design system.
- Sub-posts: Command, MapBuilder, PathBuilder, Reporting, Design System, Icon System, UX Audit, ASI Branding, ASI Website

### 4. Tools & plugins

See [Tools & plugins](#tools--plugins) below.

### 5. Visual work

✏️ Photography (travel, Bestway product shoots), illustration, scientific illustration. Image-led, almost no text.

### 6. Archive button

Small, quiet: `Archive ↓` or `More work →`.

---

## Tools & plugins

Live numbers as of 2026-12-13.

| Plugin | Platform | Stat | Proposal |
|---|---|---|---|
| HTML Editor Syntax Highlighter | WordPress | **60k active installs**, ★ 4.4 (111 ratings), updated 2026-12-10 | **Keep — headline** |
| Themer Lab: Live Theme Builder | VS Code | 14 installs / 76 downloads | **Keep — new**; show features, hide numbers until they grow |
| Style Quick Actions | Figma | ✏️ (no public API) | Keep if top Figma plugin |
| Auto Constraints | Figma | ✏️ | Keep if top Figma plugin |
| Repeat As List | Figma | ✏️ | Merge into a "Figma plugins" group |
| Select Random Layers | Figma | ✏️ | Merge into a "Figma plugins" group, or drop |
| Repeat Grid Text Editor | Adobe XD | ★ 0 | **Drop** to archive — XD is in maintenance mode |

Combined stat for the section header: **"65k+ people use my plugins"** (60k WordPress + ~5k Figma per resume ✏️ verify).

Draft blocks:

- **HTML Editor Syntax Highlighter** `[WordPress]` — "WP admin's missing IDE." Syntax highlighting for the WordPress post editor. → wordpress.org
- **Themer Lab** `[VS Code]` — "Create a custom theme from a few colors. Preview UI and syntax highlighting live, then apply or export." → Marketplace
- **Figma plugins** `[Figma]` — Style Quick Actions · Auto Constraints · Repeat As List · Select Random Layers. "Small utilities for faster design-system work." → figma.com/@arniebradfo

✏️ AvyMap: put it here as "Personal projects" (prototype app: avalanche danger on a map)?

---

## Archive

By period of life, newest first. One primary post per period; sub-posts where needed.

1. **Bestway** (2013–2015) — one primary post with a large image carousel (product design, packaging, branding, 500+ product photos). Sub-posts: packaging rebrand, promotional materials, Pavillo camping gear, stand-up paddleboards.
2. **College** (UGA BFA, 2009–2013) — Willoughby & Crane, Perfect Cloud, Nancy's Bistro, Caffeine Machine, Earth Week, illustration, UGA cycling uniforms, Blue Heron Brewery. ✏️ consolidate into fewer posts?
3. **Freelance** (2010–2015) — very bottom. A graphic design collection: Solo Stove, Fox Outfitters, Covey Rise, Lumitronics, scientific illustration, autonomous cleaning app, e-Flame, Athens Skateboards. ✏️ discuss grouping
5. **Side projects** (current tag) — travel photography and Spirit Animal vector art → move to [Visual work](#5-visual-work); WordPress plugin post → [Tools & plugins](#tools--plugins); AvyMap → ✏️
4. **High school** — later; files on a hard drive.

---

## Off-site text

### LinkedIn

- ⚠️ The **Summary is out of date** — still says "currently at PNNL." Rewrite from the shared core text above.
- Headline: see [Title](#title-ux-engineer-vs-design-engineer).
- Experience entries: rewrite to match the keyword split (functional + domain). Microsoft entries currently one line each — expand with Replica + CoreAI DS.
- ✏️ Old jobs (bus operator, camp counselor, sales clerk) — keep or remove?

### GitHub profile README

✏️ Short: one-liner, 3–5 pinned projects with stats, links. Can show the same live plugin stats.

### Resume

One page, printable. Same core text. Needs: Microsoft roles added, PNNL title fixed to "Software Engineer III (UX Engineer)", plugin numbers updated (WordPress 60k).
