# QA — Test Case #9: Pattern-match read — library links (card 1.1.2, MVP #1 reduced scope)

> **Manual test case for card 1.1.2.** Written to the official Tech Fleet "Test Case Scenario
> Template" order. The three QA artifacts for this feature are: **Use Case** (below), **BDD**
> (`features/reflect/pattern-match-read.feature`), and this **Test Case** (the manual run).
>
> **Scope.** The "read" is the **manual** resonance (ADR-0007) — the user marks what feels familiar;
> there is **no automated classifier** (deferred to **T13**). Acceptance #1–#3 (names the marked
> patterns tied to the user's words; "may be a pattern," never a verdict; honest "nothing matched")
> are already satisfied by the reflection summary (card 1.3.1). This card adds the one piece that was
> blocked on E2 and is now built: **each recognised pattern links to its full `/library` entry**
> (ADR-0010). So 1.1.2 is tested at **reduced scope** and leaves **Blocked → Testing**.

---

## Use Case Scenario Being Tested

A **Confused Friend** has gone through `/reflect`, marked one or more patterns as familiar, and
reached the reflection summary. Each recognised pattern offers a quiet **"read more in the library"**
link; following it opens that pattern's **own** entry in `/library`, scrolled into view so they can
see where they landed. Nothing is auto-selected for them, and nothing they wrote is sent anywhere.

**Happy path:** marks guilt-tripping → summary shows it → taps "read more" → lands on the guilt entry
in the library.
**Non-happy / boundary:** marked nothing (no links, honest message); visits a library link address
directly (still lands on the entry); disagrees with a pattern (nothing is asserted as fact).

## Test Case Scenario Being Tested

The **library links** from the reflection summary, for a **Confused Friend**. Core things under test:
**(a)** each recognised pattern has a working link to **its own** library entry; **(b)** arriving at
`/library#<slug>` brings that entry into view and briefly highlights it; **(c)** the read stays a
**manual** one — nothing is auto-ticked; **(d)** no verdict/score; **(e)** it is **device-local**
(following a link sends nothing you wrote).

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/reflect** (and `/library` reachable).
- The E2 migrations applied to the live Supabase project (so patterns + their library entries show).
  *If the project paused after 7 idle days, click **Resume project** in Supabase first.*
- A **made-up** situation to type. No account needed. Know where **Quick Exit** is.

## Steps to Complete the Whole Test Case Scenario

1. Go through `/reflect`, enter a made-up situation, and **mark one or more** patterns as familiar;
   reach your reflection (the summary).
2. On each recognised pattern, look for a **"Read more about this in the library"** link.
3. Follow one pattern's link. Check the **library opens at that same pattern's entry**, scrolled into
   view (and briefly highlighted).
4. Go back and follow a **different** pattern's link; confirm it lands on **that** pattern's entry,
   not the same one.
5. In a new tab, open a pattern's address **directly** — `https://iris-five-ecru.vercel.app/library#walking-on-eggshells`
   — and confirm the page loads and scrolls to that entry.
6. Start a **fresh** reflection and mark **no** patterns. Confirm the summary shows **no** pattern
   links and still shows the "nothing marked is okay" message.
7. Back in the patterns step, confirm **nothing is pre-ticked** — the app doesn't choose patterns for
   you; only what you mark appears in your summary.
8. Read the recognised patterns and links for any **verdict** about your friend or any score — there
   should be none.
9. *(Optional, devtools)* With the Network tab open, follow a library link and confirm **no request
   carries your entry content** (only page/assets + a `GET /api/patterns`).

## Expected Results of the Whole Test Case Scenario

1. You reach a summary listing the patterns you marked.
2. Each recognised pattern shows a "Read more about this in the library" link.
3. The link opens that pattern's **own** library entry, scrolled into view (briefly highlighted).
4. A different pattern's link lands on **that** pattern's entry.
5. Opening `/library#<slug>` directly scrolls to and highlights that entry.
6. With nothing marked: **no** pattern links, and the honest "that's completely okay" message shows.
7. **Nothing** is pre-ticked; only patterns you mark appear.
8. **No** verdict, label, or score about your friend anywhere.
9. No entry content is sent off the device.

## Actual Results

