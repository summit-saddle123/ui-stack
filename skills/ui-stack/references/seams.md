# Seams

The six places where one skill is not enough. Run the steps in order. Each seam names what breaks when a step is skipped.

`<stack>` = this bundle's root. Hallmark's tools: `<stack>/skills/hallmark/scripts/`.

---

## S1 · After a Hallmark build, before handing back

A Hallmark run ends with its own sweep, and that sweep stops short of two whole layers. The delivered page is not done until both are closed.

```
1. hallmark sweep        node <stack>/skills/hallmark/scripts/sloplint.mjs <out> --genre <genre> --render
2. fixing-accessibility  Floor 6, Floor 7, contrast, keyboard order, form errors, aria
3. sloplint static again node <stack>/skills/hallmark/scripts/sloplint.mjs <out> --tier floor
4. fixing-metadata       title, description, canonical, og:*, twitter:*, favicon, JSON-LD, robots
```

Why this order:

- **Step 1 before 2.** `sloplint` decides what is wrong in Hallmark's own terms. Fixing accessibility first means re-fixing it after the linter rewrites the markup.
- **Step 2 is not optional.** Hallmark *detects* `:focus-visible` (Floor 6) and a `prefers-reduced-motion` fallback (Floor 7). It never walks a keyboard path, never checks a form's error announcement, never labels a control it did not invent. `fixing-accessibility` is the only thing in the bundle that does.
- **Step 3 exists** because step 2 edits markup, and an a11y fix that adds `transition: all` or a literal colour re-opens a Floor item. Cheap to re-run: `--tier floor` skips the render tier.
- **Step 4 last** because titles and descriptions must match the final copy, and step 2 can still rename a control.

Hallmark's entire `<head>` coverage is one Finish check — **F23**: a document without `lang`, a `<title>` or a meta description. There is no `og:`, no `twitter:`, no canonical, no JSON-LD, no favicon, no robots directive anywhere in the bundle. A Hallmark page handed back without step 4 shares as a bare URL. Skipping step 4 is the single most common way a build looks finished and is not.

If Node or Chrome is missing, the render tier cannot run at all — say which tier did not run. A static-only sweep is not a clean sweep.

## S2 · Imagery: real product before the library

Hallmark's default imagery ladder is: the user's photos → screenshots of the real product via `capture.mjs` → the product built at full fidelity → its Wikimedia library (`theme.mjs photos "<subject>" --theme <slug>`, credited in the footer). The bundle extends the middle of that ladder.

```
real product reachable?
├─ yes → node <stack>/skills/hallmark/scripts/capture.mjs <url|app>   (needs puppeteer-core + Chrome)
│        → device-frames            frame it in real hardware
│        → photographing-software   make it a photograph (depth of field, room light, film)
│        → filming-software         only if the page needs motion: camera moves, hard cuts, MP4
└─ no  → theme.mjs photos "<subject>" --theme <slug>   library photo, credited, in the theme's treatment
```

What breaks otherwise: a hand-drawn browser window (Floor 11), a stock-site URL (banned by licence *and* by the Floor), or an invented screenshot. Every framed or photographed image still occupies a slot the user's own file replaces.

Rules that survive the handoff: pictures take at most a third of the page below the hero, never two photograph-led sections in a row, each library photo credited. `device-frames`, `photographing-software` and `filming-software` do not get to add sections or copy — they produce assets.

## S3 · One DESIGN.md, two producers

Two schemas collide:

| Producer | Schema | Consumed by |
| --- | --- | --- |
| Hallmark `references/design-md.md` | ~45 lines: `## System`, `## Tokens`, `## Controls`, `## Motion`, `## Exports` | Hallmark pre-flight (Step 0). Reads the body. |
| `create-design-md` | YAML frontmatter compliant with `@google/design.md` (`colors`, `typography`, `rounded`, `spacing`) | `npx @google/design.md lint/export` |

Joint file — frontmatter first, Hallmark's five sections as the body:

```markdown
---
name: <product>
colors: { paper: "#…", ink: "#…", accent: "#…", focus: "#…" }
typography:
  display: { fontFamily: "…", fontSize: "…", lineHeight: "…" }
  body:    { fontFamily: "…", fontSize: "…", lineHeight: "…" }
rounded: { card: "…", pill: "…" }
spacing: { … }
---

# Design: <project>

The locked system. Every Hallmark run reads this first and pages share it.

## System
## Tokens        ← from tokens.css, the source of truth
## Controls
## Motion
## Exports
```

Ownership rules:

1. **Hallmark owns the body** and writes it from `tokens.css` after a build, only when the user says *lock the system*, *make this portable*, or a redesign spans more than one page. A single build never writes it on its own.
2. **`create-design-md` owns the frontmatter** plus any documentary sections it needs (`## Design language`, `## Owners`, `## Explicit exceptions`) appended *below* the five.
3. **Never overwrite the other's part.** Finding an existing file: refresh your own section and say so in one line.
4. Frontmatter is normative for tooling; the body is normative for Hallmark. A value that appears in both must agree — if they disagree, `tokens.css` wins and the frontmatter is corrected to match.
5. Validation `npx @google/design.md lint DESIGN.md` needs network and a package fetch. Offline, say the document is unvalidated rather than claiming it passes.

## S4 · Taste is material, not a theme

```
extract-taste  →  taste/ canvas (palette, fonts, type scale, signature moment, key elements)
                         ↓
              hallmark custom route (references/direction.md)
```

`extract-taste` studies a reference — a site, an image, a video, an app — and returns evidence about *that* product. Hallmark's 50 themes are its own materials, dealt by `theme.mjs deal`. They are not interchangeable:

- Do **not** treat an extracted palette as a theme slug. `theme.mjs` will not deal it and the stamp would lie.
- Do **not** clone the reference's layout. The point of the custom route is one idea that only this client has; a taste extraction supplies the material and the type voice, not the page plan.
- On a custom run Hallmark drops the themes, shapes, `layout.md` and the genre file — the Floor, the gates and the sweep still hold.

What breaks otherwise: a page that is a copy of the reference (Hallmark's Floor 8 through 11 will not catch it, the finish review will), or a custom run with no material at all, which is where "AI look" comes back.

## S5 · One surface, one audit

Before auditing, pick the deliverable:

| The user wants | Run | Do not also run |
| --- | --- | --- |
| a plan file for another agent, ≤3 proven findings, read-only | `improve-ui` | `/hallmark audit` |
| Hallmark's tiered judgement (Floor / Reflex / Finish) of a surface | `/hallmark audit` | `improve-ui` |
| the surface rebuilt in Hallmark's system, content and wiring kept | `/hallmark redesign` (record `sloplint --before` first) | either audit |
| a fast polish pass, no direction change | `baseline-ui` | any of the above |

Two audits of the same surface produce two incompatible verdicts and the user will ask which is right. `improve-ui` proves three ways (contract, runtime, one correction) and refuses everything else; Hallmark grades against a floor and its own gate list. They are not the same scale.

## S6 · The linter decides, the checklist fixes

`sloplint` is 232 KB of executable judgement; `baseline-ui` is 3.4 KB of prose. When they disagree:

1. Inside a Hallmark build, `sloplint` wins outright. A `FAIL` is never waived because a checklist feels satisfied.
2. Outside one, `baseline-ui` may fix what it sees, but a `sloplint` run on its output still governs — the file is lint-able whether or not Hallmark built it.
3. A `REFLEX` gate may be waived **on the record** in the CSS stamp with a real reason. A `FAIL` may not. Never fabricate a pass: a fabricated pass is itself slop.
