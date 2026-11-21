# Iris — Week 4 & 5 hand-off (Code & Launch + Enterprise QA/CI-CD)

> **Purpose.** Bring a fresh agent (or session) fully up to speed to continue Iris's **Week 4 (Code &
> Launch)** and **Week 5 (Enterprise QA + CI/CD)** work with Lucy. Read this, then the files in §9.
> Written 2026-11-21.

---

## 0. What Iris is (read before touching anything)

Iris is a **free, private web app that helps someone recognise and name emotional abuse in a non-romantic
relationship** — before they'd ever call it "abuse." It is a *recognition* tool, **not** diagnosis, **not**
recovery. **MVP #1 serves ONE persona: the "Confused Friend"** — someone doubting whether a *friendship* is
emotionally abusive. Build for that persona and the friendship context only.

**Hard constraints (from `CLAUDE.md`; do not violate without Lucy's sign-off):**
- **Device-local by default (ADR-0001).** A user's **entries** (what happened, how they felt) never leave
  the device — they live in `localStorage`, never sent to a server. Only **non-identifying** data (public
  pattern content; optional account preferences) may live in Supabase. Apply the **device-local test** to
  every change: *does any user entry leave the device? If yes, stop.*
- **No required accounts.** Fully usable with no login. An **optional anonymous account** (nickname, no
  email/real name) may store only non-identifying prefs (helpline region, nickname) in Supabase with RLS.
- **Quick Exit on every screen** (one-tap leave).
- **No verdict, no diagnosis.** Iris reflects patterns; it never scores/diagnoses the friend or tells the
  user to leave. **Never accuse the friend as an app verdict (ADR-0009).**
- **Grounded in named frameworks** (Power & Control Wheel, coercive control, FOG). Not an opaque model's
  opinion.
- **Trauma-informed tone; plain language at ~a 12-year-old reading level, site-wide.**
- **Free & open-source; low/no-cost tooling.**

**ADRs in `docs/adr/` are the source of truth for architecture. Read them all before changing anything.**
When a decision changes, write a NEW ADR that supersedes the old one — never edit the old record.

---

## 1. Where everything lives

- **Repo:** `BiscoffBumblebee/iris` (GitHub). Default branch `main`. Working dir `~/Projects/Iris`.
- **Live app:** https://iris-five-ecru.vercel.app (Vercel, auto-deploys from `main`).
- **Supabase:** project URL + anon key in `.env.local` (not committed). Tables: `patterns` (public
  reference content), `preferences` (per-account non-identifying prefs, RLS). Anonymous auth enabled.
- **Notion Kanban:** "Iris Kanban" — https://app.notion.com/p/c919f2d2d1a6828f9675817cc3c9d82b (under
  *Lucy's AI Development Residency → Week 2 Coding Challenge*). Status column: Backlog → … → Development →
  Testing → Done.
- **Dev server:** `npm run dev` (port 3000); `.claude/launch.json` config name `iris-dev`.

## 2. Stack & architecture

- **Next.js 16.4.5 (App Router) + Material UI 9.5**, TypeScript, React 19. **Vercel** hosting. **Supabase**
  DB + anon auth. See `docs/architecture-sketch.md`.
- **Routes:** `/` (home), `/reflect` (free-text intake + manual pattern resonance), `/library` (browse-only
  tactic library), `/account` (optional anon account + prefs), `/friendships` (framing screen), `/help`
  (crisis & safety resources). API: `/api/patterns`.
- **Global chrome** (in `app/layout.tsx`): `QuickExit` (top-right, every screen) and `HelpLink` (top-left
  "Find a helpline" → `/help`, every screen).
- **Data model:** entries in `localStorage` (`iris.entries`, via `lib/entries`); patterns + preferences in
  Supabase; helpline list is a **static module** (`app/help/helplines.ts`), not a table.

## 3. Week 4 — Code & Launch (built & live)

The app is **built and deployed** on Vercel. The core recognition flow works: describe (free text) → mark
what feels familiar (manual resonance, ADR-0007) → see named patterns reframed for friendship → a
reflection (never a verdict) → gentle next steps + a real route to help. Optional anon account saves
nickname + helpline region. Quick Exit + device-local privacy throughout.

**Week 4 step 14 (Submission Template) is Lucy's to write** — she authors the "What I Did / What I Learned"
narrative herself in the Notion submission page. **The agent NEVER writes that narrative** (see §7).

## 4. Week 5 — Enterprise QA + CI/CD (current phase, due ~Nov 23, deadlines loose)

**The QA method (per feature/ticket): three artifacts —**
1. **Use Case** (the story, in the test-case doc).
2. **BDD** — Gherkin `.feature` file in `features/` with tags (`@audience:confused-friend @usecase:… @category:… @quality:… @severity:…`).
3. **Manual Test Case** — `docs/Iris-qa-testcases-N-*.md`, official Tech Fleet template order (Use Case →
   Test Case → Pre-Conditions → Steps → Expected Results → Actual Results).

**Always-on enterprise skills apply** (a SessionStart hook loads them): `architectural-decision-records`,
`judge-arch`, `bdd-comprehensive-testing`, `owasp-secure-coding-bdd`, `skeptical-audit`, accessibility/UX,
etc. **Decide first (write an ADR) before coding** big decisions. **Run a fresh-context `judge-arch` review
before any PR on code** and log it to `docs/arch-reviews/`.

### ADRs so far (`docs/adr/`)
| # | Decision |
|---|---|
| 0001 | Device-local entries; Supabase for non-sensitive data; optional anonymous account. **The keystone.** |
| 0002 | Next.js + Material UI frontend. |
| 0003 | Supabase schema: `patterns` + `preferences` tables, RLS. |
| 0004 | Client-side anonymous auth + optional account upgrade (stores nickname, `helpline_region`). |
| 0005 | On-device entry storage (`localStorage`). |
| 0006 | Vercel hosting. |
| 0007 | Free-text intake + **manual** pattern resonance (user marks what fits; no automated match). |
| 0008 | `/friendships` framing screen — recognition before naming. |
| 0009 | Stage the "what was done to you" reframe to the **E3** timeline; never accuse the friend. |
| 0010 | Tactic library is browse-only (`/library`); `/reflect` in-flow step stays gentle (`in_reflect` flag). |
| 0011 | Help via **Find a Helpline** + a persistent help link on every screen; region-localisation deferred to 5.3.1. |
| 0012 | Anonymous accounts are session-bound; unrecoverable after sign-out; passphrase-return deferred. |
| 0013 | `/help` crisis & safety resources route with **region-aware** named helplines; helpline data in a static module. |
| 0014 | Transparent, overridable region **guess** from an edge-derived country (direction accepted; **NOT built yet**). |

### Test cases (`docs/`) and run status
| TC | Card | Feature file | Status |
|---|---|---|---|
| #1 | 1.1.1 combined intake | `features/intake/combined-intake.feature` | Written; run by **Claude** (before the Lucy-runs rule). |
| #2 | account/prefs persistence | `features/account/account-preferences.feature` | Written; **Lucy ran 9/9** live. (ADR-0004; Week 4 "DB works" evidence.) |
| #3 | 1.2.1 friendships framing | `features/friendships/friendships-framing.feature` | Written; **Lucy ran 10/10** live ✅ (2026-11-21). |
| #4 | 2.1.1 tactic library | `features/library/library.feature` | Written; **run status to confirm with Lucy** (2.1.1 is Done on the board). |
| #5 | 2.2.1 friendship examples | `features/patterns/friendship-examples.feature` | Written; **NOT run yet** ← pending. |
| #6 | 5.1.1 signposting | `features/support/signposting.feature` | Written + **refreshed to a clean re-run** (its 3 old gaps are now built; all 8 should pass); **NOT re-run yet** ← pending. |
| #7 | 5.3.1 crisis resources | `features/support/crisis-resources.feature` | Written; **Lucy ran 7/7** ✅. |

### Kanban board state (2026-11-20/21)
- **Done:** 1.1.1 intake · 2.1.1 tactic library · 5.3.1 crisis resources.
- **Testing:** 1.2.1 (now 10/10 — ready to move to Done on Lucy's sign-off).
- **Development:** 2.2.1 (built; needs TC#5 run).
- **Blocked:** 1.1.2 pattern-match · 1.3.1 recognition summary & reframe · 5.1.1 signposting (**actually
  built now** — its blockers shipped; needs TC#6 re-run, then it can leave Blocked).
- **Backlog (14):** E2 (2.3.1/2.3.2) · E3 (3.1.1/3.2.1/3.2.2/3.3.1) · E4 (4.1.1/4.2.1/4.3.1/4.3.2/4.4.1/4.4.2) · E5 (5.1.2/5.2.1).

## 5. What's LEFT (pick up here)

1. **Run the two pending test cases** on the live app (Lucy runs these herself — see §7):
   - **TC#5 (2.2.1)** friendship examples. **TC#6 (5.1.1)** signposting re-run (all 8 should pass).
   - Confirm **TC#4 (2.1.1)** run status with Lucy.
2. **Build the CI/CD pipeline** — the **big outstanding Week 5 deliverable**. Wire the `features/*.feature`
   files into **GitHub Actions** as a **blocking gate** (per `bdd-comprehensive-testing`). Not started. A
   testing+CI-architecture ADR should be written *with* this (Lucy's call: bundle it when the pipeline is
   built, not before).
3. **1.1.2 library-links** — the E2 blocker cleared (library shipped), so the "learn more → `/library`
   entry" piece is buildable; the automated-match half stays deferred to **T13**. **Parked until all
   tickets are built + tested** (Lucy's instruction), then surface it.
4. **Backlog build order** — small unblocked content tickets first (5.1.2, 2.3.1/2.3.2, 4.1.1, 5.2.1). The
   **E3 "over time" epic** (timeline/accumulation) is a substantial new build and unblocks 1.3.1's reframe.
   **Whether E3/E4 are in MVP #1 is Lucy's scope call** against the Vision & Scope doc — confirm before
   investing.
5. **ADR-0014 (region guess)** — accepted direction, **not built**; a future enhancement with a mandatory
   transparency note.
6. **Week 4 Submission Template** — Lucy writes it herself in Notion; then (only from her finished content)
   the agent may write a repo `SUBMISSION.md`.

**Uncommitted/pending git when this hand-off was written:** on `main`, this hand-off + the TC#3 10/10
result + the TC#6 refresh are staged to go onto a branch and PR (nothing merged yet for them).

## 6. How to run the app / verify

- `npm run dev` → http://localhost:3000. Lint: `npm run lint`. Build: `npm run build` (type-checks; passing
  build = `BUILD_EXIT=0`).
- The live app is the deploy from `main`.
- Agents may **verify** a build in a browser while developing (that's separate from Lucy's graded manual
  runs — see §7).

## 7. Working rules the agent MUST follow

- **Device-local test on every change** (ADR-0001). No entry content off-device, ever.
- **No verdict/diagnosis; never accuse the friend** (ADR-0009). Plain language ~12-yr reading level.
- **ADR before code** for significant decisions; new ADR supersedes, never edits, the old.
- **`judge-arch` fresh-context review before any PR on code**; log to `docs/arch-reviews/`.
- **QA workflow (UPDATED 2026-11-20):** **the agent WRITES the BDD feature file (Lucy approves) and the
  Test Case doc; LUCY runs the manual test cases herself and fills Actual Results.** Do **NOT** drive the
  browser to run a graded test and fill pass/fail, and don't pre-write her results. (Earlier TCs were
  co-written; #1 & #2 were run by Claude before this rule.)
- **Don't mark MVP #1 tickets "Done"** — Lucy does final sign-off herself.
- **Submission:** never author Lucy's "What I Did / What I Learned." She submits via the Notion template and
  DMs Morgan the links.
- **Git:** branch first when on `main`; commit/push only when Lucy asks. End commits with
  `Co-Authored-By: Claude <noreply@anthropic.com>` (use the attribution the session specifies) and PR
  descriptions with the Claude Code footer. Use `gh` for PRs; after opening, bind + check CI; never enable
  auto-merge unless asked.
- **Free/open-source tooling; include source links; flag assumptions rather than guessing.**
- **Deadlines are loose** (instructor Morgan is lenient; Week 5 due ~Nov 23). Don't create deadline
  pressure.

## 8. Course context

Lucy Kwok, Tech Fleet Fall 2026 AI Development Residency (Premium). Weeks 4 & 5 are run as one combined
thread ("Launch + CI/CD", instructor-approved). Move by **challenge name**, not week number. Instructor:
Morgan.

## 9. Key files to read (in order)

1. `CLAUDE.md` (root) — guardrails. 2. `docs/adr/0001…` → `0014` — every ADR. 3. `docs/architecture-sketch.md`.
4. `docs/Iris-week5-steps-for-lucy.md` + `docs/Iris-week5-claude-instructions.md` + `docs/Iris-week5-course-resources.md`
— Week 5 deliverables & method. 5. `docs/Iris-qa-testcases-*.md` — the 7 test cases. 6. `features/**/*.feature`
— the BDD specs. 7. `docs/arch-reviews/*` — past architecture reviews. 8. `docs/Iris-helpline-signpost-options.md`
+ `docs/crisis-safety-resources-draft-5.3.1.md` — helpline research/content. 9. `docs/Iris-week4-steps-for-lucy.md`
+ `docs/Iris-week4-claude-instructions.md` — Week 4 guides.