**Run date:** 2026-11-24 · **Where:** live app (https://iris-five-ecru.vercel.app) · **Result:** 7 / 9 (run by Lucy)

> Steps 3 and 5 failed — both deep-link *scroll* bugs (BUG-1, BUG-2 below). The core acceptance (each
> recognised pattern links to its entry; the normal same-tab click opens it) **passed**. Fix committed
> to `app/library/page.tsx` on 2026-11-24; **re-run steps 3 & 5 after the next deploy**, then move
> 1.1.2 → Done at 9/9.

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
| --- | --- | --- | --- | --- |
| 3 | Opened a pattern's "read more" link in a **new tab** | Library opens scrolled to that pattern's entry | Library opened but did not scroll to the entry | New/background tab; same-tab click works → BUG-1 |
| 5 | **Edited the address bar** to `/library#<slug>` on the open library page | Page scrolls to + highlights that entry | No scroll; only same-tab click-through (3 starter patterns) scrolls | Hash change without reload → BUG-2 |

**Per-step run record:**

| # | Step / check | Expected | Actual | Pass/Fail |
| --- | --- | --- | --- | --- |
| 1 | Mark patterns → reach summary | Summary lists marked patterns | Summary listed the marked patterns | ✅ Pass |
| 2 | "Read more" link present | A library link on each recognised pattern | Link present on each | ✅ Pass |
| 3 | Link opens the right entry | Library opens at that pattern, scrolled into view | New tab: library opened but didn't scroll to the entry | 🚫 Fail (BUG-1) |
| 4 | A different link | Lands on that other pattern's entry | Correct entry via same-tab click | ✅ Pass |
| 5 | Direct deep link | `/library#<slug>` scrolls to + highlights that entry | Address-bar edit didn't scroll; only same-tab click-through (3 starters) worked | 🚫 Fail (BUG-2) |
| 6 | Nothing-marked summary | No links; "that's okay" message shows | No links; message shown | ✅ Pass |
| 7 | Not automated | Nothing pre-ticked; only what you mark appears | Nothing pre-ticked | ✅ Pass |
| 8 | No verdict | No verdict/label/score about your friend | None | ✅ Pass |
| 9 | Device-local | No entry content sent when following a link | Only page/assets + GET /api/patterns | ✅ Pass |

**Bug tickets:**

**BUG-1 — Library deep link doesn't scroll when opened in a new/background tab.**
*Steps to reproduce:* on the reflection summary, right-click a "read more about this in the library"
link → Open in new tab. *Expected:* the library opens scrolled to that pattern's entry. *Actual:* the
library opens at the top; no scroll. *Cause:* `scrollIntoView` is a no-op in a backgrounded tab and
nothing re-ran it on focus. *Severity:* Low (same-tab click works; deep-link robustness only).
*Fix (2026-11-24):* re-run the scroll on `visibilitychange` when the tab becomes visible
(`app/library/page.tsx`). *Status:* fixed in code; awaiting deploy + re-test.

**BUG-2 — Editing the `/library#slug` hash on an already-open library page doesn't scroll.**
*Steps to reproduce:* open `/library`, then change the `#slug` in the address bar and press Enter.
*Expected:* the page scrolls to and highlights that entry. *Actual:* nothing happens (no reload, no
scroll). *Cause:* no `hashchange` listener; the scroll only ran on first load. *Severity:* Low.
*Fix (2026-11-24):* add a `hashchange` listener that re-scrolls (`app/library/page.tsx`). *Status:*
fixed in code; awaiting deploy + re-test.

---

## Re-test (confirmation, post-fix) — run after the fix deploys

> **Why a separate, smaller table:** the 7/9 run above is the permanent record and stays as-is.
> This is a **confirmation re-test** — re-run only the two failed steps plus a quick sanity check of
> the step the fix is nearest to, against the **fixed, deployed** build. Automated regression cover
> for both bugs now lives in `features/reflect/pattern-match-read.feature`
> (`@usecase:match-deep-link-new-tab`, `@usecase:match-deep-link-hash-change`).
>
> **Pre-condition:** PR for `fix/library-deep-link-scroll` merged and live on
> https://iris-five-ecru.vercel.app (headers deploy ~1–2 min after merge).

**Re-test date:** _______ · **Build/commit:** _______ · **Result:** ___ / 4

| # | Re-test step | Expected | Actual | Pass/Fail |
| --- | --- | --- | --- | --- |
| 2′ | Sanity: "read more" link still present on each recognised pattern (fix didn't break rendering) | A library link on each recognised pattern | | |
| 3′ | **BUG-1** — open a "read more" link in a **new tab**, then switch to that tab | On becoming visible, the library scrolls to + highlights that pattern's entry | | |
| 5′ | **BUG-2** — on an open `/library`, **edit the address-bar `#slug`** to a different pattern and press Enter | Page scrolls to + highlights that entry, with **no reload** | | |
| R | Regression: same-tab click still works, and tabbing away + back does **not** re-scroll after you've scrolled off yourself | Same-tab click lands on the entry; no annoying re-scroll on refocus | | |

**On pass:** mark **BUG-1** and **BUG-2** *Verified fixed (date + commit)*, set TC#9 to **9/9**, and move
card **1.1.2 → Done**. **On fail:** reopen the relevant bug ticket with the new Actual result.
