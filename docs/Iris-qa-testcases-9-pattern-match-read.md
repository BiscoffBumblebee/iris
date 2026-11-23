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

> **Fill this in as you run it (Lucy).** For each step, note what actually happened and mark
> Pass/Fail. If every step passes, leave the Failure Table empty. Record any failure in both tables
> and raise a bug ticket.

**Run date:** _______ · **Where:** live app (https://iris-five-ecru.vercel.app) · **Result:** ___ / 9

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Per-step run record:**

| # | Step / check | Expected | Actual | Pass/Fail |
| --- | --- | --- | --- | --- |
| 1 | Mark patterns → reach summary | Summary lists marked patterns |  |  |
| 2 | "Read more" link present | A library link on each recognised pattern |  |  |
| 3 | Link opens the right entry | Library opens at that pattern, scrolled into view |  |  |
| 4 | A different link | Lands on that other pattern's entry |  |  |
| 5 | Direct deep link | `/library#<slug>` scrolls to + highlights that entry |  |  |
| 6 | Nothing-marked summary | No links; "that's okay" message shows |  |  |
| 7 | Not automated | Nothing pre-ticked; only what you mark appears |  |  |
| 8 | No verdict | No verdict/label/score about your friend |  |  |
| 9 | Device-local | No entry content sent when following a link |  |  |

**Bug tickets:** *(list any raised, or "none")*
