# ADR-0014 — Pre-fill the helpline region from a transparent, overridable location guess

**Status:** Accepted (direction) — 2026-11-20. **Implementation deferred** to a future slice (not built yet).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** builds on [ADR-0013](0013-crisis-safety-resources-help-route-region-aware.md) (`/help` shows region-aware lines from the saved `helpline_region`) and [ADR-0004](0004-client-side-auth-and-optional-account-upgrade.md) (where `helpline_region` is saved); constrained by [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local; nothing sensitive inferred or sent). A future enhancement for backlog card **5.3.1**.

---

## Context

`/help` (ADR-0013) shows a user's own country's named helplines only if they have **manually saved a region** on their account. Most users — especially those with no account — never will, so they fall back to the universal directory. The question (raised by Lucy): can we **pre-fill a sensible region guess** so more people see local lines, **without** breaking the privacy promise or quietly profiling the user?

Ways to infer a region, and why most are wrong for Iris:

- **Browser Geolocation API** — returns *precise* coordinates and fires a *permission prompt*. On a safety app that is both overkill (we only need a country) and alarming (a prompt signals intent to a shoulder-surfer). Rejected.
- **A third-party IP-geolocation API** — no prompt, but it means sending the user's IP to an outside service, which is its own small leak and dependency. Rejected.
- **The host's edge-derived country** — Vercel exposes a rough **country code** computed from the IP at the edge (e.g. a request header), server-side, with no permission prompt and no third-party call. Country-level only; no precise location. This is the privacy-preserving option.

## Decision

1. **Pre-fill the region with an overridable guess from the host's edge-derived country code** (country-level only). No browser Geolocation API, no permission prompt, no third-party location service, no precise coordinates.
2. **A saved region always takes precedence over the guess.** The guess only fills in when the user has set nothing.
3. **Be transparent (Lucy's requirement).** Whenever a guess is used, `/help` must show accompanying text that explains, in plain language (~12-year-old reading level):
   - **why** — so it can show helplines for the user's area;
   - **how** — it is a *rough, country-level* guess from their internet connection, **not their precise location, and nothing about where they are is tracked or stored**;
   - **that they can change or clear it** with one tap.
   Example copy: *"These helplines are for [country]. We guessed that roughly from your internet connection so we could show you local options — it's not your exact location, and nothing is saved. Change this."* The note is **required**, not optional: a guessed region is never shown without it. **Transparency beats silent inference.**
4. **The universal directory and emergency guidance are always present**, so a wrong guess (VPN, travel) never leaves the user stuck.
5. **Nothing extra is stored.** The country is derived per-request from the IP the server already sees; it is not persisted unless the user chooses to save it as their region (ADR-0004). No new location data is kept.

## Options considered

**Edge-derived country, overridable, with a transparency note (CHOSEN).** No prompt, no third party, country-level, honest about itself; saved region wins; directory always present as the safety net.
_Cons:_ an IP-derived guess can be wrong (VPN/travel); requires `/help` (currently client-rendered) to read a server-side header, a small restructure; infers *something* about the user, which is why transparency + override are mandatory.

**Browser Geolocation API.** Precise, standard.
_Rejected:_ permission prompt + precise location — alarming and excessive on a safety app.

**Third-party IP-geolocation API.** Country-level without a prompt.
_Rejected:_ sends the user's IP to an outside service; new dependency and leak.

**Do nothing — explicit saved region only (the ADR-0013 status quo).** Zero inference.
_Kept as the fallback this layers on top of:_ fine, but most users never set a region and so never see local lines. The chosen approach improves reach while keeping explicit choice authoritative.

## Consequences

- **Better:** many more users — including those with no account — see real local helplines without any setup, while keeping explicit choice authoritative and the directory as a universal safety net.
- **Costs:** the guess can be wrong (handled by the visible override + the always-present directory); `/help` must read the country server-side (a restructure from its current client-only render); we take on the honesty obligation of the transparency note.
- **Guard rail:** never a permission prompt; never precise location; never a third-party location call; the guess is always overridable; the transparency note always shows; a saved region always wins; no new location data is persisted (ADR-0001).

## Confirmation

- **Owed when built:** a BDD scenario — *a guessed region is shown transparently and can be overridden* — plus a test that a saved region beats the guess and that the directory + emergency guidance remain present when the guess is wrong or absent.
- **Limitation:** not implemented yet; this ADR records the decided direction, not working code.

## Next steps (the open implementation questions)

1. Read the edge country header server-side (a server component or route handler for `/help`, or an edge read that hydrates the client view).
2. Decide precedence and lifetime: saved region > guess; keep the guess ephemeral (per-request) unless the user saves it.
3. Write the transparency copy and the one-tap change/clear control.
4. Add the BDD scenario above and wire it into CI.
