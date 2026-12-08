# Gap matrix

Verified by reading both trees, not by reading their READMEs. Evidence column names the file that owns the capability; `—` means the capability is absent, not merely undocumented.

## Coverage

| Capability | hallmark 2.0.0 | ibelick | Owner after merge | Evidence |
| --- | --- | --- | --- | --- |
| Build a new page, component, app screen | yes | — | `hallmark` | `SKILL.md` § Flow, `references/macrostructures/` (21 files) |
| Deal a visual direction instead of converging | yes (50 themes) | — | `hallmark` | `references/themes/` — 50 `.md` + 50 `.jpg` + `index.json` |
| Genre-specific craft | yes (4 genres) | — | `hallmark` | `references/genres/` atmospheric, editorial, modern-minimal, playful |
| Executable anti-slop lint | yes (232 KB) | prose only | `hallmark` `sloplint` | `scripts/sloplint.mjs`, `scripts/sloplint-render.mjs` (100 KB) |
| Headless render at 8 widths | yes, needs Chrome only | — | `hallmark` | `scripts/sloplint-render.mjs` launches Chrome via `CHROME_PATH`, no puppeteer; verified in the merge smoke test |
| Screenshot the real product | yes | — | `hallmark` `capture.mjs` | requires `puppeteer-core` or `puppeteer` + Chrome |
| Licensed photo library | yes (755, credited) | — | `hallmark` | `scripts/photos.json` (Wikimedia Commons, index only) |
| Hard floor (tokens, motion, focus, reduced motion, overflow) | yes (16 items) | partial, prose | `hallmark` Floor | `SKILL.md` § The Floor |
| Tiered gates (Floor / Reflex / Finish) | yes | — | `hallmark` | `references/gates.md` (39 KB) |
| Cold hero review, fresh-context finish review | yes | — | `hallmark` | `references/review-hero.md`, `references/review-finish.md` |
| Redesign keeping content + wiring, with regression record | yes | — | `hallmark redesign` | `sloplint --before` / `--kept`, `references/redesign.md` |
| **Accessibility beyond the gates** | partial | yes | `fixing-accessibility` | Hallmark gates cover: focus ring ≥3:1 and instant (26a, 15), reduced motion (27), scripting-off visibility (62), contrast pairs 4.5:1 / APCA Lc 60 (40), decorative svg/canvas labelled or hidden (33), no horizontal scroll (34), heading level skips (F21). It does **not** cover keyboard order, form error announcement, landmarks, dialogs, autocomplete |
| **Page metadata / share cards / JSON-LD** | F23 only | yes | `fixing-metadata` | Hallmark's only head check is F23 (`lang`, `<title>`, meta description); `og:image` 0 hits, `twitter:card` 0 hits, canonical/JSON-LD/favicon/robots absent |
| **Motion performance diagnosis** | — | yes | `fixing-motion-performance` | hallmark: `jank` 0 hits, `will-change` 1 |
| **Device frames** | — | yes | `device-frames` | hallmark: `iPhone` 0 hits, `device frame` 1 (incidental) |
| **Photographic stills of software** | — | yes | `photographing-software` | hallmark has no camera/DOF model; `imagery.md` stops at screenshots |
| **Product film / camera moves / MP4** | — | yes | `filming-software` | — |
| **Taste extraction from a reference** | — | yes | `extract-taste` | hallmark: `inspiration` 0 hits, `taste` 1 (incidental) |
| **Freeform + component canvases** | — | yes | `create-canvas`, `component-canvas` | — |
| **Design-system documentation** | body only, 45 lines | full doc + Google schema | `create-design-md` + seam S3 | `references/design-md.md` vs `create-design-md` § 4 |
| **Read-only UI audit with a plan artifact** | audit reports, no plan file | yes (≤3 proven findings) | `improve-ui` | its Boundaries section |
| Session recap reels | — | yes | `session-reels` | independent of UI work |

## Merged, still absent — do not stretch a skill to cover these

| Hole | Why it matters | Cheapest real fix |
| --- | --- | --- |
| No automated a11y scan (axe / pa11y / Lighthouse) | `fixing-accessibility` is a manual procedure; `sloplint` grades contrast, focus ring, reduced motion, decorative labels and heading order only | run `npx axe` or Lighthouse alongside; treat the report as evidence, not as a pass |
| Keyboard, landmarks, dialogs, form errors | no skill in the bundle walks a tab order or traps focus in a dialog programmatically | the `fixing-accessibility` checklist, by hand, on the rendered page |
| No measured performance | `fixing-motion-performance` is pattern diagnosis; nothing profiles | Lighthouse / DevTools trace; keep the trace as evidence |
| No i18n / RTL layout | all layout guidance assumes LTR Latin | out of scope, state it |
| No component library deliverable | `component-canvas` explores, `export-formats.md` exports tokens — neither ships components | shadcn/Radix by hand |
| No CI integration | only a Claude Code edit-time hook | `node .../install-hook.mjs`; otherwise run `sloplint` in CI yourself |
| No unified run ledger | `hallmark` writes `.hallmark/`, `improve-ui` writes `design-plans/`, `create-design-md` writes `DESIGN.md` | keep those three; do **not** invent a fourth state directory |
| Offline `@google/design.md` validation | `lint`/`export`/`diff` need a package fetch | run once online, or label the document unvalidated |
| No upstream sync | a fork drifts the moment either repo ships | see README § 同步上游 |
