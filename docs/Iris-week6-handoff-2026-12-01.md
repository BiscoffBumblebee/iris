# Iris — Week 6 Hand-off (Claude continuity doc)

**Date:** 2026-12-01 · **Author of work:** Lucy Kwok with Claude Code · **Scope:** Week 6 security
homework (and the CI/CD + QA tail from Week 5 that landed in the same window).

> **What this doc is for.** A pick-up point for the next Claude session (or Lucy) so nothing has to be
> re-discovered. It records what was built, where it lives, what is still open, and the guardrails that
> must not be broken. It is **not** Lucy's submission narrative — her "What I Did / What I Learned"
> reflections are written by her, in Notion, and are off-limits to AI per the residency rubric.

---

## 1. Where things stand (one-paragraph status)

Week 6 was an authorised white-hat penetration test of Iris plus the hardening that came out of it. The
pentest is done and documented; the one High finding (F1, missing security headers) is **remediated and
CI-enforced**; a security research report (Lucy's own analysis of the presentation/client layer) and a
5-page security slide deck are produced. The remaining open thread is **converting the repo to
open-source**, which is decided in principle but gated on a Tech Fleet IP/ownership check with Morgan.

---

## 2. What we did in Week 6

### 2.1 Penetration test
- **21 tests** (T-01…T-21) across all five software layers (Presentation, Service, Domain, Data Source,
  Database) and three network tiers (Client, Server, Database), mapped to the OWASP WSTG + Cheat Sheets.
- Recorded in Notion (two data sources) **and** in [`security/iris-pentest-report.md`](../security/iris-pentest-report.md):
  - **PenTest Audit** table — on 2026-12-01 the OWASP column was split into two complementary columns:
    **OWASP category** (the vulnerability class — *what* is tested) and **OWASP reference** (*where* it
    is defined: a WSTG section, a cheat sheet, or an ADR invariant where no WSTG item fits). The report
    md was refreshed the same day to mirror this split.
  - **PenTest Findings** table — F1–F5 (below). F4 was re-graded to **Informational** (was a borderline
    P3), set by Lucy.
- **5 findings:**
  - **F1 · No CSP / security headers — P1 High → REMEDIATED.** Headers now set in `next.config.ts`
    (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `connect-src 'self' <supabase>`, HSTS, etc.) and
    enforced on every push by the CI header guard + deliberate-break gate (SEC-1 / SEC-2).
  - **F2 · API returns raw error text — P3 Low.** Open. Fix: generic client message, log detail server-side.
  - **F3 · No rate limit on `/api/patterns` — P3 Low.** Open; low risk (public, read-only data).
  - **F4 · Auth token in `localStorage` — Informational.** Accepted; it guards only non-identifying prefs,
    never entries. This is *why* F1's CSP matters on a shared device.
  - **F5 · Quick Exit cannot fully clear browser history — P3 Low.** Deferred to the shared-device MVP;
    the browser owns Back. The strong guarantee (entries never leave the device) still holds.

### 2.2 Security requirements & BDD
- [`security/security-requirements.md`](../security/security-requirements.md) — **SEC-1…SEC-8**, including
  the two regression guards: SEC-6 (RLS own-row only) and **SEC-7 (entry content never leaves the device
  — the crown-jewel invariant of ADR-0001).**
- [`features/security/security-headers.feature`](../features/security/security-headers.feature) — the
  `@quality:security` scenarios that prove the headers and the device-local egress boundary.

### 2.3 CI security enforcement
- [`scripts/ci-security-check.mjs`](../scripts/ci-security-check.mjs) — the security job: sink guard,
  header guard, and (per **ADR-0017**) a **device-local egress guard** (fails the build if `connect-src`
  widens beyond self + Supabase, or if an analytics/tracking SDK is imported). This turns ADR-0001's
  "entries never leave the device" promise into a fitness function.

### 2.4 Deliverables
- [`security/security-research-report.md`](../security/security-research-report.md) — **Lucy's own
  analysis** of the presentation/client layer (exported verbatim from Notion; her prose, Morgan's
  scaffolding prompts removed). **Untracked.**
- [`security/iris-security-deck.pdf`](../security/iris-security-deck.pdf) (+ editable
  [`.html`](../security/iris-security-deck.html)) — 5-slide deck matching the earlier Iris pitch-deck
  style (cream / purple / ink-serif): Cover → the client layer → the risks → how it's hardened (OWASP
  secure-coding principles) → what the pentest found. Clipping was pre-empted and every page QA-checked.
  **Untracked.**

