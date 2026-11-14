# Iris — Week 5 Instructions for Claude (QA + CI/CD execution playbook)

> The standing brief Claude reads at the start of every Week 5 session on Iris. Week 5 is the
> **Enterprise QA** challenge. Read alongside `Iris-week4-claude-instructions.md` and `CLAUDE.md`.
>
> **Provenance (grounded 2026-11-14).** This is now reconciled against the **actual Week 5
> lecture-board sections** (Figma board `mqryoCyR9mAw3v6kyDlmes`): *An Example of a Use Case,
> BDD, and Test Case* (3604:10230); *QA Test Case Scenarios Step by Step* (3604:9576); *Anatomy
> of a Test Case* (3604:9982); *Pro Tips for QA* (3611:10519); *DevOps for Product Teams*
> (3611:10597); *CI/CD* (3642:12561); *What Should CI Checks Include (And Not Include)?*
> (3778:12705); *Homework for Week 5* (3630:11791); *Deliverables for Week 5* (3630:11801).
> Also reconciled against 9 further board sections (read 2026-11-14): *How to Perform Enterprise
> QA* (3564:7154, the 7-step cycle), *QA Glossary* (3569:8421), *Who Does QA? Script/Robot/Human*
> (3602:6283), *What You Try to Catch* (3595:9386), *Testing Pyramid / Types of Test Coverage*
> (3582:6147), *Types of QA Testing* table (3591:6197), *How Requirements Affect QA* (3604:9428),
> *Difference Between Test Cases / BDD / Use Cases* (3604:10050), *If QA Were a Restaurant*
> (3564:7213) — all folded in below; they confirmed §1–§6 and added §2a, §5a, §5b.
> **Rubric read 2026-11-14** (Notion "Week 5 Coding Challenge — Build a CI/CD Pipeline") — its
> hard specifics are in §1a; it confirmed everything above and added concrete numbers. **Still to
> pull:** two linked sub-pages — "How to Create a CI/CD Pipeline on GitHub" and the official
> "Test Case Scenario Template" (use the latter to shape the two manual Test Cases).
> Earlier drafts of this file conflated use case / BDD / test case, over-scoped the BDD work,
> and missed the Week 1 skill gate-check — all corrected below.

---

## 1. What Week 5 actually requires (Homework + Deliverables, verbatim intent)

Premium Residency: do this on **Iris**, not the ADHD Budgeting App. Four deliverables:

1. **A CI/CD pipeline on GitHub Actions**, in the repo, that **runs automatically on every code
   push.** Its automatic checks are **built from Iris's own MVP requirements — the use cases and
   BDD scenarios.**
2. **The Week 1 Claude Skills are gate-checked on every push**, so a push that breaks them does
   not pass. *(Located 2026-11-14: Lucy's 3 Week 1 skills — accessibility-check, security-check,
   ux-check — live in a SEPARATE repo, `~/Documents/Github/ai-dev-residency/Week 1 Claude skills/`,
   not in Iris. The Iris pipeline must reach them: copy them into the Iris repo or check them out in
   the workflow, then run the gate-check on every push.)*
3. **Two test case scenarios, written and run by hand on the live app**, with results written
   down: **pre-conditions, steps to follow, expected results, and what actually happened.**
4. **A filled-out Submission Template**, saved in the repo and emailed to the teacher.

**Explicitly NOT required:** **branch protection** — Lucy is on GitHub's free plan, and the
board says it is not needed. Do not set it up or tell her to.

### 1a. The rubric's hard specifics (read 2026-11-14)

- **Due date: Nov 23, 2026.**
- **At least 3 new CI checks** on the repo (the pre-submit checklist states this minimum).
- **A check that should fail must actually fail.** Grading includes: push a deliberate break and
  confirm the pipeline catches it. So every check must be **genuinely discriminating** — a gate
  that can't fail doesn't count (`verifiable-quality-gates`).
- **The pipeline must really run on every push.**
- **Fill out the Submission Template NOT using AI.** Claude must **not** fill the Submission
  Template (links included — hand Lucy the links to paste). She writes it herself.
