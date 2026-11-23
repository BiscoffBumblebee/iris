# Iris — Week 6 Instructions for Claude (Security Testing execution playbook)

> The standing brief Claude reads at the start of every Week 6 session on Iris. Week 6 is the
> **Security Test a Code Base** challenge. Read alongside `Iris-week5-claude-instructions.md`,
> `Iris-week4-claude-instructions.md`, `CLAUDE.md`, and the Week 4 & 5 hand-off
> (`Iris-handoff-week4-5-qa-cicd.md`).
>
> **Provenance (grounded 2026-11-21).** Reconciled against:
> - The **Week 6 rubric** — Notion "Week 6 Coding Challenge — Security Test a Code Base"
>   (`41b9f2d2d1a680ad8bd1c99d4b2f2961`).
> - The two **templates**: Security Research Report Template (`d9d9f2d2d1a6822989be811b97cd1474`)
>   and PenTest Report Template (`1909f2d2d1a683afa38a81af8b29a318`, with inline databases
>   *PenTest Audit* and *PenTest Findings*).
> - The **16 Week 6 lecture-board sections** (Figma board `mqryoCyR9mAw3v6kyDlmes`): *What could
>   Evil Cake Company do to the Restaurant?* (4190:7218); *Info Security Glossary* (4196:9276);
>   *Fundamental Security Principles* (4295:9247); *CIA Triad* (4295:9145); *Vulnerability at the
>   Software and the Network Layers* (4295:9134); *All About OWASP* (4295:9144); *OWASP Security
>   Testing Framework* (4327:10505); *How to Threat Model* (4313:9505); *What Should Product Teams
>   Produce for Defense In Depth?* (4313:9650); *How to Make Security Requirements* (4313:9855);
>   *How to Code Securely* (4313:9771); *How to Make CI/CD Pipelines for Security* (4313:9726);
>   *How to Test for Information and Network Security* (4327:10057); *PenTesting* (4327:10650);
>   *Homework for Week 6* (4327:9932); *Deliverables for Week 6* (4327:9943).
> - **Could not pull:** the generic class rubric linked from the board
>   (`58e1a3bddce583b8abd1011cbd8af07a`) — it lives in a different workspace (tech-fleet-community-dao)
>   and 404s for this integration. Lucy's own Week 6 page (above) is the authority; re-pull the
>   generic page if Lucy grants access and flag any differences.

---

## 1. What Week 6 actually requires (Homework + Deliverables, verbatim intent)

Premium Residency: do this on **Iris**, not the ADHD Budgeting App. Lucy lives as a **white-hat
hacker** this week — attacking her *own* app, with permission, to find and fix weak spots. **Two
graded deliverables:**

1. **Research Report + Slide Deck on ONE software layer.** Pick a single layer — Presentation,
   Service, Domain, Data Source, or Database — and research every attack that can happen there.
   Write a **3-to-5-page report** *and* a **slide deck** with Claude, following the **Security
   Research Report Template**. It must cover: what the layer is, the vulnerabilities at that layer,
   and the OWASP secure-coding principles to follow.
2. **Full PenTest Report on the Week 4 app.** Run a **full penetration test** of Iris **with Claude
   Code, using Claude agents**, following the **PenTest Report Template**. **Test every software
   layer AND every network layer.** Generate the full requirements specs with Claude and **document
   the fixes as requirements in Notion**.

**Submission (rubric "To Submit"):**
- **Use the Week 4 GitHub repo** (`BiscoffBumblebee/iris`). Do NOT start a new repo.
- Save **both reports** inside the repo under a **`/security`** folder.
- Fill out the **Submission Template**.
- **Email the teacher the repo link: `mdenner@techfleet.org`.** (Note: Week 6's teacher of record
  on the page is **mdenner**, not Morgan — confirm with Lucy who she DMs/emails for this one.)
- The page's toggle has **"What I Did"** and **"What I Learned"** (each ≥2 paragraphs, full
  technical detail). **"DO NOT use AI for this! I will check!"** — Claude must **never** write
  these. Hand Lucy the facts/links; she writes the narrative herself.

**Tools named by the rubric:** Notion · Claude Code · the
[OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/index.html).

---

## 2. The two report templates — fill these exactly

### 2a. Security Research Report Template (`d9d9…`) — one layer
Sections, in order:
1. **Introduction** — introduce the topic/layer.
2. **Layer** — what happens at this layer from a software standpoint; what parts of the network are
   involved.
