# Iris — mini hand-off for Cowork (2026-11-23)

> Short pick-up note. Full context: `docs/Iris-handoff-2026-11-23-recognition-core.md`
> and the standing brief `docs/Iris-week6-claude-instructions.md`.

## Where things stand right now

- **MVP #1 recognition core is code-complete and build-verified.** Scope fixed by
  **ADR-0015** (recognition core only; E3/E4/E5-extras → Release 2).
- **Ticket 1.1.2** (pattern → `/library#slug` links) is built and locally verified:
  `npm run lint` and `npm run build` both pass. A lint error was fixed this session —
  the `/library` highlight effect called `setState` synchronously in the effect body
  (`react-hooks/set-state-in-effect`); it's now deferred into a `requestAnimationFrame`
  callback. Visually unchanged.
- All of this is **committed on branch `feat/mvp1-recognition-core` (commit `985712f`)**,
  **not yet pushed.** `main` does not have it yet.

## What's left (owner: Lucy)

1. **Push `feat/mvp1-recognition-core` → open PR.** Run a `judge-arch` review first and log
   it to `docs/arch-reviews/` (per working rules — no PR without it).
2. **Run Test Case #9** (`docs/Iris-qa-testcases-9-pattern-match-read.md`) on the live app
   and fill in Actual Results. Then move **1.1.2** Blocked → Testing → Done.
3. **Run 2.1.1's real test** (`docs/Iris-qa-testcases-4-tactic-library.md`) before moving
   2.1.1 → Done — the 8/8 previously on its card belonged to 2.2.1.
4. **Kanban housekeeping:** move 1.3.1 / 5.1.1 → Done (TC#8, TC#6 passed); label the
   E3/E4/E5-extra cards "Release 2"; delete the stray empty card in Requirements.

## Bigger graded work still open (deadlines loose)

- **Week 5 CI/CD pipeline** — not started. GitHub Actions, ≥3 blocking checks, deliberate-break
  test, Week 1 skill gate. Write the testing/CI ADR with it.
- **Week 6 pentest remediation** — F1 security headers/CSP (`next.config.ts`), F2 generic API
  errors, F3 rate limiting; these + SEC-1…8 BDD become checks in the Week 5 pipeline.
- **Submit Week 4 & 5** (~Nov 29–30) and **Week 6**. Lucy writes the "What I Did / What I
  Learned" narratives herself — never AI.

## Working rules (unchanged)

Device-local test on every change (ADR-0001); no verdict/diagnosis (ADR-0009); ADR before
significant code; `judge-arch` before any PR; Claude writes BDD + test-case docs, **Lucy runs
the manual tests and sets Done**; branch first, commit/push only when Lucy asks.
