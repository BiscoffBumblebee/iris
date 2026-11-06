# Iris — Backlog cards (for a Notion Kanban board)

A directly-mappable skeleton for the MVP #1 (Confused Friend) backlog. Each **row = one card**; each **column = one card property**. Build the board, create a card per row, set its properties from the columns, then paste the card **body** from the matching task in the User Requirements doc.

**22 cards total — 15 full, 7 light.**

---

## How to map it onto the board

| This file's column | Notion property to create | Type |
| --- | --- | --- |
| Status | Status (or the board's lane field) | Select — To Do · Up Next · Requirements · Ready for Work · In Progress · Evaluation · Done |
| Epic | Epic | Select (E1–E5) |
| Feature | Feature | Select / Text |
| Priority | Priority | Select (Must · Should) |
| Detail | Detail | Select (Full · Light) |
| Value / Problem | Value | Multi-select (P1–P5, Barrier, Safety) |
| Card title | Name (the card title) | Title |

All cards start in **To Do** — re-sort into lanes as you like (the MVP "Must" cards are the natural first pull into *Up Next*).

**Card body:** open the User Requirements doc, find the matching Task ID, and paste its content into the card's page. *Full* = the whole anatomy (user story · background · problem · task goals · expected deliverables · scope/definition of done · acceptance · BDD · use-case scenarios). *Light* = user story · problem · acceptance.

---

## Card list

| Task ID | Card title | Status | Epic | Feature | Priority | Detail | Value |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1.1 | Combined intake: what happened + how it felt | To Do | E1 — Clarity | 1.1 Recognise through feelings or behaviour | Must | Full | P1, P2 |
| 1.1.2 | Pattern-match read | To Do | E1 — Clarity | 1.1 Recognise through feelings or behaviour | Must | Full | P1, P3 |
| 1.2.1 | "Friends can be abusive" framing | To Do | E1 — Clarity | 1.2 Understand that a friend can be abusive | Must | Full | P1, P4 |
| 1.3.1 | Recognition summary & reframe | To Do | E1 — Clarity | 1.3 A read they can trust and act on | Must | Full | P1, P3 |
| 2.1.1 | The tactic library content | To Do | E2 — Naming | 2.1 A friendship-specific naming library | Must | Full | P2 |
| 2.2.1 | Friendship examples & subtle-behaviour matching | To Do | E2 — Naming | 2.2 Examples set in their world | Must | Full | P2, P1 |
| 2.3.1 | "This is real and recognised" assurance | To Do | E2 — Naming | 2.3 Patterns that are real, and shareable | Should | Light | P2 |
| 2.3.2 | Words to explain it to someone they trust | To Do | E2 — Naming | 2.3 Patterns that are real, and shareable | Should | Light | P2 |
| 3.1.1 | Quick incident capture (device-local) | To Do | E3 — Over time | 3.1 Capture incidents privately | Should | Full | P3 |
| 3.2.1 | Accumulation / timeline view | To Do | E3 — Over time | 3.2 See one connected pattern | Should | Full | P3 |
| 3.2.2 | Tag an incident to a named tactic | To Do | E3 — Over time | 3.2 See one connected pattern | Should | Light | P3 |
| 3.3.1 | Durable, evidence-grade record | To Do | E3 — Over time | 3.3 Memory that holds up | Should | Light | P3 |
| 4.1.1 | Private, outside-the-group reflection space | To Do | E4 — Explore & decide | 4.1 A private place to think | Must | Full | P4 |
| 4.2.1 | "Questioning isn't betrayal" framing | To Do | E4 — Explore & decide | 4.2 Questioning without guilt | Must | Full | P4 |
| 4.3.1 | Realistic-paths view: repair / step back / end | To Do | E4 — Explore & decide | 4.3 See the realistic paths | Must | Full | P5 |
| 4.3.2 | Decide and act at your own pace | To Do | E4 — Explore & decide | 4.3 See the realistic paths | Should | Light | P5 |
| 4.4.1 | Identify who's safe to confide in | To Do | E4 — Explore & decide | 4.4 Protect their wider world | Must | Full | P4 |
| 4.4.2 | Protect your place in the wider group | To Do | E4 — Explore & decide | 4.4 Protect their wider world | Should | Light | P5 |
| 5.1.1 | Signposting without diagnosis | To Do | E5 — Act with support | 5.1 Signpost, not diagnose | Must | Full | Barrier |
| 5.1.2 | Honest "not covered" messaging | To Do | E5 — Act with support | 5.1 Signpost, not diagnose | Should | Light | Barrier |
| 5.2.1 | Routes to belonging outside the group | To Do | E5 — Act with support | 5.2 Belonging beyond the group | Must | Full | P5 |
| 5.3.1 | Crisis & safety resources | To Do | E5 — Act with support | 5.3 Help when it's urgent | Must | Full | P5, Safety |

---

## Card body template (what to paste into each card page)

For a **full** card:

```
User story: As a Confused Friend, ... I want ... so that ...
Background: ...
Problem statement: [P#] <root cause>, leading to <the problem>.
Task goals: ...
Expected deliverables: ...
Scope / definition of done: ... (Out of scope: ...)
Acceptance:
- ...
- ...
BDD: USE CASE / AS A / GIVEN / WHEN / THEN ...
Use-case scenarios: Happy path — ...  Non-happy — ...
Technical acceptance: (developer-owned)
```

For a **light** card:

```
User story: As a Confused Friend, ... I want ... so that ...
Problem statement: [P#] <root cause>, leading to <the problem>.
Acceptance:
- ...
- ...
```

(The filled-in text for every card is in the **User Requirements — Iris** doc; copy each Task ID's content in.)
