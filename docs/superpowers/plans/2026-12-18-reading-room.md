# Reading Room Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give advaitachandra.in the approved "reading room" look: warm dark, serif headings, readable text, short hero with latest items, project cards with screenshots.

**Architecture:** Site-wide look comes from tokens in `src/index.css`; change them once. Rewrite the home hero and project section; add a small "latest" block; move the privacy note into the footer. Data, routes, Supabase and admin are untouched.

**Tech Stack:** Vite, React 19, React Router, Tailwind v4, node:test.

**Spec:** `docs/superpowers/specs/2026-12-18-reading-room-design.md`

## Global Constraints
- Dark only; no light toggle. No third-party requests: fonts and images self-hosted under `public/`.
- No copy changes: reuse existing strings verbatim (hero sentence, verbs, handle, motto, section intros).
- Palette: ground `#12100E`, surface `#1A1714`, raised `#23201C`, ink `#F1ECE4`, muted `#B8AFA3`, tertiary `#9C9388`, accent `#E8A35F`, accent-strong `#F0B97F`.
- Serif `Newsreader` (400, 500, italic 400) for `--font-display` and `--font-serif`; Switzer stays `--font-sans`.
- Body text `clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)`; no text under 14px except UI micro-labels (13px).
- Respect `prefers-reduced-motion` (existing rules stay).
- No file deletions without the user's approval: `CookieBanner.jsx` and `InkField.jsx` are unmounted, not deleted.

## Review Focus
- Project without an image (Tabula, Refract, ZeroLink, …): card must still look complete, no broken `<img>`.
- Project without a safe link: card renders title as text, not a link.
- No notes or no projects in content: hero "latest" block and sections render nothing, not empty frames.
- Mobile 375px: no horizontal overflow; name wraps cleanly.
- Keyboard: every card and link reachable with a visible focus ring in the new accent.

---

### Task 1: Tokens, fonts and type
**Files:** Modify `src/index.css`, `test/core.test.js`; Create `public/fonts/newsreader-{400,500,400-italic}.woff2`
- [ ] Update test `theme configuration adheres to verified accent tokens` to assert `--color-accent:\s*#E8A35F;`, `--color-accent-strong:\s*#F0B97F;`, `--color-canvas:\s*#12100E;` and `font-family: 'Newsreader'`.
- [ ] Run `npm test` → that test FAILS.
- [ ] Copy Newsreader woff2 (latin) from the `@fontsource/newsreader` npm tarball (unpacked in scratchpad, not added as a dependency); add `@font-face`; set tokens in both `@theme` and `:root`; warm the four ink hues (fact `#8FB6EA`, analysis `#E6CC6A`, opinion `#E98A6C`, limitation `#B8B0A6`); headings `font-family: var(--font-display); font-weight: 400; letter-spacing: -0.015em; line-height: 1.08`; raise `--color-text-3`.
- [ ] `npm test` → PASS; `npm run build` → succeeds. Commit.

### Task 2: Short hero with latest note and project
**Files:** Modify `src/components/features/home/HeroSection.jsx`, `src/pages/Home.jsx`
**Interfaces:** `HeroSection({ profile, latestNote, latestProject })`; Home passes `publicNotes[0]` and the first published project (featured first).
- [ ] Hero: no `InkField`, no pause button; `min-h` removed; name "Advaita Chandra" in serif `clamp(3.25rem, 2rem + 6vw, 7.5rem)`, surname in muted italic; one gloss line "Sanskrit अद्वैत, “not two”" in tertiary; existing sentence, verbs, handle and motto lines kept verbatim.
- [ ] Below: two linked tiles "Latest note" / "Latest project" (title, one-line meta); each tile omitted when its item is missing.
- [ ] Check in browser at 1280px and 375px: hero + tiles fit within ~1.2 screens on desktop, no overflow on mobile. Commit.

### Task 3: Project cards with screenshots
**Files:** Create `src/components/features/projects/ProjectCard.jsx`, `src/config/projectImages.js`, `public/images/projects/{aperture,osho-documentary-research-document,declutter,w1tos-ui}.webp`; Modify `src/components/features/home/SelectedProjectsSection.jsx`, `src/pages/Home.jsx`, `src/pages/Projects.jsx` (cards only if it renders project tiles)
**Interfaces:** `PROJECT_IMAGES: Record<slug, { src, width, height }>`; `ProjectCard({ project })`.
- [ ] Test in `test/core.test.js`: every key of `PROJECT_IMAGES` matches a project slug in `src/data/projects.json` and its `src` file exists under `public/`. Run → FAIL (module missing).
- [ ] Implement map (800px images from `poster/dist/_astro/`) and card: image (lazy, explicit width/height, `alt=""` since the title follows) or a typographic panel with the project title initial; category · tools; title (link only if `isSafeUrl`); summary; first limitation as a small graphite note.
- [ ] Home section shows all published projects in a 1/2/3-column grid, featured first. Test PASS, build. Commit.

