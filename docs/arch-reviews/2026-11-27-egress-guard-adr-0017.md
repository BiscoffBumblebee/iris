# Arch review (fresh-context, pre-PR) — CI device-local egress guard (ADR-0017)

**Date:** 2026-11-27 · **Reviewer:** Claude via `judge-arch` (fresh-context subagent) · **Change ref:**
branch `claude/egress-guard-137214`
**Scope (four-questions code):** `scripts/ci-security-check.mjs`, `scripts/__tests__/egress-guard.meta-test.mjs`.
(Also in the change, not four-questions code: `scripts/__tests__/fixtures/egress/*.txt` (3 data fixtures),
`package.json` (one `security:check` script line), `features/security/security-headers.feature` (one
`@security` scenario), `docs/adr/0017-ci-device-local-egress-guard.md` (confirmation updated).)
**Standard:** `docs/adr/` — ADR-0001 (device-local; entry content never off device — the invariant this
guard enforces), ADR-0016 (the CI pipeline / `security` job this extends), ADR-0017 (this guard).
No `decisions.md` / `arch-gate` is wired in this repo; the ADRs + root `CLAUDE.md` are the standard.

## Four-questions matrix

| File | Boundary placement | Data ownership | Dependency direction | Error handling / fail-closed |
|---|---|---|---|---|
| `scripts/ci-security-check.mjs` | cleared — Guard 3 sits beside guards 1–2 in the CI script; pure `collect*` collectors exported, imperative scan + `process.exit` fenced behind `isMain`. Correct layer for a fitness function. | **finding F1 (med, FIXED)** — allowlist literal is correctly *duplicated* not imported (an independent check must not read the value it validates). Original hole: the `${SUPABASE_URL}` token was skip-listed unconditionally, so the pinned literal never actually validated the config. | cleared — dependency-free (`node:fs/path/url` only); no app/runtime import. Grep battery clean. | cleared (post-fix) — missing/unparseable config/package.json → push a failure; absent `app`/`lib` → skipped safely; **no declared connect-src origins → fails closed**; placeholder that can't be resolved → fails closed (F1 fix). |
| `scripts/__tests__/egress-guard.meta-test.mjs` | cleared — under `scripts/__tests__/`, imports the pure collectors, asserts catch-each-fixture **and** pass-clean-tree (both directions → non-trivial). | n/a — owns no data; reads real `next.config.ts` + the committed fixtures. | cleared — imports only the reviewed script + `node:*`. | cleared — per-assertion FAIL lines + non-zero `process.exit(1)`; runs after the gate in `security:check`. |

## Findings and resolutions

**F1. [MEDIUM — FIXED] `${SUPABASE_URL}` placeholder trusted unconditionally → crown-jewel false-negative.**
The guard skipped any token equal to `${SUPABASE_URL}`, so it never checked what that placeholder resolves
to. Repointing the fallback constant (`const SUPABASE_URL = process.env.… ?? "https://evil.example.com"`)
widened the generated runtime `connect-src` while the CI guard stayed **green** — the exact "widen
connect-src to a new origin" regression ADR-0017 exists to block, and *not* covered by the ADR's named
limitation (which is a dynamically-built `fetch()` URL, not a statically-visible config constant).
**Resolution:** `collectConnectSrcViolations` now resolves a whole-token `${VAR}` placeholder against the
config source (`resolveConfigPlaceholder`) and validates the *resolved* value against
`EGRESS_CONNECT_SRC_ALLOWLIST`; an unresolvable placeholder fails closed. The pinned Supabase literal is
now load-bearing. **Mutation-proven:** a third committed fixture (`repointed-fallback.next.config.ts.txt`)
and two meta-test assertions; live-gate re-run — repointing the real fallback → `node scripts/ci-security-check.mjs`
exits 1 naming `${SUPABASE_URL} → https://evil.example.com`; restored → exits 0. (Statically out of scope:
the env var CI injects at build time — documented as the runtime-CSP-backstop limitation, not overclaimed.)

**F2. [LOW — FIXED] Tracker denylist omitted a Facebook/Meta pixel, an ADR-0017-named example.**
**Resolution:** added `react-facebook-pixel`, `@rivercode/facebook-pixel`, `facebook-pixel` to
`TRACKER_PACKAGES`, and a comment that the denylist is best-effort (the `connect-src` allowlist is the
authoritative control). All other ADR-named trackers were already present and verified.

## Evidence / verification

- Grep battery clean: web/runtime tokens in the CI script are only a prose comment + a sink *label string*
  (guard 1 searches app code FOR `document.write`); the one `return false` is `isTrackerPackage` correctly
  classifying first-party/relative specifiers as non-trackers. No empty `catch {}`.
- `npm run security:check` → exit 0 on the clean tree; **10/10 meta-test assertions pass** (incl. clean
  pass, widened CSP, repointed fallback, tracker import, no-false-positive on allowlisted imports,
  3-channel orchestrator).
- Live-gate break→fix proven for all three mutations: widened `connect-src` → exit 1 (names origin);
  repointed fallback literal → exit 1 (names resolved origin); tracker import dropped under `app/` → exit 1
  (names package); each restored → exit 0.
- `isMain` guard verified: importing the script runs no scan and no `process.exit` (meta-test imports the
  collectors safely). `npm run lint` → exit 0. Fixtures stored as `.txt` so `tsc`/ESLint/`next build`
  ignore the intentionally-broken files; they live under `scripts/`, outside the guard's `app`/`lib` scan.

## Verdict

**PASS** — 2 findings (1 medium, 1 low), **both fixed in-branch and re-verified**. The guard is
non-vacuous (mutation-proven on three fixtures + live gate), fails closed, and does not overclaim the
static limitation. Mechanical note: this repo has no `arch-gate`, so the greppable ratchet (non-negotiable
#11) is N/A here; the guard itself is the mechanical enforcement for ADR-0001 egress. Ready to PR; CI runs
the `security` job (`npm run security:check`) for real. Executable BDD for the new `@security` scenario is
ADR-0018's harness (separate session).
