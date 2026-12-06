# Iris — Project Guardrails (CLAUDE.md)

> **How to use this file:** This is `CLAUDE.md` at the repository root, so Claude Code loads
> it automatically at the start of every session. It is the **guardrail layer** that sits
> over all the other docs. For *what* to build, follow the requirements docs; for *why we
> build it a certain way*, follow the ADRs in `docs/adr`.

---

## Working context (residency, non-architectural)

- **The instructor is lenient** — flexible on deadlines and scope. Helpful context
  for any agent planning Iris or residency work. It is background only: it never lowers Iris's
  hard constraints or a backlog card's acceptance criteria below.

---

## Working rules (universal — Iris and every residency project, every week)

- **Skeptically audit your own work before merging.** Before opening or merging any PR — or calling
  any work done — run the `skeptical-audit` pass: challenge your own conclusions, back every factual
  claim with an evidence state + a re-runnable source + a named limitation, and run the
  disconfirming case first. Never report work "done / passing / secure / fixed" without it. _(Lucy's
  standing instruction, relayed from the instructor; applies to all her work, not one week.)_

---

## What never goes into this repository (it is public)

Iris is open-source on GitHub: everything committed is world-readable, **including git history**. Keep
these three kinds of thing out of the repo and its history:

- **Lucy's personal email address.** Commits must use the GitHub **noreply** author/committer email,
  never her real inbox, and her personal address must never be written into a file, a commit message,
  or a doc. The published security contact is the **Duck forwarding alias** in `SECURITY.md` — use
  that, never a personal address.
- **The instructor's name.** Writing "the instructor" is fine; do not commit the instructor's actual
  name.
- **Residency coursework and graded deliverables.** Weekly instructions, step-by-steps, handoffs, the
  pentest report, the security research report and deck, and similar residency-process material stay
  **local only**, in the git-ignored `docs/_private-residency/` folder — never tracked.

Before every commit, check the staged diff for these three. If any has reached history, scrub it
(history rewrite + force-push) **before** the repo is made public.

---

## Decisions and ADRs — read these first

- **Read every ADR in `docs/adr` before making changes, and write a new ADR for every big
  architectural decision.** When a decision changes, write a new ADR that supersedes the old
  one — never erase the old record.
- The **ADRs are the source of truth** for architecture. Current key decision: **ADR-0001**
  — device-local entries; Supabase for non-sensitive data; an optional anonymous account.
  ADR-0001 is **Accepted** (instructor-confirmed 2026-11-06).
- The big-picture map of where everything lives is in `docs/architecture-sketch.md`.

---

## What this project is

Iris is a **free, private web app that helps someone recognise and name emotional abuse in a
non-romantic relationship** — before they ever have to call it "abuse." It is a *recognition*
tool: it reflects patterns back and helps the person decide what to do at their own pace. It
is **not** a diagnosis tool and **not** a recovery tool.

**MVP #1 serves one persona only: the "Confused Friend"** — someone doubting whether a
friendship is emotionally abusive. Build for this persona and nothing else.

---

## Hard constraints (do not violate without Lucy's explicit sign-off)

These come from the Non-Functional/Technical requirements (T1–T13) and the Vision & Scope.
They outrank convenience, and several of them shape the architecture:

- **Device-local by default.** A user's **entries** (what happened, how they felt) stay on
  their device. Never transmit or persist **entry content** to a server or third party. No
  analytics that capture entry content. _(Per ADR-0001 this is absolute, and applies to
  every user whether or not they have an account.)_
- **No required accounts.** The app must be **fully usable with no login**. An **optional
  anonymous account** is allowed (a chosen nickname, no email and no real name) and may store
  **only non-identifying preferences** (e.g. helpline region, framework emphasis) in Supabase
  with Row Level Security — **never entry content**. _(This refines the original "no accounts"
  rule per ADR-0001; the spirit — nothing sensitive about a person kept in the cloud — is
  unchanged.)_
- **Quick exit on every screen.** A one-tap exit that leaves the app immediately, plus no
  lingering on-screen or browser-history traces that could expose the user if someone looks
  over their shoulder.
- **No verdict, no diagnosis.** Iris reflects patterns and never diagnoses the other person,
  scores them, or tells the user to leave. Output is a reflection to sit with, not a judgment.
- **Grounded in named frameworks.** Pattern content must trace to established frameworks —
  Power & Control Wheel, coercive control, FOG (Fear / Obligation / Guilt) — not an opaque
  model's opinion.
- **Trauma-informed tone, real-world signposting.** Language is careful and non-alarming;
  provide clear routes to real help (e.g. DV helplines) where appropriate.
- **Free & open-source.** Keep it free; prefer low/no-cost, open tooling and hosting.

---

## Scope boundaries

**In scope for MVP #1**
- The Confused Friend persona and the friendship context only.
- The core recognition flow: describe what happened + how it felt → match to a recognised
  pattern (reframed for friendship) → name it in plain language → a reflection, not a verdict
  → help the user consider next steps at their own pace.
- On-device storage of the user's own entries.
- Quick exit and privacy affordances.

**Out of scope for MVP #1 (do not build)**
- The "Second-Guesser" (family) and "Trapped Professional" (workplace) personas — these are
  *roadmapped* for later releases.
- Any verdict/score, diagnosis, or directive to leave the relationship.
- Social features, cloud sync of entries, or server-side storage of user entry content.
- Romantic-partner abuse framing (the whole point is that Iris serves non-romantic
  relationships).

> Confirm the exact in/out-of-scope list against the Vision & Scope doc — Lucy owns it; the
> above is the working understanding from Week 2 and may need her to fill in specifics.

---

## Build approach

- **Tech stack (per ADR-0001, Accepted):** a three-tier web app —
  **Next.js + Material UI** screens (Tier 1, on the device), **Vercel** hosting the server
  code (Tier 2), **Supabase** for the database and optional anonymous auth (Tier 3). See
  `docs/architecture-sketch.md` for where each kind of data lives.
- **Follow the requirements docs, not this file, for *what* to build.** The buildable specs
  are the **User Requirements doc** and the **Epics & Features doc** (functional Epics 1–5 +
  T1–T13); the unit of work is the **backlog card bodies** (8-section tickets). This file is
  the guardrail layer that sits over all of them.
- **Build order:** follow the Build Plan — Phase 0 / MVP slice first, not the whole backlog
  at once.
- **Definition of done:** each card's own **acceptance criteria**. Don't mark work done until
  its card's acceptance criteria are met.
- **Decide first, before coding.** Remaining big decisions (the on-device data model, the
  database design, software patterns) are made deliberately and **recorded as ADRs before
  code**, constrained by the hard constraints above.

---

## The device-local test (apply at every step)

Before adding any storage, request, dependency, or hosting choice, ask: **does any user entry
leave the device?** If yes, stop and reconsider — the answer for MVP #1 must be no. A static
front-end with on-device storage (e.g. `localStorage` / `IndexedDB`) satisfies this; sending
entry content to a server does not. The pattern library and optional, non-identifying account
preferences may live in Supabase, because they are not entry content.
