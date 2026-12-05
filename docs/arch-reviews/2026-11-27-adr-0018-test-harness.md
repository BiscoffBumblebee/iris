# Arch review (fresh-context, pre-PR) — Executable BDD + unit-test harness (ADR-0018)

**Date:** 2026-11-27 · **Reviewer:** Claude via `judge-arch` (fresh-context subagent) · **Change ref:**
branch `claude/test-harness-c954a8`
**Scope (code files):** `lib/security-headers.ts` (new), `lib/helplines.ts` (moved + `resolveRegionHelp`),
`lib/patterns.ts` (new), `next.config.ts` (refactored), `app/help/helplines.ts` (re-export),
`app/help/page.tsx`, `app/library/page.tsx`, `scripts/ci-security-check.mjs`,
`scripts/verify-bdd-discrimination.mjs` (new), `features/support/world.ts`,
`features/support/steps/security-headers.steps.ts` (new), `lib/*.test.ts` (5 new).
(Also in the change, not four-questions code: `.github/workflows/ci.yml`, `cucumber.mjs`,
`vitest.config.mts`, `.npmrc`, `package.json`, `package-lock.json`, `features/README.md`,
`features/security/security-headers.feature`, ADR-0018.)
**Standard:** `docs/adr/` — ADR-0001 (device-local), ADR-0003 (through-Vercel), ADR-0005 (entry store),
ADR-0016 (CI + headers), ADR-0018 (this harness).

## Verdict

**PASS** — 0 high, 3 findings (1 med, 2 low), all resolved or acknowledged. The change extracts pure
logic into `lib/`, establishes a genuine single source of truth for security headers, preserves app→lib
dependency direction, and wires discriminating CI gates.

## Four-questions matrix

| File | Boundary | Data ownership | Dependency direction | Error handling |
|---|---|---|---|---|
| `lib/security-headers.ts` | cleared — pure builder in lib, no Next/React/DOM | cleared — sole holder of header literals (grep §E) | cleared — zero web concerns; `:2,:51` hits are doc prose | cleared — pure, total |
| `lib/helplines.ts` | cleared — data + pure resolver (`:156-164`) | cleared — `REGION_HELP` only here in runtime (grep §C) | cleared — no web imports | cleared — `resolveRegionHelp` total, cannot throw/wrong-country |
| `lib/patterns.ts` | cleared — pure slug helpers | cleared — operates on caller data | cleared — generic, no DOM | cleared — total, empty→false/undefined |
| `next.config.ts` | cleared — imports builder, no inline literals | cleared — SUPABASE_URL from same env as `lib/supabase/*` | cleared — config→lib | cleared — env fallback documented |
| `app/help/helplines.ts` | cleared — thin `export *` shim | cleared — no data copy | cleared — clean app→lib (grep §B) | n/a — pure re-export |
| `app/help/page.tsx` | cleared — uses `resolveRegionHelp` (`:95-97`) | cleared | cleared — imports via lib | cleared — pre-existing try/finally intact |
| `app/library/page.tsx` | cleared — uses `isKnownSlug` (`:90`) | cleared | cleared — `@/lib/patterns` | cleared — `catch { return }` (`:84-86`) is pre-existing hash handling |
| `scripts/ci-security-check.mjs` | cleared — guard reads lib source of truth | cleared | cleared — node built-ins | **F2 (med)** + **F3 (low)** |
| `scripts/verify-bdd-discrimination.mjs` | cleared — correct place | cleared — mutates+restores the one source | cleared — node built-ins | cleared — restore in `finally`, fail-closed. **F1 (low)** signal-safety |
| `features/support/*.ts` | cleared — asserts real `buildSecurityHeaders()` output | cleared — fixed origin stand-in | cleared — test→lib | cleared — every step asserts |
| `lib/*.test.ts` | cleared — colocated unit tests | cleared — in-memory localStorage stub honors ADR-0001 | cleared — `window` refs expected per ADR-0001/0005 | cleared — asserts null/empty edges |

## Findings and resolutions

**F2. [MED — FIXED] Header-wiring gate could not detect a `headers()` that drops the builder output.**
`ci-security-check.mjs` proved the headers are defined in `lib/security-headers.ts` and that
`next.config.ts` *contains* `buildSecurityHeaders` + an `async headers(` rule, but a regex cannot prove
the rule *returns* the builder output — `async headers() { return [] }` (import left in place) would pass
while shipping zero headers.
**Resolution:** added `lib/next-config-wiring.test.ts`, which imports `next.config` and asserts the
emitted `/:path*` headers deep-equal `buildSecurityHeaders({...})` and include `X-Frame-Options: DENY`.
**Mutation-proven:** replacing the `headers()` body with `return []` makes the test fail (exit 1);
restoring it passes. Runs in the blocking `test` CI job. Evidence: `lib/next-config-wiring.test.ts`.

**F3. [LOW — PARTIALLY FIXED] Break→fix narrative still named `next.config.ts`.** The header literals
moved to `lib/security-headers.ts`, so the `@covered:ci-security` scenario's Given and the Week-5 QA
runbook (`docs/Iris-qa-testcases-10-cicd-pipeline.md:122`, `sed ... next.config.ts`) pointed at the wrong
file.
**Resolution:** updated the Gherkin Given to `lib/security-headers.ts`
(`features/security/security-headers.feature:53`). **TC#10** carries Lucy's already-recorded Actual
Results against the old command; flagged in the PR for her to update rather than rewriting her QA record.

**F1. [LOW — ACKNOWLEDGED] Mutation proof restore is finally-safe, not signal-safe.** A SIGKILL between
the mutating write and the `finally` would leave `lib/security-headers.ts` mutated. The file is
git-tracked (`git checkout --` recovers it) and the window is ~hundreds of ms in a proof script, not a
hot path. Documented in the script header; no code change required.

## Grep battery (run by the subagent)

- §A `rg -n -i '\b(request|response|session|cookie|window|document|localStorage)\b' lib/` → only
  `entries.ts` (window/localStorage, EXPECTED per ADR-0001/0005), test stub, and doc-comment prose. No finding.
- §A `rg -n 'fetch\(|new Response|axios\.' lib/` → **no matches** (device-local preserved).
- §B helpline importers → only `app/help/page.tsx`, the re-export shim, and the test. Clean app→lib.
- §C `rg -rln 'REGION_HELP|National Domestic'` → runtime: `lib/helplines.ts` only; rest are docs/ADRs.
- §D `rg -n 'catch\s*\{\s*\}|catch\s*\([^)]*\)\s*\{\s*return (null|false)' lib/ scripts/` → **no matches.**
- §E header literals → emitted only from `lib/security-headers.ts`; `next.config.ts` imports the builder.
  No second emitter. Single source of truth confirmed.

## ADR-0001 check — cleared

No new file transmits or persists entry content. New lib modules are pure/data-only; the entry-store test
uses an in-memory `localStorage` stub. `connect-src` stays locked to `'self' + Supabase`.

## Mechanical gate

Repo gate = `npm run security:check` (header/sink guard) + `npm run lint` + the new `test`/`bdd` jobs.
Local results at review time: `security:check` exit 0, `lint` exit 0, `test:coverage` exit 0 (100% lines /
92.5% branches), `bdd` exit 0 (3 scenarios), `bdd:mutation-proof` exit 0 (break detected). This repo does
not run `check-arch-review-coverage` as a required check; this record is the evidence the review happened.
