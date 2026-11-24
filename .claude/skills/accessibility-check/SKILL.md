---
name: accessibility-check
description: Build and review interfaces so they are accessible to the widest possible audience and meet WCAG 2.2 Level AA, every time. Use this whenever you create, redesign, or review any web interface — a React/HTML/CSS app, screen, page, component, form, table, chart, modal, media player, document, or flow — even when the user only says "build me X" and never mentions "accessibility," "a11y," "WCAG," or "screen readers." Trigger it before writing interface code and again before delivering. It runs a gated workflow, applies concrete WCAG 2.2 thresholds, and produces an auditable Accessibility Receipt that separates what was verified in code from what must still be tested by a human with assistive technology.
---

# Accessibility Check

## What this skill is for

Accessibility slips when it depends on remembering two dozen rules under deadline. This
skill makes the rules fixed and checkable: concrete thresholds (contrast ratios, target
sizes, WCAG success criteria) instead of "make it accessible," worked in a set order,
ending in an **Accessibility Receipt** that records each criterion as met, missing, not
applicable, or — importantly — *needs human/AT testing*.

Two things stay fixed because they are what make outcomes reproducible: the numeric
thresholds (they are standards, not preferences) and the receipt. Everything else —
exactly how you build a given component — stays open to judgment, as long as it clears
the thresholds.

## The boundary that must never blur: what code can prove vs. what a person must test

Automated and code-level review catches only about a third to a half of real
accessibility barriers. The rest depends on how assistive technology actually speaks and
behaves, and on real people using it. So every item in this skill is one of two kinds:

- **Code-verifiable** — you can confirm it by reading or running the markup, styles, and
  logic: semantic elements, contrast math, target sizes, alt attributes, label
  associations, heading order, language attributes, table structure, link text, ARIA
  names/roles/states, reduced-motion handling, autocomplete attributes, caption tracks,
  document alternatives, performance signals. Do these yourself and record evidence.
- **Human / AT-required** — screen-reader output quality (NVDA, JAWS, VoiceOver,
  TalkBack), real-device touch testing, caption accuracy and sync, usability testing with
  people with disabilities, and whether the build legally satisfies a given jurisdiction.
  **You do not pass these.** You record them as `HANDOFF` with a specific instruction for
  the human, and you never claim a screen reader "announces correctly" from code alone.

The person who asked for this build is the one who runs the human testing and owns the
legal determination. Your job is to make each handoff precise — tell them exactly what to
test and what good looks like — not to simulate or skip it.

## The one rule that makes this reproducible

Work the phases in order and do not start one until the previous has passed. Accessibility
built on a non-semantic foundation cannot be patched with ARIA later; fixing the
foundation is the cheaper path, which is why structure comes first.

## Workflow

### Phase 1 — Structure first (semantic HTML, language, tables, links)

Most accessibility comes free from correct HTML, and most ARIA bugs come from reaching
for ARIA instead of the right element. Before styling or scripting:

- **Elements that mean the thing:** `<button>` for actions, `<a href>` for navigation,
  `<input>`/`<select>`/`<textarea>` for fields, `<nav>/<main>/<header>/<footer>/<aside>`
  for landmarks. Semantic HTML is always preferred over a `<div>` plus ARIA; ARIA is the
  fallback for genuinely custom widgets, not the default.
- **Headings:** one `<h1>` per page, then `<h2>`→`<h3>` in sequence with no skipped
  levels — screen reader users navigate by this outline. Headings mark structure, not font
  size.
- **Skip link + main landmark** (`<a href="#main-content">Skip to main content</a>` +
  `<main id="main-content">`) so keyboard users can bypass repeated navigation (SC 2.4.1).
- **Language (SC 3.1.1, 3.1.2):** declare the page language on `<html lang="…">` using a
  BCP 47 tag (`en`, `en-GB`, `pt-BR`), set `<meta charset="utf-8">`, and mark inline
  language changes (`<span lang="es">Hola</span>`) so screen readers switch pronunciation.
  For multi-language sites, offer a language selector rather than auto-detecting by
  location.
