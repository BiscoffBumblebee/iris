# ADR-0021 — SEO/AEO strategy and privacy-scoped indexing

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) and
[ADR-0005](0005-on-device-entry-storage.md) (device-local entries; no entry content server-side);
[ADR-0006](0006-vercel-hosting.md) (hosting); the Quick Exit / no-traces hard constraints. This ADR
is the umbrella for [ADR-0022](0022-privacy-preserving-analytics.md),
[ADR-0023](0023-edge-bot-management-cloudflare.md), [ADR-0024](0024-structured-data-jsonld.md), and
[ADR-0025](0025-seo-aeo-ci-gate.md).

---

## Context

For Iris to help people, they have to be able to **find** it — through search engines and, now,
through AI answer engines that quote a source directly. But Iris is privacy-first: entries are
device-local, every screen has Quick Exit, and we avoid on-screen/history traces. So discoverability
must be **scoped**: the *informational* pages should be findable, while the *tool* surfaces where a
person works must stay out of search results and out of any machine's reach. This ADR records that
overall strategy; the sibling ADRs record analytics, the edge/bot layer, structured data, and the
CI gate.

## Decision

- **Index + optimize the informational pages:** `/` (home), `/library`, `/help`, `/friendships`.
- **`noindex` the tool surfaces** `/reflect` and `/account` (robots meta `noindex, nofollow`), and
  **exclude them from the sitemap**. A person must not arrive mid-flow from a search, and these
  states must not be cached or surfaced. **This is a privacy control**, enforced fail-closed in CI
  (ADR-0025).
- **Per-page metadata** via Next.js `metadata` / `generateMetadata`: a unique `title` (≈ ≤ 60 chars),
  a helpful `description` (≈ 150 chars), a `canonical` URL, and OpenGraph for the shareable info
  pages. Set `metadataBase` to the production origin.
- **`app/robots.ts`** → served `robots.txt`: allow the informational pages; disallow `/reflect`,
  `/account`, `/api`; include the reputable-AI-crawler allowlist (per ADR-0023); link the sitemap.
- **`app/sitemap.ts`** → `sitemap.xml`: informational routes only.
- **AEO shape:** each informational page leads with a short, direct answer to its core question, uses
  question-shaped `H2`s and semantic HTML, and carries structured data (ADR-0024).
- **The device-local invariant is untouched:** no entry content is server-rendered, transmitted, or
  described in metadata/schema. SEO/AEO operates only on public, framework-grounded content.

## Options considered

**Scoped indexing (CHOSEN).** Informational pages discoverable; tool pages private. Matches both the
goal (help people find help) and the constraints.

**Index everything.** _Rejected:_ exposes tool states, risks cached sensitive flows — a privacy
regression.

**Stay invisible (no SEO).** _Rejected:_ defeats the purpose; people searching for help wouldn't find
Iris.

## Consequences

- **Better:** the help/recognition content becomes discoverable by search + answer engines; the
  privacy boundary between "info" and "tool" is explicit and recorded.
- **Costs:** per-page metadata to write and maintain; the `noindex` boundary must stay correct
  (hence the CI guard).
- **Named limitation:** discoverability is not ranking. Off-page SEO (backlinks, authority) is out of
  scope for this pass; this ADR covers technical + on-page + AEO foundations only.

## Confirmation

- Live `robots.txt` disallows `/reflect` + `/account` and lists the AI crawlers; `sitemap.xml` lists
  only the four informational routes; both tool pages return `noindex`.
- The ADR-0025 CI gate **fails** if a tool route loses `noindex` or appears in the sitemap, and if an
  informational page is missing its title/description/canonical. Revert → passes.

## Next steps

Build in the on-page phase: metadata, `robots.ts`, `sitemap.ts`,
`noindex` on tool routes, AEO heading pass. Run `judge-arch` before the PR.
