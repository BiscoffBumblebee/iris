# Iris — card bodies (16 remaining cards)

Paste each card's body into the matching Notion card (titles match the CSV). Section order follows your ticket format: **Background · User Story · Problems to Solve · Task Goals · Expected Deliverables · Use Cases to Support · Acceptance · Technical Requirements.** BDD is omitted here (it lives in the User Requirements doc). On **[LIGHT]** cards, only User Story / Problems to Solve / Acceptance are filled; the rest show "—".

---

## task 2.3.1 this is real and recognised assurance  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, I want to know that the pattern I recognised is real and recognised by others, so that I stop worrying I imagined or invented it.
**Problems to Solve:** [P2] The language for this harm is recent and still new to everyday life, leading to the user fearing they imagined or invented what they're experiencing.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- Each pattern states plainly that it is a recognised pattern, grounded in an established framework.
- The assurance appears alongside the naming, not as fine print.
- Wording validates without overstating ("this is a recognised pattern," not "you are definitely being abused").

**Technical Requirements:** — (developer-owned)

---

## task 2.3.2 words to explain to someone they trust  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, when I'm ready to tell someone, I want plain words to describe what's happening in language that fits a friendship, so that I can share it if and when I choose.
**Problems to Solve:** [P2] The user has no words to explain what's happening and search results assume a romantic partner, leading to them being unable to describe it to someone they trust in language that fits.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- The user can get a plain-language way to describe a recognised pattern to another person.
- The wording is shareable and jargon-free, and never names or accuses on the user's behalf.
- Sharing is entirely user-initiated and optional (per the privacy global constraint).

**Technical Requirements:** — (developer-owned)

---

## task 3.1.1 quick incident capture

