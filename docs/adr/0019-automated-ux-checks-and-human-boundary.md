# ADR-0019 — Automated UX checks in CI, and the UX code-vs-human boundary

**Status:** Proposed — 2026-11-27 (pending Lucy's confirmation; becomes Accepted when built).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0016](0016-ci-cd-pipeline.md) (treated `ux-check` as a build/lint proxy + human
handoff — this ADR refines that line); the `ux-check`, `usability-ux-universal-design`, and
`universal-accessibility-wcag` skills; the plain-language ~12-year reading-level rule.

---

## Context

ADR-0016 wired the Week 1 `ux-check` skill into CI only as a **build/lint proxy**, with everything
else a human handoff — honest, because a Nielsen-heuristic review isn't a script. But several UX
properties are **measurable** (ratios, sizes, reading grade), and Lucy wants those **mechanized** so
they're enforced on every push, while the genuinely judgment-based parts stay an explicit human
handoff. The decision this ADR records is **where that line sits** — which UX checks become code, and
which are documented as human-only (the same code-vs-human boundary ADR-0016 drew for the skill gate).

## Decision

**Mechanize (new/extended CI checks):**

1. **Reading level** — Flesch Reading Ease / Flesch–Kincaid grade over site copy + the patterns
   library, target ≈ a 12-year-old reading level. Prefer a small local/OSS function over a heavy dep.
2. **Colour contrast + tap-target size** — `axe-core` (via `@axe-core/cli` or Playwright + axe)
   against the running preview: WCAG 2.2 AA contrast (4.5:1 text / 3:1 large & UI) and target-size
   (24×24 min, 44×44 preferred).
3. **Type scale** — a static assertion that the MUI theme's typography tokens keep the intended
   hierarchy (h1 > h2 > … > body), read from the theme file.
4. **Spacing grid** *(optional)* — a static check that spacing uses the MUI 8px-grid tokens.

Wire these into CI (extend the `accessibility` job or add a `ux` job).

**Keep human (documented handoff in the `ux-check` Receipt — the recorded boundary):** Nielsen's 10
heuristics, trauma-informed tone and voice, information architecture / navigation sense, and "is this
actually intuitive." These are **not mechanizable** and stay Lucy's manual review — stated plainly so
the automated slice is never oversold as the whole of UX.

## Options considered

**axe-core + local Flesch + static theme checks (CHOSEN).** Targets exactly the measurable properties;
axe is the standard, free a11y/UX engine. _Cons:_ contrast/target checks need a **built + served
preview** in CI (added complexity; flagged).

**Lighthouse CI instead.** _Deferred:_ heavier, also covers performance — worth its own task/ADR
later, not folded in here.

**Leave UX as build/lint proxy only (status quo, ADR-0016).** _Rejected:_ it mechanizes none of the
measurable properties Lucy specifically asked to automate.

## Consequences

- **Better:** measurable UX properties are enforced every push; the human/mechanical boundary is
  explicit and recorded, so neither side is oversold.
- **Costs:** CI must build + serve a preview for the axe pass (slower, more moving parts); a reading-
  level threshold to agree and maintain.
- **Named limitation:** automated checks cover ratios/sizes/reading grade only — the heuristic and
  tone review that most shapes Iris's trauma-informed UX remains human by design.

## Confirmation

- Copy written above the reading-grade target → the reading-level check **fails**. A below-threshold
  contrast pair or an undersized tap target → the axe check **fails**. Revert → passes.
- **Mutation proof (`verifiable-quality-gates`):** a fixture page with a known contrast failure and
  one with over-grade-level copy must each be caught, or the meta-test fails.

## Next steps

Engineering **UX task**, on its own branch + PR. Implement the checks, add the mutation fixtures,
update the `ux-check` Receipt to state the mechanized-vs-human split, run `judge-arch` before the PR.
Sequence relative to ADR-0018 on `ci.yml`.
