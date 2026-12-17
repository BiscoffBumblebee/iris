# ADR-0026 — Emergency guidance is always visible on /help

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0013](0013-crisis-safety-resources-help-route-region-aware.md) (region-aware help
route — this refines its loading behaviour); [ADR-0024](0024-structured-data-jsonld.md) (the
`/help` FAQ whose emergency answer must be visible); the Quick Exit / crisis-safety constraints.

---

## Context

`/help` is region-aware (ADR-0013): it reads the signed-in account's saved region and shows named
local helplines. The emergency callout (local emergency numbers) previously lived **inside** the
`loading ? … : regionHelp ? … : …` branch, so during the brief region lookup — and in the
server-rendered HTML, where `loading` is still `true` — **no emergency guidance showed at all**.

The AEO content work surfaced this: the "What should I do in an emergency?" FAQ answer (ADR-0024)
was absent from the initial HTML because the emergency text only rendered after hydration. For a
crisis page, the baseline safety message must **never** be gated behind a loading state.

## Decision

Render the emergency callout **unconditionally**, outside the loading/region branches:

- It shows the **generic local-emergency-numbers line by default** (112 / 999 / 911 / 000), so it is
  present in the server-rendered HTML, during the region lookup, and before any region is saved.
- It **upgrades to the saved region's specific emergency number** once that region is known.
- The **region-specific helpline lines remain loading-gated** (unchanged — only the emergency
  baseline is always-on).

## Options considered

**Always-render the emergency baseline, upgrade when region known (CHOSEN).** Safest; the one
message that matters in a crisis is never hidden, and it makes the emergency FAQ answer honest
(present in the initial HTML).

**Drop the emergency FAQ entry instead.** _Rejected:_ removes a genuinely useful answer and leaves
the underlying gap — emergency info still hidden during loading.

**Leave as-is (emergency inside the loading branch).** _Rejected:_ a crisis page that shows no
emergency guidance until a background lookup resolves is the wrong default.

## Consequences

- **Better / safer:** emergency guidance is always on screen; the ADR-0024 emergency FAQ answer is in
  the initial HTML (and the ADR-0025 "schema matches content" check can rely on it).
- **Minor cost:** a signed-in user with a saved region sees a brief generic→region swap of the
  emergency number as their preference loads.
- **Named limitation:** the region-specific *helpline lines* still appear only after auth resolves
  (unchanged by this ADR).

## Confirmation

- `/help` initial server-rendered HTML contains the emergency-numbers line and all four numbers
  (verified 2026-12-16). Removing the always-on callout drops it from the SSR HTML.

## Next steps

Shipped with the AEO content pass. The ADR-0025 CI gate checks that the emergency FAQ answer
text is present in the served HTML, so a regression here is caught.
