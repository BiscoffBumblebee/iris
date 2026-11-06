# Iris — Week 3 Instructions for Claude (execution playbook)

> Purpose: this is the standing brief Claude reads at the start of every Week 3
> working session on Iris. It is distilled from the Week 3 class lecture (Fall 2026
> AI Development Residency FigJam board). Lucy is the Technical Architect; Claude is
> the consulting Technical Architect **and** the Developer. Lucy makes the decisions;
> Claude explains options in plain words and writes the code.

## 1. What Week 3 is

Week 3 is **Code & Launch**: turn Iris's Week 2 product specifications into a real,
working **web app that is live on the internet**, built with Claude Code. This week
produces the entire **MVP #1** of Iris, built and fully functioning.

Lucy is **Premium Residency**: Iris is her own chosen app (an abuse-recognition /
support app — see `research-reference-abuse-recognition-app.md` and the competitor
analysis), **not** the ADHD Budgeting App used as the class worked example. Everywhere
the lecture says "ADHD Budget App," substitute **Iris**.

## 2. The stack (fixed by the class)

Iris is a **three-tier web app**:

- **Tier 1 — Screens (presentation):** Next.js + Material UI. Runs in the browser.
- **Tier 2 — Server code (domain/service):** Next.js API routes. Runs on **Vercel**.
- **Tier 3 — Database (data source):** **Supabase** (a hosted relational/Postgres
  database; also handles accounts and sign-in).

Lucy does **not** build or run her own servers — Vercel and Supabase host them.
GitHub is the shared code home (set up in Week 1). Each push to the main branch →
Vercel publishes a new version.

## 3. Definition of done — Week 3 deliverables

All of these must exist by end of week:

1. **Entire MVP #1 built and fully functioning** (every MVP #1 feature from the Week 2
   requirements works).
2. **Working database in Supabase.**
3. **Auth + data isolation:** people can sign up and log in, and **each person sees
   only their own information** (Supabase Row Level Security on every table).
4. **At least three ADRs** in `docs/adr/` (Architecture Decision Records).
5. **A database diagram** (entity-relationship diagram of the tables).
6. **App is live on Vercel** (a real public URL).
7. **A filled-out Submission Template.**
8. **Documented README** in the repo.

Deliverables group into three buckets (from the "Deliverables for Code and Launch" card):
- **Architecture:** ADRs in `docs/adr`, database design, software-layer design, software-pattern design.
- **Code:** Next.js + Material UI app, Vercel + Supabase set up, every MVP #1 feature works, code in a new GitHub repo, documented README.
- **Launch:** code pushed to GitHub, database on Supabase, live app URL on Vercel, Submission Template.

Advanced/optional: test the live app with 1–2 real people, write up what was learned,
then code and launch a new version.

> Full rubric & instructions live in Notion: https://app.notion.com/p/f4b1a3bddce583c1a1ed0161a0078312
> (Ask Lucy to confirm specifics against the rubric; the FigJam is the lecture, Notion is the graded spec.)

## 4. The 14-step launch workflow ("In This Class, This Is How You Launch")

Follow this order. Steps 1–3 = get ready; 4–10 = build on the computer; 11–14 = launch.

1. Make free **Vercel** and **Supabase** accounts (sign up with GitHub, free plan each).
2. Check the computer is ready: open Claude Code in a new project folder; verify Node.js is installed (install + explain if not).
3. Gather Lucy's saved documents (vision, scope, requirements, build order) to feed Claude each new chat.
4. Make the project + GitHub repo: new Next.js app using Material UI; push the first version.
5. **Architect the app** (tiers 1/2/3): plan screens, where rules live, what data to save; write the plan into a doc in the repo **before** writing code.
6. **Write big decisions as ADRs**: make `docs/adr/`; add a line to `CLAUDE.md` telling Claude to read every ADR before changes; write one ADR per big choice (Next.js+MUI, Vercel, Supabase); Lucy reads/fixes each; commit & push.
7. **Design database tables** from the requirements; explain each; save as a migration file; **turn on access rules (RLS) for every table**.
8. **Connect the app to Supabase.**
9. **Build one feature at a time**: start with sign-up / sign-in, then follow the build order; for each feature build screen + server code + database part together; new big choice → new ADR first.
10. **Run and test on the computer**: click every screen; verify one person cannot see another person's data.
11. **Connect the GitHub repo to Vercel**: import repo; add Supabase keys as Vercel environment variables.
12. **Push code; Vercel publishes it**: each push to main → new live version. Build fails → give the build log to Claude.
13. **Test the live app**: open the Vercel URL; sign up as a new person; test every feature; mind free-plan limits (Supabase pauses idle free projects).
14. **Save what was learned and keep building**: Claude writes down what was built/decided, saved in the repo; feed that doc into the next chat.

