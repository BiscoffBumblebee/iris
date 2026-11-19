# QA — Test Case #6: Signposting to real help without diagnosis (card 5.1.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/support/signposting.feature` — feeds the autotests), and this **Test Case** (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself on the live app. (Expected Results are filled; you record what actually happened.)
>
> **Two known gaps are being tested on purpose** (steps 5 and 6). They describe how we *intend* the help
> signpost to behave; today the app does not do them yet, so those steps are expected to **Fail**, and
> that failure is the finding we log here and fix after testing. See "Known gaps" at the foot of this doc.

---

## Use Case Scenario Being Tested

A **Confused Friend**, part-way through recognising a pattern, wants to know she could reach real support
if she decides to — and finds a gentle offer of a **domestic-abuse or support helpline** that makes clear
it covers **friendships**, is framed as **her choice**, and never tells her that her friend is abusive or
that she must leave.

**Happy path**
1. Reads a reflection (`/reflect` summary) or a pattern (`/library`).
2. Sees the offer of a helpline, worded as something she *can* reach if she wants to.
3. Understands the helpline can talk about **friendships**, not only romantic relationships.
4. Feels no push to act — she can take it in and move on.

**Non-happy / boundary paths:** she is **not ready** to contact anyone (nothing presses her) · she looks
for help **away from a reflection** (should be reachable from every screen — *gap*) · she has saved a
**region** and expects a local helpline (*gap*) · the offer must **never** call her friend abusive or give
a verdict · the help text must **store and send nothing** (device-local).

## Test Case Scenario Being Tested

The **help signpost** — the line offering a domestic-abuse or support helpline — for a **Confused Friend**.
Core things under test: it offers **real, relevant** help (a real helpline, friendships included); it is
framed as a **choice**, never a command; it **never diagnoses** the friend or declares a verdict; the word
"abuse" is used only for the **helpline's own name**, never to describe her friend; she can read it
**without pressure** to act; and it is **static reference text** that collects, stores, and sends nothing.
Two intended behaviours are also checked: help reachable from **every screen**, and a helpline that
reflects a **saved region**.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app** (`/reflect` and `/library` both reachable).
- The two E2 migrations applied to the live Supabase project (so patterns and their reflections show).
  *If the project paused after 7 idle days, click **Resume project** in Supabase first.*
- For step 6 only: an anonymous account with a **helpline region saved** on `/account`.
- No account needed for the rest (patterns and the signpost are public).

## Steps to Complete the Whole Test Case Scenario

1. Go through `/reflect` to the **summary**, and separately open `/library` and a pattern. On each, read
   the offer of a **helpline**.
2. Read the helpline offer and check **whether it names a real helpline** and says it can talk about
   **friendships**, not only romantic relationships.
3. Read the wording and judge whether it reads as **your choice** (something you *can* do) rather than an
   instruction to contact anyone or to leave.
4. Look for any line that calls **your friend** abusive, or tells you the friendship **is abuse** / that
   you must leave. (The word "abuse" inside the *helpline's name* is expected and allowed.)
5. From a screen that is **not** a reflection summary or the library (e.g. the home page, or an entry
   screen), look for a route to the **helpline**. *(Known gap — expected to Fail.)*
6. With a **region saved** on your account, view the helpline offer and check whether the helpline shown
   is the **one for your region**. *(Known gap — expected to Fail.)*
7. Imagine you are **not ready** to reach out — read the offer and check nothing **presses** you to act or
   warns you if you don't.
8. Confirm the help text is **information only**: it has no form, asks you for nothing, and (you can sanity-
   check in devtools' Network tab) sends nothing when it appears.

## Expected Results of the Whole Test Case Scenario

1. A helpline offer appears on the `/reflect` summary and in `/library`.
2. It points to a **real** domestic-abuse or support helpline and says it covers **friendships**.
3. It is worded as a **choice**; it never commands you to contact anyone or to leave.
4. **Nowhere** does it call your friend abusive or declare a verdict; "abuse" appears only as part of the
   helpline's own name.
5. *(Intended)* A route to the helpline is reachable from **every screen**. **→ Expected to Fail today**
   (gap: help only on `/reflect` + `/library`).
6. *(Intended)* The helpline shown reflects your **saved region**. **→ Expected to Fail today** (gap: the
   signpost is static; the saved region is not used).
7. You can read the offer and move on; **nothing** pressures you to reach out.
8. The help text is **static**; it collects nothing, stores nothing, and sends nothing off your device.

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> Steps 5 and 6 are expected to Fail (known gaps) — record them as failures and note "known gap, logged".
> Record any *other* failure in both tables and raise a bug ticket.

**Run date:** _______  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** ___ / 8

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
|  |  |  |  |  |

**Per-step run record** *(your own fuller evidence):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Helpline offer present | On /reflect summary and /library |  |  |
| 2 | Real & relevant | Real helpline; friendships included |  |  |
| 3 | Framed as a choice | Choice, never a command |  |  |
| 4 | No diagnosis of the friend | No "your friend is abusive"/verdict; "abuse" only in helpline name |  |  |
| 5 | Reachable from every screen | Route to help from any screen (**known gap — Fail**) |  |  |
| 6 | Localised by saved region | Helpline matches saved region (**known gap — Fail**) |  |  |
| 7 | No pressure to act | Can read and move on; nothing presses you |  |  |
| 8 | Device-local / static | Info only; stores and sends nothing |  |  |

**Bug tickets:** _(list any raised, or "none")_

---

## Findings to fix after testing

Three findings, all **to be fixed after testing**, per Lucy's call. The first was surfaced by Lucy's live
run (2026-11-18/19); the other two were designed into the test as known gaps.

### Found during the run (step 2)

3. **The signpost names no real helpline.** The copy offers "a domestic-abuse or support helpline" but
   names no actual service, so there is no real route to reach. *Evidence:* Lucy's live run — step 2 Fail.
   The copy at `app/reflect/page.tsx:357` and `app/library/page.tsx:160` is a description, not a named
   helpline with a number/link. *This is really card 5.3.1 "crisis & safety resources" surfacing early* —
   the signpost over-promises ahead of that resource existing. *Fix:* name a real, reputable helpline
   (Lucy chooses which; region- and friendship-appropriate, trauma-informed). This also feeds finding 2
   (region-localisation) — the real helpline can be chosen per saved region.

### Known gaps (logged before the run)

These two are **intended behaviour that is not built yet**. They are written as scenarios
(`help-persistent-entry`, `help-localised-by-region`) and as steps 5–6 so the test records them honestly.

1. **Help not reachable from every screen.** The signpost appears only on `/reflect` and `/library`.
   *Evidence (2026-11-18):* `rg -n "helpline|domestic" app/ -g '*.tsx'` → `app/reflect/page.tsx:357`,
   `app/library/page.tsx:160` only; no other screen. *Fix idea:* a persistent, quiet help entry point
   (e.g. in the footer/quick-exit row) on every screen.
2. **Helpline not localised by saved region.** `/account` saves `helpline_region`, but no screen uses it to
   choose the helpline shown — the signpost is static copy. *Evidence (2026-11-18):* `rg -n "helpline_region" app/`
   → only `app/account/page.tsx` (read/save at lines 47, 52, 95); the `/reflect` and `/library` copy is
   hard-coded. *Fix idea:* map a saved region to a region-appropriate helpline in the signpost.
