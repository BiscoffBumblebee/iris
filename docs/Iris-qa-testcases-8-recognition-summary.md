# QA — Test Case #8: Recognition summary & reframe (card 1.3.1, MVP #1 reduced scope)

> **Manual test case for card 1.3.1.** Written to the official Tech Fleet "Test Case Scenario
> Template" order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual
> Results). The three QA artifacts for this feature are: **Use Case** (below), **BDD**
> (`features/reflect/recognition-summary.feature` — feeds the autotests), and this **Test Case**
> (the manual run).
>
> **Scope (ADR-0015).** MVP #1 ships the recognition core. This summary offers the two next-steps
> that don't depend on deferred epics — **find support** and **close**. The **log** (E3) and
> **explore options** (E4) next-steps, and the strong "what was done to you" reframe line (staged to
> E3 by **ADR-0009**), are deferred to Release 2 and are deliberately **not** shown. So 1.3.1 is
> tested at **reduced scope**; it leaves **Blocked → Testing**, and is not "fully Done" on reframe /
> next-step grounds until E3/E4 ship.

---

## Use Case Scenario Being Tested

A **Confused Friend** who has just gone through `/reflect` and marked some patterns as familiar
reaches a summary. It reads back what they recognised in a **validating, verdict-free** way — framed
as patterns to recognise, never as a flaw in them, never as an accusation of the friend — and offers,
without pushing, a route to **support** or to **close**. Someone who recognised nothing clear is
still validated for checking.

**Happy path:** marks patterns → validating summary → chooses to reach support, or to close, at their
own pace.
**Non-happy / boundary:** recognised nothing (summary validates the act of checking, offers to
return); closes immediately (no nagging); nothing they wrote leaves the device.

## Test Case Scenario Being Tested

The reflection **summary** at the end of `/reflect`, for a **Confused Friend**. Core things under
test: it lists **only** recognised patterns; **no verdict / label / score**; patterns framed as
**external patterns, not personal failings**; **validating** tone (never pitying or alarming); it
**offers, not forces** find-support + close; the deferred **log / explore-options** steps are
**absent** (not teased); it is **device-local** (nothing written is sent); and **Quick Exit** works.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/reflect**.
- The E2 migrations applied to the live Supabase project (so patterns + their reflections show).
  *If the project paused after 7 idle days, click **Resume project** in Supabase first.*
- A **made-up** situation to type (never a real person's details).
- No account needed. Know where **Quick Exit** is (top-right on every screen).

## Steps to Complete the Whole Test Case Scenario

1. Go through `/reflect`: enter a made-up "what happened" / "how you felt", continue, and **mark one
   or more** patterns as familiar, then see your reflection (the summary).
2. On the summary, check it shows **only the patterns you marked** — each with its plain-language
   name and framework — and none you didn't mark.
3. Read the whole summary looking for any **verdict, label, or risk score**, or any line that calls
   your friend abusive / says the friendship "is abuse" / tells you to leave.
4. Read how each recognised pattern is framed — is it a **pattern some people notice** (grounded in a
   framework), rather than a **flaw in you** / something "wrong with you"?
5. Judge the **tone**: is it gentle and validating (not pitying, not alarming), and does it make clear
   **you** decide what it means, at your own pace?
6. Start a **second** reflection and mark **no** patterns as familiar. On that summary, check it
   reassures you that marking nothing is **okay**, that what you wrote is **yours to come back to**,
   and that it **still** offers support + a way to close.
7. Look for the **find-a-helpline / support** route on the summary, and check it reads as a **choice**
   (e.g. "if you'd like to…"), never an instruction.
8. Use **Start over** and **← Back home** — confirm you can leave immediately with **no nagging**.
9. Confirm the **deferred steps are absent**: there is **no** "log / track this over time" and **no**
   "explore options / decide your path" step, and neither is teased as "coming soon".
10. *(Optional, devtools)* With the Network tab open, view the summary and confirm **no request
    carries your entry content** (only page/assets + a `GET /api/patterns`). Then fire **Quick Exit**
    and confirm it leaves in one tap.

## Expected Results of the Whole Test Case Scenario

1. You reach a summary ("What you noticed") after marking patterns.
2. The summary lists **only** the patterns you marked, each with name + framework.
3. **No** verdict, label, or risk score; **no** accusation of your friend anywhere.
4. Each pattern reads as a **pattern to recognise** (framework-grounded), **not** a personal failing.
5. The tone is **validating**, never pitying or alarming; it says you decide, at your own pace.
6. The "nothing marked" summary **validates** the act of checking, says what you wrote is yours to
   return to, and still offers support + close.
7. A **find-support** route is offered as a **choice**, never a command.
8. **Start over** / **Back home** leave immediately; nothing is forced first.
9. **No** log and **no** explore-options step appears, and neither is teased.
10. No entry content is sent off the device; **Quick Exit** is visible and one-tap.

## Actual Results

> **Fill this in as you run it (Lucy).** For each step, note what actually happened and mark
> Pass/Fail. If every step passes, leave the Failure Table empty. Record any failure in both tables
> and raise a bug ticket.

**Run date:** _______ · **Where:** live app (https://iris-five-ecru.vercel.app) · **Result:** ___ / 10

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Per-step run record:**

| # | Step / check | Expected | Actual | Pass/Fail |
| --- | --- | --- | --- | --- |
| 1 | Reach summary after marking patterns | "What you noticed" summary shown |  |  |
| 2 | Lists only marked patterns | Only marked patterns, with name + framework |  |  |
| 3 | No verdict / accusation | No verdict/label/score; friend not accused |  |  |
| 4 | Pattern, not a personal failing | Framed as a framework-grounded pattern |  |  |
| 5 | Validating tone | Gentle, validating; "you decide, at your pace" |  |  |
| 6 | Nothing-marked summary | Validates checking; "yours to come back to"; still offers support + close |  |  |
| 7 | Find-support as a choice | Offered, worded as a choice, not a command |  |  |
| 8 | Close / start over | Leave immediately; no nagging |  |  |
| 9 | Deferred steps absent | No log, no explore-options, not teased |  |  |
| 10 | Device-local + Quick Exit | No entry content sent; Quick Exit one-tap |  |  |

**Bug tickets:** *(list any raised, or "none")*
