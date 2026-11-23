# ADR-0015 — MVP #1 ships the recognition core; defer E3, E4, and the E5 extras to Release 2

**Status:** Accepted — 2026-11-23.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local, no
verdict / no diagnosis), [ADR-0009](0009-stage-the-external-action-reframe-to-accumulation.md)
(stages the strong "what was done to you" reframe to E3), [ADR-0010](0010-tactic-library-and-reflect-scope.md)
(library browse-only / `/reflect` scope). Concerns the **Build Plan** (Phases 1–2) and backlog cards
**1.3.1**, **1.1.2**, **E3** (3.1.1/3.2.1/3.2.2/3.3.1), **E4** (4.1.1/4.2.1/4.3.1/4.3.2/4.4.1/4.4.2),
and the **E5 extras** (5.1.2, 5.2.1).

---

## Context

The Build Plan sequences Iris across Phases 0–4 and leaves one MVP boundary **explicitly open**:
*"Is the pattern log (E3) in MVP?"* With Weeks 4–6 of the residency due at the end of November, and
the recognition engine, the friendship naming library, the "a friend can be abusive" framing, the
no-diagnosis signposting, and the crisis resources all already built and (mostly) tested, the
remaining question is how much of the Phase-2 **"decide & act" surface** belongs in MVP #1 versus
Release 2.

MVP #1 is scoped to **one persona** (the Confused Friend) and is, per the Vision & Scope, a
**recognition** tool — helping someone recognise and name patterns, not yet a logging / deciding /
acting tool. **E3** (over-time pattern log / timeline), **E4** (explore & decide), and the remaining
**E5** "act with support" cards all extend past recognition. They are also the **heaviest** remaining
build — E3 alone is a new on-device data model plus a timeline and tag-to-tactic UI.

## Decision

MVP #1 ships the **recognition core** and defers the decide/act surface.

**In MVP #1 (recognition core):**
- **E1 Clarity** — 1.1.1 ✅, 1.2.1 ✅, **1.3.1 at reduced scope** (see below), **1.1.2** (built last,
  per Lucy's standing "park until everything else is built + tested" instruction).
- **E2 Naming** — 2.1.1, 2.2.1 ✅ (plus the optional "Should" cards 2.3.1 / 2.3.2).
- **E5** — 5.1.1 signpost ✅, 5.3.1 crisis resources ✅.

**Deferred to Release 2:**
- **E3** (3.1.1, 3.2.1, 3.2.2, 3.3.1) — the pattern log / accumulation timeline.
- **E4** (4.1.1, 4.2.1, 4.3.1, 4.3.2, 4.4.1, 4.4.2) — explore & decide.
- **E5 extras** — 5.1.2 (honest "not covered" messaging), 5.2.1 (routes to belonging outside the group).

**1.3.1 reduced scope (this unblocks the card):** ship the validating, verdict-free recognition
summary that already lives at the end of `/reflect`, offering the two next-steps that do **not**
depend on deferred epics — **find support** and **close**. The *log* (E3) and *explore options* (E4)
next-steps, and the strong "what was done to you" reframe line (already staged to E3 by ADR-0009),
are deferred. 1.3.1 therefore moves from **Blocked** to **Testing** at this reduced scope; it is
**not** "fully Done" on reframe + next-step grounds until E3 / E4 ship (tracked, not forgotten).

## Options considered

**Recognition core only (CHOSEN).** Completes the stated MVP, fits the end-of-month deadlines, keeps
the safety/trust-critical surface small.
_Cons:_ the decide/act surface waits for Release 2; 1.3.1 and 1.1.2 carry explicit deferrals.

**Core + support (add the E5 extras 5.2.1, 5.1.2).** Rounds out the support side.
_Deferred:_ not required for a coherent recognition MVP under deadline; revisit in Release 2.

**Full Phase 2 (add E3 + E4).** The complete product surface.
_Rejected for MVP #1:_ heaviest build, pushes well past the current submissions, and moves the product
beyond recognition — the exact boundary the Build Plan left open.

## Consequences

- **Better:** MVP #1 is a complete, coherent recognition tool; deadline risk stays low; the heavy
  E3/E4 build is sequenced deliberately, not rushed under a deadline.
- **Costs:** 1.3.1's full force and its log/explore next-steps depend on E3/E4, so 1.3.1 is
  "reduced-scope Done," tracked for revisit; the decide/act value waits for Release 2.
- **Revisit trigger:** if Lucy moves faster than expected, or has spare time once Weeks 4–6 are
  submitted, re-open scope (core + support, then full Phase 2). Recorded as a gated reminder in the
  Week 6 Claude instructions.

## Confirmation

- **1.3.1 at reduced scope:** the BDD `.feature` (`features/reflect/recognition-summary.feature`) and
  the manual test case (`docs/Iris-qa-testcases-8-recognition-summary.md`) prove the summary is
  validating, verdict-free, lists only recognised patterns, and offers find-support + close.
- **Deferred cards** stay in Backlog, labelled **Release 2** — not Blocked-by-oversight.

## Next steps

1. Move 1.3.1 **Blocked → Testing** at reduced scope (Lucy sets the final column after her run).
2. 1.3.1's BDD `.feature` + test case doc are written to the reduced acceptance (done with this ADR).
3. Verify the current `/reflect` reflection view against the reduced acceptance — no code change
   expected; minor copy polish only if Lucy wants it.
4. Then **1.1.2** (built last). Keep E3 / E4 / E5-extras in Backlog, marked Release 2.