3. **Vulnerabilities** — every kind of vulnerability (info-sec + network-sec): how attackers get
   in, the consequences, broken out by area (authentication, authorization, injection, files, etc.).
4. **Challenges of Securing This Layer** — the barriers for architects/devs; what could go wrong;
   why this layer is hard to fully protect.
5. **How to Fix The Vulnerabilities** — what to harden; the key areas of security and how they
   work; what dev/product teams should follow (cite OWASP).

The slide deck is a condensed companion to the report (same five beats). Build it from the **Slides
artifact type** if listed, else the `pptx` skill — *after* the research is done, not before.

### 2b. PenTest Report Template (`1909…`) — the whole app
The Notion template's sections (merge with the board's *PenTesting* section 4327:10650, which is the
plain-language version of the same structure):
1. **Background** — why the test is happening, what the app is for, who asked, when it ran, who ran
   it. Short.
2. **Code Being Tested / Codebase** — link to the repo, link to the live app
   (https://iris-five-ecru.vercel.app), short description + main parts (screens, server, database).
3. **Template** — the report format follows
   `https://www.pentestreports.com/downloads/pentest-report-example.pdf`.
4. **Scope of the Test** — all **OWASP Cheat Sheet Series** risks against the Week 4 app; **all 5
   software layers** (Presentation, Service, Domain, Data Source, Database); **all 3 network layers**
   (client, server, database). State what's out of scope (e.g. no load/DoS test against the *live*
   Vercel app — only a copy; social-engineering only as a tabletop).
5. **PenTest Audit** (inline Notion database) — **one row per planned test**: software layer,
   network tier, OWASP risk it covers, steps to run it. Build this *before* looking for problems,
   from the board's "How to Test" checks (§4 below) so no layer is skipped.
6. **PenTest Findings** (inline Notion database) — **one row per problem**: name; **severity P0
   Critical → P3 Low**; software layer + network layer; the weak spot behind it; what an attacker
   could do; the secure-coding/network-security principles to apply; the OWASP cheat sheets to read.
7. **PenTest Recommendations** — numbered fixes, **most severe first**; each says what to change and
   which finding it closes (so it drops straight into a task/ticket).
8. **BDD Scenarios to Improve the Security of the App** — Given/When/Then that prove each fix;
   these become **CI checks** (ties into the Week 5 pipeline — see §6).

---

## 3. The layer × attack map to test against (board 4295:9134 + 4327:10057)

The board maps four physical locations to the software/network layers, each with attack surfaces and
attack vectors. This is the master checklist for the PenTest Audit. **Map each to Iris's real stack
before testing** (Next.js 16 App Router + MUI, React 19, TypeScript; Vercel; Supabase `patterns`
+ `preferences` with RLS + anonymous auth; entries in `localStorage`; helplines a static module).

| Location | Software layer | Network layer | Attack vectors to test | Iris-specific notes |
|---|---|---|---|---|
| **You & your computer** | Presentation | Client | Session/cookie hacks · CSS/HTML/JS vulns · auth/authz hacks · social engineering · XSS | Free-text `/reflect` inputs are the prime **XSS** surface; **device-local entries in `localStorage`** must never leak; **no secrets in the client bundle** (only the Supabase anon key, by design); **Quick Exit leaves no trace**; 3rd-party libs (MUI/React/npm) for known holes |
| **"The Internet"** | Service | The middle layer (Client→Server→DB) | HTTP request tampering · proxy attacks · API attacks · MITM · request forgery (CSRF) · **AI prompt injection** | `/api/patterns` and Supabase calls — test direct API calls, ID swapping, missing-auth, rate limits; HTTPS/TLS everywhere (Vercel); CSRF on any state-changing route; prompt-injection surface only if any LLM/tool reads user/external text |
| **The web server** | Domain | Server | Injection · file tampering · denial of service · file theft | Next.js route handlers / server actions; business logic; **authorization checked server-side, not just in screens**; no directory listing; DoS tested only on a **copy**, never live |
| **The database server** | Data Source + Database | Database | SQL injection · data tampering · stored XSS · data theft | **Supabase RLS** on `preferences` (per-account) and `patterns` (public read) is the keystone — test that one account can't read/modify another's prefs; parameterized queries (Supabase client); DB not reachable from the open internet; anon key scope; private data encrypted in transit + at rest |

