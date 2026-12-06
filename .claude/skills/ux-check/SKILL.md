---
name: ux-check
description: Build and review web UIs so they come out enterprise-ready and usable every time. Use this whenever you create, redesign, or review any browser-based interface — a React/HTML/CSS app, screen, page, component, form, dashboard, modal, or flow — even when the user only says "build me X" and never mentions "UX," "accessibility," or "design." Trigger it before writing interface code and again before delivering, so the same usability bar is applied on every build. It runs a gated workflow and produces an auditable Usability Receipt against Nielsen's 10 heuristics plus enterprise UX best practices.
---

# Enterprise-Ready UX

## What this skill is for

Interfaces drift in quality when usability depends on whatever the author happened to
remember that day. This skill removes that variance: it turns "make it usable" into a
fixed sequence of phases, each one gating the next, ending in a **Usability Receipt** —
a table that records, item by item, whether the build meets each standard, where it
falls short, or why a standard genuinely does not apply.

The goal is reproducibility. The *creative* decisions (layout, voice, color within the
system) stay open to judgment because many good answers exist. The *process* — the
phases, the checklist, the receipt — is fixed, because that is what guarantees nothing
gets skipped. Match that spirit as you work: think freely inside each phase, but do not
reorder or drop phases, and never ship without the receipt.

## The one rule that makes this reproducible

Work the phases in order, and **do not start a phase until the one before it has
passed.** If a check fails mid-build, stop and return to the phase that owns it rather
than pressing on. A skipped foundation is the usual reason a UI "looks done" but fails
in use.

## Workflow

### Phase 1 — Frame the work (before any code)

You cannot design for users you have not named. Establish, briefly and in writing:

- **Who uses this and in what context** — role, expertise, whether they are on desktop,
  tablet, or phone, and whether they use it occasionally or all day. Enterprise tools
  skew toward repeat expert users on desktop; consumer flows skew toward first-time
  mobile users. This single fact drives most later trade-offs.
- **The critical 20%** — the few features used 80% of the time. These get primary
  placement and the most polish; everything else recedes. Listing them now is what lets
  Phase 2's layout be minimalist rather than cluttered.
