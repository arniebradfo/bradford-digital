# v6 Sitemap

## Map

```mermaid
flowchart TD
  home["/ Home"]

  home --> hero["Hero: logo, name, title, one-liner"]
  home --> who["Who / what / how"]
  home --> featured["Featured work"]
  home --> tools["Tools & plugins"]
  home --> visual["Visual work"]
  home --> archiveBtn["Archive button"]

  featured --> ms["Microsoft"]
  featured --> pnnl["PNNL"]
  featured --> asi["ASI"]

  ms --> replica["Replica → GitHub"]
  ms --> coreai["CoreAI Design System → docs site"]

  pnnl --> redeye["/work/RedEye"]
  pnnl --> blueprint["Blueprint → Styler, Figma"]
  pnnl --> hydro["/work/Hydropower-eLibrary"]
  pnnl --> irr["/work/IrrigationViz"]

  asi --> mobius["/work/mobius (primary)"]
  mobius --> mobiusSub["sub-posts: Command, MapBuilder, PathBuilder, Reporting, Design System, Icons, UX Audit, Branding, Website"]

  tools --> wp["WordPress → wordpress.org"]
  tools --> themer["Themer Lab → VS Code Marketplace"]
  tools --> figma["Figma plugins → figma.com/@arniebradfo"]

  archiveBtn --> bestway["/work/bestway (primary + carousel)"]
  archiveBtn --> college["College"]
  archiveBtn --> freelance["Freelance"]
  archiveBtn --> hs["High school (later)"]

  home --> resume["/resume (print CSS)"]
  home --> llms["/llms.txt + .md twins"]
```

## Pages

| Route | Type | Status |
|---|---|---|
| `/` | Homepage | Redesign |
| `/resume` | Printable resume (print CSS) | New — replaces the PDF link |
| `/llms.txt` | Agent index | New |
| `/*.md` | Markdown twin of every page | New |
| `/work/RedEye`, `/work/Hydropower-eLibrary`, `/work/IrrigationViz` | Featured case study | Shorten to the new format |
| `/work/mobius` | ASI primary post | New — links to existing Mobius sub-posts |
| `/work/bestway` | Bestway primary post with image carousel | New — links to existing Bestway sub-posts |
| `/work/*` (archive) | Archive posts | Merge into fewer; keep slugs or redirect |
| `/work`, `/[tag]` | Gallery and tag pages | ✏️ Keep? The homepage archive may replace them |

Outbound-only (no post): Replica, CoreAI Design System, Blueprint, plugins.

## Case study format (shorter)

1. What it is — one line + hero screenshot
2. How the app works — 2–4 screenshots with captions
3. How it's structured — architecture / IA diagram
4. The design system — components, tokens
5. My role, team, stack, outcome — spec list
6. Links
