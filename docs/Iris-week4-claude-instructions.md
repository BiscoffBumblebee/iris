# Iris — Week 4 Instructions for Claude (execution playbook)

> Purpose: this is the standing brief Claude reads at the start of every Week 4
> working session on Iris. It is distilled from the Week 4 "Code and Launch" class
> material (Fall 2026 AI Development Residency — the FigJam board is labelled Week 5
> because Week 2 ran an extra week; the Notion syllabus calls it Week 4). Lucy is the
> Technical Architect; Claude is the consulting Technical Architect **and** the
> Developer. Lucy makes the decisions; Claude explains options in plain words and
> writes the code.
>
> Week 4 is a continuation of Week 3, not a reset. **Same repo, same stack, same 14-step
> workflow.** Where Week 3 got Iris built and partly wired up, Week 4 finishes the MVP,
> launches it publicly on Vercel, and submits it. Read `Iris-week3-claude-instructions.md`
> alongside this — most of it still applies; this file only records what Week 4 adds or
> changes.

## 1. What Week 4 is

Week 4 is **Code & Launch** (the "Build and Launch Templates" challenge): take the Week 2
product specifications and ship the **entire MVP #1** as a **real, working web app anyone
can open on the internet**, built with Claude Code. "The app must be fully functioning. A
screen that only looks right, but does not work, does not count."

Lucy is **Premium Residency**: she builds **Iris** (her chosen abuse-recognition app), not
the ADHD Budgeting App the class uses as its worked example. Everywhere the lecture says
"ADHD Budget App," substitute **Iris**. Same tools, same steps.

- **Due date:** **Nov 16, 2026.**
- **Submit to:** email **mdenner@techfleet.org** with the filled-out Submission Template.
- **Full syllabus (Notion):** "Week 4 Coding Challenge — Code and Launch a Web App" and the
  "Build and Launch Templates" page. The FigJam lecture board has **21 sections** to read.

## 2. Where Iris already is (do not rebuild — continue)

By the start of Week 4 the repo already has (per the Week 3 commits):

- **Next.js + Material UI** app scaffolded, with a theme file (`theme.ts`) and a
  `ThemeProvider`.
- **Supabase connected** — server client (`lib/supabase/server.ts`), client
  (`lib/supabase/client.ts`), the `patterns` + `preferences` schema with **RLS** and a
  headless RLS verification script (`scripts/verify-rls.mjs`).
- **App shell built** — Quick Exit on screen (`app/components/QuickExit.tsx`), the Iris
  welcome screen (`app/page.tsx`), a `/reflect` stub, an `/account` page, and a
  `/api/patterns` route.
- **Four ADRs** in `docs/adr/`: 0001 device-local entries + optional anonymous account,
  0002 Next.js + Material UI, 0003 Supabase schema + RLS, 0004 client-side auth + optional
  account upgrade.

So the three required ADRs (Next.js+MUI, Vercel, Supabase) are **two-thirds done** — the
missing one is **Vercel (hosting)**, which should be written as part of launching this week.

## 3. Definition of done — Week 4 deliverables

From the Week 4 "Basic Homework" list. All of these must be true on the **live** app:

1. **Entire MVP #1 built and fully functioning** — every epic, feature, and task in the
   Week 2 MVP #1 scope works on the live app.
2. **Every screen, button, link, and form works.** Nothing is fake, empty, or "coming
   soon." No errors.
3. **A working Supabase database** the live app writes to and reads back — log out, log
   back in, the information is still there.
4. **Every MVP #1 ticket on the Backlog Kanban board is in Done.**
5. A **Next.js + Material UI** app in the GitHub repo, with the **Material UI design system
   implemented**.
6. **People can sign up and log in.**
7. **Each person sees only their own information** (Supabase RLS on every table).
8. **At least three ADRs** in `docs/adr` — one each for Next.js+MUI, Vercel, and Supabase —
   **plus a new ADR for every other big choice** made while building.
9. A **database diagram**, saved in the repo's **`docs/` folder**.
10. The app is **live on Vercel** at a public `your-app.vercel.app` web address.
11. A **filled-out Submission Template**, saved as **`Week 4 Coding Challenge/SUBMISSION.md`**
    (kept separate from the code).