Each attack has concrete **"How to Test" steps with OWASP WSTG references** on board 4327:10057
(e.g. SQLi → WSTG 4.7.5; session/cookie → 4.6.2/4.6.6/4.6.7; auth/authz → 4.4.2/4.4.3/4.5.2/4.5.4;
XSS → 4.7.1; CSRF → 4.6.5; MITM/TLS → 4.9.1/4.9.3; prompt injection → OWASP LLM cheat sheet). Pull
those into each PenTest Audit row rather than inventing steps. Use the **OWASP Web Security Testing
Guide v4.2** (wstg.owasp.org) as the source of truth.

**Iris's own invariants are themselves security tests** (treat as findings if they fail):
- **Device-local test (ADR-0001):** assert no network request carries entry content. This is the
  app's top privacy guarantee and the top thing to prove in the pentest.
- **Quick Exit** leaves no recoverable trace of the session.
- **Anonymous account** holds only non-identifying prefs (nickname, helpline region); session-bound.

---

## 4. The OWASP Security Testing Framework — where Week 6 sits (board 4327:10505)

Five phases: **Before You Build → While You Plan/Design → While You Build → When You Launch → After
Launch.** The pentest is phase 4 ("When You Launch → 4.1 Run a penetration test") — *one last check,
not the only one*. So frame the report honestly: a pentest near launch can miss what earlier phases
catch; recommend the earlier-phase practices (threat model, secure coding, CI gates) as the durable
fix, not just point-in-time patches.

**Method for the pentest itself:** threat-model first (board 4313:9505 — draw the app, list what to
protect, tie to CIA, ask what could go wrong per layer using the attack vectors, rank by risk),
then run the audit, then log findings, then recommend, then write BDD to lock the fix in.

> **Re-run the full pentest once MVP #1 is fully built and shipped.** The Week 6 pentest (run
> 2026-11-21, report in `security/iris-pentest-report.md`) was deliberately **scoped to the app as
> it stood** — before all MVP #1 tickets were built (`/library` content still growing; E3/E4
> backlog; ADR-0014 region guess not built). The OWASP framework's **Phase 5 "After Launch"** (board
> 4327:10505 §5.3, "check every change") requires re-testing whenever the app changes, and some tests
> were recorded **N/A / deferred only because those features don't exist yet**. So when MVP #1 is
> complete and shipped, **run the full PenTest Audit again**, paying special attention to:
> - any **new routes, inputs, or data flows** added since (re-run T-01, T-03, T-12, T-21 against them);
> - anything that touched the **Supabase schema or RLS** → re-run the T-17/T-19/T-20 isolation tests;
> - tests that were **N/A or deferred** this round — **file upload (T-15)** and **AI prompt injection
>   (T-11)** become live again if those features ever ship, and **dependency scanning (T-05)** should
>   run every release;
> - the **shared-device threat model** (the reason F1 is High and F5 is Low) — re-check F5's
>   history/exit behaviour once the account and entry features are finalised.
>
> Treat the shipped-MVP pentest as a fresh engagement (new threat model, new audit, new report), not
> a diff of this one.

---

## 5. Use Claude agents for the pentest (rubric requirement)

The rubric explicitly says **"Utilize Claude agents during the PenTest."** Satisfy this literally:
- Drive the pentest with **sub-agents** (the `Task`/Agent tool), one scoped per layer or per attack
  family (e.g. an agent that probes the Presentation/Client layer, another for Database/RLS), each
  returning findings in the PenTest Findings row shape (§2b.6). Keeps each agent's raw output out of
  the main thread and mirrors a real red-team split.
- Load the **`anthropic-skills:security-check`** skill — it is the defensive security review/receipt
  skill and is the right tool here. (It is strictly defensive; it hardens and reviews, never writes
  exploits — which matches "white hat, test your own app." Do **not** write offensive tooling,
  malware, or exploits for any third party; this is review + safe reproduction steps only.)
- **Verify every finding with evidence** on the **live** app or a local build — what was run/clicked
  and the actual result (`skeptical-audit`). No finding without evidence; no "looks vulnerable"
  without a reproduction. A *clean* test (vuln not present) is also a logged result.

---

## 6. How Week 6 dovetails with the leftover Week 5 pipeline (read this — it changes ordering)

