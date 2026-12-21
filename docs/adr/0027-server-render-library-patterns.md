# ADR-0027 — Server-render the library patterns

**Status:** Accepted — 2026-12-19 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local
entries; no entry content server-side); [ADR-0003](0003-data-access-through-vercel.md) (only server
code talks to Supabase); [ADR-0006](0006-vercel-hosting.md) (hosting);
[ADR-0010](0010-reflect-surface-pattern-scoping.md) (pattern surfacing); and the SEO/AEO umbrella
[ADR-0021](0021-seo-aeo-strategy-and-privacy-scoped-indexing.md) (the informational pages must be
findable and quotable by answer engines).

---

## Context

`/library` is one of the four informational pages we deliberately index and optimise for search and
AI answer engines (ADR-0021). But it was built as a client component (`"use client"`) that fetched
its pattern content from `/api/patterns` in a `useEffect` **after** the page loaded. That had two
costs:

1. **No content for crawlers or answer engines.** The server HTML for `/library` was an empty
   shell — the pattern names, summaries, examples and reflections (the actual, quotable value of the
   page) only appeared after client-side JavaScript ran and a second network round-trip completed.
   An answer engine that reads the initial HTML sees nothing to quote. This directly undercuts the
   AEO goal ADR-0021 exists to serve.
2. **A large layout shift (CLS ≈ 0.273, a failing score).** While the patterns loaded, a short
   spinner held the space; when the tall list arrived it pushed the helpline signpost and the onward
   buttons down the page. PageSpeed Insights attributed the shift to the signpost box.

The pattern library is **public, non-sensitive reference content**. It is not entry content and
never has been, so nothing about device-local privacy (ADR-0001) requires it to be fetched
client-side. The client fetch was an implementation habit, not a constraint.

## Decision

**Render the library patterns on the server.**

- `app/library/page.tsx` becomes an **async server component** that fetches all patterns at render
  time via a shared server helper (`lib/patterns-query.ts → fetchAllPatterns`), which uses the same
  anon-key, no-session Supabase client as `/api/patterns` (ADR-0003 unchanged: only server code
  touches Supabase). The pattern content is now in the initial HTML.
- The interactive part — scroll-to-and-highlight a `#slug` deep link (card 1.1.2) — moves to a small
  client component, `app/library/PatternList.tsx`, which receives the already-fetched patterns as a
  prop. No client-side data fetch remains on this page.
- The page is cached with `export const revalidate = 300` (ISR), matching the old
  `/api/patterns` CDN cache window (`s-maxage=300`). Patterns change rarely.
- The `/api/patterns` route is **kept** — `/reflect` still calls it with `?surface=reflect` for the
  in-flow starters (ADR-0010). Only `/library` stops using it.
- The fetch helper never throws: on error it returns `{ patterns: [], error: true }` so the page
  renders the existing calm "couldn't load" message (BDD `library-load-failure`) instead of crashing
  the render.

## Consequences

**Good**
- The library's content is in the server HTML — visible to search crawlers and AI answer engines,
  which is the whole point of indexing this page (ADR-0021).
- CLS on `/library` drops from ≈0.273 toward ~0, and LCP improves (no render-blocked second fetch).
- The device-local promise is **unchanged**: patterns are public reference content; no entry content
  is fetched, sent, or stored. The browser now makes *fewer* requests, not more — the pattern fetch
  happens server-side (Supabase → Vercel) and arrives in the HTML.
- `/reflect`'s behaviour is untouched; the API route and its ADR-0010 scoping stay as they are.

**Costs / trade-offs**
- Two new files and a server/client split on this page — slightly more structure than a single
  component.
- With ISR, a build that runs while Supabase is paused or unreachable bakes the "couldn't load"
  state until the next revalidation (≤5 min) or redeploy. Acceptable: the fallback is calm and the
  page self-heals; metadata (title/description/canonical/JSON-LD, which live in `layout.tsx`) is
  unaffected, so the SEO CI gate still passes regardless.

**Checked**
- BDD scenarios in `features/library/library.feature` remain satisfied (every pattern shown; gentle
  load-failure message; no entry content; helpline signpost; onward routes). They are not yet bound
  to a runner, so there is no CI change here.

## Alternatives considered

- **Reserve space with skeleton placeholders (keep the client fetch).** Would cut the CLS but leave
  the content invisible to crawlers/answer engines — it does not address the AEO gap, which is the
  more important of the two problems. Rejected.
- **Force-dynamic server rendering (no ISR).** Fetches Supabase on every request; unnecessary for
  content that changes rarely and gives up the cache parity with the old route. Rejected in favour
  of `revalidate = 300`.