- **Data tables (SC 1.3.1):** `<table>` only for tabular data, never layout. Header cells
  are `<th>` with `scope="col"`/`scope="row"`; group with `<thead>`/`<tbody>`; add a
  `<caption>`. For multi-level headers use `id`/`headers`. Split overly complex tables.
- **Links (SC 2.4.4):** link text makes sense out of context ("Read our privacy policy",
  not "click here"); flag new tabs (`aria-label="Opens in new tab"`); distinguish links by
  more than color (underline or weight); wrap menus in `<nav>`.

**Gate:** correct semantic elements, a valid heading outline, landmarks and a skip link,
declared language, proper table markup, and descriptive links. Only then style and script.

### Phase 2 — Perceivable (contrast, text alternatives, media)

- **Contrast (SC 1.4.3, 1.4.11):** normal text ≥ **4.5:1**; large text (≥ 18.66px, or
  ≥ 14px bold) ≥ **3:1**; non-text UI (icon, control border, focus ring, chart stroke)
  ≥ **3:1** against adjacent colors. Compute the ratio for each pair rather than eyeballing
  it. Never carry meaning by color alone — add a label, icon, or pattern.
- **APCA enhancement (optional, for teams exceeding baseline):** document Lc values
  alongside the WCAG ratio — aim Lc ~75 for small body text, ~60 for 24px+/bold, ~45 for
  large or non-text, ~90+ for thin/critical text. APCA is guidance toward WCAG 3.0, not
  legal compliance, so it supplements the 2.2 ratios, never replaces them.
- **Alt text (SC 1.1.1):** meaningful images get concise descriptive alt (content +
  function, ~60–125 chars); icon-buttons describe the action ("Close menu", not "X");
  decorative images use `alt=""`; complex images (charts) get short alt plus a linked
  long description or data table; images of text include the text.
- **Media (SC 1.2.x):** pre-recorded video needs captions (dialogue + speaker + non-speech
  sound) and audio description or a full transcript; live video needs real-time captions;
  audio-only needs a transcript. Embed captions via `<track kind="captions" srclang>`;
  no autoplay with sound; player controls are keyboard-operable and labeled. *Caption
  accuracy and sync are HANDOFF.*

**Gate:** every color pair meets its ratio, every image has correct alt, every media
element has its text-alternative markup present. Only then wire up interaction.

### Phase 3 — Operable (keyboard, focus, targets, motion)

- **Keyboard (SC 2.1.1, 2.4.3):** everything operable by keyboard alone, in a logical tab
  order. Use `tabindex="0"` only to add custom widgets to the order and `-1` to remove;
  avoid positive values. Custom controls with `role="button"` need Enter/Space `keydown`
  handlers. Modals trap focus (Tab from the last focusable loops to the first) and restore
  focus to the trigger on close.
- **Focus visible (SC 2.4.7, 2.4.11, 2.4.13):** a visible focus indicator at least ~2px
  thick with ≥ 3:1 contrast; never `outline: none` without an equal replacement. Prefer
  `:focus-visible` so the ring shows for keyboard users. Keep focused elements clear of
  sticky headers with `scroll-margin-top`/`scroll-padding-top`.
- **Target size (SC 2.5.8):** interactive targets ≥ **24×24 CSS px** (expand with padding
  or a pseudo-element if the visual is smaller), spaced so they don't overlap; platform
  minimums are higher (44pt iOS, 48dp Android). Provide a non-drag alternative for any
  drag interaction (SC 2.5.7).
- **Motion (SC 2.3.1, 2.3.3):** nothing flashes more than 3 times/second, and avoid red
  flashing specifically (most likely to trigger photosensitive seizures). Honor
  `@media (prefers-reduced-motion: reduce)` by cutting non-essential animation, scroll/
  hover effects, and parallax. Make parallax, auto-playing carousels, and zooming content
  optional, and give every animated element a pause/stop control.

