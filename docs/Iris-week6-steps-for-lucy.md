# Iris — Week 6: Your Step-by-Step Guide (Security Test a Code Base)

Hi Lucy — this is your plain-language guide for **Week 6**, written after reading your Week 6 rubric,
both report templates, and all 16 lecture-board sections. You're the **head chef** again: Claude does
the hacking, writes the reports, and shows you evidence; **you** pick the layer, check the work, write
your own "What I Did / What I Learned," and submit.

This week you play **white-hat hacker** — someone who breaks into an app *with permission* to make it
safer. You'll try to hack **your own** Iris app, find the weak spots, and write up how to fix them.

> **Heads-up on who you submit to.** Your Week 6 page says email **mdenner@techfleet.org** the repo
> link (not Morgan, like before). Worth a quick check with the team so it lands with the right person.

---

## What Week 6 actually asks for (two things to hand in)

1. **A research report + slide deck on ONE software layer.** You pick one layer (Presentation,
   Service, Domain, Data Source, or Database), research every attack that can happen there, and write
   a **3-to-5-page report** plus a **slide deck** — using the **Security Research Report Template**.
2. **A full PenTest report on your Week 4 Iris app.** Claude Code (using Claude agents) runs a real
   penetration test across **every layer**, and you write up the findings — using the **PenTest
   Report Template**. The fixes get written as **requirements in Notion**.

**Where it all goes:** your **existing Week 4 GitHub repo**, in a new **`/security`** folder. Then
fill out the **Submission Template** and email the repo link to your teacher.

> **The part only you can do:** the page has a "What I Did" and "What I Learned" section (2+
> paragraphs each). It literally says *"DO NOT use AI for this! I will check!"* — so I'll hand you
> the facts and links, but those paragraphs are yours to write.

---

## Three ideas the lecture leans on (so the reports make sense)