- **"How To's" to follow:** the rubric's "How to Create a CI/CD Pipeline on GitHub" guide (still
  to pull) and the official **Test Case Scenario Template** for the two manual cases.
- **Pre-submit checklist (from the rubric — treat as the grading bar):** push a change and watch
  the checks run; **break something on purpose, push, confirm it's caught**; ≥3 new CI checks;
  Week 1 skills checked on every push; both test cases run by hand on the live app with results
  written; live app still works after changes.
- **If a check fails:** give the GitHub Actions run log to Claude and ask it to **explain before
  fixing** (same rule as Week 4 Vercel builds).

**Submit sequence (confirmed with Lucy 2026-11-14).** Lucy is doing **both** a repo
`Week 5 Coding Challenge/SUBMISSION.md` **and** the Notion template, and **DMs Morgan the links**
(he has approved this before). So: save `Week 5 Coding Challenge/SUBMISSION.md` → new branch + PR →
merge to main → verify the live app → fill the Notion template + DM Morgan the links. Claude **may
create the SUBMISSION.md file and hand Lucy the links to paste, but does NOT write the template's
contents** (rubric: fill it NOT using AI).

**Right-sizing (important).** The course wants a *real but lean* GitHub Actions pipeline + the
skill gate-check + **two** manual test cases. It does **not** ask for the full enterprise BDD
apparatus (a generated datastore, an append-only coverage log, mutation-proven gates,
branch-protected required checks). The repo's always-on `bdd-comprehensive-testing` skill is a
**superset** of the homework — treat it as optional extra credit, and build to the course
deliverable first. Flag the difference rather than silently building either way.

---

## 2. The three artifacts — keep them distinct (board 3604:10230, 3611:10597)

Earlier drafts blurred these. The board is strict:

| Artifact | Shape | Used for |
|---|---|---|
| **Use Case** | plain narrative of the steps/flow | the **source**; **NOT used in QA directly** |
| **BDD scenario** | Given / When / Then | **AUTOTESTS** (the CI pipeline) |
| **Test Case** | Scenario (+ audiences) · Pre-conditions · Steps to Follow · Expected Results · Results Table (Step · Input · Expected · Actual · Pass/Fail) · Pass % | **MANUAL tests** (run by hand) |

So: the Gherkin `.feature` files feed the **automatic** checks; the **two hand-run deliverables**
are **Test Cases** in the anatomy above, not Gherkin. Produce each in the right form.

### 2a. The precise overlap (board 3604:10050) — don't miss the results point

- **All three** are used for QA. **Use Case + BDD** both describe system/user behaviour. **BDD +
  Test Case** both state pre-conditions and expected results. **Use Case + Test Case** both have
  step-by-step sequences.
- The key distinction: **BDD describes conditions and expected behaviour but does NOT track
  results.** A **Test Case tracks results** (actual vs expected, pass/fail). A **Use Case** is
  just the steps the user/system take. So the *results table* lives on the Test Case, never the
  BDD. (Requirements that feed QA, board 3604:9428: acceptance criteria, BDD, use cases,
  prototypes, and **ADRs — QA uses ADRs to catch "drift"** where code stops following the plan.
  Iris is ADR-heavy, so ADR-drift checks are a natural fit for the pipeline.)

## 3. The canonical 6-step QA workflow (board 3604:9576) — follow this per feature

1. **Start with the acceptance criterion** — the plain rule for when the feature is done/correct.
2. **List the use cases** — the happy path, then every non-happy path.
3. **Write each use case as a BDD scenario** (Given/When/Then).
4. **Turn each BDD scenario into a test scenario** — add pre-conditions, exact steps, expected
   result, so anyone can run it the same way.
5. **Run it and write down the actual result** — pass or fail, what really happened.
6. **File a bug ticket for each failure** — steps to reproduce, expected, actual.

## 4. What CI should and should not check (board 3778:12705)

