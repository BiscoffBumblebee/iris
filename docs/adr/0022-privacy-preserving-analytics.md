# ADR-0022 — Privacy-preserving analytics (no session replay; minimized GA4)

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0021](0021-seo-aeo-strategy-and-privacy-scoped-indexing.md) (indexing boundary);
[ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local; no entry content
leaves the device); the Quick Exit / no-traces hard constraints and the CLAUDE.md rule "no analytics
that capture entry content." CI guard in [ADR-0025](0025-seo-aeo-ci-gate.md).

---

## Context

We want basic insight into whether people find and use the public informational pages, and a presence
in Google Search Console benefits from a linked analytics property. But Iris is a privacy-first,
abuse-recognition tool: analytics must never observe the sensitive tool surfaces, must never capture
what a person writes, and must leave no trace that could expose someone. This ADR records how we add
analytics **without** betraying that promise.

## Decision

- **No Microsoft Clarity (or any session-replay / heatmap tool).** Replaying a visitor's session on a
  DV-adjacent tool is fundamentally incompatible with the no-traces constraint. (Clarity is an
  optional tool, not a required one.)
- **Google Analytics 4, in a minimized configuration:**
  - IP anonymization on; **Google Signals / ads personalization off**; no demographics; data
    retention set to the minimum.
  - **Loads only on the public informational pages** (`/`, `/library`, `/help`, `/friendships`) —
    **never on `/reflect` or `/account`.**
  - **Never receives entry content or free-text** — only standard page-view signals on info pages.
  - **Consent-aware:** respects a decline; prefer a cookieless / consent-gated load so a visitor who
    does nothing is not tracked across sessions.
- Analytics **must be impossible to initialize on the tool routes** — enforced in code and guarded
  fail-closed in CI (ADR-0025).

## Options considered

**Minimized GA4, info-pages-only (CHOSEN).** Satisfies the GA requirement while scoping collection to
non-sensitive pages and stripping ads/identity signals.

**GA4 default config.** _Rejected:_ cookies, Google Signals, broad collection — wrong for this app.

**Cookieless privacy analytics (Plausible / Umami).** _Noted as the lighter fallback:_ genuinely
privacy-first, but the requirement names GA specifically, so GA-minimized is chosen; this remains the
fallback if GA can't be made acceptable.

**No analytics at all.** _Rejected:_ a named deliverable, and page-level insight on *informational*
pages is legitimate and low-risk when scoped and minimized.

## Consequences

- **Better:** meets the analytics requirement while honoring the privacy promise; a deliberate,
  documented refinement of "no analytics that capture entry content" — scope, not spirit, changes.
- **Costs:** careful route-gating + consent handling; a config to keep minimized over time.
- **Named limitation:** any third-party analytics is still a third party receiving page-view signals
  from info pages. Mitigated by scope (no tool routes), minimization (no ads signals, IP-anon), and
  the hard rule that no entry content is ever sent.

## Confirmation

- Network inspection: GA fires on the four info pages only, and **never** on `/reflect` or `/account`.
- GA property shows IP-anon on, Signals/ads off, minimal retention.
- ADR-0025 CI guard **fails** if the GA snippet can load on a tool route, or if any entry-content
  field is passed to analytics. Revert → passes.

## Next steps

Build in Phase D (after Lucy creates the GA4 property and shares the Measurement ID). Add the gated,
minimized snippet + consent handling; verify the route-gating by network inspection; add the CI guard.