- **The five software layers** (think of the cake): **Presentation** (the screens you see) →
  **Service** (the internet in between) → **Domain** (the web server's logic) → **Data Source** →
  **Database**. Every attack targets one or more of these.
- **The three network layers:** **Client** (you + your computer), **Server**, **Database**. Your
  pentest has to cover all of these too.
- **The CIA triad:** every attack hurts at least one of **Confidentiality** (only the right people
  see data), **Integrity** (nobody changed it), or **Availability** (it's there when needed). Good
  shorthand for saying *why* a finding matters.

And the villain to picture: **Evil Cake Corp** — the lecture's stand-in for an attacker who swaps your
ingredients, steals your recipes, floods you with fake orders, or impersonates your waiters.

---

## Step 1 — Pick your layer for the research report

This is your first decision. Each layer is a fine choice; here's how they map to Iris:

| Layer | What it is in Iris | Why it's interesting to write about |
|---|---|---|
| **Presentation** | The screens, the free-text `/reflect` box, your `localStorage` entries, Quick Exit | XSS, cookie/session theft, and the **device-local privacy** promise all live here |
| **Service** | `/api/patterns`, the Supabase calls, HTTPS in between | APIs, request tampering, MITM, CSRF, AI prompt injection |
| **Domain** | The Next.js server logic | Injection, authorization checks, denial of service |
| **Data Source / Database** | **Supabase** with **Row-Level Security**, `patterns` + `preferences` | SQL injection, data theft, and whether one account can reach another's data |

> **My recommendation: the Data Source / Database layer.** Iris's whole privacy story rests on
> Supabase RLS and keeping entries off the server, so you'll have rich, real material and a clear
> story to tell. **Presentation** is a strong second pick if you'd rather write about the
> device-local / XSS side. Tell me which you want and I'll research just that one.

---

## Step 2 — Write the research report (3–5 pages) + slide deck

I'll research your chosen layer against the **OWASP Cheat Sheet Series** and fill the template's five
sections:

1. **Introduction** — what this layer is and why it matters.
2. **Layer** — what happens here, in software and on the network.
3. **Vulnerabilities** — every attack that can happen here (logins, permissions, injection, files…),
   how attackers get in, and what goes wrong.
4. **Challenges of Securing This Layer** — why it's hard to fully protect.
5. **How to Fix The Vulnerabilities** — what to harden, following OWASP.

Then I'll build a **slide deck** that's a shorter version of the same five beats. You read both, tell
me what to change, and we save them in the `/security` folder.

---

## Step 3 — Run the full PenTest (this is the big one)

Here's how we'll attack your own app, safely and in order:

1. **Threat-model first** — I draw a quick map of Iris (screens → server → database), list what's
   worth protecting (your entries, preferences, the app staying up), and note where attacks are
   likely.
2. **Plan every test (the "PenTest Audit")** — one row per test: which layer, which OWASP risk, and
   the exact steps. This comes straight from the board's "How to Test" checklist, so **no layer gets
   skipped**.
3. **Actually test** — I use **Claude Code with Claude agents** (the rubric asks for agents), one
   focused on each layer, probing against the OWASP Web Security Testing Guide. **Every finding comes
   with evidence** — what was tried and what actually happened. If something's *not* vulnerable,
   that's a logged result too (good news counts).
4. **Log the findings** — each problem as a row: name, **severity (P0 Critical → P3 Low)**, the
   layer, the weak spot, what an attacker could do, and which OWASP cheat sheet fixes it.
5. **Recommend fixes** — a numbered list, worst problems first, each tied to a finding.
6. **Write BDD scenarios** — "Given / When / Then" tests that prove each fix. These double as checks
   for your CI/CD pipeline (see the box below).

> **Safety rules I'll follow:** I only test *your* app, I never write real attack tools, and I won't
> run a flood/denial-of-service test against your **live** site — only a copy. This is white-hat,
> defensive work.

### Two Iris things worth testing hard
- **Do your private entries ever leave your device?** They shouldn't — that's your #1 privacy promise.
  I'll prove it by checking that no network request carries entry content.
- **Can one account see another account's data?** Your Supabase Row-Level Security should block it.

---

## Step 4 — Write the fixes as requirements in Notion

The rubric wants the fixes you find documented as **requirements in Notion** (not just in the report).
I'll draft these from the findings — each as a clear, testable rule (e.g. *"The server rejects any
request to read another account's preferences"*) — and you review them. These become the acceptance
criteria and BDD scenarios for the fixes.

---

## Step 5 — Save everything and submit

1. Both reports go in your **Week 4 repo** under **`/security`**.
2. I create the **`SUBMISSION.md`** / fill the Submission Template structure — **you write the
   contents yourself** (the "What I Did / What I Learned" parts especially).
3. I put the changes on a **new branch** and open a **pull request**; you merge to `main`.
4. **Open your live app and check it still works.**
5. **Email the repo link to `mdenner@techfleet.org`** (double-check that's the right person).

**Before you submit, a quick check:**
- [ ] Research report (3–5 pages) + slide deck on your chosen layer, in `/security`.
- [ ] Full PenTest report in `/security`, covering **all 5 software layers + all 3 network layers**.
- [ ] Fixes written as **requirements in Notion**.
- [ ] Submission Template filled out (by you).
- [ ] "What I Did / What I Learned" written **by you**, not AI.
- [ ] Live app still works.

---

## Leftover from before — what's still open (so nothing slips)

Week 6 reuses your Week 4 repo, and the pentest's security tests belong in the pipeline — which isn't
built yet. So it's worth keeping these in view:

**From Week 5 (not finished):**
1. **Run the real 2.1.1 (TC#4) tactic-library test** (not yet run) and **TC#9** (the 1.1.2
   pattern-match test, after its build + deploy) yourself on the live app. *(TC#6 for 5.1.1 and TC#8
   for 1.3.1 are done.)*
   > **Heads-up (found 2026-11-23): run 2.1.1, not 2.2.1.** The test case that was on your **2.1.1**
   > Kanban card was actually the **2.2.1 "friendship examples"** test — so that 8/8 run is really
   > **TC#5 (2.2.1), which is now done.** I moved it onto the 2.2.1 card where it belongs. The catch:
   > **2.1.1 itself hasn't been tested.** It's still marked Done on the board, but its real test
   > (`docs/Iris-qa-testcases-4-tactic-library.md`) needs running — so that's the one to do.
2. **Build the CI/CD pipeline** — the big Week 5 deliverable, **not started yet**. GitHub Actions,
   at least 3 checks that really block, runs on every push.
3. **Gate-check your Week 1 Claude Skills** (accessibility-check, security-check, ux-check — they're
   in your separate `ai-dev-residency` repo) in that pipeline.
4. **Submit Week 5** — `SUBMISSION.md` + Notion template + DM the links.
5. Smaller: 1.1.2 library-links (buildable now), the E3/E4 scope call, and ADR-0014 (region guess,
   not built).

**From Week 4:**
6. **Week 4 Submission Template** — your "What I Did / What I Learned" to write.

> **The happy overlap:** your Week 6 security work produces exactly the kind of **BDD checks** that
> the Week 5 pipeline needs, and one of your Week 1 skills *is* security-check. So if we do Week 6's
> pentest, then build the pipeline, a lot of Week 5 falls into place at the same time. I'll flag the
> efficient order as we go — no need to do the security work twice.

---

## How to run a session with me

1. Tell me your **layer pick** (Step 1) and whether to start with the **report** or the **pentest**.
2. I threat-model, test on the **live** app (or a safe copy), and tell you plainly what I found —
   with evidence, not "looks fine."
3. Big remediation or architecture change → I write an ADR first.
4. You review, decide, and write your own narrative; **you** submit.

**Golden rules (same as always):** test on the **live** app · every finding has evidence · "for
later" gets written down · ask *"how did you check that?"* any time.

One layer, one honest test, written down. Then the next.
