# ADR-0024 — Structured data (schema.org JSON-LD) for AEO

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0021](0021-seo-aeo-strategy-and-privacy-scoped-indexing.md) (AEO strategy);
[ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (no entry content / PII in any
machine-readable output); validity guarded in [ADR-0025](0025-seo-aeo-ci-gate.md). Pattern content is
framework-grounded (Power & Control Wheel, coercive control, FOG) and must never read as a verdict.

---

## Context

Answer engines quote sources they can parse. **Structured data** (schema.org) labels page content so
a machine knows exactly what it is — an FAQ, an application, a defined term — which makes Iris's
informational content easier to understand and reuse. It must carry **no personal data and no entry
content**, and must describe only public, framework-sourced material without implying a diagnosis.

## Decision

Add **JSON-LD** (not microdata/RDFa) to the public informational pages:

- **Site-wide:** `Organization` (Iris — name, logo, privacy-first purpose) + `WebSite`.
- **`/` (home):** `WebApplication` / `SoftwareApplication` — a free, private recognition tool
  (`isAccessibleForFree: true`, no price, no account required).
- **`/help` and `/friendships`:** `FAQPage` whose questions mirror the on-page, question-shaped
  headings (reinforces the AEO structure from ADR-0021).
- **`/library`:** `DefinedTerm` / `DefinedTermSet` (or `ItemList` of `Article`) for the pattern /
  tactic entries — named, framework-attributed, descriptive (never accusatory, never a verdict about
  a real person).
- **No PII, no entry content, no user-specific nodes** anywhere in the graph.

## Options considered

**JSON-LD (CHOSEN).** Google-preferred, decoupled from markup, easy to generate per route and to
validate in CI.

**Microdata / RDFa inline.** _Rejected:_ clutters the markup and couples structure to presentation;
harder to validate independently.

## Consequences

- **Better:** clearer machine comprehension for AI + search engines; eligibility for rich results /
  featured snippets; stronger AEO.
- **Costs:** JSON-LD must stay in sync with page content (guarded by the CI validity check).
- **Named limitation:** valid schema does not guarantee rich results or that any engine will quote
  Iris — engines decide. Schema improves the odds; it is not a lever we control.

## Confirmation

- Google Rich Results Test / a schema validator passes on each informational page.
- The ADR-0025 CI check **fails** on malformed JSON-LD or on any PII/entry-content key, and passes
  on valid, PII-free schema.

## Next steps

Build in Phase B: per-route JSON-LD components, validated locally against the Rich Results Test, then
wired into the CI validity check (ADR-0025).
