# Iris — session hand-off (2026-11-23): recognition core built + Week 6 security

> For a fresh Claude Code session. Read this, then `docs/Iris-week6-claude-instructions.md` (the
> standing brief) and `docs/Iris-handoff-week4-5-qa-cicd.md`. Written after the session that built
> the MVP #1 recognition core and ran the Week 6 security pentest.

---

## 1. Headline state

- **MVP #1 recognition core is CODE-COMPLETE.** E1 (1.1.1, 1.2.1, 1.3.1, 1.1.2), E2 (2.1.1, 2.2.1),
  E5 (5.1.1, 5.3.1) are all built. Scope was fixed by **ADR-0015: recognition core only; E3, E4, and
  the E5 extras (5.1.2, 5.2.1) are deferred to Release 2.**
- **1.1.2 is the only brand-new code this session** and is **built but not yet build-verified,
  committed, deployed, or manual-tested.** Everything else is either already live or docs.
- **Two manual tests remain UN-RUN before the core is fully Done:** **TC#4** (2.1.1 tactic library —
  card is in **Testing**, test file unfilled) and **TC#9** (1.1.2 — after deploy). **TC#6** (5.1.1)
  and **TC#8** (1.3.1) passed; those cards are **Done**. (Do not record 2.1.1 as tested/Done yet.)
- A **large uncommitted stack** sits in the working tree (see §4). Lucy commits/pushes herself —
  Claude cannot run git here (no `device_bash`).

## 2. What was done this session

**Week 6 security (the graded challenge):**
- `docs/Iris-week6-claude-instructions.md` — standing brief for Week 6 (security). Includes: the MVP
  scope decision + a gated reminder to ask about expanding scope later; the TC#4/TC#5 mix-up note; a
  note to re-run the full pentest once MVP #1 ships.
- `docs/Iris-week6-steps-for-lucy.md` — Lucy's plain-language Week 6 guide (same mix-up note).
- `docs/Iris-week6-pentest-plan.md` — threat model + 21-row PenTest Audit (reviewed/approved).
- `security/iris-pentest-report.md` — **full PenTest Report.** Findings: **F1 missing CSP/security
  headers = High** (rationale: shared-device threat model + sensitive data); F2 raw API error text =
  Low; F3 no rate limiting = Low; F4 token in localStorage = Info; F5 Quick Exit history = Low.
  RLS isolation, XSS, device-local, SQLi, CSRF, secrets, TLS all **passed** live.
- Notion page **"Iris — Week 6 Security Requirements (from PenTest)"** (private draft) — SEC-1…SEC-8.

**Kanban corrections:**
- Found the **2.1.1 card held 2.2.1's test** (the `@usecase:examples-*` content). **Moved** that
  BDD + 8/8 Test Case to the **2.2.1 card**; left a note on **2.1.1** that its real test
  (`docs/Iris-qa-testcases-4-tactic-library.md`) still needs running. Lucy then moved 2.1.1 →
  Testing and 2.2.1 → Done.
