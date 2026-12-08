# The joint DESIGN.md

Hallmark owns a `DESIGN.md` writer of its own (`skills/hallmark/references/design-md.md`): about 45 lines, five sections, written from `tokens.css` when the user says *lock the system*. That file and this skill both target `DESIGN.md` at the project root. One file, two producers, no second schema.

## The shape

```markdown
---
name: <product>
colors:
  paper: "<value>"
  ink: "<value>"
  accent: "<value>"
  focus: "<value>"
typography:
  display: { fontFamily: "<face>", fontSize: "<step>", lineHeight: "<n>" }
  body:    { fontFamily: "<face>", fontSize: "<step>", lineHeight: "<n>" }
rounded: { card: "<px>", pill: "<px>" }
spacing: { … }
---

# Design: <project name>

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre / Shape of the first page / Theme / Axes

## Tokens
`tokens.css` is the source of truth. The roles: `--color-*`, `--font-*`, `--radius-*`, `--rule-hair`, `--shadow-card`.

## Controls
- Primary · Secondary

## Motion
- Character; one reveal at most; reduced motion ends everything at once.

## Exports
`tokens.css` in this project. Tailwind / DTCG / shadcn blocks on request.
```

Documentary sections this skill may append **below** the five: `## Design language`, `## Owners and consumers`, `## Explicit exceptions`, `## Variants`.

## Ownership

| Part | Written by | Read by |
| --- | --- | --- |
| YAML frontmatter | this skill | `npx @google/design.md lint / export / diff` |
| `## System` … `## Exports` | Hallmark, from `tokens.css` | Hallmark pre-flight, step 0 |
| Appended documentary sections | this skill | humans, and Hallmark ignores them |

## Rules

1. **Never overwrite the other producer's part.** Finding an existing file, refresh your own section and say so in one line — Hallmark's own rule is: *design.md found; Exports refreshed, system unchanged.*
2. **`tokens.css` is the source of truth for values.** The frontmatter mirrors it. If the two disagree, `tokens.css` wins and the frontmatter is corrected — never the reverse.
3. **Repository mode with a Hallmark build present:** read `tokens.css` first, populate the frontmatter from it, and do not re-derive a competing palette from source. A second token set in one project is worse than no documentation.
4. **URL mode produces a reconstructed draft**, labelled as one. If the site also has a Hallmark `tokens.css`, that file beats the reconstruction.
5. **A single Hallmark build never writes `DESIGN.md` by itself**; `tokens.css` already makes it portable. Only *lock the system*, *make this portable*, or a multi-page redesign triggers the body.
6. **Validation needs network.** `npx @google/design.md lint` and `export` fetch a package. Offline, report the document as unvalidated — do not claim it passes.
