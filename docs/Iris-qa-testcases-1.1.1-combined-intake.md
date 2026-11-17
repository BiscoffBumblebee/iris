# QA — Test Case #1: Combined intake (card 1.1.1)

> **Manual test case #1 of the two** required for Week 5. Written to the **official Tech Fleet
> "Test Case Scenario Template"** section order (Use Case → Test Case → Pre-Conditions → Steps →
> Expected Results → Actual Results). The three QA artifacts for this feature are:
> **Use Case** (the story, below), **BDD** (`features/intake/combined-intake.feature` — feeds the
> autotests), and this **Test Case** (the manual run). The template's results table is a
> *failure-only* table; since this run had no failures, that table is empty and we keep a fuller
> per-step record below it as our own evidence.

---

## Use Case Scenario Being Tested

A **Confused Friend** notes what a friend did and/or how it made them feel, and moves into the
recognition flow — without ever being asked to call it "abuse."

**Happy path**
1. Opens Iris and goes to the reflect screen.
2. Types what the friend did ("What happened?").
3. Types how it made them feel ("How did you feel?").
4. *(optional)* adds an extra private note.
5. Presses **Continue**.
6. The app saves the entry **on the device** as a linked pair.
7. The app shows patterns people sometimes notice; the user marks any that feel familiar.
8. The app shows a reflection in the user's own words.

**Non-happy paths:** only a feeling · only a behaviour · nothing entered · the word "abuse" must
never appear · quick-exits partway through · the pattern library won't load · saving to the device
fails.

## Test Case Scenario Being Tested

The intake flow above, for a **Confused Friend** — tested **with no account** and **with an
anonymous account** (the privacy rules must hold in both). The core thing under test: each field is
optional but at least one is required; friendship (not romantic) framing; the word "abuse" never
appears; the entry is saved **on the device only** and nothing the user types leaves the device.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/reflect**.
- A **made-up** situation to type (never a real person's details).
- Know where **Quick Exit** is (top-right on every screen).

## Steps to Complete the Whole Test Case Scenario

1. Enter both what happened and how you felt, then press **Continue**.
2. Enter a **feeling only** and press Continue.
3. Enter **what-happened only** and press Continue.
4. Enter **nothing** and try to continue.
5. Read the intake, patterns, and reflection screens.
6. Read the prompts and examples on each screen.
7. Finish a reflection, then check the entry is kept in the browser's on-device storage.
   *(no "past entries" screen in MVP#1 — checked in browser storage together)*
8. Look for **Quick Exit** on each screen.
9. Watch the network while finishing a reflection, to confirm nothing you typed is sent off the device.
10. *(optional)* Fire **Quick Exit** mid-entry.

## Expected Results of the Whole Test Case Scenario

1. Moves to the patterns step.
2. Continue works (feeling only is enough).
3. Continue works (behaviour only is enough).
4. Continue is disabled, with a gentle "add at least one" message.
5. The word "abuse" appears on none of the screens.
6. Friendship / social wording throughout; nothing romantic.
7. The entry is saved in on-device storage as a linked behaviour + feeling (+ chosen pattern) pair.
8. Quick Exit is visible and one-tap on every screen.
9. No entry content is sent over the network; only the pattern list is fetched.
10. Quick Exit leaves the site instantly, with nothing left on screen.

## Actual Results

**All 10 steps behaved as expected — 10 of 10 passed, 100%. No failures.**

**Failure Table** *(official template — lists only steps that failed; empty here because none did):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
| — | *(no failed steps)* | — | — | Clean run, 2026-11-14 |

**Per-step run record** *(our own fuller evidence, beyond the template):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Enter both, press Continue | Moves to patterns step | As expected | ✅ Pass |
| 2 | Feeling only | Continue works | As expected | ✅ Pass |
| 3 | What-happened only | Continue works | As expected | ✅ Pass |
| 4 | Nothing entered | Continue disabled + gentle prompt | As expected | ✅ Pass |
| 5 | Read all screens | "abuse" on none | As expected | ✅ Pass |
| 6 | Read prompts/examples | Friendship wording, nothing romantic | As expected | ✅ Pass |
| 7 | Finish reflection → storage | Entry saved on-device as a linked pair | Saved to `localStorage["iris.entries"]`; count 2 → 3 | ✅ Pass |
| 8 | Quick Exit on each screen | Visible + one-tap everywhere | As expected | ✅ Pass |
| 9 | Nothing leaves the device | No entry content over the network | Only a **GET** `/api/patterns`; no POST, no Supabase, sentinel phrase in **zero** requests | ✅ Pass |
| 10 | Quick Exit mid-entry | Leaves instantly, nothing left on screen | As expected | ✅ Pass |

**Device-local evidence (steps 7 & 9, 2026-11-14):** ran a made-up reflection on the live app with a
unique sentinel phrase. The entry appeared in `localStorage["iris.entries"]` as a linked
behaviour+feeling+pattern pair. The only network calls were the page HTML, static assets, and one
**GET** `/api/patterns` (the pattern library — a GET with no body). No POST, no Supabase request, and a
search of the network log for the sentinel phrase returned **zero** matches — so nothing typed left the
device (**ADR-0001** holds). *Evidence state: observed, in Claude's browser pane; re-runnable by
repeating the steps with devtools open.*

**Bug tickets:** none — no failures to raise.
