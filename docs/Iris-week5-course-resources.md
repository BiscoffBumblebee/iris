# Week 5 — Course Resources (captured for reference)

> Captured 2026-11-16 from the Tech Fleet Week 5 Notion (Lucy's workspace copy). These are the
> **course's own** linked resources — the CI/CD how-to guide and the official Test Case template —
> saved here so we build to their shape exactly. Paraphrased structure + key rules, not a verbatim copy.
>
> Sources (Notion): "How to Create a CI/CD Pipeline on GitHub"
> (`41a9f2d2d1a680e9a67cd92bf825ba44`) · "Test Case Scenario Template"
> (`41a9f2d2d1a68031adadd6efbdb52c2d`).

---

## 1) Official Test Case Scenario Template

The template has these sections, in order:

1. **Use Case Scenario Being Tested** — the path/story under test.
2. **Test Case Scenario Being Tested** — the specific scenario you're running.
3. **Pre-Conditions of the Whole Test Case Scenario** — what must be true before you start.
4. **Steps to Complete the Whole Test Case Scenario** — the steps to follow.
5. **Expected Results of the Whole Test Case Scenario** — what should happen.
6. **Actual Results** — a **"Failure Table"**: you write out *the steps that failed* and describe
   them so developers can fix the issue. Columns:

   | Step | What did you do? | What should happen? | What actually did happen? | Notes |
   |------|------------------|---------------------|---------------------------|-------|

**Note the key difference from our 1.1.1 doc:** the official "Actual Results" is a **failure table** —
you only tabulate the steps that *failed*; the pass path lives in the narrative Steps/Expected sections.
Our `Iris-qa-testcases-1.1.1-combined-intake.md` instead tabulates **every** step with a Pass/Fail
column (more thorough evidence). Both are valid; ours exceeds the template. See reconciliation note below.

---

## 2) "How to Create a CI/CD Pipeline on GitHub" — the guide

Core idea: **co-create the pipeline with Claude** (you bring the outcome + the problems and make the
calls; Claude builds; you shape it and prove it works). CI = build + run tests on every push; CD = a
passing change is always ready to ship (here: merge to `main` → Vercel auto-deploys live).

**Part A — Name the outcome.** Say in plain words what "done" looks like. Their example:
*"Every time I push code changes, I want to ensure we avoid new bugs or regressions, and always produce
code that follows UX or coding standards."* Write our own one/two-sentence version for Iris.

**Part B — Give Claude the problems + context ("dogfeed" it):**
- The app + where it lives (the Week 4 GitHub repo) and the tools it uses.
- What matters to test: the **Week 2 MVP requirements — use cases + BDD scenarios** (these tell the
  checks what to prove).
- Limits/rules: checks run **on every push**; a failing check **stops a change from going live**;
  free plan → **no branch protection needed**.
- Which **check types** fit (Part C).
- Then ask Claude to **explain its approach in plain words before writing anything**.

**Part C — Types of QA checks, most-wanted → least (the testing pyramid):**
1. **Unit** — one small piece of code; fast/cheap; want the most. Great for CI.
2. **Integration** — two parts together (e.g. code → database); fewer. Good for CI.
3. **Browser / end-to-end** — drives the whole app like a user; slow/brittle; keep only a few most
   important ones in CI.
4. **Smoke** — quick check that the app starts and main paths work; fast early gate.
5. **Regression** — did a change break something that used to work; run every push; perfect for CI.
6. **Security checks** — weak spots, e.g. a dependency with a known vulnerability.
7. **CI gate checks** — threshold checks that fail when a number crosses a line (e.g. coverage too
   low); add once you have a test set.
8. **Your BDD scenarios** — turn each Given/When/Then into a test; ties checks back to requirements.
9. **Gate-check your Week 1 Claude Skills** — a change that breaks them must not pass.
   *Rule: automated tests only catch what someone told them to look for — they don't replace a human,
   which is why you also test by hand after you ship.*

**Part D — Co-create:** ask Claude to propose the pipeline and explain each part; ask questions (don't
accept what you can't explain back); decide what to keep/change/cut (**start small** with the most
important checks, add over time); have Claude build it + write the tests from the chosen use cases/BDD;
**record the big decisions as an ADR.**

**Part E — Red means stop, green ships:** all checks green → safe to merge → merged to `main` → Vercel
builds & deploys live (the CD part). Red → don't merge; fix first. Free plan has no branch-protection
block, and that's fine for class. After a change is live, **run the two manual test cases by hand**.

**Part F — Prove it works:**
- **Watch it pass:** push a small change, open the GitHub **Actions** tab, see checks go green.
- **Break it on purpose:** make a change that *should* fail a test, push, confirm the pipeline turns
  **red and stops the merge**, then undo it. Now you know the checks really work.
- On a failure you don't understand, give Claude the **run log** and ask it to explain before fixing.

---

## 3) Reconciliation with our existing Week 5 docs

- **Pipeline plan matches ours.** The guide's check menu (Part C) lines up with the
  include/exclude + pyramid split already in `Iris-week5-claude-instructions.md`. Our planned CI
  (unit/feature, regression, security scan, accessibility, device-local invariant, + Week 1 skill gate)
  fits their list, and we'll **start small with ≥3 checks** then grow.
- **ADR expected.** Part D explicitly says to record the pipeline decision as an ADR — matches our
  ADR-first approach; we'll write a CI/CD ADR when we build it.
- **"Break it on purpose"** (Part F) = the grading check we already noted — build at least one check
  that can genuinely fail, then prove it fails.
- **Test-case format — one decision for Lucy:** our 1.1.1 doc tabulates every step with Pass/Fail;
  the official template uses a *failure-only* table under "Actual Results". Options: (a) keep ours as-is
  (more thorough, exceeds the template), (b) re-skin our test cases to the official section headers +
  failure-table so a grader sees the exact template followed, or (c) add a short "mapped to template"
  note to ours. **Lucy's call.**
