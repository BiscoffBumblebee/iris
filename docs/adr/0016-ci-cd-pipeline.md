# ADR-0016 — Lean CI/CD security + quality pipeline on GitHub Actions

**Status:** Accepted — 2026-11-23.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local, no
verdict); the **Week 6 PenTest Report** (`security/iris-pentest-report.md`, findings F1–F3 + SEC-1…8);
the three **Week 1 skills** in `.claude/skills/` (accessibility-check, security-check, ux-check).

---

## Context

Week 5 (Enterprise QA + CI/CD) requires a pipeline that **runs on every push**, with **≥3 new
blocking checks**, the **Week 1 Claude skills gate-checked**, and a **deliberate-break test** proving
a check really fails. The repo is on GitHub's **free plan**, so **branch protection is not available
and not required** (the lecture board confirms this). Existing tooling: `npm run lint` (ESLint +
Next's `jsx-a11y` rules), `npm run build` (type-check + build), `.feature` files (spec only, no
runner), and `scripts/verify-rls.mjs`.

A wrinkle on "gate-check the Week 1 skills": those three skills are **review workflows that produce a
Receipt**, not executable scripts — each one states that only about **a third to a half** of its
criteria are code-verifiable, the rest requiring human / assistive-tech testing (HANDOFF). So "run
the skill in CI" is not literally possible; the honest gate runs **each skill's automatable slice**.

## Decision

One GitHub Actions workflow (`.github/workflows/ci.yml`, `on: push` + `pull_request`) with these
**blocking** jobs:

1. **lint** — `npm ci` + `npm run lint` (ESLint incl. `jsx-a11y`).
2. **build** — `npm run build` (type-check + production build; catches regressions).
3. **security** — `npm audit --audit-level=high` (dependency vulns) + a **secret scan** + a custom
   `scripts/ci-security-check.mjs` that **fails** if (a) any `dangerouslySetInnerHTML` / `eval` /
   `innerHTML` appears under `app/` or `lib/`, or (b) `next.config.ts` is missing the required
   security headers (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`,
   `Permissions-Policy`).
4. **accessibility** — the `jsx-a11y` rules enforced as errors (a `pa11y`/axe browser pass is optional
   later).

**Week 1 skill-gate mapping (the honest translation):**
- **security-check → job 3** — its own receipt rows "dependency & secret scanning in CI" and "headers
  set", plus the injection/sink guard.
- **accessibility-check → jobs 1 & 4** — the code-checkable WCAG 2.2 slice (`jsx-a11y`).
- **ux-check → jobs 1 & 2** — build/lint as its automatable proxy; Nielsen heuristics stay human.
- The **HANDOFF** portion of each Receipt (pentest, screen-reader/AT testing, usability judgement)
  stays **Lucy's manual testing** — exactly the code-vs-human boundary the skills draw.

**Deliberate-break demo (graded):** job 3's header check is the discriminating gate — removing a
header on a branch makes CI **fail**; restoring it makes it pass. The F1 remediation (adding the
headers) is what turns it green to begin with.

**Right-sizing:** lean by design — the four blocking checks above + the skill gate + the two manual
test cases satisfy the rubric. Wiring the `.feature` files into an executable BDD runner, running
`scripts/verify-rls.mjs` in CI (needs Supabase secrets), and a browser-based axe run are **optional
extra credit**, not v1.

## Options considered

**Lean GitHub Actions gate (CHOSEN).** Real, discriminating checks built on existing scripts; the
skill gate is each skill's automatable slice; meets the rubric without over-building.
_Cons:_ the skill "gate" is not the full review (documented as such); BDD stays spec-only in v1.

**Full enterprise BDD apparatus** (executable `.feature` runner, coverage datastore, mutation-proven
gates, branch-protected required checks). _Rejected for v1:_ the Week 5 brief explicitly says the
course wants real-but-lean, not this; branch protection isn't even available on the free plan.

**No pipeline / manual only.** _Rejected:_ it's the core graded Week 5 deliverable.

## Consequences

- **Better:** meets the rubric with genuinely discriminating checks; the F1–F3 remediation becomes the
  content the pipeline guards; runs on every push; the break→fix demo is built in.
- **Costs:** the skill gate is the automatable slice, not the full Receipt review — stated plainly so
  it isn't oversold. Supabase-dependent and browser-based checks are deferred.
- **No branch protection** (free plan); checks are informational-but-blocking by convention (the PR
  shows red, the team doesn't merge red).

## Confirmation

- Push a change → the four jobs run on GitHub Actions.
- **Break-on-purpose:** remove a security header → job 3 fails → restore → passes.
- ≥3 new CI checks present; Week 1 skills' automatable slices run on every push; the two manual test
  cases (TC#4, TC#9 + the rest) are run by Lucy on the live app.

## Next steps

1. Remediate **F1** (security headers in `next.config.ts`) — see the Week 5 CI/CD handoff; build-verify
   locally (CSP must not break MUI/Emotion inline styles or Next hydration).
2. Remediate **F2** (generic API errors) and **F3** (caching + rate limiting) on `/api/patterns`.
3. Add `scripts/ci-security-check.mjs` and `.github/workflows/ci.yml`.
4. Push; watch the run go green; then perform the deliberate-break demo and restore.
5. These steps are handed to **Claude Code** (local) because they need local build-verify + CI
   iteration the cloud session can't do — see `docs/Iris-week5-cicd-handoff-for-claude-code.md`.
