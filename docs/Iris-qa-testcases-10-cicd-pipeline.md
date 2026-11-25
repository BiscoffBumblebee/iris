# QA — Test Case #10: CI/CD security + quality pipeline (Week 5, ADR-0016)

> **Manual test case for the Week 5 pipeline.** Written to the Tech Fleet "Test Case Scenario
> Template" order. The three QA artifacts for this work are: **Use Case** (below), **BDD**
> (`features/security/security-headers.feature`), and this **Test Case** (the manual run).
>
> **Decision + build:** ADR-0016 and `docs/Iris-week5-cicd-handoff-for-claude-code.md`.
> **What runs in CI:** 4 blocking jobs — **lint**, **build**, **security** (`npm audit --audit-level=high`
> + secret scan + `npm run security:check`), **accessibility** (jsx-a11y). The **security** job's
> header guard is the graded **deliberate-break** gate.

---

## Use Case Scenario Being Tested

As the person shipping a privacy-critical app, every push should be checked automatically, and a
change that weakens security (removing a required header) should be **blocked** before it can merge —
proving the gate really catches a regression, not just that a green check exists.

## Test Case Scenario Being Tested

The GitHub Actions pipeline on a real push: **(a)** all four jobs pass on a healthy branch; **(b)**
removing a security header makes the **security** job **fail** (red); **(c)** restoring it makes it
pass again. This is the Week 5 "≥3 blocking checks + deliberate-break" deliverable.

## Pre-Conditions of the Whole Test Case Scenario

