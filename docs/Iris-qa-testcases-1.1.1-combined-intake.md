# QA — 1.1.1 Combined intake (Use Case → BDD → Test Case)

> This shows the **three artifacts** the lecture lays out side by side, for the one feature, so you
> can see the whole chain and **run the Test Case yourself**. Use Case = the story (source). BDD =
> Given/When/Then (feeds the autotests). **Test Case = the manual run you do by hand and record.**
> This is **manual test case #1 of the two** you submit. (Same structure works as the template for
> case #2.)

---

## 1) USE CASE  *(the source — not a test itself)*

**Scenario:** A Confused Friend notes what a friend did and/or how it made them feel, and moves
into the recognition flow — without being asked to call it "abuse."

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

## 2) BDD SCENARIOS  *(Given/When/Then — feed the autotests; they describe, they don't record)*

Full set in `features/intake/combined-intake.feature`. Two examples:

```gherkin
Scenario: Entering both what happened and how I felt lets me continue
  Given I am on the intake screen
  When I enter what happened and how I felt
  And I choose to continue
  Then I am taken to the patterns step

Scenario: Entering nothing keeps me on the screen with a gentle prompt
  Given I am on the intake screen
  When I have entered neither what happened nor how I felt
  Then I cannot continue
  And I see a gentle message asking me to add at least one
```

## 3) TEST CASE  *(you run this by hand and record the results)*

**Scenario:** the intake flow above, for a **Confused Friend** — tested **with no account** and
**with an anonymous account** (the privacy rules must hold in both).

**Pre-conditions**
- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/reflect**.
- A **made-up** situation to type (never a real person's details).
- Know where **Quick Exit** is (top-right on every screen).

**Steps to follow:** work down the table, doing each check on the live app.

**Expected results (pass line):** each field optional but at least one required; friendship (not
romantic) wording; "abuse" nowhere; entry saved on your device; Quick Exit throughout; nothing you
type leaves the device.

**Results table — _you fill Actual + Pass/Fail_**

| # | Step / check | Input | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|---|
| 1 | Enter both, press Continue | behaviour + feeling | Moves to the patterns step | As expected | ✅ Pass |
| 2 | Enter **feeling only** | feeling only | Continue works | As expected | ✅ Pass |
| 3 | Enter **what-happened only** | behaviour only | Continue works | As expected | ✅ Pass |
| 4 | Enter **nothing** | both blank | Continue disabled + gentle "add at least one" | As expected | ✅ Pass |
| 5 | Read intake + patterns + reflection | — | "abuse" appears on none of them | As expected | ✅ Pass |
| 6 | Read prompts & examples | — | Friendship / social wording; nothing romantic | As expected | ✅ Pass |
| 7 | *(co-check with Claude)* Finish a reflection; entry persists on-device | — | The entry is saved in the browser's on-device storage (no "past entries" screen in MVP#1 — we check storage together) | Entry saved to `localStorage["iris.entries"]` as a linked pair (behaviour + feeling + chosen pattern). Count went 2 → 3. | ✅ Pass |
| 8 | Look for Quick Exit on each screen | — | Visible + one-tap on every screen | As expected | ✅ Pass |
| 9 | *(co-check with Claude)* nothing leaves the device | — | No entry content sent over the network; only the pattern list is fetched | Only network calls were the page, static assets, and one **GET** `/api/patterns`. **No POST, no Supabase call, and zero requests containing the typed sentinel phrase.** Entry content never left the device. | ✅ Pass |
| 10 | *(optional)* Fire Quick Exit mid-entry | — | Leaves the site instantly, nothing left on screen | As expected | ✅ Pass |

**Pass %: 10 of 10 = 100%** (all rows run, including the optional row 10). **Each failure → a bug
ticket** (steps to reproduce, expected, actual). No failures, so no bug tickets for 1.1.1.

> Rows 5, 6, 8 and 10 you run on your own; rows 7 and 9 need the browser's storage/network tools, so
> we did those together (run 2026-11-14, live app, made-up "sentinel" scenario).

**Evidence (rows 7 & 9, 2026-11-14):** ran a made-up reflection on https://iris-five-ecru.vercel.app
with a unique sentinel phrase. The entry appeared in `localStorage["iris.entries"]` as a linked
behaviour+feeling+pattern pair. The only network calls were the page HTML, static assets, and one
**GET** `/api/patterns` (the pattern library — a GET with no body). No POST, no Supabase request, and a
search of the network log for the sentinel phrase returned **zero** matches — so nothing typed left the
device (ADR-0001 holds). *Evidence state: observed, in Claude's browser pane; re-runnable by repeating
the steps with devtools open.*
