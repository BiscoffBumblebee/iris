# ADR-0010 — The tactic library is a browse-only surface; the in-flow /reflect step stays gentle

**Status:** Accepted — 2026-11-17.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (no verdict / no diagnosis; patterns are non-sensitive public reference content, never entry content), [ADR-0003](0003-supabase-schema-patterns-preferences-rls.md) (the `patterns` table + RLS), [ADR-0007](0007-free-text-intake-and-manual-pattern-resonance.md) (the `/reflect` free-text intake and manual resonance step), [ADR-0009](0009-stage-the-external-action-reframe-to-accumulation.md) (keep first contact non-accusatory). Delivers backlog card **2.1.1** (tactic library content) under Epic **E2**. Grounded in the **Power & Control Wheel** and **coercive control** frameworks, reframed for friendship.

---

## Context

Card **2.1.1** adds five more recognition patterns (bringing others in, being shut out, wanting to come first, coming on strong, making you doubt yourself) to the three starter patterns from Week 4. The question is **where they appear.**

The existing `/reflect` resonance step (ADR-0007) fetches **every** row from the `patterns` table and renders each as a "this feels familiar" checkbox, shown immediately after the user has written something raw. The three starters are deliberately the gentler ones.

Simply seeding the five new tactics into the same table would make them appear **in that in-flow step too**, growing it from 3 to 8 checkboxes and surfacing the heavier tactics (e.g. *making you doubt yourself* / gaslighting, *coming on strong* / love-bombing) at the most vulnerable moment — right after someone shares. That risks overwhelming a first-time user and reads closer to a checklist about their friend than a gentle reflection, cutting against ADR-0009's "keep first contact safe and non-accusatory."

A separate, calmer **browse** surface is the natural home for the fuller set: a library the user chooses to open and read at their own pace, away from the in-flow moment.

## Decision

1. **Add a boolean column `in_reflect` to `patterns`** (default `true`). It marks which patterns appear in the in-flow `/reflect` step.
2. **The three starter patterns keep `in_reflect = true`; the five library tactics are seeded with `in_reflect = false`** — browse-only.
3. **`/reflect` requests `/api/patterns?surface=reflect`**, which filters to `in_reflect = true`. The in-flow step keeps showing only the gentler starters.
4. **A new `/library` route reads `/api/patterns` (no filter) and shows EVERY pattern** — starters and tactics — as a read-only reference, ordered by `sort_order`. It is non-interactive (no checkboxes, no verdict), carries the same helpline signpost, and nothing is stored or sent.

`in_reflect` is a display-scope flag only; all patterns remain public, read-only reference content (ADR-0001 unchanged — no entry content here).

## Options considered

**Browse-only library + `in_reflect` flag (CHOSEN).** Keeps the in-flow step gentle and short; gives the heavier tactics a calm, opt-in home; one shared table and API; cheap, reversible flag.
_Cons:_ adds a column and a query param; `/reflect` and `/library` now diverge in what they show, which must be remembered when adding patterns.

**One shared pool — all 8 patterns in both `/reflect` and `/library`.** Simplest data model; matches "the library feeds the match" (card 1.1.2).
_Rejected:_ grows the in-flow step to 8 including the heaviest framings at the rawest moment; works against ADR-0009. Can be revisited later (e.g. flip specific tactics to `in_reflect = true`) if resonance should draw on more patterns.

**Separate `library` table.** Clean isolation.
_Rejected:_ duplicates schema, RLS, and the API for identical-shaped content; a flag on the one table is far less churn.

## Consequences

- **Better:** first contact stays gentle (3 starters); the full set is available to read in a calm, chosen context; adding a pattern to the in-flow step later is a one-field change (`in_reflect = true`).
- **Costs:** two surfaces now read the same table differently — new patterns must set `in_reflect` deliberately. The library's value depends on the seed migration being applied to Supabase; until then `/library` shows only the three starters.
- **Guard rail:** the heavier tactics are never surfaced as in-flow checkboxes without a deliberate decision; the library stays non-interactive and verdict-free (ADR-0001).

## Confirmation

- **Observed (local):** `/library` lists all eight patterns; `/reflect`'s resonance step lists only the three `in_reflect = true` starters (via `?surface=reflect`).
- **Still future:** executable `@behavioural` tests for both surfaces (the library browse list, and the reflect filter) are owed to the QA + CI/CD challenge; the seed migration must be applied to the live Supabase project for the tactics to appear in production.

## Next steps

1. Apply the two migrations (`..._add_in_reflect_to_patterns.sql`, `..._seed_tactic_library.sql`) to Supabase.
2. Card 2.1.1: content seeded; fuller example sets remain card 2.2.1.
3. Revisit later whether card 1.1.2 (pattern match) should let resonance draw on library tactics — if so, flip the chosen tactics to `in_reflect = true`.
