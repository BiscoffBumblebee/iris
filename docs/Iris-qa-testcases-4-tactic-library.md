# QA — Test Case #4: Tactic library browse screen (card 2.1.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/library/library.feature` — already written during the E2 build; feeds the autotests), and
> this **Test Case** (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself on the live app. (Expected Results are filled; you record what actually happened.)

---

## Use Case Scenario Being Tested

A **Confused Friend** opens a calm **library** and reads the full set of friendship patterns at their
own pace — a reference to recognise what they're experiencing, with **no test, no score, and no verdict
about their friend.**

**Happy path**
1. From home, chooses **Explore the patterns**.
2. Sees every pattern — the three gentle starters **and** the five browse-only tactics.
3. For each, reads the name, the framework it's grounded in, what it is, a few things people notice, and
   a reflection to sit with.
4. Reads at their own pace; nothing asks them to decide, score, or judge anyone.
5. Chooses, without pressure, to **Think something through** (→ `/reflect`) or go back home.

**Non-happy / boundary paths:** the word "abuse" must **never** appear · the heavier tactics are
**browse-only** — they must **not** show as checkboxes in the in-flow `/reflect` step · the page stores
and sends **nothing** (only the public pattern reference is fetched) · a helpline signpost is present ·
**Quick Exit** is present · if the patterns can't load, the page fails gently.

## Test Case Scenario Being Tested

The `/library` browse screen for a **Confused Friend**. The core things under test: **all** patterns are
readable as calm reference; the library is **non-interactive and verdict-free** (no checkboxes, no
score); the word "abuse" never appears; the **scope rule** holds (the heavier tactics stay out of the
in-flow `/reflect` step); and nothing about the user is stored or sent.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/**.
- The two E2 migrations applied to the live Supabase project (so all 8 patterns show). *If the project
  paused after 7 idle days, click **Resume project** in Supabase first.*
- No account needed (patterns are public reference content).
- Know where **Quick Exit** is (top-right on every screen).

## Steps to Complete the Whole Test Case Scenario

1. On the home screen, use the **Explore the patterns** link.
2. Count the patterns and read their names.
3. For a few patterns, check each shows: name, framework (+ element), a short "what it is", a "few things
   people notice" list, and a "to sit with" reflection.
4. Look for any checkbox, score, rating, or anything that asks you to decide or judge your friend.
5. Read every pattern's text, looking for the word **"abuse"** or **"abusive"**.
6. Check a helpline / "if you'd like to talk to someone" signpost is present.
7. Start the reflect flow (**Begin** or **Think something through**), reach the "does this feel familiar"
   step, and note **which** patterns appear there.
8. Use the library's **Think something through** and **← Back home** buttons.
9. Look for **Quick Exit** on the library screen and fire it.
10. *(optional)* Open browser devtools → Network, reload `/library`, and confirm only the public pattern
    reference is fetched — nothing about you is sent.

## Expected Results of the Whole Test Case Scenario

1. **Explore the patterns** opens `/library`.
2. **All 8** patterns show — the 3 gentle starters **and** the 5 browse-only tactics.
3. Each pattern shows its name, framework (+ element), summary, "a few things people notice", and a "to
   sit with" reflection.
4. There are **no** checkboxes, scores, or ratings; nothing asks you to decide or judge your friend.
5. The word "abuse"/"abusive" appears **nowhere**.
6. A calm helpline signpost is present.
7. The in-flow `/reflect` "feels familiar" step shows **only the 3 gentle starters**, not the heavier
   browse-only tactics.
8. The buttons go to `/reflect` and home; neither is forced.
9. Quick Exit is visible and one-tap; it leaves the site instantly.
10. Only the public pattern list is fetched; nothing about you is sent.

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> If every step passes, leave the Failure Table empty. Record any failure in both tables and raise a
> bug ticket.

**Run date:** _______  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** ___ / 10

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
|  |  |  |  |  |

**Per-step run record** *(your own fuller evidence):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Explore the patterns link | Opens /library |  |  |
| 2 | Count patterns | All 8 show (3 starters + 5 tactics) |  |  |
| 3 | Card contents | Name, framework+element, summary, notices, reflection |  |  |
| 4 | No verdict | No checkbox/score/rating; nothing to judge |  |  |
| 5 | Search for "abuse" | Word appears nowhere |  |  |
| 6 | Helpline signpost | Present and calm |  |  |
| 7 | Reflect scope | /reflect step shows only the 3 gentle starters |  |  |
| 8 | Buttons | Go to /reflect and home; not forced |  |  |
| 9 | Quick Exit | Visible, one-tap, leaves instantly |  |  |
| 10 | Network (optional) | Only pattern list fetched; nothing about you sent |  |  |

**Bug tickets:** _(list any raised, or "none")_
