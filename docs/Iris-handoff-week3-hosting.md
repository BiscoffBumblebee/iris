# Iris — Hand-off for Week 3 (Hosting & Deploying)

**Purpose of this file.** This is a cold-start briefing for a *new* Cowork thread that has none of the context from the previous conversation. It carries everything needed to start building and hosting the Iris web app. Read it top to bottom before doing anything else.

**Owner:** Lucy Kwok · Tech Fleet Professional Association
**Program:** Fall 2026 AI Development Residency (Premium track)
**Prepared:** 2026-11-04 (end of Week 2 work)

---

## 1. What Iris is (in one paragraph)

Iris is a **free, private app that helps someone recognise and name emotional abuse in a non-romantic relationship** — before they ever have to call it "abuse." **MVP #1 serves one persona only: the "Confused Friend"** — a person doubting whether a friendship is emotionally abusive. It is deliberately a *recognition* tool, not a diagnosis or recovery tool: it reflects patterns back and helps the person decide what to do at their own pace. Two further personas (the "Second-Guesser" for family, the "Trapped Professional" for the workplace) are **roadmapped, not in MVP #1** — do not build them.

---

## 2. Where the real requirements live (source of truth)

All substantive specs are Claude artifacts from the previous work. **Open these directly — don't rebuild them from this summary.** They are tiered by how you should use them.

### Build *from* these (the actual product requirements)
- **User Requirements doc** — the primary buildable spec. 22 task-level requirements (15 full, 7 lighter), each with user story, task goals, expected deliverables, use cases, acceptance criteria, and a developer-owned Technical Requirements section. → `https://claude.ai/artifact/L8Q8WR1Z2hkwEHXx8nJh89`
- **Epics & Features doc** — functional scope (Epics 1–5) *plus* the Non-Functional/Technical requirements (T1–T13). The T-items are the architecture-shaping constraints — see §3. → `https://claude.ai/artifact/L66zisEkMNbe3t79CnvRrS`
- **Backlog card bodies** — implementation-ready tickets in an 8-section format (Background, User Story, Problems to Solve, Task Goals, Expected Deliverables, Use Cases, Acceptance, Technical Requirements). The unit of work to hand over one at a time. → delivered files `Iris-card-bodies.md` and `Iris-card-bodies-first6.md` (also in the Notion backlog board Lucy maintains).

### Use these for boundaries & order (not build-from)
- **Vision & Scope (Confused Friend)** — in-scope / out-of-scope boundaries, the five problems P1–P5, and the guardrails. Lives in Lucy's Figma/Notion workspace (ask her for the link if not attached). Best distilled into a repo `CLAUDE.md`.
- **Build Plan doc** — sequencing only (Phases 0–4). Tells you build order; do Phase 0 / the MVP slice first, not the whole backlog. → `https://claude.ai/artifact/GrJT7qpVnZuWn6NwuC2p7F`

### Context only — do NOT build from these
- Market research, competitor analysis (`Iris-competitor-analysis.md`), and the pitch deck (`https://claude.ai/artifact/PCufMYfSKP47zPjgYF8Wub`). These justify *why* Iris exists; they are for humans, not the build.

---

## 3. The requirements that dictate hosting & architecture (non-negotiable)

These come from the T1–T13 non-functional requirements and the Vision & Scope guardrails. **They constrain hosting more than the features do — treat them as hard constraints, not preferences:**

- **Device-local by default** — a user's entries stay on their device. Nothing sensitive should be transmitted to or stored on a server.
- **No accounts / no sign-in** — the app must be usable with no login and nothing in the cloud tied to a person.
- **Quick exit + no lingering traces** — a one-tap exit on every screen, and nothing left on-screen or in history that exposes the user if someone looks over their shoulder.
- **No verdict / no diagnosis** — the app reflects patterns; it never diagnoses the other person or tells the user to leave. (Product guardrail, not hosting, but keep it visible.)
- **Grounded in named frameworks** — pattern content traces to Power & Control Wheel, coercive control, FOG — not an opaque model's opinion.
- **Free & open-source** — intended to stay free and open; favours low/no-cost hosting.
- **Trauma-informed, signposts to real help** — clear routes to DV helplines where appropriate.