- Logged the **account/prefs 9/9** evidence (both the live "Plump Waffle" run and the dev "Curly
  Noodle" run) onto card **4.1.1** as ADR-0004 evidence — explicitly NOT marking 4.1.1's own
  acceptance done (its PIN/private-space feature is unbuilt; card stays Backlog).

**MVP #1 recognition core:**
- `docs/adr/0015-mvp1-recognition-core-scope.md` — the scope ADR (recognition core; defer E3/E4/E5-extras).
- **1.3.1** (recognition summary): no code change needed — the `/reflect` reflection view already
  met the reduced acceptance. Added `features/reflect/recognition-summary.feature` +
  `docs/Iris-qa-testcases-8-recognition-summary.md`. **Lucy ran TC#8 → passed.**
- **Content fix** (Lucy's): `supabase/migrations/20261123120000_trim_reflect_reflection_notice.sql`
  trims the "notice/noticing" overuse in the three reflect-flow patterns' `reflection` field
  (guilt-as-a-lever, walking-on-eggshells: em-dash tail dropped; pulling-you-away: "noticing" →
  "asking"). `consider_next` left untouched. **Lucy applied it to live Supabase.**
- **1.1.2** (pattern-match read — library links): **NEW CODE.**
  - `app/reflect/page.tsx` — each recognised pattern on the reflection summary links to
    `/library#<slug>` (per-pattern `aria-label`).
  - `app/library/page.tsx` — each entry gets `id={slug}` + `scrollMarginTop`; a new effect scrolls to
    and briefly highlights the `#slug` entry on arrival, honouring `prefers-reduced-motion`.
  - Automated match stays **deferred to T13** (ADR-0007: manual resonance only).
  - `features/reflect/pattern-match-read.feature`, `docs/Iris-qa-testcases-9-pattern-match-read.md`,
    `docs/arch-reviews/2026-11-23-pattern-match-read-1.1.2.md` (pre-PR self-review: low-risk, no concerns).

## 3. What Lucy still needs to do

**On 1.1.2 (the only unverified build):**
1. `npm run build` + `npm run dev` locally — confirm it compiles/lints and the link works. *(Claude
   can't run the project build from the cloud session — this must be done locally.)*
2. Commit + push → Vercel deploys → verify live.
3. Run **Test Case #9** (`docs/Iris-qa-testcases-9-pattern-match-read.md`) on the live app.
4. Move 1.1.2 **Blocked → Testing → Done** on her sign-off.

**Board housekeeping:** 1.1.1, 1.2.1, 1.3.1, 2.2.1, 5.1.1, 5.3.1 are already **Done** (includes TC#6
and TC#8, which passed). Label the E3/E4/E5-extra cards **"Release 2"**; delete the stray empty card
in the **Requirements** column.

**Two manual tests remain UN-RUN:**
- **TC#4 — 2.1.1 tactic library** (`docs/Iris-qa-testcases-4-tactic-library.md`, 10 steps): currently
  **unfilled / not run**; 2.1.1 sits in **Testing**. The mislabelled **8/8 was 2.2.1's** test, not
  this one — run 2.1.1's own test before moving it to Done.
- **TC#9 — 1.1.2 pattern-match read** (`docs/Iris-qa-testcases-9-pattern-match-read.md`): run after
  the 1.1.2 build-verify + deploy above.

## 4. Uncommitted working-tree stack (for Lucy's next commit)

- `docs/adr/0015-mvp1-recognition-core-scope.md`
- `app/reflect/page.tsx`, `app/library/page.tsx` (1.1.2 code)
- `features/reflect/recognition-summary.feature`, `features/reflect/pattern-match-read.feature`
- `docs/Iris-qa-testcases-8-recognition-summary.md`, `docs/Iris-qa-testcases-9-pattern-match-read.md`
- `docs/arch-reviews/2026-11-23-pattern-match-read-1.1.2.md`
- `supabase/migrations/20261123120000_trim_reflect_reflection_notice.sql`
- the Week 6 docs (`docs/Iris-week6-*.md`) and `security/iris-pentest-report.md` — *note:* the first
  Week 6 docs + pentest report were committed via PR #7 earlier; later edits to the week6 instruction
  docs (scope note, mix-up note, re-pentest note) are uncommitted. Check `git status`.

## 5. Remaining graded work (big picture — deadlines loose; Weeks 4 & 5 submit ~Nov 29–30)

1. **Week 5 CI/CD pipeline** — the big outstanding Week 5 deliverable, **not started.** GitHub Actions,
   ≥3 blocking checks, runs on every push, deliberate-break test, Week 1 skill gate (accessibility-/
   security-/ux-check from the separate `ai-dev-residency` repo). Write the testing/CI ADR with it.
2. **Week 6 pentest remediation** — F1 (security headers/CSP in `next.config.ts`), F2 (generic API
   errors), F3 (rate limiting). These + the SEC-1…8 BDD become checks in the Week 5 pipeline (the two
   challenges dovetail).
3. **Submit Week 4 & 5** (~Nov 29–30): repo `SUBMISSION.md` + Notion template; **DM Morgan the Notion
   links** (confirmed route). Lucy writes "What I Did / What I Learned" herself — never AI.
4. **Submit Week 6:** both reports already in `/security`; email the repo link to
   **mdenner@techfleet.org** (Lucy to confirm that's the right recipient vs Morgan).
5. **Release 2 (later):** E3 (pattern log/timeline), E4 (explore & decide), E5 extras. Gated reminder
   in the Week 6 instructions to ask Lucy about expanding scope if she has time.

## 6. Working rules (unchanged — see `docs/Iris-week6-claude-instructions.md` §8)

Device-local test on every change (ADR-0001); no verdict/diagnosis (ADR-0009); ADR before significant
code; `judge-arch` review before any PR (log to `docs/arch-reviews/`); Claude writes BDD + test-case
docs, **Lucy runs the manual tests and sets Done**; Lucy writes the graded narratives; branch first,
commit/push only when Lucy asks; defensive security only. Deadlines are loose (Morgan is lenient).
