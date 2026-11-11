# Iris

**A free, private web app that helps someone recognise and name emotional abuse in a
non-romantic relationship — before they ever have to call it "abuse."**

Iris is a *recognition* tool. It reflects patterns back and helps a person decide what to
do, at their own pace. It is **not** a diagnosis tool and **not** a recovery tool, and it
never tells anyone to leave a relationship.

🔗 **Live app:** https://iris-five-ecru.vercel.app

> **MVP #1 serves one persona: the "Confused Friend"** — someone doubting whether a
> *friendship* is emotionally abusive. Other personas (family, workplace) are roadmapped
> for later releases.

---

## The privacy promise (why Iris is built the way it is)

These are hard constraints, not features — they shape the whole architecture:

- **Device-local by default.** What a user writes — what happened, how they felt — **never
  leaves their device.** Entry content is stored only in the browser (`localStorage`) and is
  never sent to a server or any third party. There is deliberately **no `entries` table** in
  the database, so it *physically cannot* hold private content.
- **No required accounts.** Iris is fully usable with no login. An **optional anonymous
  account** (a chosen nickname — no email, no real name) can remember a few
  **non-identifying preferences** (like a helpline region), protected by Row Level Security
  so each account sees only its own.
- **Quick exit on every screen.** A one-tap button leaves the site immediately.
- **No verdict, no diagnosis.** Iris reflects patterns for the user to sit with; it never
  scores or judges the other person.
- **Grounded in named frameworks.** Pattern content traces to established frameworks —
  the Power & Control Wheel, coercive control, and FOG (Fear / Obligation / Guilt) — not an
  opaque model's opinion.

The reasoning behind these choices is recorded in the [Architecture Decision Records](docs/adr).

---

## How it works

1. **Welcome** — a calm introduction and the privacy promise up front.
2. **Reflect** (`/reflect`) — the user reads patterns people sometimes notice in a
   friendship and marks anything that *feels familiar*. They can add a private note.
   **The user leads** — nothing is auto-labelled.
3. **Reflection** — Iris shows the patterns they marked, each tied to its named framework,
   with a non-verdict reflection and a gentle "you might consider…" prompt, plus signposting
   to real-world help. The record is saved **only on the device**.
4. **Private space** (`/account`, optional) — an anonymous account that remembers
   non-identifying preferences, and nothing a person writes.

---

## Tech stack

A three-tier web app (see [docs/architecture-sketch.md](docs/architecture-sketch.md)):

| Tier | What | Tech |
|---|---|---|
| 1 — UI (on the device) | Screens & recognition flow | Next.js 16 (App Router), React 19, Material UI 9 |
| 2 — Server | Hosting & API routes | Vercel |
| 3 — Data | Public patterns + anonymous prefs (RLS) | Supabase (Postgres) |

User entries live only in Tier 1 (the browser). Only public pattern content and
non-identifying preferences ever reach Tiers 2–3.

---

## Getting started (local development)

Requires **Node.js** and a Supabase project.

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# then fill in your Supabase values (see below)

# 3. Run the dev server
npm run dev
# open http://localhost:3000
```

### Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase **publishable** key (browser-safe, protected by RLS) |

These are the *publishable* keys — safe to expose in the browser. The service-role key is
**not used anywhere** in this app and must never be added. In production, these are set as
environment variables in Vercel, never committed to git.

### Database

The schema lives in [`supabase/migrations`](supabase/migrations) (two tables — `patterns`
and `preferences` — with Row Level Security). A diagram and explanation are in
[docs/database-diagram.md](docs/database-diagram.md).

### Scripts

| Command | Does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the code |

Deployment is automatic: every push to `main` triggers a production deploy on Vercel
(see [ADR-0006](docs/adr/0006-vercel-hosting.md)).

---

## Project structure

```
app/              Next.js App Router pages (welcome, /reflect, /account) + API routes
app/components/   Shared UI (e.g. Quick Exit)
lib/              Supabase clients + device-local entry storage
supabase/         Database migrations (schema, RLS, seed patterns)
docs/             Architecture sketch, database diagram, and ADRs
docs/adr/         Architecture Decision Records — the "why" behind each major choice
scripts/          Utilities (e.g. a headless Row Level Security check)
```

---

## A note on scope & care

This is sensitive subject matter. Pattern content is deliberately non-alarming and offers a
reflection, never a verdict. If you build on Iris, keep the hard constraints above intact —
they *are* the product. The full guardrails are in [CLAUDE.md](CLAUDE.md).

---

*Built as part of the Tech Fleet AI Development Residency.*