### Task 4: Notes list, rule section, footer, privacy line
**Files:** Modify `NotesSection.jsx`, `RuleSection.jsx`, `src/pages/Home.jsx`, `src/components/layout/Footer.jsx`, `src/layouts/PublicLayout.jsx`
- [ ] Notes titles in serif at `--text-2xl`, meta 14px in muted; order on Home: Hero, Notes, Projects, Reading now, Rule.
- [ ] Rule section heading drops from `--text-5xl` to `--text-3xl`; padding `py-20`.
- [ ] Unmount `CookieBanner`; add "No cookies, no tracking. Privacy" (existing wording, link to `/privacy`) to the footer's bottom line.
- [ ] Even section rhythm: `py-20 lg:py-28` for home sections. Build, test. Commit.

### Task 5: Verify
- [ ] `npm test`, `npm run build` pass.
- [ ] Browser: home, /projects, a note, /about at 1280px and 375px; no console errors; no horizontal overflow; focus ring visible. Screenshots for the user.

---

### Task 6: Poster-draft touches (added 2026-12-18 at the user's request: "use some designs from the poster draft")
Source: branch `draft/poster-portfolio`, `poster/src/pages/index.astro` (read with `git show draft/poster-portfolio:poster/src/pages/index.astro`). Adapt to the dark reading-room palette and amber accent; the poster's light paper, red, Anton and uppercase type are NOT carried over.
**Files:** Modify `src/components/features/projects/ProjectTile.jsx`, `src/components/features/home/SelectedProjectsSection.jsx`, `src/components/features/home/HeroSection.jsx`, `src/pages/Home.jsx`, `src/index.css`; Create `src/components/features/home/OpenQuestionsSection.jsx`
- [ ] Exhibit cards: ProjectTile becomes a dark card (`bg-surface`, radius 14px, padding 20px, soft shadow) with a radial amber glow from the top-left corner; screenshot bleeds to the card edges at the top, `object-position: top left`, faded into the card with `mask-image: linear-gradient(#000 65%, transparent)`; a two-digit number ("01", "02", … by position) in 13px tertiary above the title; on hover the card lifts 6px (no rotation) and the image scales 1.03 — both off under reduced motion. The whole card is not one link (title stays the link).
- [ ] Grid stagger: on `lg`, every second card of each row of three (`nth-child(3n+2)`) is offset down 48px; no offset below `lg`.
- [ ] Ghost word: behind the Projects section heading, the word "Witness" in the serif at `clamp(5rem, 18vw, 15rem)`, `color-mix(in srgb, var(--color-accent) 6%, transparent)`, `aria-hidden`, `pointer-events: none`, clipped so it causes no horizontal overflow.
- [ ] Hero etymology: above the name, a 13px tertiary line "a- not + dvaita two" with "a-" and "dvaita" in the accent. Hovering the first name opens a small gap after its first letter (margin transition 500ms), off under reduced motion; screen readers still read the plain name.
- [ ] Closing block on Home, after the rule section: `OpenQuestionsSection` with heading "Some questions are still open." (serif, `--text-5xl`, line break after "questions") and an amber pill link "Leave a question →" to `/contact` (arrow `aria-hidden`, nudges 3px right on hover). Copy comes from the user's own poster draft.
- [ ] `npm test`, `npm run build` pass; browser check at 1280px and 375px shows no horizontal overflow. Commit.
- [ ] Home shows only the better-developed projects (user request, 2026-12-18): add `export const HOME_HIDDEN_PROJECTS = ['declutter', 'supportadvaita', 'w1tos-ui']` to `src/config/projectImages.js` and filter it out of the one sorted project array in `src/pages/Home.jsx` (hero tile and Projects grid both use it). `/projects` still lists every project. Test: every slug in `HOME_HIDDEN_PROJECTS` exists in `src/data/projects.json`.
- [ ] Carried from Task 3 review: tiles get `data-reveal` back (the site's reveal observer); fallback letter uppercased.
