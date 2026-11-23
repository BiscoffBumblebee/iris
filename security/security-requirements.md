# Iris — Week 6 Security Requirements (from the PenTest)

> Local copy for Claude Code. These are the fixes from the Week 6 penetration test, written as
> testable requirements. Source of truth / fuller context: `security/iris-pentest-report.md` (§6
> Findings, §8 Requirements). Also maintained as a Notion page ("Iris — Week 6 Security Requirements
> (from PenTest)") per the rubric. Build order follows finding severity; SEC-6/SEC-7 guard behaviours
> that already **passed** the pentest (regression guards).

| ID | Requirement | Addresses | Priority |
|----|-------------|-----------|----------|
| SEC-1 | Every response must send a Content-Security-Policy including `frame-ancestors 'none'` and a `connect-src` limited to the app origin and the Supabase project URL. | F1 (High) | High |
| SEC-2 | Every response must send `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and a minimal `Permissions-Policy`. | F1 (High) | High |
| SEC-3 | API error responses must not expose internal / Supabase detail to the client; detail is logged server-side only. | F2 (Low) | Medium |
| SEC-4 | Public API endpoints must apply caching and basic rate limiting. | F3 (Low) | Low |
| SEC-5 | All user- and database-supplied text must render as escaped text; no `dangerouslySetInnerHTML`. | F4 / XSS guard | Medium |
| SEC-6 | A user must never read or modify another account's preferences (RLS own-row only). *(regression guard — passed live)* | RLS | High |
| SEC-7 | Entry content must never be transmitted off the device. *(regression guard — passed live; ADR-0001)* | device-local | High |
| SEC-8 | CI must run dependency and secret scans and fail the build on high-severity issues. | Rec 6 | Medium |

## Where each is handled

- **SEC-1, SEC-2** → F1 remediation: security headers in `next.config.ts` (see
  `docs/Iris-week5-cicd-handoff-for-claude-code.md` Step 1).
- **SEC-3** → F2: generic API errors on `/api/patterns` (handoff Step 2).
- **SEC-4** → F3: `Cache-Control` + optional rate limit (handoff Step 3).
- **SEC-5** → the `scripts/ci-security-check.mjs` sink guard (handoff Step 4) + React's default escaping.
- **SEC-6, SEC-7** → already pass live (pentest); wiring `scripts/verify-rls.mjs` and a device-local
  assertion into CI is optional extra credit.
- **SEC-8** → the CI **security** job: `npm audit` + secret scan (handoff Step 5).

Each should become acceptance criteria + a BDD check in the CI/CD pipeline (ADR-0016).

> **Note on F5** (Quick Exit cannot fully clear browser history, Low): accepted for now, flagged for
> the shared-device MVP; no requirement by choice.
