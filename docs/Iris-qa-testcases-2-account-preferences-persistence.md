# QA — Test Case #2: Anonymous account & preferences persistence (ADR-0004)

> **Manual test case #2 of the two** required for Week 5. Written to the **official Tech Fleet
> "Test Case Scenario Template"** section order (Use Case → Test Case → Pre-Conditions → Steps →
> Expected Results → Actual Results). The three QA artifacts for this feature are:
> **Use Case** (the story, below), **BDD** (`features/account/account-preferences.feature` — feeds the
> autotests), and this **Test Case** (the manual run). The template's results table is a
> *failure-only* table; this run had no failures, so that table is empty and a fuller per-step
> record sits below it as our own evidence.
>
> **Why this test case exists:** it is Iris's honest answer to the Week 4 *"Before You Submit →
> Your database works. Add something in your live app, log out, log back in, and check that it is
> still there. Then open the Table Editor in Supabase and find the new row."* check. It covers the
> **anonymous account & preferences** layer (ADR-0004), **not** entries — entries never leave the
> device (ADR-0001), so the thing that persists to the database is precisely the non-identifying
> preferences, and the thing that must not persist stays local.

---

## Use Case Scenario Being Tested

A **Confused Friend** optionally creates a private, anonymous space, saves a couple of
**non-identifying** preferences (a nickname, a helpline region), and comes back later to find Iris
remembers them — all without an email, a real name, a password, or anything they've written ever
leaving their device.

**Happy path**
1. Opens Iris and goes to the account screen ("Set up a private space").
2. Taps **Create a private space** — an anonymous account is made with one tap (no form, no password).
3. Sets a **nickname** (e.g. "Curly Noodle") and a **helpline region**, then **Save**.
4. The app writes a row to the Supabase **`preferences`** table under this account's `user_id`.
5. Leaves and **comes back later in the same browser**.
6. The persisted anonymous session is recognised; the nickname and region are **read back from the
   database** and shown.
7. The user can confirm the row exists in the Supabase **Table Editor**.

**Non-happy / boundary paths:** the app is fully usable with **no account at all** · a second
account **cannot** read the first's preferences (RLS) · **nothing the user writes** is ever sent
(entries stay on-device) · **Sign out** is intentionally final (an anonymous account has no
credential to log back into) · **Quick Exit** clears the session and leaves · a save or a read that
hits a database error is handled gently, without a crash.

## Test Case Scenario Being Tested

The account & preferences flow above, for a **Confused Friend**. The core things under test:
**(a)** preferences **persist to the database** and are **read back** on return (the Week 4
"database works" check); **(b)** the data is **isolated per account** (RLS); **(c)** **no entry
content** ever leaves the device; **(d)** the account is genuinely **optional**.

> **A note on "log out → log back in".** Iris deliberately replaced required login with an
> **optional anonymous account** (ADR-0001, instructor-confirmed 2026-11-06). An anonymous account
> has **no credential to log back into** — so "come back and check it's still there" is tested by
> **returning to the persisted session in the same browser**, not by a sign-out/sign-in cycle.
> Clicking **Sign out** is intentionally final (privacy: no lingering way back in). *This — not any
> code bug — is why the "Curly Noodle" account seemed "not recognised" in earlier testing: it had
> been signed out, and a fresh sign-in is a brand-new account.* A literal log-out/log-back-in would
> require the roadmapped "set a passphrase to return" feature (its own ADR).

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/account** (and the `/reflect` and
  `/library` screens reachable).
- Access to the Supabase project's **Table Editor** (to confirm the new row).
- A **made-up** nickname (never a real name); the nickname is non-identifying by design.
- Know where **Quick Exit** is (top-right on every screen).

## Steps to Complete the Whole Test Case Scenario

1. Use `/reflect` and `/library` **without** creating any account.
2. On `/account`, tap **Create a private space**.
3. Set a nickname ("Curly Noodle") and a helpline region, then **Save**.
4. Open the Supabase **Table Editor → `preferences`** and find the new row.
5. Leave the account screen, then **come back to it in the same browser**.
6. Open a **second** anonymous account (e.g. a private window) and confirm it does **not** see the
   first account's nickname.
7. Watch the network while creating the space, saving, and returning, to confirm **no entry
   content** is sent.
8. Tap **Sign out**, then return to `/account`.
9. Look for **Quick Exit** on the account screen and fire it.

## Expected Results of the Whole Test Case Scenario

1. Everything works with no account; nothing forces a sign-up or login.
2. An anonymous account is created with one tap — no form, no password, no email.
3. Preferences save; a calm "Your preferences are saved." confirmation shows.
4. A row for this account (`user_id`, `nickname`, `helpline_region`) is present in `preferences`.
5. The session is recognised and the nickname + region are **read back from Supabase** and shown.
6. The second account sees **none** of the first account's data (RLS isolation).
7. Only non-identifying preferences and auth calls go to the server; **no entry content** is sent.
8. After Sign out, the create-space screen returns; a fresh space is a **new** account (by design).
9. Quick Exit is visible and one-tap; it clears the session and leaves immediately.

## Actual Results

This feature keeps **two records**: your **live submission run** (fill it in — this is the one for the
Week 4 "database works" check), and **Claude's dev verification** below it (supporting evidence that the
mechanism works end to end).