**Gate:** full keyboard pass works, focus is always visible, targets meet size, motion is
safe and respects the preference. Only then finish the semantics of dynamic content.

### Phase 4 — Understandable & Robust (forms, errors, ARIA, status messages)

- **Forms & labels (SC 1.3.1, 3.3.1–3.3.4):** every field has a real `<label for>`
  (placeholder is not a label); hints via `aria-describedby`; required fields use
  `required` plus a visible marker; related controls grouped in `<fieldset>`/`<legend>`.
- **Errors & recovery (SC 3.3.1, 3.3.3, 3.3.4, 3.3.6):** show the error next to the field,
  not only at the top; set `aria-invalid="true"` and tie it with `aria-describedby`; use
  `role="alert"` for messages that appear after submit; say *how to fix it* in words, not
  codes ("Password must be at least 8 characters and include an uppercase letter", not
  "Invalid"). For irreversible or high-stakes actions (delete, checkout) require
  confirmation and allow review/undo before commit.
- **Redundant entry & auth (SC 3.3.7, 3.3.8):** cut repeated entry with `autocomplete`
  tokens and "same as…" options; don't gate access behind a cognitive puzzle — offer
  accessible auth (email/SMS code, passkey, or an invisible/behavioral check).
- **ARIA names/roles/states (SC 4.1.2):** icon-only controls get `aria-label`;
  expand/collapse uses `aria-expanded` + `aria-controls`; toggles use `aria-pressed`;
  menus use `aria-haspopup`. Follow the WAI-ARIA Authoring Practices patterns for tabs,
  dialogs, comboboxes, accordions. Remove redundant ARIA (`<button role="button">`) and
  never `aria-hidden` real content.
- **Status messages (SC 4.1.3):** announce async changes without moving focus —
  `aria-live="polite"` for routine updates (results, saved), `assertive` for urgent ones
  (session expiry), `aria-atomic` where the whole region should re-read.

**Gate:** forms, errors, custom widgets, and live regions have correct accessible names,
roles, states, and relationships in the markup. Only then check responsiveness.

### Phase 5 — Responsive & zoom (SC 1.4.4, 1.4.10, 1.3.4)

Viewport allows zoom (`width=device-width, initial-scale=1`, never `user-scalable=no`).
Content reflows to a single column at 320px CSS width with no horizontal scrolling for
main content, and stays readable at 200% zoom. Use relative units (`rem`/`em`) from a
16px base. Don't lock orientation unless essential.

**Gate:** reflow at 320px and legibility at 200% confirmed. Only then check the wider
surface.

### Phase 6 — Beyond the screen (documents, performance, governance)

Accessibility doesn't stop at the interactive UI:

- **Downloadable documents (PDF etc.):** prefer an HTML alternative; where a PDF is
  necessary, tag it (headings, lists, table markup, image alt, labeled form fields,
  logical reading order), name it descriptively (`2026-annual-report.pdf`), and link an
  accessible HTML or plain-text equivalent. Inaccessible PDFs are one of the most common
  compliance gaps.
- **Performance as accessibility:** slow, heavy pages hurt users on older devices, poor
  connections, and assistive tech. Lazy-load non-critical JS, `defer`/`async` scripts,
  serve optimized/compressed images at the right size, avoid autoplay, prefer CSS over JS
  animation, and watch Core Web Vitals (LCP/CLS). Test throttled ("Slow 4G") with a
  screen reader on.
- **Governance (code-verifiable part):** publish an accessibility statement that is honest
  about current status and known limitations, and give users a "Report a problem" /
  accessibility-feedback path. The *legal sufficiency* of all this is a HANDOFF (below).

**Gate:** documents have an accessible path, performance signals are reasonable, and the
statement + feedback mechanism exist. Produce the receipt.

### Phase 7 — Produce the Accessibility Receipt, then verify and hand off

Walk every row below and record a status. **Produce the full receipt even for Pass and
N/A rows**, so the person can audit each judgment — especially N/A, which must be
justified by this UI, not by effort.

