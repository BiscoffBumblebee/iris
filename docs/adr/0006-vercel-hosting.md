# ADR-0006 — Host Iris on Vercel, auto-deploying from GitHub `main`

**Status:** Accepted — 2026-11-10.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (the three-tier stack — Vercel is Tier 2), [ADR-0002](0002-nextjs-material-ui-frontend.md) (Next.js, which Vercel hosts natively), [ADR-0003](0003-supabase-schema-patterns-preferences-rls.md)/[ADR-0004](0004-client-side-auth-and-optional-account-upgrade.md) (where the keys live). `docs/architecture-sketch.md`. Week 4 rubric (Step 11). This is the third of the three required ADRs (Next.js+MUI, Vercel, Supabase).

---

## Context

Iris needs to be publicly reachable on the internet for MVP #1 (a real `*.vercel.app` URL). The Week 3/4 rubric mandates **Vercel**, so the platform itself isn't a free choice — but the *way* we use it is worth recording: how deploys happen, where secrets live, and the operational trade-offs a solo, beginner builder is accepting.

Forces: solo/beginner builder (minimise ops), free/low-cost (CLAUDE.md), the device-local rule (nothing about hosting may cause entry content to leave the device), and the need for repeatable, low-drama deploys before the Nov 16 deadline.

## Decision

**Host the Next.js app (Tier 1 UI + Tier 2 API routes) on Vercel, deploying automatically from the GitHub `main` branch.**

- The GitHub repo is imported into Vercel; **every push to `main` triggers a production deploy** (and PRs get preview deploys).
- **Secrets/config live in Vercel's environment variables, never in git:** `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable, safe in the browser per ADR-0004). The service-role key is not used anywhere and never added.
- Framework preset: **Next.js** (auto-detected); default build settings.
- Supabase (Tier 3) remains a separate hosted service; Vercel only holds the app and its env vars.

## Options considered

**Vercel (CHOSEN).** Rubric-mandated; first-class Next.js support (made by the same team); zero-config CI/CD from GitHub; generous free tier; no servers to run or patch — ideal for a solo beginner.
_Cons:_ vendor-specific features can cause lock-in; free-tier limits; serverless cold starts. Accepted.

**Self-hosting (a VPS / own server).** Full control.
_Cons:_ the builder must run, patch, secure, and back up the server — ops time a solo beginner doesn't have, and against "free/low-cost." **Rejected.**

**Another PaaS (Netlify, Render, etc.).** Comparable hosted model.
_Cons:_ not what the rubric asks for, and a worse Next.js fit than Vercel. **Rejected for MVP.**

## Consequences

- **Better:** push-to-deploy with no manual steps; HTTPS and a public URL out of the box; no server operations; preview deploys for safe testing; free at this scale.
- **Costs:** tied to Vercel's platform; free-tier limits and serverless cold starts; a build that passes locally must also pass in Vercel's environment (watch env-var parity).
- **Operational note:** the Supabase free tier **pauses after ~7 days idle** — if the live app looks "asleep," resume the project in the Supabase dashboard.
- **Privacy:** hosting changes nothing about the device-local rule — entry content never reaches Vercel; only public patterns and non-identifying preferences flow through it (ADR-0001/0003).

## Confirmation (how we hold the code to this)

- **To verify on first deploy:** the production build passes on Vercel; the live URL loads the welcome screen; `/api/patterns` returns data in production (env vars wired correctly); anonymous sign-in + preferences work on the live domain; and a check of the repo shows **no secret keys committed**.
- **Ongoing:** each `main` push produces a working deploy; a failed build is diagnosed from its log before any fix.

## Next steps

1. Import the repo into Vercel, add the two `NEXT_PUBLIC_SUPABASE_*` env vars, deploy (Step 11–12).
2. Test the live app in a private window (Step 13); confirm data persists and RLS isolates accounts.
