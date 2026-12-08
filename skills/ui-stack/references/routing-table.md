# Routing table

One row per skill. `Cost` is what loading it costs you in attention, not disk. `Output` is what lands on disk or on screen — that is how you check the run happened.

| Skill | Trigger | Hard boundary | Output | Cost |
| --- | --- | --- | --- | --- |
| `hallmark` | Build a page, landing, component or app screen; or the user names Hallmark / `/hallmark`, `/hallmark redesign <path>`, `/hallmark audit <path>` | Never on an existing design unless named. Never invents a metric, quote or logo | HTML+CSS with a stamp line, `tokens.css`, `.hallmark/log.json`, sloplint report | high (18 KB entry + 4–6 reference files) |
| `baseline-ui` | Fast cleanup: spacing, hierarchy, typography, small layout | Not a redesign; does not re-architect, does not choose a direction | Edits in place | low (3.4 KB) |
| `improve-ui` | Review / refine / clean up an interface without replacing its identity; design-system drift; design handoff | Strictly read-only on product source. Writes only under `design-plans/`. Max 3 findings, each needing contract + runtime + one correction | `design-plans/<name>.md` per selected change | low (7.8 KB) |
| `fixing-accessibility` | ARIA, keyboard nav, focus management, contrast, form errors; WCAG review | Fixes a11y only; will not restyle or re-layout for looks | Edits in place | low (4.7 KB) |
| `fixing-metadata` | Titles, descriptions, canonical, Open Graph, Twitter cards, favicons, JSON-LD, robots | Does not touch layout or copy beyond the head/SEO layer | Edits in place | low (4.4 KB) |
| `fixing-motion-performance` | Stutter, jank, layout thrashing, compositor props, scroll-linked motion, blur cost | Diagnoses and fixes motion cost; does not design the motion | Edits in place | low (5.6 KB) |
| `device-frames` | Put an image, recording, webpage or component inside a phone / foldable / tablet / watch / laptop / monitor / browser frame; App Store visuals, launch videos | Frames existing material; does not invent the UI inside the frame | Image/video assets, live mockup | mid (17.6 KB) |
| `photographing-software` | Product photos of software on realistic device screens: depth of field, room light, film finish | Photographic treatment only; not a mockup generator | Image assets | mid (17.7 KB) |
| `filming-software` | Product film: camera moves, hard cuts, frame-by-frame render to MP4; launch videos, trailers, hero loops | Films, does not build the product | MP4 + shot frames | mid (10.4 KB) |
| `extract-taste` | Extract / capture / study a style; build "in the style of"; a reference site, image, video or app | Reads a reference; never claims the reference's identity as the product's | `taste/` canvas: palette, fonts, type scale, signature moment | mid (13.8 KB) |
| `create-canvas` | Freeform canvas to explore, compare, iterate on anything | Exploration surface, not a deliverable | Canvas page | mid (13.6 KB) |
| `component-canvas` | Full-screen pan/zoom canvas of existing components and their variants | Explores existing components; does not build a design system | Canvas page | mid (8.9 KB) |
| `create-design-md` | Document a product's design language; extract tokens; give agents persistent UI context | Creates/updates `DESIGN.md` only. Never promotes repetition into intent | `DESIGN.md` | mid (16.2 KB) + seam S3 |
| `session-reels` | Turn past coding-agent sessions into a swipeable feed of short reels; "what did I build this week" | Unrelated to interface work; independent of everything above | Local page + MP4 export | low (4.8 KB) |

## Contested pairs, resolved

**`baseline-ui` vs `hallmark`.** Both claim "deslop". Hallmark owns *creation* (it decides the page), `baseline-ui` owns *repair* of a page someone else made. Never both. If a Hallmark build is already in flight, its own sweep replaces `baseline-ui` entirely — `sloplint` is executable, `baseline-ui` is prose.

**`improve-ui` vs `/hallmark audit`.** Same input (an existing surface), different deliverable:

- Want a **plan file another agent executes**, deliberately capped at three proven findings, no runtime opinions → `improve-ui`.
- Want **Hallmark's tiered judgement** (Floor / Reflex / Finish) of a surface, especially before rebuilding it → `/hallmark audit`.
- Want the surface **rebuilt in Hallmark's system**, content and wiring kept → `/hallmark redesign`, and `improve-ui` is not run at all on that surface; two audits of one surface produce two incompatible verdicts.

**`create-design-md` vs Hallmark's `references/design-md.md`.** Both write `DESIGN.md`. Both are producers, one schema — seam **S3**. Never let the second producer overwrite the first; it refreshes its own section.

**`extract-taste` vs Hallmark's theme deal.** A theme is a *material* Hallmark ships (50 of them, one file each). A taste extraction is *evidence about someone else's product*. Extracted palette + fonts are material for Hallmark's `custom` route, never a substitute for a theme, and never an automatic licence to clone the reference's layout.

**`fixing-accessibility` vs Hallmark's Floor.** Floor items 6 (`:focus-visible`, instant) and 7 (`prefers-reduced-motion`, visible without scripting) are *gates* — `sloplint` reports them. Repair is `fixing-accessibility`'s job. Hallmark itself will not walk keyboard order or form-error semantics.

## Not covered by any skill here

Automated a11y scanning (axe, pa11y, Lighthouse), i18n/RTL, a shipped component library, CI wiring for `sloplint`, hosting/deploy, backend. Say so instead of stretching a skill to cover it.