Statuses:
- **Pass** — code-verified; give the evidence (element, value, ratio, attribute).
- **Gap** — applies and is not met; name the fix.
- **N/A** — genuinely absent from this UI (e.g. "no video on this screen"); give the
  UI-specific reason. When unsure between N/A and Gap, choose Gap.
- **HANDOFF** — requires human/AT testing or a legal determination you cannot perform;
  write the exact test or question for the owner to run.

**Feedback loop:** fix every Gap and re-run its row before delivering. Deliver only when
each row is Pass, justified N/A, or HANDOFF, and always hand over the receipt with the
build.

## The Accessibility Receipt — required format

```
# Accessibility Receipt — <interface name> — WCAG 2.2 AA — <date>

Scope: <screens/components/documents reviewed, platform>

| # | Criterion (WCAG 2.2 SC) | Status | Evidence / Fix / Reason / Handoff test |
|---|-------------------------|--------|----------------------------------------|
| 1 | Semantic structure, landmarks, skip link (1.3.1, 2.4.1) | | |
| 2 | Heading hierarchy, single h1, no skipped levels (1.3.1) | | |
| 3 | Page language declared + language changes marked (3.1.1, 3.1.2) | | |
| 4 | Data tables: th/scope, caption, thead/tbody (1.3.1) | | |
| 5 | Links: descriptive out of context, not color-alone, new-tab noted (2.4.4, 1.4.1) | | |
| 6 | Text contrast ≥4.5:1 / large ≥3:1 (1.4.3) | | |
| 7 | Non-text contrast ≥3:1: controls, focus ring, charts (1.4.11) | | |
| 8 | Not color-alone for meaning (1.4.1) | | |
| 9 | Alt text: meaningful / functional / decorative / complex (1.1.1) | | |
| 10 | Keyboard operable, logical order, no traps except intended (2.1.1, 2.4.3) | | |
| 11 | Focus visible, ≥3:1, ≥~2px, not obscured (2.4.7, 2.4.11, 2.4.13) | | |
| 12 | Target size ≥24×24px + spacing; drag alternative (2.5.8, 2.5.7) | | |
| 13 | Forms: labels, hints, required, grouping (1.3.1, 3.3.1–3.3.2) | | |
| 14 | Errors: inline, role=alert, how-to-fix; confirm irreversible actions (3.3.1, 3.3.3, 3.3.4, 3.3.6) | | |
| 15 | Redundant entry + accessible auth (3.3.7, 3.3.8) | | |
| 16 | ARIA name/role/value on custom widgets; no misused ARIA (4.1.2) | | |
| 17 | Status messages via aria-live (4.1.3) | | |
| 18 | Motion: no >3 flashes/s, no red flash, reduced-motion, pause controls (2.3.1, 2.3.3) | | |
| 19 | Reflow at 320px, readable at 200% zoom, zoom not disabled (1.4.4, 1.4.10) | | |
| 20 | Media: captions, transcript/description markup present (1.2.1–1.2.4) | | |
| 21 | Downloadable documents (PDF) tagged or accessible HTML alternative provided | | |
| 22 | Performance supports access: lazy-load, optimized images, no autoplay, CWV | | |
| 23 | Accessibility statement + report-a-problem mechanism published | | |
| 24 | Screen-reader walkthrough of key flows (NVDA/JAWS/VoiceOver/TalkBack) | | HANDOFF |
| 25 | Real touch-device testing, incl. caption sync & gestures | | HANDOFF |
| 26 | Inclusive research + usability testing with people with disabilities (from early design) | | HANDOFF |
| 27 | Legal compliance mapping to jurisdiction (ADA / EAA / AODA / Equality Act); AA target; records | | HANDOFF |

## Summary
Pass: <n>   Gap: <n>   N/A: <n>   Handoff: <n>
Open Gaps to resolve before ship: <list, or "none">
Handoff tests/decisions queued for the team: <list>
```

### Verification (do, don't claim)

