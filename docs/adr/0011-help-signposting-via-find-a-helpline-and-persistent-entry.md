# ADR-0011 — Route to real help via an external directory, reachable from every screen

**Status:** Accepted — 2026-11-19.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local; no verdict / no diagnosis), [ADR-0004](0004-client-side-auth-and-optional-account-upgrade.md) (the optional account that stores `helpline_region`), [ADR-0009](0009-stage-the-external-action-reframe-to-accumulation.md) (keep contact non-accusatory), [ADR-0010](0010-tactic-library-and-reflect-scope.md) (the `/reflect` + `/library` signpost). Delivers part of backlog card **5.1.1** (routes to real help) and feeds card **5.3.1** (crisis & safety resources) under Epic **E5**. Research and sourced options: [`docs/Iris-helpline-signpost-options.md`](../Iris-helpline-signpost-options.md).

---

## Context

The help signpost on `/reflect` and `/library` (ADR-0010) *describes* "a domestic-abuse or support helpline" but **names no actual service**. Test Case #6 (card 5.1.1), step 2, failed on a live run for exactly this: there is no real route to reach. Two further gaps were logged: help is only present on those two screens (not every screen), and the saved `helpline_region` (ADR-0004) is never used.

Three things make this hard:

1. **Friendship framing.** Almost every *domestic-abuse* helpline is framed around partner/family abuse; a non-romantic friendship does not cleanly fit their remit. Iris serves the **Confused Friend**, so the route to help must be real *and* honest for a friendship, without implying Iris has judged the friend (ADR-0009, ADR-0001).
2. **Region.** A helpline is only useful if it is reachable from the user's country. The signpost is static copy shown to everyone, and Iris does not know the user's region unless they set one.
3. **Device-local (ADR-0001).** Whatever we add must not send anything about the user anywhere.

## Decision

1. **Route to help through an external directory — [Find a Helpline](https://findahelpline.com) (ThroughLine; 1,300+ lines in 130+ countries; WHO/IASP-endorsed).** The user taps through and picks their own country and topic. Iris names no per-region numbers in the app for now, so the route is real in *every* region and never goes stale.
2. **Make a help entry point reachable from every screen.** A quiet, persistent "Find a helpline" link in the global layout (`app/layout.tsx`, beside Quick Exit), so help is one tap away without finishing a reflection. It opens Find a Helpline in a new tab with `rel="noopener noreferrer"` (no referrer, no `window.opener`), carrying no entry content.
3. **Keep the in-flow signpost paragraphs** on `/reflect` and `/library` as the warm, contextual offer; the persistent link is the calm always-on route. Framed as a choice, never a command (ADR-0009).
4. **Defer region-localisation** (using saved `helpline_region` to pick a line) to card **5.3.1**, where a fuller region-aware resource surface with named specialist + general lines per region belongs. Find a Helpline covers the region need in the meantime by letting the user choose their country.

## Options considered

**External directory (Find a Helpline) + persistent link (CHOSEN).** One link, real and region-aware in every country, always current, no numbers to maintain; its own quick-exit fits our privacy model; carries no user data.
_Cons:_ a third-party dependency and an outbound link (the destination lands in the new tab's history); less control over branding/wording at the destination.

**Hard-code per-region numbers in the signpost.** Full control; works offline.
_Rejected for now:_ numbers go stale, must be maintained, and a static block can only show one region — it would show the wrong country's lines to most visitors. This is the *content* of card 5.3.1, done properly with region-awareness, not a quick signpost fix.

**Build a maintained resource database (new table + admin).** Region-aware, in-house.
_Rejected for now:_ far more than the step-2 fix needs; duplicates what Find a Helpline already maintains worldwide; revisit under 5.3.1 only if a curated in-app list proves necessary.

## Consequences

- **Better:** the signpost becomes a *real* route to help immediately; help is reachable from every screen (closes the persistent-entry gap); no per-region numbers to keep current; nothing about the user leaves the device.
- **Costs:** reliance on findahelpline.com staying available and well-maintained; an outbound link leaves a trace in the new tab's history (same honest limitation as Quick Exit — unavoidable for a real external route). Region-localisation and named per-region lines remain owed to card 5.3.1.
- **Guard rail:** the route is framed as a choice, names no verdict, and the EU/other named numbers stay out of the static app copy until 5.3.1 makes them region-aware. The persistent link must stay quiet enough not to alarm or clash with Quick Exit, and reachable by keyboard and screen reader.

## Confirmation

- **To observe (local):** the "Find a helpline" link renders on every route (`/`, `/reflect`, `/library`, `/account`, `/friendships`, intake), is keyboard-reachable, and opens Find a Helpline in a new tab; no network request carries entry content.
- **Owed:** the `@usecase:help-persistent-entry` BDD scenario (`features/support/signposting.feature`) wired into CI; Test Case #6 step 5 re-run (expected to flip to pass); region-localisation + named per-region lines under card 5.3.1 (then `@usecase:help-localised-by-region` can pass).

## Next steps

1. Add the persistent "Find a helpline" link to the global layout.
2. Card 5.3.1: build the region-aware resources surface from [`docs/Iris-helpline-signpost-options.md`](../Iris-helpline-signpost-options.md); then wire saved `helpline_region` to the helpline shown.
3. Confirm Find a Helpline numbers against each service's official site before any are named in-app (5.3.1).
