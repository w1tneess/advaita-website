# Reading room: new look for advaitachandra.in

Approved by Advaita on 2026-12-18 ("Run with it"). Short design; branch `design/reading-room`.

## Intent
A fresh visual direction for the personal website (not an app). Calm, editorial, easy to read: a well-set book on a dark page. Fixes the problems found in review: a full-screen hero with a dead band under it, small grey secondary text, uneven section gaps, only two projects on the home page, the privacy bar over every page.

## Goals
- Warm near-black ground, one warm accent instead of four colours as the site's style.
- Self-hosted serif for headings and the name; Switzer stays for body. Body text about 18px; brighter secondary text (AA or better everywhere).
- Home: hero about half a screen (name, one line, verbs, handle and motto), then "latest" (newest note and newest project) straight under it.
- Project cards with real screenshots where one exists (Aperture, Osho Documentary, Declutter, w1tOS, taken from the user's own poster draft); every published project shown on the home page.
- Notes as a clean list with larger titles.
- Privacy bar becomes a line in the footer. Less motion: no moving pens behind the hero; reveals stay subtle.

## Non-goals and anti-goals
- No copy changes: existing wording is kept (content edits need the user's approval).
- No change to data, Supabase, routes or admin.
- Not light mode; not a generic SaaS look; no third-party requests (fonts self-hosted).
- The four inks keep their meaning inside notes and project limits (small marks), but stop being the site's colour scheme.

## Approaches considered
1. **Polish the four-ink design**: fix spacing and contrast only. Rejected: the user asked for a new look.
2. **Build on the poster draft (Astro)**: different framework, would mean a rewrite. Rejected: only its screenshots are reused.
3. **Reading room on the existing React/Tailwind site (picked)**: tokens live in one place (`src/index.css`), so palette and type change site-wide; the home sections and project cards are rewritten.

## Builder's calls (mine, open to correction)
- Serif: Newsreader (OFL), self-hosted woff2, 400 and 500, plus italic 400.
- Palette: ground `#12100E`, surface `#1A1714`, raised `#23201C`, ink `#F1ECE4`, muted `#B8AFA3`, tertiary `#9C9388`, accent `#E8A35F` (amber). Inks toned warm but kept.
- The "how I keep this notebook" rule moves below projects and becomes smaller.
- Cookie banner is no longer rendered; its file is left in place until the user approves deleting it.
- The 4 new projects in `projects.json` only appear once published to Supabase content (the live site reads Supabase first); that is a content step, not part of this design.