Run the checks you can before marking Pass:

- **Contrast:** compute each foreground/background ratio against its threshold; list the
  value. If the environment has Node and a browser, running axe-core or Lighthouse adds
  coverage — record the tool and result, but remember automated tools miss most issues, so
  a clean scan is not a Pass on the human/AT rows.
- **Keyboard:** trace tab order through the markup/logic; confirm focus handling in modals
  and menus and a visible ring on each stop.
- **Resize:** check the layout at 320px and 200% zoom for reflow and legibility.
- **Names/roles & language:** read every interactive element's computed accessible name
  from its markup, and confirm `lang` is set; flag any name that would be empty/ambiguous.
- **Tables & links:** confirm header associations and that link text stands alone.
- **Performance:** check for lazy-loading, deferred scripts, image formats/sizes, and no
  autoplay; note Core Web Vitals if a tool is available.

Then write each HANDOFF row as a runnable instruction, e.g. *"In VoiceOver, tab to the
status filter and confirm it announces its name, that it's a combobox, and its current
value."* For legal mapping, phrase it as a question for the owner (e.g. *"Confirm which of
ADA Title III / EAA / AODA applies and whether AA is sufficient"*). For a high-stakes
delivery, offer to have a fresh reviewer re-run the code-verifiable rows.

## Native mobile — handoff section (web-first skill)

This skill verifies web interfaces. For an iOS, Android, React Native, or Flutter build,
the same WCAG 2.2 goals apply but through platform accessibility APIs, and verification is
largely on-device — so treat native mobile as structured handoff:

- **iOS (UIKit/SwiftUI):** accessibility label/hint/value set on controls; Dynamic Type
  via semantic text styles (test 200–400%); targets ≥44×44pt; VoiceOver + rotor pass.
- **Android (Views/Compose):** `contentDescription` on controls; Material components or a
  `semantics` block for custom ones; live regions for dynamic content; targets ≥48×48dp;
  TalkBack pass; text scaling 200–400%.
- **React Native / Flutter:** `accessible`/`accessibilityLabel`/`accessibilityRole`/
  `accessibilityState` (RN) or the `Semantics` widget (Flutter).

For a native build, confirm the accessibility attributes in code (code-verifiable), then
write HANDOFF rows for VoiceOver/TalkBack and real-device testing — emulators are not
sufficient — for the person to run.

## Keeping the language consistent

One term per concept across build and receipt: "criterion" (a WCAG success criterion),
"code-verifiable" vs "handoff", "accessible name" (not caption/title for the same thing),
"landmark", "focus indicator". Consistent naming keeps the receipt auditable at a glance.

## Authoritative references

- WCAG 2.2 — https://www.w3.org/TR/WCAG22/
- WAI-ARIA Authoring Practices Guide — https://www.w3.org/WAI/ARIA/apg/
- WCAG2Mobile (WCAG 2.2 for mobile apps) — https://www.w3.org/TR/wcag2mobile-22/
- WebAIM contrast checker — https://webaim.org/resources/contrastchecker/ ·
  APCA — https://apcacontrast.com/
- WebAIM WCAG 2 checklist — https://webaim.org/articles/wcag2checklist/ ·
  WebAIM Million (PDF/a11y gaps) — https://webaim.org/projects/million/
- axe DevTools — https://www.deque.com/axe/devtools/ · WAVE — https://wave.webaim.org/
- PDF accessibility (WCAG techniques) — https://www.w3.org/WAI/WCAG22/Techniques/#pdf
- Law: ADA — https://www.ada.gov/ · EU EAA — https://ec.europa.eu/social/main.jsp?catId=1202 ·
  AODA — https://www.ontario.ca/laws/statute/05a11 · UK Equality Act — https://www.legislation.gov.uk/ukpga/2010/15
- Apple HIG Accessibility — https://developer.apple.com/design/human-interface-guidelines/accessibility ·
  Material Accessibility — https://m3.material.io/foundations/accessible-design/overview
