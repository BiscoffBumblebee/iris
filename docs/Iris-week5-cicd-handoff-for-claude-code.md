# Iris — Week 5 CI/CD pipeline: handoff for Claude Code (local)

> **Run these steps in Claude Code on Lucy's machine**, not the cloud session — they need local
> `npm run build` / `npm run lint`, a live-UI check (the CSP caveat), and real `git push`es to
> iterate on the GitHub Actions runs. Decision + rationale: **ADR-0016**
> (`docs/adr/0016-ci-cd-pipeline.md`). Findings detail: `security/iris-pentest-report.md` (F1–F3,
> SEC-1…8). Skills: `.claude/skills/{security,accessibility,ux}-check/SKILL.md`.
>
> **Working rules (unchanged):** branch first (don't commit on `main`); **do NOT enable branch
> protection** (GitHub free plan; the course says it's not needed); end commits with
> `Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>` + the session line; PRs with the Claude
> Code footer. `judge-arch` review before the PR, logged to `docs/arch-reviews/`.

## Goal

A lean GitHub Actions pipeline that runs on every push with 4 blocking jobs — **lint, build,
security, accessibility** — plus the Week 1 skill-gate mapping and the deliberate-break demo. See
ADR-0016 for the full decision. Build order below.

## Step 1 — F1 remediation: security headers in `next.config.ts`

Add a `headers()` block returning these on all routes (`source: "/:path*"`). **Start from this and
tune live:**

```
Content-Security-Policy:
  default-src 'self';
  base-uri 'self';
  frame-ancestors 'none';
  form-action 'self';
  img-src 'self' data:;
  font-src 'self';
  style-src 'self' 'unsafe-inline';            # MUI/Emotion inject inline styles
  script-src 'self' 'unsafe-inline';           # Next App Router uses inline hydration bootstrap
  connect-src 'self' https://wzdjvyvzhuwnljtcbcxd.supabase.co;   # client auth + preferences calls
  object-src 'none';
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

**Caveat / don't rabbit-hole:** a strict nonce-based CSP with the Next App Router is fiddly (inline
hydration scripts, Emotion inline styles). The **high-value wins** are `frame-ancestors 'none'`
(clickjacking — the shared-device concern that made F1 High), `connect-src` locked to self + the
Supabase project (contains exfiltration / enforces device-local), and the four non-CSP headers.
`'unsafe-inline'` on `script-src`/`style-src` is an acceptable pragmatic start; tighten to nonces
later only if time allows. **After adding: `npm run build` + `npm run dev`, open every route
(`/`, `/reflect`, `/library`, `/friendships`, `/help`, `/account`) and confirm the UI still renders
and the Supabase account/prefs calls still work** (CSP violations show in the browser console). This
satisfies **SEC-1, SEC-2**.

## Step 2 — F2: generic API errors (`app/api/patterns/route.ts`)

Replace the `{ error: error.message }` / `err.message` responses with a **generic** client message
(e.g. `{ error: "Something went wrong" }`) and `console.error` the real detail server-side. Satisfies
**SEC-3**. (Low risk — don't change the success path or the `42703` fallback logic.)

## Step 3 — F3: caching + basic rate limiting (`/api/patterns`)

Add a `Cache-Control` header to the successful response (the pattern list rarely changes — e.g.
`s-maxage=300, stale-while-revalidate=600`). A lightweight rate limit is optional for v1 (document it
as deferred if you skip it). Satisfies **SEC-4**.

## Step 4 — `scripts/ci-security-check.mjs`

A small Node script (run with `node --input-type=module` or as `.mjs`) that **exits non-zero** on any
violation, printing what failed:
- **Sink guard:** fail if `dangerouslySetInnerHTML`, `eval(`, or `innerHTML` appears anywhere under
  `app/` or `lib/` (grep the files; this is the device-local / XSS guard, SEC-5).
- **Header guard:** fail if `next.config.ts` does not contain `Content-Security-Policy`,
  `frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and
  `Permissions-Policy` (string checks are fine). **This is the break→fix gate.**
Keep it dependency-free (Node's `fs`/`path`). Add an `npm run security:check` script for it.

## Step 5 — `.github/workflows/ci.yml`

`on: [push, pull_request]`. One workflow, jobs run in parallel, each `runs-on: ubuntu-latest`, Node 20,
`npm ci`:
- **lint:** `npm run lint`
- **build:** `npm run build`
- **security:** `npm audit --audit-level=high` **and** `npm run security:check` **and** a secret scan
  (simplest: the `gitleaks/gitleaks-action`, or a grep step for obvious key patterns —
  `eyJ…`/`sb_secret`/`service_role`; the anon key `sb_publishable_…` is public, don't flag it).
- **accessibility:** `npm run lint` already runs `jsx-a11y`; for a distinct job, run the a11y rules
  explicitly (or a `pa11y-ci` pass against a built+served page if you want the extra credit).

All four are **blocking** (a red check = don't merge; no branch protection needed).

## Step 6 — verify + the deliberate-break demo (graded)

1. Branch, commit Steps 1–5, push, open the PR → watch all four jobs go **green** on GitHub Actions.
2. **Break on purpose:** on a throwaway branch, delete one header (e.g. `X-Frame-Options`) from
   `next.config.ts`, push → confirm the **security** job **fails** (the header guard catches it).
3. Restore it → green again. Screenshot both for the Week 5 "What I Did" evidence.

## Step 7 — before the PR

Run a fresh `judge-arch` review and log it to `docs/arch-reviews/2026-11-23-ci-cd-pipeline.md`.
Confirm the live app still works after the CSP change (the most likely thing to break).

## What this closes

SEC-1…SEC-5 (headers, errors, sinks) + the ≥3-CI-checks / skill-gate / break-demo Week 5 rubric items.
**Still Lucy's (manual / HANDOFF):** the two manual test cases on the live app, the accessibility
screen-reader pass, and the UX heuristic review — per the skills' code-vs-human boundary. SEC-6/7
(RLS + device-local) already pass live (pentest); wiring `verify-rls.mjs` into CI is optional extra.
