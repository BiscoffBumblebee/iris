# ADR-0025 — SEO/AEO CI gate (extends ADR-0019)

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0019](0019-automated-ux-checks-and-human-boundary.md) (mechanized UX/a11y checks —
this extends that job and adopts the **Lighthouse CI** it deferred); [ADR-0016](0016-ci-cd-pipeline.md)
(CI pipeline); [ADR-0018](0018-executable-bdd-and-unit-test-harness.md) (test harness);
[ADR-0021](0021-seo-aeo-strategy-and-privacy-scoped-indexing.md)–[ADR-0024](0024-structured-data-jsonld.md)
(what this gate enforces); the `verifiable-quality-gates` skill.

---

## Context

The SEO/AEO work (ADR-0021–0024) is only durable if future changes can't silently undo it — a lost
page title, a removed `noindex`, a malformed schema, or analytics creeping onto a tool route. The
requirement is explicit that new code must keep meeting the standard. ADR-0019 already mechanizes the
measurable UX/a11y properties and builds+serves a preview in CI; this ADR extends that gate to cover
SEO/AEO **and the indexing privacy boundary**, fail-closed.

## Decision

Add fail-closed checks (extend the existing a11y/UX job, or a new `seo` job in `ci.yml`):

1. **Per-page metadata:** each informational page has a unique `title` (length-bounded), a `meta
   description` (length-bounded), and a `canonical`.
2. **`noindex` privacy guard (highest value):** `/reflect` and `/account` **must** carry `noindex`
   and **must not** appear in the sitemap. Failing this fails the build — it is a privacy control,
   not just SEO.
3. **`robots.txt` + `sitemap.xml`** are served; the sitemap lists only the informational routes; the
   AI-crawler allowlist is present.
4. **Structured-data validity:** JSON-LD parses and validates (ADR-0024); **no PII / entry-content
   keys**.
5. **Image `alt` coverage:** kept (already covered by the ADR-0019 axe pass).
6. **Lighthouse CI budgets:** Performance / SEO / Best-Practices / Accessibility score thresholds +
   Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1) on the informational pages. (Adopts what
   ADR-0019 deferred.) **Calibration:** Lighthouse scores vary with CI-runner hardware, so the
   Lighthouse step ships **advisory (`continue-on-error`)** and is promoted to blocking once the
   budgets are calibrated against real CI runs. The deterministic checks (1–5, 7) are blocking from
   day one — they are the privacy-and-correctness core of the gate.
7. **Analytics guard:** the GA snippet **cannot** initialize on `/reflect` or `/account` (ADR-0022).

**Mutation-proof the gate** (`verifiable-quality-gates`): seed (a) a removed `noindex` on a tool
route, (b) a missing title, (c) malformed JSON-LD, and (d) GA enabled on a tool route — each must be
caught, or the meta-test fails.

## Options considered

**Extend the CI gate (CHOSEN).** Enforced on every future change, exactly as the requirement demands;
reuses the ADR-0019 preview build.

**Manual pre-submit checklist.** _Rejected:_ not enforced on future code, so the standard would
decay — the opposite of the requirement.

## Consequences

- **Better:** SEO/AEO and the indexing privacy boundary can't silently regress; the privacy guard
  (checks 2 and 7) is mechanized, not trusted to reviewers.
- **Costs:** CI must build + serve a preview (already needed for axe) and run Lighthouse CI (runtime);
  budgets + length bounds to agree and maintain.
- **Named limitation:** the gate enforces *measurable* SEO signals and the privacy boundary. Content
  quality, search-intent fit, and trauma-informed tone remain human review (per ADR-0019's boundary).

## Confirmation

- Each seeded regression above **fails** CI; reverting each one passes.
- Lighthouse budgets enforced on the info pages; a page pushed below a budget fails.

## Next steps

Build in Phase F (after the on-page work and analytics exist to check). Extend `ci.yml`, add the
mutation fixtures, run `judge-arch` before the PR. Sequence relative to the ADR-0019 checks already on
`ci.yml`.