- The pipeline branch (`feat/week5-cicd-pipeline`) pushed and a PR open.
- GitHub Actions enabled for the repo (Actions tab shows runs).
- You can edit a file and push a small branch (or edit on GitHub directly).
- The live app is up (to confirm the CSP change didn't break it): https://iris-five-ecru.vercel.app

## Steps to Complete the Whole Test Case Scenario

1. Open the **Actions** tab (or the PR's checks) and watch the run for the pipeline branch. Confirm
   the four jobs — **lint, build, security, accessibility** — all go **green**.
2. Open the live app (every route: `/`, `/reflect`, `/library`, `/friendships`, `/help`, `/account`)
   and confirm it still renders and a private space can be created (the CSP didn't break anything).
3. **Deliberate break:** on a throwaway branch, delete one line from `next.config.ts` — e.g. the
   `X-Frame-Options` header entry — and push.
4. Watch that branch's run: confirm the **security** job **fails** (red), and the log names the
   missing header (`next.config.ts is missing \`X-Frame-Options\``). **Screenshot this.**
5. **Restore** the header (revert the change) and push again; confirm the **security** job goes
   **green**. **Screenshot this too** (both screenshots are your "What I Did" evidence).
6. *(Optional)* In the security job log, confirm `npm audit --audit-level=high` and the secret scan
   also ran and passed.

## Expected Results of the Whole Test Case Scenario

1. All four jobs pass on the healthy branch.
2. The live app renders on every route; creating a private space works (no CSP breakage).
3. The broken branch's push triggers a run.
4. The **security** job **fails**, naming the removed header; the PR shows a red check.
5. After restoring, the **security** job passes again (green).
6. The audit and secret-scan steps run and pass.

## Actual Results

> **Fill this in as you run it (Lucy).** Note what actually happened per step and mark Pass/Fail.
> Record any failure in both tables and raise a bug ticket.

**Run date:** 2026/11/25 · **Where:** GitHub Actions (+ live app) · **Result:** 6 / 6

**Run evidence (commits + PR):**

- **Break commit:** `e037519` (removed the `X-Frame-Options` header on `demo/break-security-header`)
  → **Security** job **failed** ❌, log: *"does not emit the X-Frame-Options header"*.
- **Restore commit:** `73d5d18` (a `git revert` of the break) → **Security** job **passed** ✅; all
  four jobs green again.
- **Demo PR #11:** closed **without merging**, branch deleted. `main` and production were **never
  touched** (the live `X-Frame-Options` header stayed in place throughout).

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Per-step run record:**

| # | Step / check | Expected | Actual | Pass/Fail |
| --- | --- | --- | --- | --- |
| 1 | 4 jobs on healthy branch | lint + build + security + accessibility all green | All four green on `main` before the break, and again after restore | ✅ Pass |
| 2 | Live app under new CSP | Every route renders; private space creates | All six routes (`/`, `/reflect`, `/library`, `/friendships`, `/help`, `/account`) render; private space created (nickname "Holy Crumpet", region Australia); everything worked — no CSP breakage | ✅ Pass |
| 3 | Push the deliberate break | A run starts for the broken branch | Run started for `demo/break-security-header` (break commit `e037519`) | ✅ Pass |
| 4 | Security job catches it | security job FAILS, names the missing header | Security job failed red; log: "does not emit the X-Frame-Options header" | ✅ Pass |
| 5 | Restore the header | security job green again | `git revert` (commit `73d5d18`); Security job green again | ✅ Pass |
| 6 | Audit + secret scan | both steps ran and passed | Both ran and passed in the security job log | ✅ Pass |

## Out of scope / HANDOFF (manual, not in CI — per ADR-0016's code-vs-human boundary)

- **Accessibility:** a screen-reader / assistive-tech pass (the jsx-a11y job is only the code slice).
- **UX:** the Nielsen-heuristic usability review from the ux-check skill.
- **RLS (SEC-6)** and **device-local (SEC-7)** passed the live pentest; wiring `verify-rls.mjs` into CI
  is optional extra credit.

**Bug tickets:** none — the gate behaved exactly as designed (blocked the weakened header, cleared once restored).

---

## Ready-to-run commands (break → fix demo)

> **Pre-flight (verified 2026-11-24):** the pipeline is live on `main`, and a dry run confirmed that
> removing the `X-Frame-Options` line makes `npm run security:check` **fail and name the header**, and
> restoring it **passes** — so this demo is guaranteed to show red → green. You run it; the two
> screenshots (red, then green) are your "What I Did" evidence.

Run these one at a time. The two 📸 points are what to capture.

**0 — start clean on the latest main**
```bash
git checkout main && git pull
```

**1 — create a throwaway demo branch**
```bash
git checkout -b demo/break-security-header
```

**2 — break it: remove the X-Frame-Options header** (then confirm it fails locally)
```bash
sed -i '/key: "X-Frame-Options"/d' next.config.ts && npm run security:check
```
*Expect:* `✖ ci-security-check: 1 violation(s)` naming `X-Frame-Options`, exit code 1. (If you'd
rather not use `sed`, just delete the line `{ key: "X-Frame-Options", value: "DENY" },` in
`next.config.ts` by hand.)

**3 — commit and push the break**
```bash
git commit -am "demo: remove X-Frame-Options to show the CI gate blocking (TC#10)" && git push -u origin demo/break-security-header
```

**4 — open a PR so the red check is easy to see, then watch it fail** 📸
```bash
gh pr create --fill
```
Open the PR's **Checks** (or the repo's **Actions** tab) → the **Security** job goes **red ❌**, and
its log says *"next.config.ts does not emit the X-Frame-Options header"*. **Screenshot the red check
+ that log line.**

**5 — restore the header and push** 📸
```bash
git revert --no-edit HEAD && npm run security:check && git push
```
*Expect:* local check passes again; on GitHub the **Security** job goes **green ✅**. **Screenshot the
green check.**

**6 — clean up (do NOT merge the demo)**
```bash
git checkout main
```
```bash
gh pr close demo/break-security-header --delete-branch
```

**What the two screenshots prove:** the pipeline doesn't just show a green tick — it *actively blocks*
a change that weakens security, and clears once the control is restored. That's the Week 5
"≥3 blocking checks + a deliberate break" deliverable.
