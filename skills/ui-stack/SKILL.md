---
name: ui-stack
description: Router and seam layer for a merged interface stack — the Hallmark build engine plus thirteen ibelick UI skills. Use before any interface work (new page, landing page, component, app screen, redesign, cleanup pass, UI audit, accessibility or share-card fix, device frames, product stills or films, canvases, design tokens, DESIGN.md) to pick the one skill that owns the job and to run the handoffs no single skill covers. Routes only — it never builds, audits or edits anything itself.
license: MIT
metadata:
  bundle: ui-stack
  version: "1.0.0"
  upstream: "hallmark 2.0.0 (Nutlope) + ibelick/skills (14 skills, ui-skills-root replaced by this file)"
---

# UI Stack

Fourteen skills in one bundle: `hallmark` (a build engine with a real linter) and thirteen UI skills by ibelick. Their jurisdictions overlap in six places and their blind spots do not line up — that is what this file fixes. It replaces ibelick's `ui-skills-root`, which needed `npx ui-skills` and a registry lookup; this router is local and offline.

Read this file, pick one primary skill, optionally add one or two secondary ones, then load them and work. Never build from this file.

## Invariants

1. **One builder per surface.** A build is owned by exactly one of `hallmark` or `baseline-ui`. Two build engines on one surface fight each other: Hallmark's Floor will fail on `baseline-ui`'s output and vice versa.
2. **Hallmark's own limit, kept.** It never touches an existing design unless the user names it. Unnamed existing-design work goes to `baseline-ui` (a pass), `improve-ui` (a plan) or `fixing-*` (a targeted fix) — never to `hallmark` by accident.
3. **Three skills at most** (ibelick's rule, kept). Prefer one. Two when the task has two clear angles. Three only for broad review, redesign or multi-surface work.
4. **No CLI dependency.** ibelick's router inspected a registry through `npx ui-skills`. Here the catalog is the directory listing: `<stack>/skills/<name>/SKILL.md`. Read the file you routed to; do not invoke a package manager to find it.

## Dispatch

Ask in this order; the first answer that fits ends the ladder.

| # | Question | Route |
| --- | --- | --- |
| 1 | Making something that does not exist yet (page, component, app screen)? | `hallmark` — only skill with a build flow, theme material and `sloplint`. Then run seam **S1**. |
| 2 | Changing a design that already exists? | Go to question 3. |
| 3 | …and the ask is *rebuild it*, content and wiring kept? | `/hallmark redesign <path>`. Record `sloplint --before` first. |
| 4 | …and the ask is *report only, no edits*? | `improve-ui` (a plan file for another agent) or `/hallmark audit <path>` (a tiered report). See seam **S5** for which. |
| 5 | …and the ask is *just clean it up* (spacing, hierarchy, type, small layout)? | `baseline-ui`. Do not add `hallmark`. |
| 6 | …and the ask is *one class of defect* (accessibility, motion jank, page metadata)? | `fixing-accessibility` / `fixing-motion-performance` / `fixing-metadata`. |
| 7 | Is the deliverable material rather than a page — a framed screenshot, a photo of software on a device, a product film? | `device-frames` / `photographing-software` / `filming-software`. |
| 8 | Is it about *seeing* rather than making — compare ideas, explore component variants, read a reference site's taste? | `create-canvas` / `component-canvas` / `extract-taste`. |
| 9 | Is it the written system (tokens, conventions, DESIGN.md)? | `create-design-md`. One format only — seam **S3**. |
| 10 | None of the above (session replay, unrelated)? | `session-reels`, or say `no skill needed`. |

Full trigger phrases, boundaries and outputs: [`references/routing-table.md`](references/routing-table.md).

## Seams

Where a job needs two skills in a fixed order. Run the steps in the order given; each seam states what breaks if you skip it.

- **S1 · After a build.** `hallmark` sweep → `fixing-accessibility` (Floor 6 and 7 are *detected* by `sloplint`, never *fixed* by it) → `fixing-metadata` (Hallmark has no `<head>` layer at all).
- **S2 · Imagery.** Real product available? `capture.mjs` → `device-frames` → `photographing-software`, before reaching for Hallmark's Wikimedia library.
- **S3 · DESIGN.md.** Two producers, two schemas. One joint file: YAML frontmatter for `@google/design.md`, Hallmark's five sections for its pre-flight.
- **S4 · Taste.** `extract-taste` output is *material*, not a theme. It feeds Hallmark's `custom` route, never the theme deal.
- **S5 · Audit conflict.** `improve-ui` and `/hallmark audit` must not both report on one surface. Pick by deliverable, not by mood.
- **S6 · Slop.** `sloplint` decides; `baseline-ui` fixes. Never let a prose checklist overrule a linter result.

Exact commands and ordering: [`references/seams.md`](references/seams.md).

## Gap ledger

Neither upstream covers everything. What this bundle does **not** give you, so you stop looking for it: automated accessibility auditing (no axe, no pa11y — `fixing-accessibility` is a manual procedure and `sloplint` checks only two Floor items), contrast arithmetic beyond the linter, i18n/RTL layout, a shipped component library, CI wiring for `sloplint` (only the Claude Code edit hook from `install-hook.mjs`), and offline `@google/design.md` validation. Verified coverage matrix and the remaining holes: [`references/gap-matrix.md`](references/gap-matrix.md).

## Paths

`<stack>` is this bundle's root; `<skill-dir>` in Hallmark's own files means `<stack>/skills/hallmark`. Hallmark's Node tools live at `<stack>/skills/hallmark/scripts/` and run from any cwd:

```bash
node <stack>/skills/hallmark/scripts/sloplint.mjs <file-or-dir> --render
node <stack>/skills/hallmark/scripts/theme.mjs deal --genre <genre> --prompt "<prompt>"
```

Static lint needs nothing but Node 18+. `--render` needs **Chrome only** — `sloplint-render.mjs` launches it itself through `CHROME_PATH` or a known install path, no `puppeteer` required. Only `capture.mjs`, `picture.mjs` and `imagegen.mjs` need `puppeteer-core` or `puppeteer` (local, global, or `HALLMARK_PUPPETEER`). Without Chrome the render tier cannot run: report the tier as unrun, never as passed.
