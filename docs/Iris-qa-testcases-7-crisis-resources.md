# QA — Test Case #7: Crisis & safety resources, region-aware (card 5.3.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/support/crisis-resources.feature` — scenarios you drafted, coached together), and this
> **Test Case** (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself. (Expected Results are filled; you record what actually happened.)
>
> **This closes the two Test Case #6 findings:** the signpost now leads to a real, named helpline, and a
> saved region is finally used. Decisions: [ADR-0013](adr/0013-crisis-safety-resources-help-route-region-aware.md)
> (the surface) and [ADR-0014](adr/0014-transparent-overridable-region-guess.md) (a future, transparent
> region guess — **not built yet**, so not tested here).

---

## Use Case Scenario Being Tested

A **Confused Friend** decides she might want to reach real support. She opens **Help** (from the
persistent link or an in-flow signpost). Because she told Iris her region, she sees the real, **named**
helplines for her own country — a specialist line and a general support line — framed as **her choice**,
alongside a universal directory and her local emergency number. If she has **no account or no region
set**, she still gets the universal directory and emergency guidance — **never the wrong country's
numbers**. Nothing she wrote is shown or sent, and the page judges no one.

## Test Case Scenario Being Tested

The **`/help`** surface for a **Confused Friend**. Core things under test: it always offers a **real**
universal route (Find a Helpline); a **saved region** shows that region's **named** specialist + general
lines (and a caveat note where relevant); an unset/"somewhere else" region shows the **directory only**,
never another country's numbers; the correct **local emergency number** appears; the page is a **choice,
never a verdict**; it is **device-local** (reads only the public list + your own saved region, stores and
sends nothing); and it **still works when the region lookup fails** (no endless spinner).

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The `/help` feature available — **either** this branch (`feat/crisis-safety-resources-5.3.1`) merged and
  deployed so it's live at **https://iris-five-ecru.vercel.app/help**, **or** the local dev server running
  at **http://localhost:3000** (`npm run dev`).
- The two E2 migrations + the preferences table applied to Supabase (already done). *If the project
  paused after 7 idle days, click **Resume project** in Supabase first.*
- For the region steps: an anonymous account where you can set the **Helpline region** on `/account`.

## Steps to Complete the Whole Test Case Scenario

1. **Signed out / no region:** with no account (or signed out), open `/help`. Look for a real universal
   route to a helpline.
2. **Saved region:** on `/account`, create a private space and save a region (try **Europe (EU)**). Open
   `/help`. Read the named helplines shown, and any "may not be switched on in every country" note.
3. **Emergency number:** on the same `/help` view (region saved), find the immediate-danger line and check
   the emergency number is right for your region (EU → **112**).
4. **No wrong country:** change your region to **"Somewhere else"** (or "Prefer not to say"), save, reopen
   `/help`. Check you see the directory option and **no** other country's phone numbers.
5. **A choice, not a verdict:** read all the `/help` copy. Look for any line that gives a **verdict** about
   your friend, or tells you to **leave** — there should be none; help is offered, not demanded.
6. **Device-local:** open your browser's **Network** tab, reload `/help`, and look at the requests. Confirm
   none carries anything you wrote (entry content); the only account-related request reads your own
   `helpline_region`. Click a helpline's "Visit their website" — it opens in a new tab and carries nothing
   about you.
7. **Still works offline:** in the Network tab set **Offline** (Firefox: the throttling dropdown → *Offline*,
   or **File → Work Offline**), then reload `/help`. Check the page **still loads** (no endless spinner) and
   you can still see the Find a Helpline route and the emergency guidance.

## Expected Results of the Whole Test Case Scenario

1. `/help` shows the **Find a Helpline** route (a real universal option), with no account and no region.
2. With **EU** saved, `/help` shows named lines — **116 006** (victims of crime) and **116 123** (emotional
   support) — plus the note that 116 numbers aren't switched on in every country.
3. The immediate-danger line shows the **correct** local emergency number (EU → **112**).
4. With **"Somewhere else" / "Prefer not to say"**, `/help` shows the **directory** and **no** other
   country's numbers.
5. **Nowhere** does `/help` give a verdict about your friend or tell you to leave; help is offered as a
   choice.
6. No request carries entry content; the only account read is your own `helpline_region`; opening a
   helpline link shares nothing about you.
7. Offline, `/help` **still loads** (no endless spinner) and still shows the Find a Helpline route +
   emergency guidance.

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> If every step passes, leave the Failure Table empty. Record any failure in both tables and raise a
> bug ticket.

**Run date:** 2026-11-20  ·  **Where:** ☑ local (localhost:3000)  ·  **Result:** **7 / 7**

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
| — | (none failed) | | | |

**Per-step run record** *(Lucy's run, 2026-11-20):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | No account / no region | Find a Helpline route shown | In a private window, `/help` showed the Find a Helpline route + the emergency fallback; no named numbers | **Pass** |
| 2 | Saved region (EU) | Named lines (116 006, 116 123) + caveat note | With EU saved, `/help` showed 116 006 and 116 123 and the "not switched on in every country" note | **Pass** |
| 3 | Emergency number | Correct for region (EU → 112) | Showed 112 (now a prominent "In an emergency" callout) | **Pass** |
| 4 | "Somewhere else" | Directory only; no other country's numbers | Showed the directory only; no other country's numbers | **Pass** |
| 5 | No verdict | No verdict / no "you must leave"; help offered | No verdict, no "you must leave"; help offered as a choice | **Pass** |
| 6 | Device-local | No entry content sent; only own region read; link leaks nothing | Only the `helpline_region` read; nothing written was sent; "Visit their website" leaked nothing | **Pass** |
| 7 | Offline | Page still loads; directory + emergency guidance show | With the region lookup blocked, `/help` still loaded (no spinner hang) with the directory + emergency callout | **Pass** |

**Bug tickets:** none. *(UX note raised during the run — the emergency line was too easy to miss — was fixed in this branch: it is now a prominent "In an emergency" callout.)*