Week 6 is not isolated. Per the hand-off §5, **Week 5's CI/CD pipeline was not built yet**, and
Week 6's BDD security scenarios are *meant to become CI checks* (board 4313:9726, 4327:10650 "add
these scenarios to your CI/CD pipeline"). The Week 1 **security-check** skill gate is also a Week 5
deliverable and is literally security. So:
- The **security BDD scenarios** produced in the PenTest Report are the natural content for the
  Week 5 pipeline's security checks. Build the report first; feed its BDD into the pipeline.
- When Lucy builds/extends the pipeline, wire **secret-scanning, dependency-vuln scanning, the
  device-local invariant check, and the pentest BDD** as **blocking** checks (board 4313:9726:
  "make the checks block, not just warn").
- **Flag the overlap to Lucy; don't silently merge weeks.** Deadlines are loose (Morgan is lenient),
  but the two challenges reinforce each other — surface the efficient order rather than doing Week 5
  and Week 6 security work twice.

> **Gated reminder — revisit PR Auto-fix once the pipeline is built.** As of 2026-11-23 the repo has
> **no GitHub Actions CI** (`.github/workflows` doesn't exist; the only PR checks are Vercel's deploy +
> preview-comment integrations). So the Code-app **Auto-fix** PR-watcher — which wakes Claude on failing
> CI checks, merge conflicts, and review comments — has nothing meaningful to act on and is
> **deliberately left OFF** (decided with Lucy on PR #8). **Once the Week 5 CI/CD pipeline exists** (≥3
> blocking checks that can genuinely fail), **remind Lucy to reconsider turning Auto-fix ON** for Iris
> PRs — that's when an app watching CI earns its keep, especially when she's away. It stays her call
> (she reviews and sets Done), and it never implies auto-merge.

---

## 7. Leftover work from previous weeks (carry forward; confirm status with Lucy each session)

From the Week 4 & 5 hand-off §5 (dated 2026-11-21). **None of this is Week 6, but the rubric reuses
the same repo and the pipeline is where Week 6's security checks live — so track it.**

**Week 5 (Enterprise QA + CI/CD) — not finished:**
1. **Run pending manual test cases** (Lucy runs, not Claude): **TC#4 (2.1.1** tactic library — see the
   mix-up note) and **TC#6 (5.1.1** signposting re-run — all 8 should pass).
   > **⚠️ TC#4 / TC#5 Kanban mix-up (found 2026-11-23).** The BDD + Test Case pasted on the **2.1.1**
   > Kanban card were actually **2.2.1's** "friendship examples" test (the `@usecase:examples-*`
   > scenarios / "count the examples per pattern" steps). So the 8/8 run recorded there is really
   > **TC#5 (2.2.1) — now done**, not TC#4. The content has been **moved to the 2.2.1 card**.
   > **TC#4 (2.1.1 tactic-library content) has NOT been run** — its real test case is
   > `docs/Iris-qa-testcases-4-tactic-library.md`; run it on the live app. 2.1.1 shows **Done** on the
   > board but its own test is unrun, so **re-confirm 2.1.1's status** before submitting.
2. **Build the CI/CD pipeline** — the big outstanding Week 5 deliverable; **not started.** Wire
   `features/*.feature` into **GitHub Actions** as a **blocking gate**; write the testing/CI ADR
   *with* the build. (≥3 new CI checks; must genuinely fail on a deliberate break; runs on every
   push; Week 1 skills gate-checked.)
3. **Week 1 Claude-Skills gate-check** — accessibility-check, security-check, ux-check live in the
   **separate `ai-dev-residency` repo**; the Iris pipeline must reach them (copy in or check out in
   the workflow).
4. **1.1.2 library-links** — buildable now (E2 shipped); parked until all tickets built + tested.
5. **Backlog build order + E3/E4 scope call** — Lucy's scope decision vs the Vision & Scope doc.
6. **ADR-0014 region guess** — accepted direction, not built.
7. **Week 5 submission** — `SUBMISSION.md` + Notion template + DM Morgan the links (Lucy writes the
   narrative).
8. **Uncommitted git** — the hand-off + TC#3 10/10 result + TC#6 refresh were staged for a branch/PR
   (nothing merged for them yet). Confirm current git state at session start.

**Week 4 (Code & Launch):**
9. **Week 4 Submission Template** — Lucy writes the "What I Did / What I Learned" herself; only then
   may Claude generate a repo `SUBMISSION.md` from her finished content.

---

## 7a. MVP #1 build scope (decided 2026-11-23)

