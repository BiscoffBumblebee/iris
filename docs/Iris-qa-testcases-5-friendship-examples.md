# QA — Test Case #5: Friendship examples & subtle-behaviour matching (card 2.2.1)

> **Manual test case.** Written to the **official Tech Fleet "Test Case Scenario Template"** section
> order (Use Case → Test Case → Pre-Conditions → Steps → Expected Results → Actual Results). The three
> QA artifacts for this feature are: **Use Case** (the story, below), **BDD**
> (`features/patterns/friendship-examples.feature` — feeds the autotests), and this **Test Case**
> (the manual run).
>
> **Run by Lucy.** The Actual Results section is left **blank on purpose** — fill it in as you run each
> step yourself on the live app. (Expected Results are filled; you record what actually happened.)
>
> **How this differs from Test Case #4 (the library, 2.1.1):** #4 tests the library *browse screen*
> (all patterns show, browse-only, verdict-free). This one tests the **content quality of the
> examples** — the "a few things people notice" lists: that they're concrete, set in friendships and
> social life, include subtle "normal-seeming" cases, sit under their named tactic, and never read as
> romantic or as a verdict.

---

## Use Case Scenario Being Tested

A **Confused Friend** finds a pattern's definition still feels abstract, reads its **examples**, and
recognises her own "normal-seeming" experience — because the examples are set in **friendships, group
chats and social life**, and include the **small, easy-to-miss** behaviours, not just dramatic ones.

**Happy path**
1. Opens a pattern (in `/library`, or the familiar-patterns step of `/reflect`).
2. Reads its "a few things people notice" examples.
3. Recognises a group-chat / housemate / plans example as close to her own situation.
4. Sees which **named tactic** that example belongs to (the example sits under the pattern's name).

**Non-happy / boundary paths:** none of the examples fit (she can keep browsing other patterns;
nothing forces a match or declares a verdict) · an example feels **too extreme** (milder,
subtle examples are present too) · the word "abuse" must **never** appear · **no** example uses a
romantic-couple framing.

## Test Case Scenario Being Tested

The **examples** carried by each pattern, for a **Confused Friend**. The core things under test: every
pattern has **2–3 concrete** examples; they are set in **friendships / group chats / social life**
(never romantic); they include **subtle, "normal-seeming"** behaviour (not just extreme cases); each
example sits **under its named tactic** (so you can get from an example to the name); and no example
uses the word "abuse" or reads as a verdict about the friend.

## Pre-Conditions of the Whole Test Case Scenario

- A device with a web browser.
- The live app open at **https://iris-five-ecru.vercel.app/library** (and `/reflect` reachable).
- The two E2 migrations applied to the live Supabase project (so all 8 patterns and their examples
  show). *If the project paused after 7 idle days, click **Resume project** in Supabase first.*
- No account needed (patterns are public reference content).

## Steps to Complete the Whole Test Case Scenario

1. Open `/library` and, for **each** pattern, count the examples in its "a few things people notice"
   list.
2. Read the examples across all patterns and note **where** each is set (friendship, group chat, plans,
   housemates, socials…).
3. Look for any example that reads as a **romantic couple** situation.
4. For each pattern, judge whether at least some examples are **subtle / "normal-seeming"** (small,
   easy-to-miss) rather than only extreme.
5. For a few examples, check you can tell **which named tactic** it belongs to (it sits under the
   pattern's name + framework).
6. Read every example, looking for the word **"abuse"** or any line that tells you your **own** friend
   is abusive / gives a verdict.
7. Pick one pattern and confirm its examples also show in the `/reflect` familiar-patterns step (for the
   three gentle starters).
8. Imagine **none** of a pattern's examples fit you — check you can keep browsing and nothing forces a
   match or declares a verdict.

## Expected Results of the Whole Test Case Scenario

1. Every pattern shows **2–3** concrete examples.
2. Examples are set in **friendships / group chats / social life**.
3. **No** example uses a romantic-couple framing.
4. Each pattern includes **subtle, "normal-seeming"** examples, not only extreme ones.
5. Each example sits under its **named tactic** (name + framework), so the example→tactic link is clear.
6. The word "abuse" appears **nowhere**; no example gives a verdict about your friend.
7. The three starter patterns' examples also appear in the `/reflect` familiar-patterns step.
8. When nothing fits, you can keep browsing; nothing forces a match or declares a verdict.

## Actual Results

> **Fill this in as you run it.** For each step, note what actually happened and mark Pass/Fail.
> If every step passes, leave the Failure Table empty. Record any failure in both tables and raise a
> bug ticket.

**Run date:** _______  ·  **Where:** live app (https://iris-five-ecru.vercel.app)  ·  **Result:** ___ / 8

**Failure Table** *(official template — list only steps that FAILED):*

| Step | What did you do? | What should happen? | What actually did happen? | Notes |
|------|------------------|---------------------|---------------------------|-------|
|  |  |  |  |  |

**Per-step run record** *(your own fuller evidence):*

| # | Step / check | Expected | Actual | Pass/Fail |
|---|---|---|---|---|
| 1 | Count examples per pattern | 2–3 concrete examples each |  |  |
| 2 | Where examples are set | Friendships / group chats / social life |  |  |
| 3 | No romantic framing | No couple-style example |  |  |
| 4 | Subtle vs extreme | Subtle "normal-seeming" cases present, not only extreme |  |  |
| 5 | Example → named tactic | Each sits under its pattern's name + framework |  |  |
| 6 | Search for "abuse" / verdict | Word nowhere; no "your friend is…" verdict |  |  |
| 7 | Also in /reflect | Starter patterns' examples show in the reflect step |  |  |
| 8 | None-fit path | Can keep browsing; no forced match or verdict |  |  |

**Bug tickets:** _(list any raised, or "none")_