**Background:** Friendship incidents are small and spread over months; without a fast, private way to capture them, they're forgotten and the pattern never becomes visible.
**User Story:** As a Confused Friend, when something happens with my friend, I want to jot it down in a few taps on my own device, so that I keep a record before the memory gets fuzzy.
**Problems to Solve:** [P3] Each thing the friend does is small by itself and happens now and then over months, and small moments spread over a long time naturally get fuzzy to remember, leading to the user losing the record of what happened before it can add up to a pattern.
**Task Goals:** Let the user capture an incident quickly, while it's fresh; keep it on their device; ask for as little as possible.
**Expected Deliverables:** The capture flow; the on-device entry store; minimal entry fields (note, auto-date, optional feeling / tactic tag).
**Use Cases to Support:** *Happy path* — adds a one-line note, saved in seconds. *Non-happy* — first-ever entry (storage-risk warning shown first); quick-exits mid-entry (nothing saved or left on screen); no text entered (an empty entry can't be saved).
**Acceptance:**
- An entry can be created in roughly three taps or fewer.
- The date / time is captured automatically; nothing beyond one free-text line is required.
- Entries are stored on the device only, with no cloud copy.
- A storage-risk warning appears before the first entry, and the log sits behind the global PIN and quick-exit.
- *Scope / done when:* an entry can be created and stored on-device in a few taps. Out of scope — cloud sync, sharing / export.

**Technical Requirements:** Developer-owned (on-device storage, encryption at rest).

---

## task 3.2.1 accumulation / timeline view

**Background:** The whole point of the log is that the accumulation is what's persuasive — to the user themselves — when any single incident is deniable.
**User Story:** As a Confused Friend who doubts whether it's "really a pattern," when I look back, I want to see my entries laid out over time, so that I can see the pattern instead of a string of forgettable moments.
**Problems to Solve:** [P3] Each incident is small by itself and the friend often tells their own version of events, leading to self-doubt about the user's own memory and to the pattern staying hidden when incidents are seen one at a time.
**Task Goals:** Show entries in a scannable chronological view; make repetition visible; work offline.
**Expected Deliverables:** The timeline / accumulation view; the grouping or counting of repeated tactics; offline behaviour.
**Use Cases to Support:** *Happy path* — sees a cluster of the same behaviour and realises it's a pattern. *Non-happy* — only one entry (the view still works, no false "pattern"); entries span many months (still scannable); offline (fully available).
**Acceptance:**
- Entries display in a clear chronological view.
- Repetition of the same tactic is made visible (grouped or counted).
- The view works fully offline and shows no score or verdict.
- It presents the user's own words, not an interpretation.
- *Scope / done when:* entries render chronologically with repetition visible, offline. Out of scope — analytics / scoring, trend prediction.

**Technical Requirements:** Developer-owned.

---

## task 3.2.2 tag an incident to a tactic  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, I want to tag an entry with a tactic I recognised, so that my record and the naming connect and repetition becomes countable.
**Problems to Solve:** [P3] Incidents are small and easy to dismiss one at a time, leading to the user not seeing that the same tactic keeps recurring.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- An entry can carry one or more tactic tags drawn from the library (E2).
- Tagged counts surface in the timeline (task 3.2.1).
- Tagging is optional; an untagged entry still works.

**Technical Requirements:** — (developer-owned)

---

## task 3.3.1 durable evidence-grade record  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, when my friend or others deny or minimise what happened, I want my own dated record in my words, so that my confidence in my memory holds up.
**Problems to Solve:** [P3] The friend often tells their own version of events and small moments get fuzzy over time, leading to the user doubting their own memory when it's challenged.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- Each entry preserves the user's original words and its date.
- Entries are not silently altered; any edit is the user's own.
- The record is available offline whenever the user needs to check it.

**Technical Requirements:** — (developer-owned)

---

## task 4.1.1 private reflection space

**Background:** Friend groups overlap across housemates, classmates, group chats and hobbies, so there's often no safe, neutral person to think out loud with.
**User Story:** As a Confused Friend whose whole social world overlaps with this friend, when I want to make sense of things, I want a private space outside the group to think, so that exploring doesn't risk anyone finding out.
**Problems to Solve:** [P4] Close friend groups overlap in many parts of life — housemates, classmates, group chats, shared hobbies — and there's fear the group will find out they're questioning the friendship, leading to the user having nowhere private to work things through.
**Task Goals:** Give a private, on-device space to reflect; keep everything the user explores to themselves by default; let them share only by explicit choice.
**Expected Deliverables:** The private reflection space (on-device notes / reflection); the "stays with you" privacy model; explicit, user-initiated sharing only.
**Use Cases to Support:** *Happy path* — writes freely, reassured it's private. *Non-happy* — shared device (PIN + warning protect it); tries to share (explicit confirm, user chooses recipient); quick-exits (nothing left visible).
**Acceptance:**
- The user has a private space to think, stored on-device, visible to no one else by default.
- Nothing the user explores is shared, synced, or surfaced without an explicit action by them.
- The space is reachable behind the PIN and clearable via the global wipe / quick-exit.
- *Scope / done when:* private on-device reflection with explicit-only sharing. Out of scope — group / social features, cloud accounts.

**Technical Requirements:** Developer-owned.

---

## task 4.2.1 questioning isn't betrayal framing

**Background:** Loyalty norms frame questioning a friend as betrayal, which is a leading reason Confused Friends suppress valid concern.
**User Story:** As a Confused Friend who feels disloyal for even wondering, when I explore my concern, I want reassurance that questioning a friend is reasonable, so that the guilt eases enough for me to take it seriously.
**Problems to Solve:** [P4] Close friends expect loyalty and questioning a friend is seen as betrayal, leading to the user feeling guilt and fear that stop them taking their own concern seriously.
**Task Goals:** Normalise questioning as reasonable and fair; let the user honour what loyalty means to them while still taking their concern seriously; ease guilt without pushing a conclusion.
**Expected Deliverables:** The reassurance framing shown during exploration; copy that holds both loyalty and legitimate concern.
**Use Cases to Support:** *Happy path* — reads it, guilt eases, continues. *Non-happy* — not ready to continue (can stop anytime); strong loyalty (the framing still validates both loyalty and concern).
**Acceptance:**
- Reassurance that questioning a friend is reasonable and fair appears in the explore flow.
- The framing honours the user's sense of loyalty rather than dismissing it.
- It eases guilt without pushing any particular decision.
- *Scope / done when:* reassurance framing present in the explore flow, non-directive. Out of scope — telling the user what to decide.

**Technical Requirements:** Developer-owned.

---

## task 4.3.1 realistic-paths view

**Background:** The friendship is often genuinely good and genuinely hard at once, and ending it affects the user's whole social world, so the choice feels like one impossible leap.
**User Story:** As a Confused Friend stuck on what to do, when I'm ready to weigh it, I want to see the realistic paths — repair, step back, or end — and what each would mean, so that I can weigh the real good against the real hard and reach my own decision.
**Problems to Solve:** [P5] A close but controlling friendship is both genuinely good and genuinely hard at the same time, and because the friend is part of the same group the decision affects the user's whole social world, leading to the user not knowing whether to repair, distance, or end it.
**Task Goals:** Lay out the realistic paths and what each would mean; help the user weigh good against hard honestly; never recommend a path or push toward leaving.
**Expected Deliverables:** The realistic-paths content (repair / step back / end, with what each involves and affects); a non-directive weighing aid.
**Use Cases to Support:** *Happy path* — reads the three paths and feels able to weigh them. *Non-happy* — not ready to decide ("keep watching" is fine); wants to be told what to do (the app holds the no-recommendation line and offers support instead); leans toward ending (no logistics; points to appropriate support in E5).
**Acceptance:**
- The three paths (repair, step back, end) are presented as equal options, none defaulted or recommended.
- Each path plainly describes what it would mean, including the effect on the wider group.
- The view supports weighing good against hard without steering the decision.
- No exit logistics or leaving-safety-planning content is included.
- *Scope / done when:* equal, non-directive presentation of the three paths. Out of scope — step-by-step exit plans, confrontation scripts.

**Technical Requirements:** Developer-owned.

---

## task 4.3.2 decide at your own pace  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, I want to decide and act on my own terms and timeline, so that I'm never rushed into a choice I'm not ready for.
**Problems to Solve:** [P5] The decision affects the user's whole social world, leading to pressure that makes any forced or rushed choice feel unsafe.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- No path, step, or decision is time-pressured, defaulted, or nudged.
- "Not now / keep watching" is always an available, equal choice.
- The user can leave and return later with their reflection intact.

**Technical Requirements:** — (developer-owned)

---

## task 4.4.1 identify who's safe to confide in

**Background:** Because the group overlaps across every part of life, confiding in the wrong person risks exposure; triangulation can also make the user look like the problem.
**User Story:** As a Confused Friend whose group all overlaps, when I want to talk to someone, I want help telling who's genuinely safe to confide in, so that opening up doesn't get back to the friend or the group.
**Problems to Solve:** [P4] Fear that the friend group will find out they're questioning the friendship, combined with groups that overlap across housemates, classmates and group chats, leading to the user not knowing who is genuinely safe to confide in.
**Task Goals:** Help the user think through who is safe to confide in and why; flag the risk of exposure and triangulation; keep it the user's judgement, not the app's.
**Expected Deliverables:** A guided reflection for identifying safe confidants; plain prompts about exposure and triangulation risk.
**Use Cases to Support:** *Happy path* — works through the prompts and identifies a safe person outside the group. *Non-happy* — no one feels safe (the app validates that and points to outside / anonymous support in E5); worried about triangulation (the risk is named and explained).
**Acceptance:**
- The user is guided to assess who is safe to confide in, on their own judgement.
- Exposure and triangulation risks are named in plain language.
- The app never designates a specific person as safe or unsafe, and stores no names unless the user chooses to.
- *Scope / done when:* guided confidant reflection with risks named and no app-made choice. Out of scope — contact management, messaging, naming people.

**Technical Requirements:** Developer-owned.

---

## task 4.4.2 protect your place in the group  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, I want to deal with the one friend without losing the wider group, so that addressing the problem doesn't cost me my whole social world.
**Problems to Solve:** [P5] The friend is part of the same group, so the user's decision affects their whole social world, leading to the fear that dealing with one friend means losing everyone.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- Guidance distinguishes dealing with the one friend from the user's standing in the wider group.
- Nothing the app does exposes the user's concern to the group.
- Options preserve the user's ability to stay connected to the wider group if they choose.

**Technical Requirements:** — (developer-owned)

---

## task 5.1.1 signposting without diagnosis

**Background:** A tool that delivered verdicts on sensitive relationships would be both unreliable and unsafe; the trustworthy move is to inform and route to people, not to judge.
**User Story:** As a Confused Friend who's recognised something, when I want help, I want to be pointed to real, relevant support without the app deciding for me, so that I get help while keeping ownership of my own read.
**Problems to Solve:** [Barrier] Automated reads on sensitive topics can be wrong and a "this is abuse" verdict would erode trust, leading to the user needing to be informed and routed to real, human help instead of being handed a diagnosis the app can't stand behind.
**Task Goals:** Route the user to relevant support based on what they recognised; never present a diagnosis, label, or score; keep the next move the user's.
**Expected Deliverables:** The signposting surface; the mapping from recognised patterns / needs to appropriate resources; copy that informs without judging.
**Use Cases to Support:** *Happy path* — opens support, finds a relevant option, reaches out. *Non-happy* — not ready to reach out (can just read; no pressure); unclear what they need (general options shown honestly).
**Acceptance:**
- The user is offered relevant support without any diagnosis, label, or risk score.
- Signposting is reachable from the recognition summary and from a persistent help entry point.
- Every option makes clear it is a choice, not an instruction.
- *Scope / done when:* relevant, non-directive signposting reachable from the summary and a persistent entry. Out of scope — in-app counselling, case management.

**Technical Requirements:** Developer-owned.

---

## task 5.1.2 honest not-covered messaging  *(LIGHT)*

**Background:** —
**User Story:** As a Confused Friend, when Iris doesn't have an answer for my situation, I want to be told honestly, so that I'm not misled by a confident guess.
**Problems to Solve:** [Barrier] A confident guess on a sensitive topic erodes trust, leading to the need to tell the user plainly when something isn't covered rather than fabricate an answer.
**Task Goals:** —
**Expected Deliverables:** —
**Use Cases to Support:** —
**Acceptance:**
- When a situation or pattern isn't covered, the app says so plainly instead of guessing.
- "Not covered" still points the user toward general support rather than a dead end.
- No fabricated or low-confidence result is presented as fact.

**Technical Requirements:** — (developer-owned)

---

## task 5.2.1 routes to belonging outside the group

**Background:** When the friend is embedded in the user's only social world, any step back can feel like total isolation; a sense of belonging elsewhere is what makes it survivable.
**User Story:** As a Confused Friend whose whole social world is this group, when I think about stepping back, I want routes to community and belonging outside it, so that change doesn't mean being alone.
**Problems to Solve:** [P5] Because the friend is part of the same group, stepping back can cost the user their whole social world, leading to them needing a sense of belonging beyond the group for any change to feel survivable.
**Task Goals:** Point the user to ways to find community and belonging outside the group, including identity-based ones; present it as growth at the user's pace; never pressure them to leave.
**Expected Deliverables:** A vetted set of routes to outside community / belonging (including identity-based); plain, non-pressuring framing.
**Use Cases to Support:** *Happy path* — finds an identity-based community to explore. *Non-happy* — not ready (can save for later); nothing local (honest, offers online / anonymous options).
**Acceptance:**
- The user is offered routes to community and belonging outside the group, including identity-based options.
- Nothing conditions this on leaving the friend or pushes a decision.
- Routes are localisable per launch market and vetted.
- *Scope / done when:* vetted, localisable belonging routes, non-conditional. Out of scope — running communities in-app, matchmaking.

**Technical Requirements:** Developer-owned.

---

## task 5.3.1 crisis & safety resources

**Background:** An isolated user may reach a crisis with nowhere safe to turn; resources must be relevant to their market and instantly reachable, without compromising safety on a monitored device.
**User Story:** As a Confused Friend who reaches a point of real distress or risk, when I need help now, I want relevant, localised crisis and safety resources immediately, so that I can reach a person fast.
**Problems to Solve:** [P5 / Safety] An isolated user who recognises serious harm or reaches distress may have nowhere safe to turn, leading to the need for relevant, localised crisis and safety resources reachable the moment they're needed.
**Task Goals:** Make crisis and safety resources reachable at any time; localise them per market; keep access safe on a shared / monitored device.
**Expected Deliverables:** The crisis-resources surface (call / text / chat options); the per-market resource directory; safe-access behaviour (quick-exit, no traces).
**Use Cases to Support:** *Happy path* — taps help and reaches a hotline by text. *Non-happy* — on a monitored device (no trace left, quick-exit works); no local hotline (shows the nearest relevant or international option honestly).
**Acceptance:**
- Crisis and safety resources are reachable at any time from a persistent entry point.
- Resources are localised per market and include call, text, and chat options where available.
- Access respects the global quick-exit and leaves no content in notifications or history previews.
- *Scope / done when:* persistent, localised crisis resources with safe access. Out of scope — in-app crisis counselling, emergency dispatch.

**Technical Requirements:** Developer-owned.