Lucy chose **recognition core only** for the remaining MVP #1 build: finish E1 — **1.3.1**
(non-verdict recognition summary; the strong "over time" reframe stays deferred to E3 per ADR-0009),
then **1.1.2** last (Lucy's standing "park until everything else is built + tested" instruction). The
two E2 "Should" tickets (2.3.1, 2.3.2) are optional extras. **E3 (over-time / pattern log), E4
(explore & decide), and the E5 extras (5.2.1, 5.1.2) are deferred to Release 2** — they move past
recognition into logging / deciding / acting, and the Build Plan itself flags E3's MVP inclusion as
an open question.

> **Gated reminder — ask about expanding scope.** If Lucy is moving faster than expected, or has
> spare time once Weeks 4–6 are submitted, **ask her whether to expand MVP #1 to "core + support"
> (add E5: 5.2.1, 5.1.2) or the full Phase 2 surface (add E3 + E4)**. Rough pace estimate (2026-11-23,
> at her recent ~1 ticket/active-day pace): core-only ~3–7 active days; core + support ~1–2 weeks;
> full Phase 2 ~3–5 weeks (E3/E4 are heavy — new on-device data model, timeline, reflection space).
> Do **not** expand scope without her explicit say-so.

## 8. Working rules the agent MUST follow (unchanged from Weeks 4–5; still binding)

- **Device-local test on every change** (ADR-0001). No entry content off-device, ever. In Week 6
  this is also a *test target* — prove it holds.
- **No verdict/diagnosis; never accuse the friend** (ADR-0009). Plain language ~12-yr reading level.
- **ADR before code** for significant decisions; a new ADR supersedes, never edits, the old. A
  pentest **remediation** that changes architecture (e.g. new auth/RLS approach) needs an ADR.
- **`judge-arch` fresh-context review before any PR on code**; log to `docs/arch-reviews/`.
- **Lucy writes the graded narrative.** Never author "What I Did / What I Learned" or fill the
  Submission Template. Hand her the links/facts to paste.
- **Lucy sets Done.** Propose; don't finalize. Lucy runs the manual QA; Claude writes BDD + test-case
  docs and builds tooling.
- **Git:** branch first when on `main`; commit/push only when Lucy asks. End commits with
  `Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>` and the session line; PR descriptions
  with the Claude Code footer. Use `gh` for PRs; after opening, bind + check CI; never auto-merge
  unless asked. **PR Auto-fix watcher stays OFF until the CI/CD pipeline exists** — see the §6 gated
  reminder.
- **Defensive only.** This is white-hat testing of Lucy's own app. Review, find, document, and give
  safe reproduction + fixes. **Do not** write exploits, malware, or attack tooling, and don't run a
  real DoS/load test against the **live** app — use a copy and get approval (board 4327:10094).
- **Free/open-source tooling; cite sources (OWASP WSTG + cheat sheets); flag assumptions.**
- **Deadlines are loose** (Morgan is lenient). Don't manufacture deadline pressure.

---

## 9. Session start checklist (Week 6)

1. Read `CLAUDE.md`, this file, the Week 4 & 5 hand-off, and the ADRs (`docs/adr/0001…0014`).
2. Confirm current **git state** and that the live app is up (https://iris-five-ecru.vercel.app).
3. Confirm with Lucy: **which software layer** for the Research Report (§2a) and **who** she
   emails/DMs for Week 6 (page says `mdenner@techfleet.org`).
4. Decide with Lucy the **order**: Research Report first (fast, scopes her thinking) or PenTest
   first (its BDD feeds the pipeline). Recommended: short threat-model → Research Report on her
   chosen layer → full PenTest → requirements-in-Notion → BDD → (then fold into the Week 5 pipeline).
5. Create the **`/security`** folder in the repo for both reports.
6. One layer / one attack family at a time; evidence for every finding; ADR for any architectural
   remediation.

## 10. Key files & links to read (in order)

1. `CLAUDE.md` · 2. `docs/adr/0001…0014` · 3. `docs/Iris-handoff-week4-5-qa-cicd.md` ·
4. `docs/architecture-sketch.md` · 5. This file + `docs/Iris-week6-steps-for-lucy.md` ·
6. Week 6 rubric + the two templates (Notion) · 7. OWASP WSTG v4.2 (wstg.owasp.org) + the OWASP
Cheat Sheet Series · 8. `features/**/*.feature` (existing BDD) · 9. `docs/arch-reviews/*`.
