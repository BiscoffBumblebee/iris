# ADR-0001 — Keep user entries on the device; use Supabase only for non-sensitive data and an optional anonymous account

**Status:** Proposed — 2026-11-05.
_Awaiting instructor confirmation that this approach meets the Week 3 rubric. Flip to
**Accepted** once confirmed (or write a superseding ADR if they require changes)._

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** Iris `CLAUDE.md` hard constraints; Week 2 Non-Functional/Technical
requirements (T1–T13) and Vision & Scope; Week 3 assignment (Code & Launch).

---

## Context

Iris is a free, private web app that helps someone recognise and name emotional abuse in
a non-romantic relationship. MVP #1 serves one persona: the **"Confused Friend."**

Iris's spec sets these as **hard constraints** (they are safety rules, not preferences):

- **No accounts, no sign-in** — the app must be fully usable with no login, and nothing in
  the cloud tied to a person.
- **Device-local by default** — a user's entries stay on their device; user content is
  never transmitted or persisted to a server or third party.
- Quick exit on every screen, and no lingering traces.
- Free & open-source; prefer low/no-cost tooling and hosting.

**Why these exist:** Iris's users may be on a shared device, or in a situation where being
"found out" is dangerous. Entries about a possibly-abusive relationship, stored on a server
behind a login, create a record that could be breached, subpoenaed, or simply discovered by
the wrong person. Protecting the user means that private data should never leave their
device. This is the product's reason to exist, so it outranks convenience.

The **Week 3 class assignment** (Premium Residency) requires, as graded deliverables:

- A working **database in Supabase**.
- **Sign-up / log-in**, where **each person sees only their own information**.
- The app **live on Vercel**, built with **Next.js + Material UI**.

These two sets of requirements conflict directly on two points: (a) storing user data in a
cloud database, and (b) requiring accounts/login. A decision is needed before architecting
the app (Week 3 step 5) or designing the database (step 7).

## Decision

**We will use a privacy-first hybrid architecture**, built on the class stack
(Next.js + Material UI on Vercel, with Supabase), structured as three clearly separated
pieces:

1. **A person's private entries stay on their own device — for every user, always.**
   Entry content (what happened, how it felt) is stored only in the browser on the user's
   device (e.g. `localStorage` / `IndexedDB`). No entry content is ever sent to Supabase or
   any server. This holds whether or not the user has an account.

2. **Supabase stores only non-sensitive data.** Specifically, the **pattern / framework
   reference library** (Power & Control Wheel, coercive control, FOG, and the friendship
   reframes) — public content tied to no individual. The app queries this from Supabase, and
   Row Level Security is applied to it. This satisfies the "working database" requirement
   honestly, with no personal data involved.

3. **An optional, non-identifying account.** Built with **Supabase anonymous sign-in** plus
   a user-chosen **nickname** — no email and no real name are collected. The account stores
   only **non-identifying preferences** (for example: chosen helpline region, which
   frameworks to emphasise), isolated per user by Row Level Security. **The app is fully
   usable with no account.**

This hits every rubric item — a working database, accounts, and each person seeing only
their own data — while keeping Iris's safety promise intact.

## Options considered

**Option A — Follow the assignment literally** (accounts + store entries in Supabase with
RLS).
_Pros:_ ticks every rubric item in the most direct way; simplest single mental model.
_Cons:_ violates Iris's core safety constraints; stores sensitive abuse-related entries in
the cloud behind a login, creating real risk for exactly the people Iris is meant to
protect; contradicts the product's reason to exist. **Rejected.**

**Option B — Fully device-local, with little or no Supabase and no accounts.**
_Pros:_ maximally safe and simple; arguably satisfies "each person sees only their own
information" by never putting anyone's data in a shared place at all.
_Cons:_ does not demonstrate the Supabase database, authentication, and RLS skills the class
is assessing; likely does not meet the literal rubric. **Rejected as the sole approach** —
but its device-local principle is kept for all entry content.

**Option C — Privacy-first hybrid (CHOSEN).** Device-local entries for everyone + Supabase
for the non-sensitive pattern library + an optional anonymous/nickname account for
non-identifying preferences, all with RLS.
_Pros:_ keeps Iris's safety promise intact; still genuinely demonstrates Supabase, auth, and
RLS; keeps the app fully usable with no login; makes a strong case-study story.
_Cons:_ the optional account's value is modest (preferences only); anonymous accounts can't
be recovered across devices; slightly more to build than a single storage path.

## Consequences

**What gets easier / better**
- Users' sensitive data never leaves their device — Iris's central promise is preserved.
- "Fully usable with no login" is preserved; the account is a thin, optional convenience.
- The class's database + authentication + RLS skills are demonstrated on genuinely safe data.
- Produces a clear, defensible architecture and a strong narrative for the submission.

**What gets harder / the costs**
- Two storage locations to reason about (device vs. Supabase). Mitigated by one simple rule:
  **sensitive data lives on the device; only non-sensitive data goes to Supabase.**
- Need to implement anonymous auth, a nickname/profile, and RLS policies.
- The optional account offers limited value, so it is kept deliberately thin for MVP #1.

**Risks / open items**
- **Grading dependency:** this must be confirmed with instructors as meeting the Week 3
  rubric. This ADR stays **Proposed** until then.
- Anonymous accounts are non-recoverable (no email). Acceptable for MVP #1 — and arguably
  on-brand for a leave-no-trace app.
- We must ensure **no sensitive entry content is ever written to Supabase**, even by
  accident. Apply the "device-local test" from `CLAUDE.md` to every new storage call,
  request, or dependency: _does any user entry leave the device?_ If yes, stop.

**Next steps**
1. Confirm the approach with instructors (note being drafted separately).
2. Once confirmed, flip this ADR to **Accepted** and write follow-up ADRs:
   Next.js + Material UI; Vercel (hosting); Supabase (database); and the on-device data model.
3. Design the Supabase tables (pattern library + preferences) with RLS in Week 3 step 7.