**Put in the GitHub Actions pipeline (automatable):** unit tests; regressions (re-run old tests);
software-architecture-standard checks; accessibility scans (alt text, contrast, labels); security
vulnerability scans (own code + dependencies). **Plus the required Week 1 Claude-Skills
gate-check.** For Iris, also wire the **device-local invariant** as an automatable check where
feasible (e.g. assert no network request carries entry content).

**Leave for the two manual Test Cases (a script can't judge these):** UI styling / "does it look
right"; UX flow quality / "is the path confusing"; real performance; live end-to-end
integrations. These are exactly what the hand-run test cases are for.

## 5. QA pro tips to apply and to put in Lucy's guide (board 3611:10519)

- Test across **browsers** (Chrome, Safari, Edge, Firefox) and **devices/OSes** (phone, tablet,
  desktop; Apple/Android/Windows).
- **Try to break it on purpose** — bad data, double taps, blank fields, going backward.
- **Always document steps to reproduce** for every bug — that's what turns "it's broken" into
  something fixable.

## 5a. Who does QA — script vs robot vs human (board 3602:6283, 3564:7213)

Three kinds of tester, three jobs. This shapes how Claude and Lucy split the work:

- **Scripts** (the CI gate checks): run the same checks every push — automated unit, regression,
  smoke, CI gate checks. Fast, identical every time. **Can only check what's already written
  down; can't find a new, undocumented bug.**
- **Robots** (AI like Claude): draft test cases, generate many at once, run existing ones,
  document results, point out missed edge cases, scan code for weak spots. **Still need a human
  to check the work — a helper, not a replacement.**
- **Humans** (Lucy): exploratory testing, usability, **browser and device testing**, judging UX
  and UI *with their eyes*, and the **final sign-off**. Not for huge repeated or every-push
  checks. *(Restaurant metaphor: testers review against the recipe; they don't cook. QA reviews;
  it doesn't build.)*

So: Claude (robot) drafts the BDD + Test Cases and builds the pipeline; **Lucy (human) runs the
two manual Test Cases, does browser/device/UX checks, and gives the final Done sign-off.**

## 5b. Which tests to automate vs run by hand (board 3591:6197, 3582:6147)

**Testing pyramid:** most **unit** tests (fast, cheap), fewer **integration**, fewest
**end-to-end** — *don't* over-automate e2e/integration or every push slows down. This is the
other reason to keep Iris's pipeline **lean**.

| Test type | Who | In the CI pipeline (BDD/auto)? |
|---|---|---|
| Feature (business logic) · Regression | Script | **Yes** — unit/regression autotests |
| Security (vuln scan) | Robot + tools | **Yes** |
| Integration | Robot/Human | **Yes** (against fakes; real services → manual) |
| UI logic (does the control work) | — | **Yes** (but look-and-feel is manual) |
| Smoke | Robot | No — quick manual stability check |
| Performance | Robot + tools | No — needs real data/devices |
| Browser · Device | **Human** | No — hand-run Test Cases |

**Pipeline (automate):** unit/feature, regression, security scan, accessibility, architecture/
ADR-drift, the device-local invariant where feasible, **+ the Week 1 skill gate-check.**
**Hand-run Test Cases (the two deliverables):** smoke, UX/UI look-and-feel, browser, device,
real performance, live end-to-end.

## 5c. The whole cycle (board 3564:7154) — where Week 5 sits

The 7-step "idea → ship" loop: **1** build specs (functional + non-functional) → **2** write QA
scenarios (BDD, use cases, test cases) → **3** code → **4** CI/CD checks at the GitHub repo →
**5** all other QA testing → **6** analyse results and document → **7** write new requirements for
the next change. Week 4 was steps 1–3; **Week 5 is steps 4–6** (the pipeline + the manual tests +
documenting results). The per-feature 6-step workflow (§3) is how you do steps 2 and 5 for one
feature.

---

## 6. The ticket triage (kept) — the vehicle, not the graded deliverable

Morgan's original ask stands: walk the MVP #1 Kanban, decide done/build/defer, move cards to
Testing/Blocked. That is **how Lucy works the board and finds what's done**; the **graded Week 5
deliverables are §1** (pipeline + skill gate + two manual test cases + submission). Keep both in
view; don't let the ticket pass balloon past the two required manual test cases for submission.

**Per-ticket decision tree:** (A) **Scope** — in MVP #1, or roadmapped/post-MVP (not "blocked")?
Unsure → ask Lucy. (B) **Build check** — test against the card's Acceptance on the **live** app:
all met → propose **Testing** (Lucy does the final check + sets Done); gaps → log each, then
*fix now* / *deferred-by-design* (e.g. ADR-0009) / *Blocked* (name the blocker); not built →
decide build vs defer with Lucy. (C) **Record** — gap log + ADR for design decisions + the board
move.

**Columns:** Development · Testing (built, passes live, awaiting Lucy's check) · Blocked (named
dependency) · **Done — Lucy sets this herself** (Week 5 is her testing week) · Roadmapped/post-MVP.

## 7. Morgan's test-case format (his scenarios page) — the MANUAL side

Morgan's "Test Case Scenarios" page = the **Test Case / manual** format (board §2 right-hand
column). Structure: Features in Scope → operations → numbered use cases varied by **who**
(account vs no-account; first vs returning), **state**, and **happy vs non-happy**. For Iris's
two hand-run Test Cases, seed from each card's "Use Cases to Support" + the device-local
invariants (nothing leaves the device; Quick Exit leaves no trace; account holds preferences
only). Those same enumerated cases become the **BDD scenarios** that feed the automatic checks.

## 8. Starting status — already-reviewed tickets (Claude proposes; Lucy confirms live)

| Ticket | What's there | Proposed column |
|---|---|---|
| **1.1.1** combined intake | Free-text pair intake (ADR-0007, PR #1); QA'd live 14 Nov, all acceptance met | **Testing** |
| **1.1.2** pattern-match read | Non-verdict met; library links need `/library` (E2) | **Blocked on E2** |
| **1.2.1** friends-can-hurt framing | `/friendships` (ADR-0008, PR #2 merged) | **Testing** |
| **1.3.1** recognition summary | Non-verdict met; strong reframe deferred to E3 (ADR-0009) | **Blocked / deferred-by-design** |
| **2.1.1** tactic library content | 3 of ~7 seeded; `/library` not built; 5 draft entries in progress | **Development** |

## 9. Unchecked tickets to work through next

Run §6 on each; Lucy decides build vs defer: **2.2.1** (friendship examples — folds into the
library build); **2.3.1/2.3.2** (E2 Naming); **E3** over-time (unblocks 1.3.1); **E4** explore &
decide (several Must); **E5** act with support (several Must; **5.3.1 flagged Safety**). Don't
silently treat later epics as out of scope — several are Must; surface each to Lucy.

## 10. Gated reminders (do not surface early)

- **When ticket 5.3.1 is reached** → raise the parked anonymous-account bug ("Curly Noodle";
  start from `app/account/page.tsx`; pre-existing `loadPrefs` lint error). Not before.
- **When ALL Development-column tickets are checked** → ask about a site-wide + patterns-library
  language/tone pass (plain language, ~12-yr reading level, no "abuse", no verdict).
- **Done stays Lucy's.** Propose Testing; never finalize Done.

## 11. Operating reminders for Claude (Week 5)

- Test on the **live** app; back every pass/fail with **evidence** (what was clicked/run + the
  result) — never an assertion (`skeptical-audit`). If not checked live, say so.
- CI/CD for this class lives at **GitHub (runs the checks)** + **Vercel (deploys)** — board
  3642:12561. New pipeline/CI choices → an **ADR** (it's an architecture decision).
- One feature at a time through the 6-step workflow; one ticket at a time through the triage.
- **Confirm the Week 1 Claude Skills** that must be gate-checked — this is a required deliverable.
- **Reconcile against the remaining board sections + the full rubric** when Lucy supplies them;
  flag anything that changes.
