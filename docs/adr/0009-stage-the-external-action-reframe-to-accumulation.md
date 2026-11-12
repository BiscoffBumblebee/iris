# ADR-0009 — Stage the "what was done to you" reframe to the accumulation view, not the first summary

**Status:** Accepted — 2026-11-12.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (no verdict / no diagnosis — the stance this protects), [ADR-0007](0007-free-text-intake-and-manual-pattern-resonance.md) (the `/reflect` flow whose reflection screen this is about). Concerns backlog card **1.3.1** (recognition summary & reframe) and the roadmapped Epic **E3** (accumulation / timeline, cards 3.2.x). Grounded in the **FOG** framework (Fear, Obligation, Guilt).

---

## Context

Card **1.3.1** describes the core mechanism of Iris: shifting the user from *"what's wrong with me?"* to *"what was done to me?"* Its acceptance asks the recognition summary to frame recognised patterns as **external actions, not personal failings.**

A self-review of the reflection screen (QA pass, Code & Launch) found the summary does not state that reframe explicitly. The obvious fix is to add a line like *"these are things that were done to you, not flaws in you."* on the first reflection.

Doing that on **first contact** carries a real risk. A first-time user is usually still in the fog and still loyal to the friend. A summary that — on their very first use — tells them *the friend did this to you* reads as the app taking a side against someone they love. The most likely reaction is not relief but **"no, it's not that bad, I'm overreacting"**, which produces guilt and backtracking. That is the exact FOG loop (Fear / Obligation / Guilt) Iris exists to loosen; an early, app-asserted accusation tightens it instead. So the literal card wording, shown at first contact, can work **against** recognition.

The reframe lands safely when it is **earned by the user's own record** rather than asserted by the app. That is what **E3 (accumulation / timeline)** is for: after someone logs several moments over time, the pattern becomes undeniable *from their own entries*. At that point, reflecting "look at what kept happening to you" is the user's own evidence, not the app accusing anyone — far harder to backtrack from, far less accusatory. Card 1.3.1's own background is about accumulation ("small moments get fuzzy… doubting your memory"), so the strong reframe was always really a **post-accumulation** moment.

## Decision

Deliver the reframe in **two stages**, placed by how much the user has used Iris:

1. **First reflection summary (now, card 1.3.1 — `/reflect`):** stays **gentle and self-validating.** It validates *the user* — their feelings and the act of noticing — and names recognised patterns, but it does **not** assert "your friend did this to you." The external-action language stays at the level of the pattern descriptions (e.g. a pattern's `summary`), as something the user may recognise, never a verdict delivered to them. This is treated as **correct for first contact**, not as a gap to patch.

2. **Accumulation / timeline (later, Epic E3, cards 3.2.x):** the stronger *"what was done to you"* reframe appears here, **earned by the user's own repeated record.** Even here it is phrased to **validate the user, not accuse the friend** — e.g. *"This has a name. It's a known pattern, and it isn't something wrong with you."* — which externalises the experience (it is real, it has a name, others live it) **without** a judgment of the person.

Consequently, **card 1.3.1's "external actions, not personal failings" criterion is partly satisfied now and partly deferred to E3 by design** — not left undone by oversight.

## Options considered

**Stage the reframe; keep the first summary gentle (CHOSEN).** Protects against early guilt/backtracking (the FOG loop); delivers the strong reframe where the user's own evidence carries it; faithful to "no verdict."
_Cons:_ 1.3.1's signature line isn't on the first screen, so read literally the card looks partly unmet until E3 ships; the strongest moment of the product waits for accumulation.

**Add the explicit "done to you" reframe to the first summary now (card-literal).** Matches 1.3.1's wording immediately.
_Rejected:_ high risk of reading as accusing the friend on first contact, triggering guilt and backtracking — the opposite of recognition. Trades long-term recognition for literal card compliance.

**Drop the strong reframe entirely.** Simplest.
_Rejected:_ the "what was done to me" shift is the core mechanism of Iris; dropping it guts the point. The question is *when*, not *whether*.

## Consequences

- **Better:** first contact stays safe and non-accusatory; the strong reframe arrives when it is credible and hard to backtrack from; consistent with ADR-0001 (no verdict) throughout.
- **Costs:** the full force of 1.3.1 depends on E3 existing, so 1.3.1 cannot be "fully Done" on reframe grounds until E3's timeline ships; this must be tracked, not forgotten.
- **Guard rail for future copy:** no screen asserts "your friend did X to you" as an app verdict; externalising language is either (a) a pattern the user may recognise, or (b) earned by the user's own accumulated record. This principle applies to all future copy, including the planned language/tone pass.

## Confirmation

- **Observed (review):** the first reflection summary validates the user and names patterns without an app-asserted accusation of the friend.
- **Still future:** when E3 is built, confirm the timeline reframe validates the user (not accuses the friend) and only appears after real accumulation; executable @behavioural tests for both stages are owed to the QA + CI/CD challenge.

## Next steps

1. Leave `/reflect`'s reflection screen gentle (no "done to you" line added now).
2. When E3 (3.2.x timeline) is built, place the earned reframe there, phrased to validate the user.
3. Re-note card 1.3.1: reframe partly satisfied now, strong reframe deferred to E3 by design (not an oversight).
