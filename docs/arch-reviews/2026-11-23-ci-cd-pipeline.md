# Arch review (fresh-context, pre-PR) — Week 5 CI/CD pipeline + F1–F3 remediation (ADR-0016)

**Date:** 2026-11-23 · **Reviewer:** Claude via `judge-arch` (fresh-context subagent) · **Change ref:**
branch `feat/week5-cicd-pipeline`
**Scope (code files):** `next.config.ts`, `app/api/patterns/route.ts`, `scripts/ci-security-check.mjs`.
(Also in the change but not four-questions code: `.github/workflows/ci.yml`, `package.json` script,
`features/security/security-headers.feature`, `docs/Iris-qa-testcases-10-cicd-pipeline.md`, ADR-0016,
the CI/CD handoff, `security/security-requirements.md`, `.claude/skills/`.)
**Standard:** `docs/adr/` — ADR-0001 (device-local), ADR-0003 (through-Vercel), ADR-0009/0010 (no
widening /reflect), ADR-0016 (this pipeline).

## Four-questions matrix

| File | Boundary | Data ownership | Dependency direction | Error handling |
|---|---|---|---|---|
| `next.config.ts` | cleared — security headers belong in framework config; `headers()` on `/:path*` is the right seam | **finding 3 (fixed)** — hardcoded Supabase URL duplicated the env-sourced origin | cleared — depends on `NODE_ENV` only; no domain import | n/a (declarative). `'unsafe-eval'` verified dev-only; does not reach prod |
| `app/api/patterns/route.ts` | cleared — `serverError`/`okPatterns` are route-local response helpers | cleared — reads public `patterns` only; writes/mirrors nothing (ADR-0001) | cleared — only this route talks to Supabase (ADR-0003); nothing leaks to the browser | **cleared** — F2 logs real detail server-side + generic client 500; **ADR-0010 42703 fail-loud fallback unchanged & verified**; cache is a shared-CDN directive over public content only (no user-varying data) |
| `scripts/ci-security-check.mjs` | cleared — dependency-free CI guard, correctly outside runtime | n/a — read-only walker | cleared — inspects source text; no app import | **findings 1 (fixed) + 2 (fixed)** — gate efficacy |

## Findings and resolutions

**1. [MEDIUM — FIXED] Header guard could certify a regressed header.** The guard substring-matched
`next.config.ts` text, but the header *names* also appear in the file's doc-comment — so deleting a
header from the emitted `securityHeaders` array (leaving the comment) would still pass. The break→fix
gate could go green while F1 regressed.
**Resolution:** the guard now matches the **array-entry form** (`key: "<Header>"`) and the CSP
directive as a quoted value (`"frame-ancestors `), not bare text, so a comment mention no longer
satisfies it. **Mutation-proven:** removing only the `{ key: "X-Frame-Options", … }` array entry (comment
left intact, `grep -c` = 1) now makes `node scripts/ci-security-check.mjs` exit 1 and name the header;
restoring it exits 0. (verifiable-quality-gates — the gate detects its own break.)

**2. [LOW — FIXED] Sink guard false-negatives.** It only scanned `app/`+`lib/` and only
`dangerouslySetInnerHTML`/`eval(`/`innerHTML`, line-by-line.
**Resolution:** scans `app/ lib/ components/ src/` (absent dirs skipped), adds `outerHTML`,
`insertAdjacentHTML`, `document.write`, and `new Function(`, and scans whole-file text (multi-line safe).
Re-ran clean on the current tree (no false positives).

**3. [LOW — FIXED] Duplicated Supabase origin.** `next.config.ts` hardcoded the URL that
`lib/supabase/*` reads from env.
**Resolution:** `SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "<literal>"` — single source of
truth (a project-ref change flows into `connect-src`), with the literal only as a safety fallback so the
CSP never becomes `connect-src 'self' undefined`. Verified it resolves the correct origin.

**4. [CLEARED w/ reason] CSP `'unsafe-inline'` persists in production** — documented deliberate deferral
(nonce tightening later), within ADR-0016 scope, not drift.

## Evidence / verification

- `npm run lint` clean; `npm run build` passes (type-check + all pages); `npm audit --audit-level=high`
  exits 0 (only moderate dev-dep advisories).
- Production CSP verified live (`npm run start` + browser): all 5 headers served; `script-src` has **no**
  `'unsafe-eval'` in prod; `/account` created an anonymous Supabase session under the CSP with **zero**
  console errors (MUI styles, Next hydration, Supabase `connect-src` all work).
- Header guard mutation-proven (above). Sink guard clean.

## Verdict

**PASS** — 4 findings (1 medium, 2 low, 1 cleared), all three actionable findings **fixed in-branch and
re-verified**. `route.ts` clean on all four questions with the ADR-0001/0003/0009/0010 invariants intact.
Ready to PR; CI will run the four jobs for real, and TC#10 (deliberate-break demo) is Lucy's manual run.