**Hosting implication of the above:** a **device-local, no-account** app points naturally toward a **static front-end that stores data on-device** (e.g. `localStorage` / `IndexedDB`), with **no backend database of user content** for MVP #1. This is cheap and simple to host (any static host). If Week 3 pushes a server/backend stack, the key rule still holds: **user entries must not leave the device** — any server should serve the app, not collect the content.

---

## 4. The open decisions this hand-off does NOT resolve (the gap)

The Week 2 docs specify **what** to build and **under what constraints**, but they do **not** pin down:

1. **Tech stack** — framework/language (e.g. plain HTML/JS, React, Svelte, etc.). Undecided.
2. **Data model** — how on-device storage is structured (entries, pattern matches, the quick-exit state). Undecided.
3. **App architecture** — static SPA vs. anything with a server; how the recognition/“match a pattern” step is implemented. Undecided.

**Decide these first in the new thread** — they change everything downstream. Week 3 (hosting) may constrain #1 and #3; it almost certainly will not decide #2 for you.

---

## 5. Week 3 homework — what we know, and what to do first

- **Title:** "Week 3 Coding Challenge — Host a Web App."
- **Link (Notion):** `https://www.notion.so/Week-3-Coding-Challenge-Host-a-Web-App-05d9f2d2d1a682b88af801b07d416e9f`
- **Status: NOT yet read.** In the previous session both browser routes were unreachable (the built-in browser dropped its connection; the Chrome extension wasn't connected), and Notion pages are JavaScript-rendered so a plain fetch only returns the generic Notion shell. **The page body has not been captured.**
- **First action for the new thread:** read this page (open it in the built-in browser or Chrome once a browser is reachable, or have Lucy paste/attach the text). From the title it is about **deployment/hosting**, so it likely tells you *where/how to host* — which directly fills part of the gap in §4.
- **The one compatibility question to answer against the page:** does the hosting approach the challenge prescribes work with **“nothing leaves the device”**? A static-site host with on-device storage fits the constraints cleanly; a stack that assumes a user database does not, and would need to be reconciled with the device-local requirement.

---

## 6. Suggested first steps for the new thread

1. **Read the Week 3 page** (§5) and extract: required/allowed hosting, any named stack or tools, deliverables, and deadlines.
2. **Decide the stack, data model, and architecture** (§4), constrained by §3 and by whatever Week 3 mandates.
3. **Create a repo `CLAUDE.md`** that bakes in the §3 constraints + the Vision & Scope boundaries, so every build session inherits them.
4. **Build Phase 0 / the MVP slice first** (per the Build Plan), handing over the Phase 0 **card bodies** one at a time and using each card's acceptance criteria as the definition of done.
5. **Verify against the device-local rule** at every step: no user entry should be transmitted or persisted off-device.

---

## 7. Full inventory of Week 2 deliverables (so nothing is lost)

**Artifacts (Claude):**
- User Requirements doc — `https://claude.ai/artifact/L8Q8WR1Z2hkwEHXx8nJh89`
- Epics & Features doc — `https://claude.ai/artifact/L66zisEkMNbe3t79CnvRrS`
- Build Plan doc — `https://claude.ai/artifact/GrJT7qpVnZuWn6NwuC2p7F`
- Pitch Deck (Claude Slides, 11 slides) — `https://claude.ai/artifact/PCufMYfSKP47zPjgYF8Wub`

**Files delivered in chat (Week 2):**
- `Epics and Features — Iris.md`
- `Iris-card-bodies.md`, `Iris-card-bodies-first6.md` (ticket bodies)
- `Iris-backlog-cards.md`, `Iris-backlog-remaining.csv` (Kanban backlog)
- `Iris-competitor-analysis.md`, `Iris-competitor-table.csv`, `Iris-competitor-table-full.csv`
- `Iris-pitch-deck.pdf`, `iris-slides-png.zip` (deck exports for Figma/showcase)

**Lucy-owned workspaces (ask her for links if needed):** Vision & Scope, market sizing, feature analysis, and the Notion backlog Kanban board.

---

*End of hand-off. If anything here conflicts with what Lucy says in the new thread, Lucy is the source of truth.*
