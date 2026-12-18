# STATUS: advaita-website

**ACTIVE** (the one project kept open during the freeze, 2026-12-03 to March 2027)

## Current state
Live at https://advaitachandra.in (production uptime check green on 2026-12-03). React 19 + Vite, static pre-rendering, Supabase-backed content. Day-to-day work happens on feature branches; `main` is what deploys.

## What works / what's broken
- Works: the live site, pre-rendering, Supabase content, CI uptime check.
- Unfinished in this checkout: branch `content/latest-projects` exists only locally; it has uncommitted edits to `src/data/projects.json` (+168 lines) and `src/data/seed.js`, plus untracked `maths-activity/` (an HTML page + 9 MB PDF) and `poster/` (build output only).
- Housekeeping debt: 20 local branches, about 60 commits that are not on GitHub (many are old `worktree-*` branches), and 1 stash (`WIP on main: Added index.html placeholder`).

## Remaining work
**Smallest shippable next step**
1. Finish the project list update on `content/latest-projects`, push the branch, open a PR, merge.

**Later**
- Decide whether `maths-activity/` belongs in the site; if so, add it without the 9 MB PDF in git.
- Prune the local branches that are merged or obsolete; drop or apply the stash.
- Merge pending Dependabot PRs.

## Resume here
`git -c safe.directory=* status` on `content/latest-projects`, review the `projects.json` diff, then push the branch and open a PR.