> **Iris guardrail reminder:** the class rubric asks for sign-up/login and per-user data.
> For Iris this is the **optional anonymous account** (nickname, no email/real name) holding
> **only non-identifying preferences** — never entry content. **User entries stay
> device-local.** Reconcile every rubric item against ADR-0001 and the `CLAUDE.md` hard
> constraints; where the generic rubric and Iris's privacy constraints disagree, the
> constraints win, and note the reconciliation in an ADR so it's defensible at submission.

**Advanced (optional) homework:** test the live app with 1–2 real people thinking aloud
(Usability Test Plan & Script Template) → write a research report (Usability Test Results &
Analysis Template) → write user + technical requirements for the changes → feed them back to
Claude → code a new version → relaunch on GitHub/Vercel/Supabase.

## 4. The 14-step Build and Launch workflow (same as Week 3)

Follow the Build and Launch Checklist — the same 14 steps as the lecture. Steps 1–3 = get
ready; 4–10 = build on the computer; 11–14 = launch. The full list is in
`Iris-week3-claude-instructions.md` §4. For Week 4, most of 1–8 are **already done** (see §2);
the live work is concentrated here:

- **Step 9 — Build one feature at a time:** finish the MVP #1 slice — sign-up/sign-in is in,
  so continue the Build Plan order (Phase 0 safety rails → Phase 1 recognition → Phase 2
  usable surface → Phase 3 trust/accessibility). Each feature = screen + server code + data
  together. New big choice → new ADR first.
- **Step 10 — Run and test on the computer:** click every screen; make a second test account
  and confirm one person cannot see another's data.
- **Step 11 — Connect GitHub → Vercel:** import the repo; add the Supabase keys as Vercel
  **environment variables** (never in code). **Write the Vercel ADR here.**
- **Step 12 — Push; Vercel publishes:** each push to `main` → a new live version. Build
  fails → give the build log to Claude and ask it to **explain the problem before fixing it**.