- **The primary flows** — the one-sentence journeys a user must complete (e.g. "find a
  record → edit it → save"). You will later check each flow for the minimum number of
  steps and for an escape hatch at every step.

If the user has not given you enough to answer these, ask once, concisely — guessing the
user and context is the most expensive mistake to unwind later. In an unattended run,
state your assumptions at the top of the output and proceed.

**Gate:** you can name the users, the critical 20%, and the primary flows. Only then
continue.

### Phase 2 — Lay the foundation (design system + responsive strategy)

Consistency is not something you add at the end; it comes from deciding the vocabulary
once and reusing it. Before building screens, set up:

- **Design tokens** — a small set of named values for color, type scale, spacing, radius,
  and shadow, defined in one place (CSS custom properties on `:root`, a theme object,
  or your framework's equivalent). Every later style references a token, never a raw
  value. This is what makes "every button, icon, and interaction follow the same logic."
- **A reusable component set** — button, input, select, card, modal, table row, toast,
  and so on, each built once and reused. A one-off hand-styled widget is the seed of
  inconsistency.
- **Dark and light** — define tokens for both and make `body` set an explicit
  background, so the UI is legible in either theme rather than assuming one.
- **A responsive, mobile-first strategy** — one HTML/component tree that adapts by screen
  size (fluid layouts, CSS grid/flex, breakpoints), not a separate mobile build. Design
  the small screen first, then enhance for larger ones. Place primary actions and
  navigation within thumb's reach on phones; do not force a reach to the far corner for
  a common action.

**Gate:** tokens exist, the components you will need exist, both themes are defined, and
the layout reflows cleanly from ~360px up with no horizontal scroll. Only then build
screens.

### Phase 3 — Build the screens, including the states most builds forget

A screen is not one state; it is at least five. Build each surface so it handles:

1. **Loading** — show a skeleton or spinner within a moment of any wait, so the user
   always knows the system is working (visibility of system status).
2. **Empty** — first-run or no-results states explain what the area is for and offer the
   next action, rather than showing a blank void.
3. **Populated** — the normal case.
4. **Error** — when something fails, see Phase 4's rules for the message.
5. **Success / confirmation** — actions that change data confirm they succeeded (a toast,
   an inline check), so the user is never left guessing.

While building, keep these always-on behaviors in view (they map to the checklist you
will run next, so handling them now saves rework):

- Give every actionable element immediate visual feedback on hover, focus, press, and
  disabled — keyboard focus especially must be visible, never removed.
- Prefer recognition over recall: show labels, show the current selection, keep context
  visible, rather than making users remember a value from a previous screen.
- Prevent errors before they happen: disable or hide actions that are not valid now,
  constrain inputs (date pickers, dropdowns) instead of trusting free text, and confirm
  destructive or irreversible actions before they commit.
- Give an exit from every state: Cancel, Back, Close, Undo. Users act by mistake and
  need a clearly marked way out that does not punish them.
- Use familiar words and conventions — the user's language, standard icons used in
  standard ways, information in a natural order — not internal jargon or novel patterns.
- Keep gestures conventional and never gesture-only: anything doable by swipe or
  long-press also has a visible control, because hidden gestures are undiscoverable.
- Strip anything irrelevant or rarely needed from each view; every extra element competes
  with the important ones. Offer power-user shortcuts (keyboard shortcuts, saved filters,
  bulk actions) as accelerators layered on top of the simple path, not as the only way.

**Gate:** each primary flow from Phase 1 works end to end, every screen handles its five
states, and the always-on behaviors above are present. Only then run the receipt.

### Phase 4 — Error messages (the rule the gate enforces)

When you write any error or validation message, it must do three things, in plain
language and no error codes: say precisely what went wrong, say it in terms the user
understands, and offer a constructive next step. "Something went wrong (E_4021)" fails
all three; "We couldn't save because the title is empty — add a title and try again"
passes. This is called out separately because it is the most common place polish
silently lapses.

### Phase 5 — Produce the Usability Receipt, then verify

This is the deliverable that makes the build auditable. Walk every item in the checklist
below and record a status. **Always produce the full receipt, even for items that pass or
do not apply** — the point is that the user can see every judgment, especially the N/A
ones, and catch any that should really have been built.

Treat the three statuses precisely:

- **Pass** — met. Give one concrete piece of evidence (the component, the behavior, where
  it lives). Evidence prevents a hollow checkmark.
- **Gap** — not met, and it applies. Name what is missing and the specific fix. A Gap is a
  to-do, not a failure to hide.
- **N/A** — genuinely does not apply to *this* interface. You must give the reason, and
  the reason has to be about this UI, not about effort. "No gestures: this is a
  desktop-only internal tool with no touch surface" is a valid N/A. "Didn't get to it" is
  a Gap. When in doubt between N/A and Gap, call it a Gap — it is cheaper for the user to
  dismiss a surfaced item than to discover a missing one in production.

**Gate / feedback loop:** if the receipt contains any Gap, fix it and re-run the affected
rows before delivering. Deliver only when every row is Pass or a justified N/A, and
always hand the user the receipt alongside the build so they can audit it.

## Mechanized vs human — the recorded boundary (ADR-0019)

Most of this receipt is a **human** judgment and must stay one. But a few UX
properties are *measurable*, and for Iris those are now enforced on every push by
CI (the `ux` job in `.github/workflows/ci.yml`), so they can never silently
regress. The Receipt must state this split plainly, so the automated slice is
never mistaken for the whole of UX.

**Mechanized (CI fails the build — no human needed to catch a regression):**

| Property | Check | Command | Receipt rows it backs |
|----------|-------|---------|-----------------------|
| Reading level (~12-yr, Flesch–Kincaid) over site copy + patterns library | `scripts/ux/reading-level.mjs` | `npm run ux:reading-level` | 2, 9 (plain language) |
| Colour contrast (WCAG 2.2 AA 4.5:1 / 3:1) | axe-core via Playwright | `npm run ux:axe` | — (a11y; see accessibility-check) |
| Tap-target size (24×24 min, 44×44 preferred) | axe-core `target-size` | `npm run ux:axe` | 16 (one-hand use) |
| Type-scale order (h1 ≥ h2 ≥ … ≥ body) | `scripts/ux/type-scale.mjs` | `npm run ux:type-scale` | 4, 15 (design system) |
| Spacing on the 8px grid *(optional)* | `scripts/ux/spacing-grid.mjs` | `npm run ux:spacing-grid` | 4, 15 (consistency) |

Each mechanized check ships a **mutation fixture** and a meta-test
(`npm run ux:meta-test`) proving it still catches a deliberate break — a loosened
gate turns CI red (`verifiable-quality-gates`).

**Stays human (no honest script exists — Lucy's manual review owns these):**

- **Nielsen's 10 heuristics** (rows 1, 3, 5, 6, 7, 8, 10, 18, 19) — judgment of
  whether a flow *feels* clear, forgiving, and minimal.
- **Trauma-informed tone and voice** — whether each sentence is warm,
  non-alarming, and offers a reflection rather than a verdict. A readability
  *score* is not a tone check; the metric guards drift, the human guards care.
- **Information architecture / navigation sense** and "is this actually
  intuitive" — only a person (or a usability test) can answer.

When you produce the Receipt, mark each mechanized row's Evidence with the
command above and "enforced in CI (ADR-0019)", and keep the human rows as the
explicit handoff they are.

## The Usability Receipt — required format

Produce exactly this table. Keep the rows and their order; fill Status (Pass / Gap / N/A)
and Evidence / Fix / Reason for each.

```
# Usability Receipt — <interface name> — <date>

Context: <users, devices, critical-20% features from Phase 1>

## Nielsen's 10 heuristics
| # | Heuristic | Status | Evidence / Fix / Reason |
|---|-----------|--------|-------------------------|
| 1 | Visibility of system status (loading, saved, progress feedback) | | |
| 2 | Match between system and the real world (user's language, logical order) | | |
| 3 | User control and freedom (cancel, back, undo on every action) | | |
| 4 | Consistency and standards (tokens, shared components, platform norms) | | |
| 5 | Error prevention (constrained inputs, confirm destructive actions) | | |
| 6 | Recognition rather than recall (labels, visible context and selection) | | |
| 7 | Flexibility and efficiency (shortcuts/accelerators over the simple path) | | |
| 8 | Aesthetic and minimalist design (nothing irrelevant competing for attention) | | |
| 9 | Help users recognize, diagnose, recover from errors (plain, precise, constructive) | | |
| 10 | Help and documentation (usable without help; findable help when needed) | | |

## Enterprise UX best practices
| # | Practice | Status | Evidence / Fix / Reason |
|---|----------|--------|-------------------------|
| 11 | Simplicity: critical 20% of features made prominent | | |
| 12 | Consistent cross-platform experience (unified, platform-respecting) | | |
| 13 | Responsive, adaptive, mobile-first (one tree, reflows from ~360px, no h-scroll) | | |
| 14 | Loading speed (small assets, little needless animation, compressed media) | | |
| 15 | Design system in use (tokens + reusable components, both themes) | | |
| 16 | Mobile one-hand use (primary actions within thumb's reach) | | |
| 17 | Gestures conventional and never gesture-only (visible fallback + feedback) | | |
| 18 | Clear information architecture (minimal clicks, clear hierarchy, in-context guidance) | | |
| 19 | Every screen covers loading / empty / populated / error / success states | | |
| 20 | Testable & iterable (semantic HTML, labeled controls, hooks for later testing) | | |

## Summary
Pass: <n>   Gap: <n>   N/A: <n>
Open Gaps to resolve before ship: <list, or "none">

Mechanized in CI (ADR-0019 `ux` job): reading level, colour contrast, tap-target
size, type-scale order, spacing grid — regressions fail the build.
Human handoff (not mechanizable): Nielsen heuristics, trauma-informed tone/voice,
information architecture, "is it actually intuitive." These stay Lucy's review.
```

### Verification (do this, don't just claim it)

Before declaring the receipt done, actually check — do not fill in Pass from memory:

- **Keyboard pass:** tab through the UI. Every interactive element is reachable, focus is
  visible, and nothing traps focus. (Covers 1, 3, 6.)
- **Resize pass:** view at ~360px and at desktop width. No horizontal scroll, nothing
  overlaps, primary actions stay reachable. (Covers 12, 13, 16.)
- **States pass:** trigger each screen's loading, empty, error, and success states and
  confirm each renders. (Covers 1, 5, 9, 19.)
- **Theme pass:** switch to the other theme and confirm legibility. (Covers 4, 15.)

For a high-stakes delivery, have a fresh reviewer (a subagent, or the user) run the same
four passes against the receipt; an independent check catches the Pass-from-memory items
your own eye glides over.

## Worked example of a single receipt row

This is the level of specificity each row should reach — claim, then evidence or fix.

**Example — heuristic 9 (error recovery), Pass:**
Status: Pass
Evidence / Fix / Reason: Form validation shows inline messages like "Enter a work email —
personal domains aren't allowed here" next to the field; the submit button re-enables
once fixed. No raw codes shown.

**Example — heuristic 7 (flexibility), Gap:**
Status: Gap
Evidence / Fix / Reason: Power users have no keyboard shortcut for the frequent "approve"
action. Fix: add `A` to approve the focused row and show the hint in a "?" shortcuts
overlay.

**Example — best practice 17 (gestures), N/A:**
Status: N/A
Evidence / Fix / Reason: Desktop-only internal admin console; no touch surface and no
swipe/long-press interactions exist, so there is nothing to give a fallback for.

## Keeping the language consistent

Use one term per concept across the whole build and receipt, so nothing has to be
re-interpreted: "component" (not widget/element for the same thing), "token" (not
variable/setting), "flow" (not journey/path), "state" for the five screen states. One
vocabulary is itself a usability property — of your own output.