### 2.5 CI/CD + QA tail (Week 5, same window)
- **ADR-0016** CI/CD pipeline — **Accepted** and built (`ci.yml` shipped Nov 23). The three *Proposed*,
  pending-build ADRs whose engineering tasks are the open PRs below are **ADR-0017** (device-local egress
  guard, PR #12), **ADR-0018** (executable BDD + Vitest unit harness, PR #14), and **ADR-0019** (mechanized
  UX checks + human boundary, PR #13); each flips to *Accepted* when its PR lands.
- **ADR-0015** MVP#1 recognition-core scope; the `1.1.2` pattern→library links; TC#8/9/10 manual test
  cases; the session-aware home-button label (`PrivateSpaceLink.tsx`).

---

## 3. Open threads & next steps

### 3.1 Open-source conversion (the live thread)
**Decided:** publish Iris as a **public** repo under the **MIT License**; scrub git history to a GitHub
noreply address; use a **Duck (`@duck.com`) forwarding alias** as the `SECURITY.md` disclosure contact
(optionally also GitHub Private Vulnerability Reporting).

**Done 2026-12-01:** local `git config user.email` set to `342580053+BiscoffBumblebee@users.noreply.github.com`
so *new* commits stop carrying the real email.

**Blocking gate:** Lucy to confirm with **Morgan** (a) that she is cleared to open-source a residency
project publicly, and (b) whose name goes on the `Copyright (c) 2026 …` line (Lucy Kwok vs. Tech Fleet
Professional Association). **No `LICENSE`, `SECURITY.md`, ADR-0020, or public flip until that answer.**

**Then, in order:**
1. On Morgan's yes → write `LICENSE` (MIT), `ADR-0020` (records the decision), `SECURITY.md` (Duck alias).
2. Merge the 3 open PRs (§3.3).
3. **Only after the PRs merge** → scrub history: rewrite all 65 commits' author email
   `LSKwok@mailbox.org` → the noreply address (git filter-repo / mailmap), force-push. (A history rewrite
   changes every SHA, which is why it must wait for the PRs.)
4. Flip the repo to public.

> **Evidence (2026-12-01):** all **65 commits** carry `LSKwok@mailbox.org` in the author field. GitHub's
> email-privacy setting does **not** rewrite existing history — the scrub is still required.

### 3.2 Pentest report optional follow-ups
- F2 and F3 remain genuine (low-severity) fixes if Lucy wants to close them in code.

### 3.3 Open PRs (merge order #12 → #14 → #13)
- **#12** `feat(security): CI device-local egress guard (ADR-0017)` — mergeable.
- **#14** `test(harness): executable BDD + Vitest unit layer (ADR-0018)` — mergeable; adds `ci.yml` jobs.
- **#13** `feat(ux): mechanized UX checks in CI (ADR-0019)` — mergeable; also touches `ci.yml` (sequence
  after #14 to avoid a clash).
- PR **Auto-fix** was left **OFF** until Iris had real CI; now that `ci.yml` exists, this is worth
  reconsidering once the pipeline PRs land.

---

## 4. Takeaways (technical / process — not Lucy's reflection narrative)

- **Pick the layer where the asset lives.** The pentest deliberately focused on the presentation/client
  layer, not the tidy database layer, because that is where Iris's crown jewels (device-local entries)
  actually sit and where its real adversary (someone on a shared device) operates.
- **Severity is judged against the asset, not the exploit.** F1 was rated High with no demonstrated
  exploit, because a missing defensive layer over the most sensitive data anyone can hold, under a
  shared-device threat model, is a serious gap.
- **Turn each promise into a fitness function.** ADR-0001's "entries never leave the device" is now a CI
  egress guard (ADR-0017), not a thing a reviewer has to remember. Greppable invariant → mechanical gate.
- **Two complementary columns beat one overloaded one.** Splitting OWASP *category* (what) from *reference*
  (where) made the audit table legible without losing either dimension.
- **Privacy hygiene has a timing dependency.** The email scrub is correct but can't run until the open PRs
  merge — rewriting history mid-PR would break them. Sequence matters.

---

## 5. Guardrails for the next Claude (do not break)

- **ADR-0001 is absolute:** entry content never leaves the device. Apply the device-local test before any
  storage/request/dependency/hosting change.
- **Never author Lucy's submission narratives** ("What I Did / What I Learned") or the research-report
  analysis — those are hers, in Notion; Morgan checks for AI.
- **Lucy runs the manual tests herself** and fills Actual Results; Claude writes the BDD/Test Case docs.
- **Commit/push only when Lucy asks.** Don't flip repo visibility, don't scrub history, don't merge the
  child-session branches unless Lucy explicitly says to.
- **Enterprise skills are always-on** for code/schema/infra changes; a content deliverable (deck, doc
  export) is exempt. Every factual claim carries an evidence state + re-runnable source.
- **ADRs are the source of truth** for architecture; read `docs/adr/*` first and write a new ADR for each
  big decision.

---

## 6. Quick index of Week 6 artifacts

**Security:** `security/iris-pentest-report.md` · `security/security-requirements.md` ·
`security/security-research-report.md` · `security/iris-security-deck.pdf` (+`.html`) ·
`features/security/security-headers.feature` · `scripts/ci-security-check.mjs` ·
`docs/Iris-week6-pentest-plan.md` · `docs/Iris-week6-claude-instructions.md` ·
`docs/Iris-week6-steps-for-lucy.md` · `docs/adr/0017-ci-device-local-egress-guard.md`

**CI/CD + QA tail:** `docs/adr/0015|0016|0018|0019-*.md` · `.github/workflows/ci.yml` ·
`docs/Iris-qa-testcases-8|9|10-*.md` · `docs/arch-reviews/2026-11-23-*.md` ·
`features/reflect/*.feature` · `app/components/PrivateSpaceLink.tsx`