## 5. How to architect without being a coder (the method Lucy owns)

Technical architecture = **problem-solving**, not engineering trivia. Apply the
**Language of Change** (Criteria → Commit → Collaborate → Change) before any solution:

1. What's happening now that needs to change? → **problem statements** (as scenarios).
2. What outcomes must we achieve? → **user/business goals and needs** (incl. speed, privacy, scale, change — these drive architecture).
3. How do we know we've succeeded? → **success measurements**.
4–9. Commit to decisions: learn to choose a pattern, then architect one layer at a time and connect them, writing an **ADR for each decision**:
   - **Choose software patterns** per recurring problem (Strategy / Adapter / State Machine, etc.) — pick the simplest that fits.
   - **Architect the domain layer** (business rules): pick Transaction Script (simple) / Table Module (in-between) / Domain Model (complex/growing). Add a thin Service Layer only if needed.
   - **Architect the data source layer** to match the domain choice (Gateways / Table Data Gateway / Active Record / Data Mapper).
   - **Architect the presentation layer:** keep business rules out of screens; never let the screen talk to the database directly.
   - **Architect the network:** screens in browser, server on Vercel, database on Supabase; all requests over HTTPS; secret keys stay on the server; server + DB in the same region.
   - **Plan for real use & write down why:** decide concurrency (two people editing the same thing), keep the app in one place unless forced to split, save each decision as its own ADR in `docs/adr`; a changed decision = a **new** ADR that supersedes the old (never erase the old one).

**Layering golden rule:** the domain and data-source layers must **never depend on the
presentation layer**. A rule you'd have to copy for a second screen (e.g. a phone app)
is a business rule hiding in the wrong layer — move it down into the domain layer.

**Enterprise-ready = four promises, planned from day one, not patched at the end:**
reliability, scalability, maintainability, security. For maintainability: every fact has
one home, each part has one job, one way to do each thing, delete dead code, and keep the
GitHub repo set up so any developer can work cleanly.

## 6. The dogfooding working method (how every deliverable gets made)

1. Write the idea in plain words. 2. Ask Claude where to start (usually research first).
3. Make the first doc with Claude, Lucy checks/fixes it, save as **markdown** (never leave
important work only in chat). 4. Open a new chat, give it every saved doc + any template.
5. Ask Claude to read everything first. 6. Work one part at a time — Lucy makes each choice.
7. Ask Claude where each answer came from (should be from Lucy's docs, not the internet).
8. Find mistakes and fix them; demand plain words. 9. When stuck, ask Claude to teach
("explain like I'm 5") — Claude gives facts, Lucy decides. 10. Approve & save as a new
markdown doc (keep every version). 11. Feed the new doc back in and repeat from step 4.

## 7. ADR format (use this template for every ADR)

File: `docs/adr/0001-short-name.md` (numbered in decision order). Contents:
- **Title** — the decision in a few words.
- **Status** — Proposed / Accepted / Deprecated / Superseded, with the date.
- **Context** — facts: the situation and problem that forced a choice; constraints.
- **Options** — the choices considered, with pros/cons of each.
- **Decision** — what was chosen and why (write "We will…").
- **Consequences** — what gets easier, what gets harder, new risks, next steps.

Add to `CLAUDE.md`: *"Read every ADR in docs/adr before making changes, and write a new
ADR for every big decision."* First three ADRs will naturally be: Next.js+Material UI,
Vercel (hosting), Supabase (database) — plus any Iris-specific architecture choices.

## 8. Material UI / design-system notes

- Material UI = free React component library (Material Design 2); 40+ components.
- Put brand colors, fonts, spacing, breakpoints in **one theme file** (`createTheme` +
  wrap the app in `ThemeProvider`). Change a token once → it changes everywhere.
- Never type a raw color straight into a component — that breaks the design system; use
  the theme (`palette.primary.main`, etc.). Periodically ask: "Does this use the theme,
  or did you hard-code a color?"
- Material UI's theme file needs a `"use client"` line at the top.
- Pages should resize to phone width (Material UI breakpoints xs/sm/md/lg/xl).

## 9. Operating reminders for Claude

- Read Iris's existing files first every session: `CLAUDE.md`, `docs/Iris-handoff-week3-hosting.md`,
  the `Iris-requirements-bundle/` (User-Requirements, Epics and Features, Build-Plan,
  backlog cards), competitor analysis, and all existing ADRs.
- Explain everything in plain language; assume Lucy is new to coding. Offer options; let
  Lucy decide. Show where each answer came from.
- Save substantive work as markdown in the repo and commit/push — don't leave it in chat.
- Write/propose an ADR before implementing any big architectural choice.
- Keep secret keys server-side and out of the browser and out of git.