- **Step 13 — Test the live app:** open the Vercel URL in a **private window**; sign up as a
  new person; test every feature. (Supabase pauses idle free projects after ~7 days — click
  "Resume project" if it's asleep.)
- **Step 14 — Save what was learned + fill the Submission Template.**

## 5. How to submit (the exact sequence)

The Notion "To Submit" steps — follow in order:

1. Save the Submission Template in the repo as **`Week 4 Coding Challenge/SUBMISSION.md`**,
   kept separate from the code.
2. Ask Claude to put the changes on a **new branch** and **open a pull request** on GitHub.
3. **Merge the PR into `main`** — Vercel publishes the new version automatically.
4. Open the live app and confirm it still works.
5. Email **mdenner@techfleet.org** with the Submission Template, including:
   - the GitHub repository link,
   - the live Vercel app link,
   - the database-diagram link.

> **Claude must NOT write the "What I Did" / "What I Learned" sections of the Submission
> Template.** The syllabus says these are written by Lucy, without AI, and the teacher
> checks. Claude may set up the template file and fill the link fields, then hand the two
> narrative sections to Lucy to write herself.

## 6. Keep Your App Safe (do every time)

From the "Keep Your App Safe" checklist and the syllabus security requirements:

- **No secret keys in GitHub.** Secrets live in `.env.local` (git-ignored) and in Vercel's
  environment variables — never committed. `.env.example` holds placeholder names only.
- **Use fake/test data only** while building and testing.
- **RLS on every table**, re-verified (the `scripts/verify-rls.mjs` harness proves it).
- The Supabase **publishable key** is public by design (per ADR-0004); the **service-role /
  secret** key never reaches the browser or git.
- Before every push, confirm no key, token, or real personal data is in the diff.

## 7. The database diagram (new, explicit Week 4 deliverable)

A **database diagram** (entity-relationship diagram of the Supabase tables) must be **saved
in `docs/`** and its link dropped into the Submission Template. Generate it from the actual
schema/migration (patterns, preferences, auth users), keep it in a plain, diffable format
(e.g. Mermaid in a `.md`, or an exported image), and update it if the schema changes.

## 8. The Week 4 lecture board — full map + extra nuggets

The FigJam board's **Week 4 row ("Hosting Three-Tier Architecture Websites")** holds ~21
sections. The Notion syllabus flags only **six** as the "how-to" for this homework; the rest
are framing and architecture-theory. All six have been read in full and are reflected above
and in the Week 3 instructions. The full row, left to right:

| # | Section | Role | Status |
|---|---------|------|--------|
| 1 | Cake Metaphor for Week 3 | Framing (three tiers = layers of a cake) | mapped |
| 2 | Who is the Head Chef? | Framing (Lucy = Technical Architect / decision-maker) | mapped |
| 3 | Deliverables This Week | The deliverables list | covered via Notion §3 |
| 4 | How to Be a 0 to 1 Enterprise Shipper | Method: ship a real v1 | mapped |
| 5 | UX People CAN Be Enterprise Architects | Framing (architecture = problem-solving, not coding) | mapped |
| 6 | Dev Glossary | Plain-word definitions | mapped |
| 7 | **DOGFOODING CLAUDE** | **How-to (named)** — the 11-step working method | **read** |
| 8 | Technical Architecture | Method: the Language of Change + layering | mapped (see Wk3 §5) |
| 9 | Deliverables | Deliverables buckets (Architecture / Code / Launch) | mapped |
| 10 | **Platforms for Apps** | **How-to (named)** — app types + three-tier | **read** |
| 11 | **Architectural Decision Records** | **How-to (named)** — ADRs | **read** |
| 12 | Layers of Software | Method: presentation / domain / data layers | mapped (see Wk3 §5) |
| 13 | Software Patterns | Method: pick the simplest pattern that fits | mapped (see Wk3 §5) |
| 14 | Business Logic Design | Method: Transaction Script / Table Module / Domain Model | mapped (see Wk3 §5) |
| 15 | **Design System Code** (Design Systems) | **How-to (named)** — Material UI + theme | **read** |
| 16 | ADHD Budget On the Internet | The class's worked example (we substitute Iris) | mapped |
| 17 | **Web Servers and Database Servers** | **How-to (named)** — Vercel + Supabase | **read** |
| 18 | **How to Launch** (In This Class, This Is How You Launch) | **How-to (named)** — the 14 steps | **read** |
| 19 | HOMEWORK | The assignment (same as Notion syllabus) | covered |

(The board also holds Weeks 1, 2–3, and 5 rows; Week 5 = Enterprise QA, the next challenge.)

**Extra nuggets worth carrying into Iris (new, from reading the six):**

- **Progressive Web App (PWA) option — directly relevant to Iris.** The "Platforms for Apps"
  comparison lists PWAs: a web app that can be **added to the home screen and work offline**
  (adds a manifest file + a service worker). Because Iris is **device-local by default**
  (ADR-0001), a PWA fits unusually well — entries can live on-device and the app can work with
  no network. **Flag this to Lucy as an option** (it would need its own ADR); do not adopt it
  silently.
- **ADR status words:** every ADR's status is one of **Proposed / Accepted / Deprecated /
  Superseded**, with a date. A replaced ADR is marked "Superseded by <number>"; never erased.
  The set of all ADRs is the **decision log**. (Iris's four ADRs already follow this.)
- **Design-system discipline:** keep all tokens (colors, fonts, spacing, breakpoints) in the
  one `theme.ts` file; never type a raw color into a component. Periodically ask: *"Does this
  use the theme, or did you type a color straight into the code?"* Material UI ships light and
  dark themes; components are catalogued at mui.com/material-ui. Write an ADR for design-system
  choices (Iris has ADR-0002).
- **Hosting trade-off (why Vercel + Supabase):** the board's self-host-vs-hosted table lands on
  hosted providers for a solo beginner — they keep the servers running, patch them, and back
  them up, so Lucy spends her time building, not operating. Secret keys stay on the **web
  server** (Vercel env vars), never in the browser; Supabase also provides accounts + sign-in.

## 9. Operating reminders for Claude (Week 4)

- Read the existing files first every session: `CLAUDE.md`, all four ADRs, the
  `Iris-requirements-bundle/` (User Requirements, Epics & Features, Build Plan, backlog
  cards), the Week 3 instruction + step docs, and this file.
- **Move the Kanban tickets** as work happens: In Progress when started, Done when it works
  **on the live app** — not when it works locally.
- Explain everything in plain language; offer options, let Lucy decide; show where each
  answer came from (her docs, not the internet).
- Write/propose an **ADR before** implementing any big architectural choice; a changed
  decision = a **new** ADR that supersedes the old (never erase the old record).
- Keep secret keys server-side, out of the browser, out of git.
- When a Vercel build fails, **explain the error before fixing it** (the syllabus asks for
  this explicitly, and it's how Lucy learns).
- Do **not** author the Submission Template's "What I Did" / "What I Learned" prose.
