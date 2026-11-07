# ADR-0003 — Supabase schema: a `patterns` table and a `preferences` table, with RLS, read and written only through Vercel

**Status:** Accepted — 2026-11-07.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local entries; Supabase for non-sensitive data only; optional anonymous account) — this ADR designs the Supabase side of that decision. Also [ADR-0002](0002-nextjs-material-ui-frontend.md); `docs/architecture-sketch.md`; Iris `CLAUDE.md` hard constraints; Week 3 rubric (Step 7). Implemented by `supabase/migrations/20261107120000_init_patterns_and_preferences.sql`.

---

## Context

ADR-0001 settled *that* Supabase holds only non-sensitive data and *that* there is an optional anonymous account. This ADR settles the **concrete database design** — Step 7 of the Week 3 build: which tables exist, what columns they have, how Row Level Security (RLS) protects them, and how the app reaches them.

The forces:

- **The device-local rule is absolute (ADR-0001 + `CLAUDE.md`).** A person's entries never reach the cloud. So the schema must have *nowhere* to put entry content — no "entries" table at all.
- **The rubric needs a real database, auth, and "each person sees only their own data."** That is satisfied by a per-account preferences row protected by RLS, plus anonymous sign-in — on genuinely non-sensitive data.
- **Keep it small and safe.** Solo, beginner-friendly build; fewer moving parts is better, and every table is a place RLS could be forgotten.

## Decision

1. **Exactly two tables, and no entries table.**
   - **`patterns`** — public, read-only recognition content. Each row is one named pattern, reframed for friendship, traced to a named framework (Power & Control Wheel / coercive control / FOG). Columns: `slug`, `name`, `framework`, `framework_element`, `summary`, `examples` (a list), `reflection`, `consider_next`, `sort_order`, timestamps.
   - **`preferences`** — one row per anonymous account, keyed to `auth.users(id)`. Only non-identifying settings: `nickname`, `helpline_region`, `framework_emphasis`. No email, no real name.

2. **RLS on both tables, failing closed.**
   - `patterns`: a single `SELECT` policy (`using (true)`) so everyone can read; **no** write policy, so client inserts/updates/deletes are denied by default. Pattern content is seeded via migrations / the service role.
   - `preferences`: read/insert/update/delete all gated by `auth.uid() = user_id`, so an account can only ever touch its own row.

3. **The browser never talks to Supabase directly — it goes through a Vercel API route** (honouring `docs/architecture-sketch.md`). The Supabase key stays server-side, and that one route is the single choke point where the device-local test is applied to every call.

4. **`examples` is stored as an array column on `patterns`, not its own table** — denormalised on purpose for a small, read-mostly reference set.

## Options considered

**Access path — through Vercel (CHOSEN) vs. browser-direct with the anon key + RLS.**
Browser-direct is the simplest Supabase pattern and would be *safe* for the public `patterns` table. But it splits data access across two styles and exposes more of the data layer to the client.
_Chosen:_ route everything through Vercel — secret key server-side, one consistent path, one place to enforce the device-local rule. _Cost:_ a little more code (API routes). Browser-direct **rejected for MVP** to keep one coherent, auditable path.

**`examples` shape — array column (CHOSEN) vs. a separate `pattern_examples` table.**
A child table is "more correct" relationally and easier to query per-example.
_Chosen:_ an array column — far simpler for a small, read-mostly set, and trivial to normalise later if it grows. Separate table **rejected for MVP** as over-engineering.

**Nickname location — in `preferences` (CHOSEN) vs. in Supabase auth user metadata.**
Auth metadata avoids a column. _Chosen:_ keep it in `preferences` so all account settings sit in one RLS-protected place we control and can query. **Rejected** storing it in auth metadata to avoid splitting settings across two systems.

## Consequences

**What gets easier / better**
- The schema physically cannot hold entry content — the safety promise is enforced by *structure*, not vigilance.
- One access path (via Vercel) keeps the Supabase key off the client and gives a single device-local checkpoint.
- Small, readable schema; "each person sees only their own data" is demonstrated honestly via RLS on `preferences`.

**What gets harder / the costs**
- Every new table must *remember* to enable RLS and add policies — a table left with RLS off is wide open. Mitigation: treat "RLS enabled + policy" as part of done for any new table.
- `examples` as an array is less queryable than a child table (acceptable; we never query inside it).
- Going through Vercel means more API-route code than browser-direct reads.
- Anonymous accounts can't be recovered across devices (inherited from ADR-0001; acceptable, even on-brand).

## Confirmation (how we hold the code to this)

- **Applied + proven (2026-11-07).** The migration `supabase/migrations/20261107120000_init_patterns_and_preferences.sql` (tables, RLS, and table-level GRANTs) was applied to the live Supabase project. `GET /api/patterns` returns `200 {"patterns":[]}`, confirming the through-Vercel read path works. The RLS isolation is proven by a re-runnable headless test, `scripts/verify-rls.mjs` (`node --env-file=.env.local scripts/verify-rls.mjs`), which passes all checks: a not-signed-in caller cannot read `preferences`; two anonymous users can each write only their own row; user B sees only its own row; and neither can insert or update a row owned by the other.
  - *Note:* the test needs **Anonymous sign-ins** enabled in the Supabase dashboard (Authentication → providers). It creates two throwaway anonymous users per run and deletes the preference rows afterwards.
- **Still future (not yet proven):** a **device-local guard** that fails if any code path ever sends entry content to a Server Action / Supabase, and wiring `verify-rls.mjs` into CI so the isolation is re-checked on every change. Until those exist, the "no entry content leaves the device" rule is held by review and the `CLAUDE.md` device-local test, not by an automated gate.

## Next steps

1. Step 8 — connect the app to Supabase and apply this migration; add the RLS verification test.
2. Seed a first set of `patterns` rows (framework-traced, friendship-reframed) via a migration.
3. Build the Vercel API route(s) that read `patterns` and read/write `preferences`.
