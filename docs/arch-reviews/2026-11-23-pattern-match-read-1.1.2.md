# Arch review — 1.1.2 Pattern-match read (library links)

**Date:** 2026-11-23 · **Reviewer:** Claude (fresh-context self-review, pre-PR) · **Card:** 1.1.2
**Change:** library links from the reflection summary to each recognised pattern's `/library` entry.
**Files:** `app/reflect/page.tsx`, `app/library/page.tsx`. No new dependencies, no schema change, no API change.

## What changed

- `reflect/page.tsx` — each recognised pattern on the reflection summary now renders a text link
  `href={`/library#${p.slug}`}` with a per-pattern `aria-label`.
- `library/page.tsx` — each pattern `<article>` gets `id={p.slug}` + `scrollMarginTop`; a new effect
  (after load) reads `window.location.hash`, scrolls to the matching entry, and highlights it (border
  colour) for ~2.5s. Scroll respects `prefers-reduced-motion`.

## Checks against the guardrails

- **Device-local (ADR-0001):** no new network calls. `/library` already fetches only the public
  `/api/patterns`; the link is a same-app navigation carrying only a slug in the URL fragment (never
  sent to a server). No entry content touched. ✅
- **No verdict (ADR-0009):** the link is additive copy ("read more…"); it asserts nothing about the
  friend and shows no score. ✅
- **Manual resonance (ADR-0007):** unchanged — the link only appears for patterns the *user* marked;
  no automated matching introduced (that stays deferred to T13). ✅
- **Scope (ADR-0010 / 0015):** this is exactly the library-links half of 1.1.2, unblocked by the
  `/library` build; the automated-match half is out of scope by design. ✅

## Risks considered

- **Slug as DOM id / hash:** slugs are kebab-case (`walking-on-eggshells`) → valid `id`s and safe hash
  values; `getElementById` + `some(p => p.slug === slug)` guards against a missing/foreign hash. Low risk.
- **Async list + hash:** the library loads patterns asynchronously, so the browser's native hash-scroll
  won't find the element on first paint. The added effect depends on `[loading, patterns]` and runs
  once the list is present — this is why a custom scroll is needed rather than relying on the browser. ✅
- **Link purpose in context (WCAG 2.4.4):** three identical "read more…" links would be ambiguous to a
  screen reader; mitigated with a per-pattern `aria-label` naming the pattern. ✅
- **Motion:** `prefers-reduced-motion` honoured for the scroll; the highlight is a soft border change,
  not a flash. ✅

## Not verified here (owed to Lucy's run / build)

- `npm run build` / `npm run lint` on the real project (Claude cannot run the project build from the
  cloud session). **Lucy to run the build locally and confirm the deploy is green.**
- Live behaviour — covered by manual Test Case #9 (`docs/Iris-qa-testcases-9-pattern-match-read.md`).

## Verdict

Low-risk, additive change consistent with ADR-0001/0007/0009/0010/0015. No architectural concerns.
Proceed to build-verify + manual test; safe to PR once the local build passes.

## Post-deploy follow-up (2026-11-24)

Manual TC#9 (run by Lucy) scored **7/9**: the two deep-link *scroll* cases failed — opening a link in
a new/background tab (**BUG-1**) and editing the `#slug` in the address bar on an already-open page
(**BUG-2**). Core acceptance (each recognised pattern links to its entry; same-tab click works)
passed. Fixed in `app/library/page.tsx` by re-running the scroll on `hashchange` and on
`visibilitychange`→visible, with a guard against re-scrolling on every tab refocus. No change to the
device-local / no-sink assessment above. Awaiting deploy + re-run of steps 3 & 5, then 1.1.2 → Done.
