# ADR-0007 — Free-text behaviour + feeling intake, with manual pattern resonance

**Status:** Accepted — 2026-11-12.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local entries), [ADR-0005](0005-on-device-entry-storage.md) (on-device storage mechanism — this changes the *shape* of what is stored). Implements backlog cards **1.1.1** (combined intake) and partially **1.1.2** (pattern-match read). Touches open question **T13** (matching approach). Implemented by `lib/entries.ts` and `app/reflect/page.tsx`.

---

## Context

The first `/reflect` build inverted card **1.1.1**. The card asks the user to describe, in their own words, **what happened and/or how they felt** (stored as a linked pair), after which a separate step (**1.1.2**) surfaces any recognised patterns "tied to the user's own words." The build instead presented the pattern library up front as checkboxes and captured only a single optional note — so the user picked from patterns rather than starting from their own experience, and 1.1.1's acceptance ("create an entry with a behaviour, a feeling, or both"; "stored as a linked pair") was not met. Self-review during the Code & Launch Kanban pass caught this.

Reworking the intake forces a decision on **what connects the user's free text to patterns** (T13). Two constraints bound the choice:

- **Device-local (ADR-0001, hard constraint):** entry content — behaviour, feeling, note — **must never leave the device**. Any server-side or cloud matching is off the table.
- **No verdict / honest uncertainty (CLAUDE.md, card 1.1.2):** Iris reflects, it does not diagnose. A matcher that silently mislabels sensitive text would breach this.

The pattern library (`public.patterns`) has **no keyword/tag column** — it carries `summary`, `examples`, `reflection`, `consider_next`, but nothing to match free text against. Automated text→pattern matching would therefore need a schema migration, a re-seed with match data, an on-device matcher, and tuning to avoid false matches.

## Decision

Two parts:

1. **Intake (1.1.1).** Replace the pattern-picker intake with a free-text form: **"What happened?"** (behaviour) and **"How did you feel?"** (feeling), at least one required, plus an optional **"Anything else to add?"** note. Gentle examples appear as *placeholder* text on the two main fields (they vanish on typing, so they illustrate the kind of thing without steering content); the note field is left open. The word "abuse" appears nowhere. The entry is stored on-device as a **linked pair**: `{ behaviour, feeling, familiarSlugs, note }`.

2. **Matching (T13, for MVP1): manual resonance, not automated.** After intake, show the pattern library as *"Here are patterns people sometimes notice. Do any fit what you described?"* and let the user mark what resonates. The reflection then shows the user **their own words back** alongside the patterns they marked, plus helpline signposting. **Automated** text→pattern matching is **deferred** to a later ADR/ticket.

## Options considered (for the matching half)

**Manual resonance (CHOSEN).** Fully on-device; ships now with no schema change; the user — not the app — decides what fits, so there is no risk of the tool mislabelling sensitive input. Faithful to "no verdict" and "honest uncertainty," and it fully satisfies 1.1.1.
_Cons:_ 1.1.2's *automated* read is not yet delivered; the user does more of the connecting themselves. Acceptable at MVP1 — it is honest, not a shortcut.

**Automated on-device matching.** The app reads the text and surfaces patterns itself.
_Cons:_ needs a keyword/match column + migration + re-seed + an on-device matcher + tuning; real false-match risk on sensitive text against the "no verdict" rule; a larger build landing right before submission. **Deferred** to its own ADR under T13.

**Server-side / model matching.** **Rejected outright** — sending entry text off-device violates ADR-0001.

## Consequences

- **Better:** 1.1.1 is met (free-text behaviour+feeling as a linked pair, on-device); the flow starts from the user's own words; nothing sensitive leaves the device; the reflection now echoes the user's words back (fixing that they were previously saved but never shown).
- **Costs:** the `Entry` shape changes (`familiarSlugs + note` → `behaviour + feeling + familiarSlugs + note`); any entry saved by the old build keeps its old shape in localStorage, so reads tolerate missing `behaviour`/`feeling` (treated as empty). Automated matching remains open under T13.
- **Guard rail:** all entry access stays in `lib/entries.ts`; no entry field reaches a network call.

## Confirmation (how we hold the code to this)

- **Observed:** intake saves a linked pair and reloads across refresh; with only a feeling, or only a behaviour, the flow proceeds; with neither, "See my reflection" is unavailable; the reflection renders the user's own words.
- **Still future:** executable tests for the above (the Gherkin/BDD + the device-local guard test) are deferred to the **QA + CI/CD** challenge, where they belong; this ADR records them as owed, not done.

## Next steps

1. Update `lib/entries.ts` (`Entry` shape + `saveEntry` signature) and rework `app/reflect/page.tsx` (intake → resonance → reflection).
2. Later, under T13: decide whether to add an automated on-device matcher (new ADR), which would add the keyword/match column to `patterns`.
3. In the QA challenge: write the @behavioural and device-local-guard tests this ADR owes.
