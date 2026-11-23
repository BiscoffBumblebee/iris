# Arch review (fresh-context, pre-PR) — 1.1.2 Pattern-match read (library links)

**Date:** 2026-11-23 · **Reviewer:** Claude via `judge-arch` (fresh-context subagent, dispatched from a
separate review context) · **Card:** 1.1.2 · **Change ref:** branch `feat/mvp1-recognition-core`
**Scope:** the two changed code files only — `app/reflect/page.tsx`, `app/library/page.tsx`. (The rest of
the branch is docs/ADR/feature-files + one Supabase content migration; out of scope for the four questions.)
**Standard:** `docs/adr/` (no `decisions.md`). Relevant: ADR-0001, ADR-0007, ADR-0009, ADR-0010, ADR-0015.

This entry supersedes nothing — it is the independent fresh-context pass that complements the pre-existing
in-context self-review (`2026-11-23-pattern-match-read-1.1.2.md`), and it catches one issue that one missed.

## Four-questions matrix (every file × every question)

| File | Boundary | Data ownership | Dependency direction | Error handling |
|---|---|---|---|---|
| `app/reflect/page.tsx` | cleared — presentational link only, no match/business logic (reflect:348–356) | cleared — persists nothing; `p.slug` is public pattern content, rides a URL fragment (never transmitted) | cleared — MUI Button-as-anchor, appropriate in a `"use client"` UI file | cleared — no async added; stale slug harmless (target guards with `patterns.some`); per-link `aria-label` (reflect:352) |
| `app/library/page.tsx` | cleared — scroll + transient highlight is a view concern, correctly in the client component (extracting a hook would be over-engineering) | cleared — `highlighted` is local UI state; reads browser-owned `window.location.hash`; mirrors/persists nothing | cleared — `window`/`document`/`matchMedia`/`requestAnimationFrame` expected in a UI file; no leak into non-web code | **FINDING (resolved)** — unguarded `decodeURIComponent` could throw on a malformed fragment |

## Targeted guardrail checks

- **ADR-0001 (entry content off-device):** NO leak. Only new data in flight is a kebab slug in a URL
  fragment (never transmitted); slugs are public reference content; no new network call in either diff. ✅
- **ADR-0007 (automated matching):** NONE. The link renders only for user-marked patterns
  (`familiarPatterns`, reflect:325); no text→pattern inference. T13 deferral intact. ✅
- **ADR-0009 (no verdict):** additive "read more" copy; asserts nothing about the friend. ✅
- **Injection / untrusted hash:** cleared. Hash validated against loaded slugs before use
  (`patterns.some`, library:71+); `getElementById` (not a selector) can't inject; no `innerHTML`. ✅

## Finding (now resolved in-branch)

**`@question:error-handling` `@severity:low-med` `@file:app/library/page.tsx`** — The hash effect called
`decodeURIComponent(window.location.hash…)` with no guard. A malformed fragment (e.g. `/library#%`) throws
`URIError`; an uncaught throw inside a `useEffect` with no error boundary unmounts the React tree → blank
library page. **What breaks later:** an externally-controllable input path (hand-typed/crafted hash)
degrades to a blank page instead of "no highlight." Reflect-generated links are always clean kebab-case,
so normal traffic never triggers it.

**Resolution:** wrapped the decode in `try/catch`; an undecodable hash is treated as "no target slug"
(early return, no highlight). See `app/library/page.tsx` hash effect.

**Evidence:** `git diff --merge-base main -- app/library/page.tsx` shows the `try/catch` guard around the
decode. `npm run lint` → clean; `npm run build` → compiles, TypeScript clean, all 10 pages generated
(run locally 2026-11-23).

## Grep battery (dependency direction)

Not run as a shell battery — both changed files are `"use client"` UI components, where web APIs
(`window`, `document`, `matchMedia`, `requestAnimationFrame`) are the expected dependency direction, not a
leak. There is no domain/service/model code in scope for the battery to apply to.

## Over/under-engineering

- rAF-deferred `setHighlighted`: justified by the `react-hooks/set-state-in-effect` lint rule, documented
  inline — not over-engineered. ✅
- Minor (cleared): the effect keys on `[loading, patterns]`, so an in-page hash change on an
  already-loaded `/library` won't re-scroll — but the reflect link is a full-navigation MUI Button `href`
  that remounts the page, so the real path works.

## Verdict

**PASS** — 1 finding (low–med, error-handling), fixed in-branch; all other cells cleared with evidence. No
ADR-0001/0007/0009/0010/0015 violation, no injection, no entry content off-device, no automated matching.
Local `npm run lint` + `npm run build` both green. Remaining: Lucy's live manual Test Case #9.