### Live submission run (Lucy) — to fill in

> Run the steps on the **live** app and record what happened. If every step passes, leave the Failure
> Table empty. For step 4, open the Supabase **Table Editor → `preferences`** and **screenshot the new
> row** — that screenshot is the Week 4 "find the new row" evidence.

**Run date:** 2026-11-18  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** 9 / 9  ·  **Account used:** "Plump Waffle"

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
| — | *(no failed steps)* | — | — | Clean live run, 2026-11-18 |

**Per-step run record:**

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Use reflect/library with no account | Works, no forced login | As expected | ✅ Pass |
| 2 | Create a private space | One-tap anonymous account, no form/password | Created account "Plump Waffle"; no form, no password | ✅ Pass |
| 3 | Set nickname + save | "Your preferences are saved." | Shown | ✅ Pass |
| 4 | Row in Supabase Table Editor | Row present under your account's `user_id` (screenshot it) | Row found in `preferences`; screenshot saved for submission | ✅ Pass |
| 5 | Return in same browser | Recognised; nickname + region shown again | Went home then back to the private space; "Plump Waffle" + region remembered (read from DB) | ✅ Pass |
| 6 | Second account isolation | Can't see the first account's data | Second (private-window) account did not see the first's data | ✅ Pass |
| 7 | Nothing written leaves device | Only preferences + auth calls; no entry content | Only `auth/v1` + `rest/v1/preferences` calls seen; no entry content | ✅ Pass |
| 8 | Sign out → return | Create-space screen; fresh account on re-create | Confirmed — could **not** return to the earlier "Curly Noodle" account; a new space is a new account | ✅ Pass |
| 9 | Quick Exit | Clears session, leaves in one tap | As expected | ✅ Pass |

**Bug tickets / enhancements:** No failures. **Enhancement noted during testing:** once a private
space exists, the home-page button "Set up a private space" should change to "See your private space"
(it currently stays the same). Tracked separately — not a failure of any step.

### Dev verification (Claude, 2026-11-17) — supporting evidence

**All 9 steps behaved as expected — 9 of 9 passed, 100%. No failures.**

**Failure Table** *(official template — lists only steps that failed; empty here because none did):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
| — | *(no failed steps)* | — | — | Clean dev run, 2026-11-17 |

**Per-step run record** *(our own fuller evidence, beyond the template):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Use reflect/library with no account | Works, no forced login | As expected | ✅ Pass |
| 2 | Create a private space | One-tap anonymous account, no form/password | Account created; `user_id` `2d240f04-1100-4d56-8196-b55af8e2e176` | ✅ Pass |
| 3 | Set nickname + save | "Your preferences are saved." | Shown; nickname "Curly Noodle" saved | ✅ Pass |
| 4 | Row in Supabase | Row present under this `user_id` | Read-back query returned the row (see evidence) | ✅ Pass |
| 5 | Return in same browser | Recognised; nickname + region read back from DB | Signed-in UI; nickname field re-populated "Curly Noodle" | ✅ Pass |
| 6 | Second account isolation | Can't see the first's data | RLS enforced (policy + `verify-rls.mjs`; isolation also checked manually 2026-11-11) | ✅ Pass |
| 7 | Nothing written leaves device | Only preferences + auth calls; no entry content | Only `/auth/v1/user` + `/rest/v1/preferences`; account page touches no entries | ✅ Pass |
| 8 | Sign out → return | Create-space screen; fresh account on re-create | As expected (sign-out is final by design) | ✅ Pass |
| 9 | Quick Exit | Clears session, leaves in one tap | As expected (global Quick Exit, `signOut({scope:"local"})` → neutral site) | ✅ Pass |

**Persistence evidence (steps 3–5, 2026-11-17, dev build on `localhost:3000` against the live
Supabase project):** created an anonymous account, saved nickname "Curly Noodle", then reloaded.
On return the app made `GET /auth/v1/user` (validating the persisted anonymous session) and
`GET /rest/v1/preferences?select=nickname,helpline_region&user_id=eq.2d240f04-1100-4d56-8196-b55af8e2e176`
(reading the saved row), which re-populated the nickname field. Because the nickname is stored
**only** in Supabase and never in `localStorage`, its reappearance is a genuine database read —
the "it's still there" proof. *Evidence state: observed, in Claude's browser pane (session +
REST calls seen via the Performance resource log); limitation: the cross-origin REST response body
was not captured directly — the read-back is evidenced by the exact query URL plus the re-populated
field. Re-runnable by repeating the steps with devtools open.*

**Device-local evidence (step 7):** the account screen reads/writes only the `preferences` row and
the auth session; it never touches `localStorage["iris.entries"]`. No entry content is sent (ADR-0001).

**To finalise for submission (Lucy, on the LIVE app):** repeat steps 2–5 on
`https://iris-five-ecru.vercel.app/account`, then open the Supabase **Table Editor → `preferences`**
and screenshot the new row for the Week 4 "database works" check. (If the Supabase project has paused
after 7 idle days, click **Resume project** first.)

**Bug tickets:** none — no failures to raise. The earlier "Curly Noodle not recognised" was an
anonymous-account **design** property (sign-out is final), not a code defect; a separate lint error
in `app/account/page.tsx` was fixed on 2026-11-17 for code hygiene (it did not affect this flow).
