# ADR-0008 — A "friends can hurt you" framing screen, named without "abuse"

**Status:** Accepted — 2026-11-12.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local, no verdict — the product stance this follows), [ADR-0007](0007-free-text-intake-and-manual-pattern-resonance.md) (the `/reflect` flow this sits before). Implements backlog card **1.2.1** (friends can be abusive). The on-device library of tactic *definitions* (E2) stays out of scope.

---

## Context

Card **1.2.1** asks for framing, shown early and gently, that **a friend can be harmful** and that **questioning a friendship is reasonable, not betrayal** — with real friendship examples — to ease the guilt that blocks recognition. Its **Task Goals** are explicit: *"ease the guilt that blocks recognition,"* not label the relationship.

The card's acceptance wording uses the phrase *"a friend can be abusive."* Taken literally, that puts the word **"abuse"** on an early, upfront screen — which cuts against the core of Iris: it is a **recognition** tool that helps a person *arrive at* that word in their own time, if at all, **before they ever have to call it "abuse"** (CLAUDE.md; ADR-0001 "no verdict / no diagnosis"). Naming it up front plants the conclusion instead of letting the user reach it. That is the one move the product is built not to make.

Two constraints bound the copy:

- **No verdict, recognition before naming (CLAUDE.md, ADR-0001):** the app reflects; it does not label the friend or the friendship. An early screen must not tell the user what their situation *is*.
- **Plain language (project content rule):** Iris copy reads at ~a 12-year-old's level — short sentences, everyday words, no clinical terms ("coercive," "abusive," "dynamic").

## Decision

Build card 1.2.1 as its own short, calm screen at **`/friendships`**, and phrase the framing as **"friends can hurt you too,"** not "friends can be abusive." The word **"abuse" / "abusive" does not appear.** The screen:

1. Says plainly that a friend can hurt you, and that it is not always loud or obvious — it can be small things over a long time.
2. Gives **2–3 real friendship examples** of the subtle, drip-over-months kind, written as "some people…" / "a friend might…", never "your friend."
3. Reassures that **wondering about a friendship is reasonable — it is not betrayal or disloyalty.**
4. Is **non-directive**: it never says the user's own friendship is one of these, and never pushes a next step.
5. Is **skippable** (a soft, secondary link from home — not the primary "Begin"; "Begin" still goes straight to `/reflect`) and **reachable again later** (a quiet link from `/reflect`).

**Route choice:** `/friendships` is deliberately the first of a planned audience set — `/work` and `/family` will hold the parallel framing for the roadmapped Trapped Professional and Second-Guesser personas. `/about` is reserved for a future app-level page, not used here.

## Options considered

**"Friends can hurt you," no "abuse" (CHOSEN).** Faithful to recognition-before-naming and "no verdict"; meets the card's *intent* (ease guilt, grant permission) without planting the label; plain-language friendly.
_Cons:_ departs from the card's literal acceptance wording — recorded here so the deviation is deliberate and on the record, and noted on the ticket.

**Use the card's literal "a friend can be abusive."** Matches the card word-for-word.
_Rejected:_ names "abuse" on an upfront screen, which contradicts ADR-0001's no-verdict stance and the product's whole reason for existing. The card's acceptance is read in the spirit of its stated Task Goal, which this satisfies.

**No separate screen — fold the framing into home or `/reflect`.**
_Rejected:_ the card calls for content that is skippable and reachable again on its own; a dedicated route gives that, and sets up the `/work` + `/family` pattern.

## Consequences

- **Better:** the guilt-easing permission the card is really for, delivered without labelling; a clean audience-route pattern (`/friendships` → future `/work`, `/family`); nothing sensitive is stored or sent (static copy, device-local stance untouched).
- **Costs / deviation:** on-screen wording differs from the card's literal text; the ticket carries a note to that effect (Lucy owns board status). No data model, storage, or network change — this is static content only.
- **Scope held:** E2's tactic *definitions* remain out of scope; this screen only frames, it does not define tactics.

## Confirmation (how we hold the copy to this)

- **Observed (review):** the word "abuse"/"abusive" appears nowhere on `/friendships`; examples are phrased about "some people," never "your friend"; the screen is reachable from home as a secondary link and from `/reflect`, and "Begin" still goes straight to the entry flow; no next step is pushed.
- **Reading level:** copy reviewed at ~12-year-old level (short sentences, plain words).
- **Still future:** executable @behavioural tests (the framing is reachable + skippable; no "abuse" string) are owed to the QA + CI/CD challenge, recorded here as owed, not done.

## Next steps

1. Add `app/friendships/page.tsx` with the framing copy (Lucy approves the words).
2. Link it: a secondary link on `/` and a quiet link on `/reflect`.
3. Later: `/work` and `/family` as the parallel persona-framing routes (out of scope for MVP #1).
4. In the QA challenge: write the @behavioural tests this ADR owes.
