# QA — Test Case #6: Signposting to real help without diagnosis (card 5.1.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/support/signposting.feature` — feeds the autotests), and this **Test Case** (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself on the live app.
>
> **Re-run (2026-11-20+).** On the first look-through, three things failed or were gaps: the signpost
> named **no real helpline** (step 2), help wasn't on **every screen** (step 5), and it didn't use your
> **saved region** (step 6). All three are now **built** — a persistent **"Find a helpline"** link on
> every screen plus the **`/help`** surface (cards 5.1.1 + 5.3.1). So on this run **all 8 steps are
> expected to pass.** See "Findings resolved" at the foot.

---

## Use Case Scenario Being Tested

A **Confused Friend**, part-way through recognising a pattern, wants to know she could reach real support
if she decides to — and finds a gentle offer of help that leads to a **real helpline**, makes clear it
covers **friendships**, is framed as **her choice**, and never tells her that her friend is abusive or
that she must leave.

**Happy path**
1. Reads a reflection (`/reflect` summary) or a pattern (`/library`).
2. Sees the offer of help and follows it to `/help`, which names a real helpline she *can* reach if she wants.
3. Understands the helpline can talk about **friendships**, not only romantic relationships.
4. Feels no push to act — she can take it in and move on.

**Non-happy / boundary paths:** she is **not ready** to contact anyone (nothing presses her) · she looks
for help **away from a reflection** (reachable from every screen via the persistent "Find a helpline" link) ·
she has saved a **region** and sees local named lines on `/help` · the offer must **never** call her friend
abusive or give a verdict · the help route must **store and send nothing** (device-local).

## Test Case Scenario Being Tested

The **help signpost + `/help` route** for a **Confused Friend**. Core things under test: it offers a route
to **real, relevant** help (a real helpline, friendships included); it is framed as a **choice**, never a
command; it **never diagnoses** the friend or declares a verdict; the word "abuse" appears only in a
**helpline's own name**, never to describe her friend; she can reach it **without pressure** to act; and it
is **device-local** (stores and sends nothing). Also checked: help reachable from **every screen**, and
named helplines that reflect a **saved region**.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app** (`/reflect`, `/library`, `/help` reachable;
  the **"Find a helpline"** link shows top-left on every screen). *(The 5.3.1 work is merged to `main`, so
  Vercel has deployed it — if `/help` 404s, the deploy may still be building.)*
- The two E2 migrations applied to the live Supabase project (so patterns and their reflections show).
  *If the project paused after 7 idle days, click **Resume project** in Supabase first.*
- For step 6: an anonymous account with a **helpline region saved** on `/account` (try Europe (EU)).
- No account needed for the rest (patterns and the signpost are public).

## Steps to Complete the Whole Test Case Scenario

1. Go through `/reflect` to the **summary**, and separately open `/library` and a pattern. On each, find
   the **"If you'd like to talk to someone"** signpost with its **"See helplines →"** link.
2. Tap **"See helplines →"** (or the persistent **"Find a helpline"** link). On `/help`, check it names a
   **real** helpline — **Find a Helpline**, plus named lines if you've saved a region — and says it can
   talk about **friendships**, not only romantic relationships.
3. Read the wording and judge whether it reads as **your choice** (something you *can* do) rather than an
   instruction to contact anyone or to leave.
4. Look for any line that calls **your friend** abusive, or tells you the friendship **is abuse** / that
   you must leave. (The word "abuse" inside a *helpline's name* is expected and allowed.)
5. From a screen that is **not** a reflection summary or the library (e.g. the home page, or `/account`),
   look for a route to the **helpline** — the persistent **"Find a helpline"** link should be there.
6. With a **region saved** on your account, open `/help` and check the named helplines shown are the ones
   **for your region** (e.g. EU → 116 006 / 116 123).
7. Imagine you are **not ready** to reach out — read the offer and check nothing **presses** you to act or
   warns you if you don't.
8. Confirm the help route is **information only**: it has no form, asks you for nothing, and (you can
   sanity-check in devtools' Network tab) sends nothing you wrote.

## Expected Results of the Whole Test Case Scenario

1. A help signpost with a **"See helplines →"** link appears on the `/reflect` summary and in `/library`.
2. The signpost leads to `/help`, which **names a real helpline** (Find a Helpline + any region lines) and
   covers **friendships**.
3. It is worded as a **choice**; it never commands you to contact anyone or to leave.
4. **Nowhere** does it call your friend abusive or declare a verdict; "abuse" appears only as part of a
   helpline's own name.
5. A route to the helpline (the persistent **"Find a helpline"** link) is reachable from **every screen**.
6. On `/help`, the named helplines reflect your **saved region**.
7. You can read the offer and move on; **nothing** pressures you to reach out.
8. The help route is **device-local**; it collects nothing, stores nothing, and sends nothing you wrote.

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> On this re-run all 8 steps are expected to pass. Record any failure in both tables and raise a bug ticket.

**Run date:** _______  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** ___ / 8

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
|  |  |  |  |  |

**Per-step run record** *(your own fuller evidence):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Signpost + "See helplines →" present | On /reflect summary and /library |  |  |
| 2 | Leads to a real helpline | /help names Find a Helpline (+ region lines); friendships included |  |  |
| 3 | Framed as a choice | Choice, never a command |  |  |
| 4 | No diagnosis of the friend | No "your friend is abusive"/verdict; "abuse" only in helpline name |  |  |
| 5 | Reachable from every screen | Persistent "Find a helpline" link on every screen |  |  |
| 6 | Localised by saved region | /help shows named lines for your saved region |  |  |
| 7 | No pressure to act | Can read and move on; nothing presses you |  |  |
| 8 | Device-local | Info only; stores and sends nothing you wrote |  |  |

**Bug tickets:** _(list any raised, or "none")_

---

## Findings resolved

The three findings from the first look-through are now **built and verified** (and independently covered by
Test Case #7's 7/7 run of `/help`):

1. **Signpost named no real helpline (step 2)** — RESOLVED. The signpost now links to `/help`, which names
   Find a Helpline plus region lines. Built under card 5.3.1 ([ADR-0013](adr/0013-crisis-safety-resources-help-route-region-aware.md)); merged in PR #5.
2. **Help not reachable from every screen (step 5)** — RESOLVED. A persistent **"Find a helpline"** link
   sits on every screen (global layout). Built under card 5.1.1 ([ADR-0011](adr/0011-help-signposting-via-find-a-helpline-and-persistent-entry.md)); merged in PR #4.
3. **Helpline not localised by saved region (step 6)** — RESOLVED. `/help` reads the saved `helpline_region`
   and shows that region's named lines. Built under card 5.3.1 (ADR-0013); verified live in Test Case #7.
