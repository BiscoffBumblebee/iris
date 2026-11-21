# QA — Test Case #3: Friendships framing screen (card 1.2.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/friendships/friendships-framing.feature` — feeds the autotests), and this **Test Case**
> (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself on the live app. (Expected Results are filled; you record what actually happened.)

---

## Use Case Scenario Being Tested

A **Confused Friend**, carrying guilt about even questioning a friendship, reads a short, calm screen
that says plainly **a friend can hurt you** and that **wondering about it is reasonable** — eased of
the guilt that blocks recognition, and **without the screen ever labelling their friendship or using
the word "abuse."**

**Happy path**
1. From home, chooses the secondary "Can a friend really hurt you?" link (not the primary **Begin**).
2. Reads that a friend can hurt you, and that it is often small things over a long time.
3. Reads 2–3 examples phrased as what **some people** notice — never "your friend."
4. Reads that questioning a friendship is fair and reasonable, not betrayal or disloyalty.
5. Chooses, without pressure, to **Think something through** (→ `/reflect`) or **go back home** — or
   simply leaves and returns later.

**Non-happy / boundary paths:** the word "abuse" must **never** appear · the screen must never say the
user's **own** friendship is one of these · it must be **skippable** (Begin bypasses it) and
**reachable again** from `/reflect` · it stores and sends **nothing** · **Quick Exit** is present.

## Test Case Scenario Being Tested

The `/friendships` framing screen for a **Confused Friend**. The core things under test: it eases guilt
and grants permission to wonder; it is **recognition before naming** (no "abuse", no verdict about the
friend); examples are non-accusatory ("some people", not "your friend"); it is **skippable and
re-reachable**; and it is **static** — nothing is stored or sent.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/**.
- No account needed (the screen is static and public).
- Know where **Quick Exit** is (top-right on every screen).

## Steps to Complete the Whole Test Case Scenario

1. On the home screen, check that **Begin** goes straight to the reflect flow, and that the framing is
   a **separate, secondary** link ("Can a friend really hurt you?").
2. Open the framing screen and read the heading and opening lines.
3. Read the "some things people notice" examples and the small-print line under them.
4. Read the "wondering about it is okay" reassurance.
5. Look for any place the screen labels the relationship or tells you what to do.
6. Read every word on the screen, looking for the word **"abuse"** or **"abusive"**.
7. Use the **Think something through** and **← Back home** buttons.
8. From `/reflect`, look for a quiet link back to this framing screen.
9. Look for **Quick Exit** on the framing screen and fire it.
10. *(optional)* Open browser devtools → Network, reload the framing screen, and confirm nothing about
    you is sent (static content only).

## Expected Results of the Whole Test Case Scenario

1. **Begin** goes to `/reflect`; the framing is a separate secondary link, not forced.
2. Heading reads "Friends can hurt you too"; opening lines say a friend can hurt you and it may be small
   things over time.
3. Examples are phrased as what **some people** notice; a line says the page isn't about any one friend.
4. The screen says questioning a friendship is fair and reasonable — not betrayal or disloyalty.
5. The screen **never** says your own friendship is one of these, and pushes no next step.
6. The word "abuse"/"abusive" appears **nowhere**.
7. The buttons go to `/reflect` and home; neither is forced.
8. The framing is reachable again from `/reflect`.
9. Quick Exit is visible and one-tap; it leaves the site instantly.
10. No personal data is sent; the screen is static (only page/asset requests).

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> If every step passes, leave the Failure Table empty. Record any failure in both tables and raise a
> bug ticket.

**Run date:** 2026-11-20/21  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** **10 / 10**

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
| — | (none failed) | | | |

**Per-step run record** *(Lucy's run, 2026-11-20/21):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Begin vs secondary link | Begin → /reflect; framing is a separate link | Begin went to /reflect; framing was a separate secondary link | **Pass** |
| 2 | Heading + opening lines | "Friends can hurt you too"; small things over time | Heading and opening lines as expected | **Pass** |
| 3 | Examples + small print | "some people" phrasing; "not about any one friend" | Examples phrased as "some people"; small-print disclaimer present | **Pass** |
| 4 | Reassurance | Questioning is reasonable, not betrayal | Reassurance present | **Pass** |
| 5 | No verdict / no push | Never says it's your friendship; no forced step | No verdict; no forced next step | **Pass** |
| 6 | Search for "abuse" | Word appears nowhere | "abuse"/"abusive" appeared nowhere | **Pass** |
| 7 | Buttons | Go to /reflect and home; not forced | Buttons went to /reflect and home | **Pass** |
| 8 | Reachable from /reflect | A quiet link back to the framing | Framing reachable again from /reflect | **Pass** |
| 9 | Quick Exit | Visible, one-tap, leaves instantly | Quick Exit visible and left the site instantly | **Pass** |
| 10 | Network (optional) | Static; nothing about you sent | Network showed only same-origin page/asset requests; nothing sent | **Pass** |

**Bug tickets:** none.
