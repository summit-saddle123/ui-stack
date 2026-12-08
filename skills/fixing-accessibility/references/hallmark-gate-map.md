# Hallmark gates vs. this skill

When a page has been through a Hallmark build, some accessibility work is already done — and graded. Re-fixing it wastes a round trip; assuming it covers everything ships a broken page. This is the split, by gate id (`skills/hallmark/references/gates.md`).

| Gate | Hallmark already guarantees | Still yours |
| --- | --- | --- |
| **26a / 15** | Every interactive element has a `:focus-visible` ring, at least 3:1 against what it sits on, appearing instantly | **Tab order**, a focus trap in dialogs, focus return on close, a skip link, focus not lost when a panel unmounts |
| **27** | Every keyframe and transform transition has a `prefers-reduced-motion: reduce` fallback | That any animation *you* add keeps it, including JS-driven and scroll-linked motion |
| **62** | Content is visible with scripting off (`.js` scoping, `@starting-style`, or animate-from-visible) | — nothing; do not introduce a reveal that depends on JS |
| **40** | Text at 4.5:1 or APCA Lc 60; large text, icons, rings and field edges at 3:1 or Lc 45, measured against the computed background | **Text over images or video**, graphical objects (WCAG 1.4.11), disabled-state pairs, and the dark-mode counterparts |
| **33** | Decorative `<svg>`, `<canvas>` and CSS art carry `aria-hidden="true"` or a label | Accessible **names** on interactive icons, `alt` text quality, roles and states on custom widgets |
| **F21** | No heading level is skipped | **Landmarks** (`main`, `nav`, `footer`), `aria-labelledby` wiring, list semantics |
| **F23** | `<html lang>`, a `<title>`, a meta description | `hreflang`, `autocomplete` tokens (WCAG 1.3.5), required/`aria-invalid`/`aria-describedby` linkage on forms |
| **F18** | A `data-slot` under 40px at 1440 is flagged | WCAG 2.5.8 (24px minimum target, with spacing exceptions) everywhere else |
| **80** | An inline diagram at icon size or larger is named with `class` or `aria-label` | A long description for a genuinely complex diagram |

Absent from the gates entirely: keyboard operability of custom widgets, `aria-live` and error announcement, dialog semantics, `role` correctness, table headers and scope, screen-reader-only text for icon-only controls, and the order of items in the accessibility tree.

## Do not weaken the Floor

An accessibility fix is still a change to the page, and the linter re-grades it:

- Adding an inline `style` colour, a hex literal, or a `font-family` breaks **48** (tokens only).
- `transition: all`, or animating `width`, `height`, `top`, `left`, breaks **10a**.
- Replacing a focus ring with `outline: none` and a shadow that is under 3:1 breaks **26a**.
- Wrapping content in an element that scrolls horizontally breaks **34**.

After the a11y pass, re-run the cheap tier and confirm nothing regressed:

```bash
node <stack>/skills/hallmark/scripts/sloplint.mjs <file-or-dir> --tier floor
```

## Order

1. `sloplint --render` (the build's own sweep, if it has not run).
2. This skill, on the rendered page: tab through it, open every dialog, submit every form empty.
3. `sloplint --tier floor` to prove nothing regressed.
4. `fixing-metadata` last — it may rename the title.
