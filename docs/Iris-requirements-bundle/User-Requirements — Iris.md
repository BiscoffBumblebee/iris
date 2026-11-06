# User Requirements — Iris

Oct 31, 2026 · @Lucy · MVP #1: Confused Friend

## How to read these requirements

This is the user-requirements layer the Tech Fleet template asks for, written to the residency's task-level requirements lecture and kept as its own document so the the instructor-style Epics & Features backlog stays clean. It maps onto that backlog by epic, feature, and task ID.

- **Three levels of story.** Each epic and each feature carries a one-sentence user story (the who / what / why); each **task** carries a full requirement. Stories read "As a … (when …) I want … so that …"; at task level the "so that" is the *problem to avoid*.
- **Each task's acceptance criteria is a full anatomy:** background → problem (P1–P5) → task goals → expected deliverables → scope / definition of done → **Acceptance** (the explicit "good to ship" list) — stating the *need*, never the solution.
- **BDD** (`USE CASE / AS A / GIVEN / WHEN / THEN`) and **use-case scenarios** (Happy Path + Non-Happy Path) accompany each task.
- **Depth:** MVP-critical tasks are written in full; lower-risk tasks get a lighter story + acceptance list.
- **Technical acceptance is developer-owned** — per the course, we specify the *need*; the developer writes the database / API / pattern / secure-coding details. Our T1–T13 stand as non-functional needs.
- **Global constraints** (next section) apply to every task and are not repeated per requirement.

## Global constraints (apply to every requirement)

These come from the non-functional backlog (T1–T13) and hold for every user story below, so no individual story repeats them. A story is only "done" when it also meets these:

- **Safe to hold and leave** — a quick-exit is reachable from every screen, nothing on screen reveals the app's purpose to an onlooker, and the user can wipe the app's data fast. *(T1)*
- **Private by default** — everything works with no account; data stays on the device; nothing leaves the device without explicit, informed consent. *(T2, T13)*
- **Never a verdict** — no screen shows a diagnosis, label, or risk score; outputs name patterns and express honest uncertainty ("this may be a pattern"). *(T3, T12)*
- **Evidence-backed** — every recognised pattern ties back to the user's own input and a named framework (Power & Control, coercive control, FOG). *(T3.3, T12)*
- **Trauma-informed & user-paced** — content warnings precede heavy material; nothing autoplays or auto-advances; the user can pause or exit anywhere. *(T4)*
- **Accessible & calm** — WCAG 2.2 AA, plain language, one task per screen, predictable navigation. *(T5)*

## EPIC 1 — Clarity: is this a real pattern?

*Epic story:* As a Confused Friend, I want to understand whether what I'm experiencing is a real pattern of harm, so that I can stop doubting my own read of the friendship.

### Feature 1.1 — Recognise through feelings or behaviour

*Feature story:* As a Confused Friend, I want to capture what my friend does and how it makes me feel, so that the two can be looked at together.

**Task 1.1.1 — Combined intake: what happened + how it felt**  *(MVP-critical · covers backlog 1.1.1–1.1.2)*

- **User story:** As a Confused Friend, when something with my friend leaves me unsettled, I want to note what they did and/or how it made me feel in one place, so that I don't have to decide it's "abuse" before I can start.
- **Background:** Confused Friends often can't name "abuse," and many can describe either an event or a feeling but not both; forcing one lens — or the label — stops them at the door.
- **Problem statement:** \[P1\] Friendship is held together and shown through choice and closeness, so the signals of a controlling friend and a caring friend get mixed up, leading to the user being unable to tell whether the behaviour is harmful or whether they're overreacting. \[P2\] The language for this harm is recent and search results assume a romantic partner, leading to the user having no everyday words to describe what's happening when they first try.
- **Task goals:** let the user start from wherever they are (event, feeling, or both); capture the behaviour→feeling pairing the pattern-match depends on; never require the "abuse" frame.
- **Expected deliverables:** the intake flow; a data model for a paired behaviour + feeling entry; plain-language prompts with friendship examples.
- **Scope / definition of done:** one entry at a time, with an optional behaviour field and an optional feeling field (at least one required); friendship / social-life examples; no "abuse" wording in the flow; feeds the pattern-match task. *Out of scope:* batch import, voice input.
- **Acceptance:**
  - The user can create an entry with a behaviour, a feeling, or both; at least one is required.
  - Prompts and examples are written for friendships and social life, not romantic partners.
  - The word "abuse" appears nowhere in the entry flow.
  - The behaviour and feeling are stored as a linked pair for the pattern-match step.
  - One task per screen; the global quick-exit is reachable throughout.
- **BDD:** `USE CASE:` start a recognition from one incident · `AS A` Confused Friend · `GIVEN` I'm on the entry screen · `WHEN` I enter what my friend did and/or how it felt `AND` submit · `THEN` Iris saves them as a linked pair `AND` offers to show whether it matches a pattern, with no verdict.
- **Use-case scenarios:** *Happy path* — enters both → saved → prompted to see the pattern. *Non-happy* — only a feeling (proceeds); only a behaviour (proceeds); nothing entered (gentle "add at least one"); quick-exits mid-entry (nothing left on screen).
- **Technical acceptance:** *(developer-owned — data model, on-device storage)*

**Task 1.1.2 — Pattern-match read**  *(MVP-critical · covers backlog 1.1.3)*

- **User story:** As a Confused Friend who has described what happened and how it felt, when I ask what it means, I want to see whether it matches a recognised pattern of harm, so that I'm not left stuck at "am I overreacting?"
- **Background:** the recognition moment is linking a concrete behaviour + feeling to a named, established pattern; an over-confident or wrong read would erode trust — a key barrier — so the read must stay honest.
- **Problem statement:** \[P1\] Friendship is held together and shown through choice and closeness, so the signals of a controlling friend and a caring friend get mixed up, leading to the user being unable to tell whether what they just described is harmful or whether they're overreacting.
- **Task goals:** return whether the input resembles one or more recognised patterns; express honest uncertainty; never deliver a verdict or score.
- **Expected deliverables:** the result / read view; the mapping from intake input to candidate patterns; honest-uncertainty copy.
- **Scope / definition of done:** returns candidate pattern name(s) with "this may be a pattern" framing and the user's own words as the evidence; links each to its library entry; handles "nothing clearly matches" honestly; no diagnosis or score. *Out of scope:* multi-incident trend analysis (that is the log, E3).
- **Acceptance:**
  - The read names zero or more recognised patterns that match the entry, each tied to the user's own words.
  - Results are framed as "this may be a pattern," never "you are being abused" or a score.
  - A "nothing clearly matches" result is shown honestly, not forced into a pattern.
  - Each named pattern links to its plain-language library entry (E2).
- **BDD:** `USE CASE:` interpreting a single entry · `AS A` Confused Friend · `GIVEN` I've saved an entry · `WHEN` I ask Iris what it means · `THEN` Iris shows any recognised patterns it resembles, each with the words that triggered it `AND` no verdict or score.
- **Use-case scenarios:** *Happy path* — entry clearly matches guilt-tripping → shows it + evidence + library link. *Non-happy* — ambiguous entry ("this isn't a clear match, here's what to watch"); matches several patterns (shows all, not just one); user disagrees (can dismiss; nothing asserted as fact).
- **Technical acceptance:** *(developer-owned — matching approach: on-device / rule-based vs model, per open question T13)*

### Feature 1.2 — Understand that a friend can be abusive

*Feature story:* As a Confused Friend, I want to know that friends — not only partners or family — can be harmful, so that I stop dismissing what I'm noticing.

**Task 1.2.1 — "Friends can be abusive" framing**  *(MVP-critical · covers backlog 1.2.1–1.2.2)*

- **User story:** As a Confused Friend who was taught friends are the safe ones, when I first use Iris, I want plain framing that a friend can be harmful and that questioning a friendship is reasonable, so that I don't dismiss my concern as disloyalty.
- **Background:** cultural conditioning treats friends as inherently safe and questioning them as betrayal; this is a top reason Confused Friends dismiss real harm.
- **Problem statement:** \[P1\] When people learn about abuse, the examples are about couples and families, and everyone treats friends as the safe ones, leading to the user being unsure a friend can even be abusive. \[P4\] Close friends expect loyalty and questioning a friend is seen as betrayal, leading to the user feeling guilt and fear about even questioning the friendship.
- **Task goals:** establish, early and gently, that friendship abuse is real and recognised, and that questioning is legitimate; ease the guilt that blocks recognition.
- **Expected deliverables:** the framing content shown early in the experience; real friendship examples; reassurance copy.
- **Scope / definition of done:** appears before any heavy recognition content; uses real friendship examples (group chats, social life); states plainly that friends can be abusive and that questioning is not betrayal; pushes no conclusion. *Out of scope:* the tactic definitions themselves (E2's library).
- **Acceptance:**
  - Framing that "a friend can be abusive" appears before deep content, in plain language with real friendship examples.
  - A "questioning a friend is reasonable, not betrayal" reassurance is present.
  - Neither pressures the user toward a conclusion.
  - The content is skippable and reachable again later.
- **BDD:** `USE CASE:` first-time framing · `AS A` Confused Friend · `GIVEN` I'm new to Iris · `WHEN` I begin · `THEN` I'm shown plainly that friends can be abusive and that questioning is reasonable `AND` I can move on at my own pace.
- **Use-case scenarios:** *Happy path* — reads the framing, feels permission to continue. *Non-happy* — skips it (still proceeds); returns later to re-read it (reachable any time).
- **Technical acceptance:** *(developer-owned)*

### Feature 1.3 — A read they can trust and act on

*Feature story:* As a Confused Friend, I want recognition I can believe and act on, so that I don't need someone else to confirm my reality first.

**Task 1.3.1 — Recognition summary & reframe**  *(MVP-critical · covers backlog 1.3.1–1.3.2)*

- **User story:** As a Confused Friend who has recognised some patterns, when I reach a summary, I want it framed as what was done to me rather than what's wrong with me, so that I can trust my own read enough to act or to keep watching.
- **Background:** the research's core mechanism — shifting "what's wrong with me?" to "what was done to me?" — is what turns recognition into self-trust; self-blame otherwise keeps the user stuck.
- **Problem statement:** \[P3\] Each thing the friend does is small by itself, spread over months, and the friend often tells their own version of events, so small moments get fuzzy to remember, leading to the user doubting their own memory and perception, and not trusting their read enough to act on it.
- **Task goals:** present recognised patterns as external actions, not personal failings; leave the user trusting their read enough to choose a next step (including "keep watching"); never a verdict.
- **Expected deliverables:** the summary view; the reframe copy; the hand-off to log / explore-options / support (E3–E5).
- **Scope / definition of done:** names only patterns the user recognised; frames them as "what was done, not what's wrong with you"; offers next steps without pushing; shows no score or verdict. *Out of scope:* the next-step content itself (E4 / E5).
- **Acceptance:**
  - The summary lists only patterns the user recognised, framed as external actions, not personal failings.
  - No verdict, label, or risk score appears.
  - The summary offers, never forces, next steps: log, explore options, find support, or close.
  - Language is validating, never pitying or alarming.
- **BDD:** `USE CASE:` closing a recognition session · `AS A` Confused Friend · `GIVEN` I've recognised one or more patterns · `WHEN` I reach the summary · `THEN` I see them framed as "what was done, not what's wrong with me" `AND` I'm offered optional next steps with no pressure.
- **Use-case scenarios:** *Happy path* — recognises patterns → validating summary → chooses to start a log. *Non-happy* — recognised nothing clear (summary validates the act of checking, offers to return); closes immediately (no nagging); wants to act now (support is one tap).
- **Technical acceptance:** *(developer-owned)*

## EPIC 2 — Naming: words that fit a friendship

*Epic story:* As a Confused Friend, I want words that name what's happening in my friendship, so that a vague feeling becomes something real I can recognise and talk about.

### Feature 2.1 — A friendship-specific naming library

*Feature story:* As a Confused Friend, I want each pattern explained in plain words that fit a friendship, so that I can find mine and name it.

**Task 2.1.1 — The tactic library content**  *(MVP-critical · covers backlog 2.1.1–2.1.3)*

- **User story:** As a Confused Friend, when I'm trying to understand what's going on, I want to read plain-language explanations of the patterns that happen in friendships, so that I can put a clear name to my experience without having to be an expert.
- **Background:** the vocabulary for this harm is new and almost always framed around romantic partners, so friends have nowhere to look up what's happening to them.
- **Problem statement:** \[P2\] The language for this harm is recent, so it is still new to everyday life, and the words that exist assume a romantic partner, leading to the user having no words that fit a friendship to name what's happening. \[P2\] Romantic and family relationships bind people together through home, law, money and children, so the concepts grew up around them, leading to the friendship versions of these patterns going unnamed.
- **Task goals:** give each relevant pattern a plain-language name and explanation written for friendships; cover the core friendship tactics; keep it readable for a distressed, non-expert reader.
- **Expected deliverables:** the library content (an entry per tactic); the entry template (name, plain definition, friendship framing); the taxonomy of tactics covered.
- **Scope / definition of done:** entries exist for triangulation, exclusion / freeze-outs, possessiveness & control, love-bombing, guilt-tripping (FOG), isolation, and gaslighting; each has a plain-language name and a two-to-three-line definition in friendship terms; each is grounded in Power & Control, coercive control, or FOG; all at the plain-language reading level. *Out of scope:* the worked examples (Task 2.2.1) and the "is it real" assurance (2.3.1).
- **Acceptance:**
  - Every listed tactic has an entry with a plain-language name and a short definition written for friendships, not romance.
  - Each entry names the framework it is grounded in.
  - No entry requires prior knowledge or jargon to understand.
  - Entries are reachable from a recognition read (Task 1.1.2) and browsable on their own.
- **BDD:** `USE CASE:` looking up what's happening · `AS A` Confused Friend · `GIVEN` I've opened the library or followed a link from a read · `WHEN` I open a pattern · `THEN` I see its plain-language name and a friendship-fitting definition `AND` the framework it comes from, with no jargon.
- **Use-case scenarios:** *Happy path* — opens "triangulation," recognises it immediately. *Non-happy* — can't find a matching pattern (the library says, honestly, what it does and doesn't cover); a pattern is close but not exact (the entry is clear enough to rule it in or out).
- **Technical acceptance:** *(developer-owned — content storage, search / index)*

### Feature 2.2 — Examples set in their world

*Feature story:* As a Confused Friend, I want examples that look like my own life, so that I can match what actually happened to a named pattern.

**Task 2.2.1 — Friendship examples & subtle-behaviour matching**  *(MVP-critical · covers backlog 2.2.1–2.2.2)*

- **User story:** As a Confused Friend, when a pattern's definition still feels abstract, I want examples set in friendships, group chats and social life, so that I can match my own "normal-seeming" experience to the right name.
- **Background:** generic or romantic examples don't land; harm in friendships is often subtle and "normal-seeming," so people need concrete, familiar examples to recognise it.
- **Problem statement:** \[P2\] The words that exist assume a romantic partner and the language is still new to everyday life, leading to the user not recognising their own friendship experience in the available examples. \[P1\] A controlling friend and a caring friend can look alike, leading to subtle, normal-seeming behaviour being hard to match to a named tactic.
- **Task goals:** give each pattern concrete friendship / social examples; help the user map subtle behaviour to the right tactic; keep examples realistic, not extreme.
- **Expected deliverables:** example sets per tactic (friendships, group chats, socials); the mapping from each example to its tactic.
- **Scope / definition of done:** each library entry carries at least two or three examples set in friendship / social contexts; examples cover subtle, everyday behaviour, not only extreme cases; each example links to its tactic. *Out of scope:* the user's own logged incidents (E3).
- **Acceptance:**
  - Each tactic has concrete examples set in friendships, group chats, or social life.
  - Examples include subtle, "normal-seeming" behaviour, not just obvious cases.
  - A user can get from an example to the named tactic it illustrates.
  - No example uses a romantic-couple framing.
- **BDD:** `USE CASE:` recognising through an example · `AS A` Confused Friend · `GIVEN` I'm reading a pattern that still feels abstract · `WHEN` I look at its examples · `THEN` I see situations set in friendships and group chats `AND` I can see which tactic each one illustrates.
- **Use-case scenarios:** *Happy path* — reads a group-chat example and recognises her own situation. *Non-happy* — none of the examples fit (she can browse other tactics; honest "this may not be your pattern"); an example feels too extreme (milder examples are present too).
- **Technical acceptance:** *(developer-owned)*

### Feature 2.3 — Patterns that are real, and shareable

*Feature story:* As a Confused Friend, I want to know these patterns are real and to be able to put them into words for someone I trust, so that I'm not carrying it alone or doubting I made it up.

**Task 2.3.1 — "This is real and recognised" assurance**  *(\[LIGHT\] · covers backlog 2.3.1)*

- **User story:** As a Confused Friend, I want to know that the pattern I recognised is real and recognised by others, so that I stop worrying I imagined or invented it.
- **Problem statement:** \[P2\] The language for this harm is recent and still new to everyday life, leading to the user fearing they imagined or invented what they're experiencing.
- **Acceptance:**
  - Each pattern states plainly that it is a recognised pattern, grounded in an established framework.
  - The assurance appears alongside the naming, not as fine print.
  - Wording validates without overstating ("this is a recognised pattern," not "you are definitely being abused").

**Task 2.3.2 — Words to explain it to someone they trust**  *(\[LIGHT\] · covers backlog 2.3.2)*

- **User story:** As a Confused Friend, when I'm ready to tell someone, I want plain words to describe what's happening in language that fits a friendship, so that I can share it if and when I choose.
- **Problem statement:** \[P2\] The user has no words to explain what's happening and search results assume a romantic partner, leading to them being unable to describe it to someone they trust in language that fits.
- **Acceptance:**
  - The user can get a plain-language way to describe a recognised pattern to another person.
  - The wording is shareable and jargon-free, and never names or accuses on the user's behalf.
  - Sharing is entirely user-initiated and optional (per the privacy global constraint).

## EPIC 3 — Steady understanding over time

*Epic story:* As a Confused Friend, I want to hold a steady picture of what's happening over time, so that my sense of it doesn't dissolve between incidents or when my friend tells it differently.

### Feature 3.1 — Capture incidents privately

*Feature story:* As a Confused Friend, I want to note what happened while it's fresh, so that I don't lose it to time or doubt.

**Task 3.1.1 — Quick incident capture (device-local)**  *(MVP-critical · covers backlog 3.1.1)*

- **User story:** As a Confused Friend, when something happens with my friend, I want to jot it down in a few taps on my own device, so that I keep a record before the memory gets fuzzy.
- **Background:** friendship incidents are small and spread over months; without a fast, private way to capture them, they're forgotten and the pattern never becomes visible.
- **Problem statement:** \[P3\] Each thing the friend does is small by itself and happens now and then over months, and small moments spread over a long time naturally get fuzzy to remember, leading to the user losing the record of what happened before it can add up to a pattern.
- **Task goals:** let the user capture an incident quickly, while it's fresh; keep it on their device; ask for as little as possible.
- **Expected deliverables:** the capture flow; the on-device entry store; minimal entry fields (note, auto-date, optional feeling / tactic tag).
- **Scope / definition of done:** an entry can be created in a few taps; the date is captured automatically; only a single free-text line is required; stored on-device; a storage-risk warning is shown before the first entry. *Out of scope:* cloud sync, sharing / export.
- **Acceptance:**
  - An entry can be created in roughly three taps or fewer.
  - The date / time is captured automatically; nothing beyond one free-text line is required.
  - Entries are stored on the device only, with no cloud copy.
  - A storage-risk warning appears before the first entry, and the log sits behind the global PIN and quick-exit.
- **BDD:** `USE CASE:` logging an incident in the moment · `AS A` Confused Friend · `GIVEN` I've just had a tense exchange and open Iris · `WHEN` I add a note and save · `THEN` Iris stores it on-device with the date `AND` returns me to where I was, with nothing shown in notifications.
- **Use-case scenarios:** *Happy path* — adds a one-line note, saved in seconds. *Non-happy* — first-ever entry (storage-risk warning shown first); quick-exits mid-entry (nothing saved or left on screen); no text entered (an empty entry can't be saved).
- **Technical acceptance:** *(developer-owned — on-device storage, encryption at rest)*

### Feature 3.2 — See one connected pattern

*Feature story:* As a Confused Friend, I want to see my entries together over time, so that separate small moments become one visible pattern.

**Task 3.2.1 — Accumulation / timeline view**  *(MVP-critical · covers backlog 3.2.1)*

- **User story:** As a Confused Friend who doubts whether it's "really a pattern," when I look back, I want to see my entries laid out over time, so that I can see the pattern instead of a string of forgettable moments.
- **Background:** the whole point of the log is that the accumulation is what's persuasive — to the user themselves — when any single incident is deniable.
- **Problem statement:** \[P3\] Each incident is small by itself and the friend often tells their own version of events, leading to self-doubt about the user's own memory and to the pattern staying hidden when incidents are seen one at a time.
- **Task goals:** show entries in a scannable chronological view; make repetition visible; work offline.
- **Expected deliverables:** the timeline / accumulation view; the grouping or counting of repeated tactics; offline behaviour.
- **Scope / definition of done:** entries display chronologically and scannably; repeated tactics are visually grouped or counted; the view works fully offline; it shows the user's own words as the evidence. *Out of scope:* analytics / scoring, trend prediction.
- **Acceptance:**
  - Entries display in a clear chronological view.
  - Repetition of the same tactic is made visible (grouped or counted).
  - The view works fully offline and shows no score or verdict.
  - It presents the user's own words, not an interpretation.
- **BDD:** `USE CASE:` seeing the pattern over time · `AS A` Confused Friend · `GIVEN` I have several logged entries · `WHEN` I open the timeline · `THEN` I see them in order with repeated tactics grouped `AND` no score or judgement is shown.
- **Use-case scenarios:** *Happy path* — sees a cluster of the same behaviour and realises it's a pattern. *Non-happy* — only one entry (the view still works, with no false "pattern"); entries span many months (still scannable); offline (fully available).
- **Technical acceptance:** *(developer-owned)*

**Task 3.2.2 — Tag an incident to a named tactic**  *(\[LIGHT\] · covers backlog 3.2.2)*

- **User story:** As a Confused Friend, I want to tag an entry with a tactic I recognised, so that my record and the naming connect and repetition becomes countable.
- **Problem statement:** \[P3\] Incidents are small and easy to dismiss one at a time, leading to the user not seeing that the same tactic keeps recurring.
- **Acceptance:**
  - An entry can carry one or more tactic tags drawn from the library (E2).
  - Tagged counts surface in the timeline (Task 3.2.1).
  - Tagging is optional; an untagged entry still works.

### Feature 3.3 — Memory that holds up

*Feature story:* As a Confused Friend, I want a record I can trust later, so that my confidence survives my friend's denials.

**Task 3.3.1 — Durable, evidence-grade record**  *(\[LIGHT\] · covers backlog 3.3.1)*

- **User story:** As a Confused Friend, when my friend or others deny or minimise what happened, I want my own dated record in my words, so that my confidence in my memory holds up.
- **Problem statement:** \[P3\] The friend often tells their own version of events and small moments get fuzzy over time, leading to the user doubting their own memory when it's challenged.
- **Acceptance:**
  - Each entry preserves the user's original words and its date.
  - Entries are not silently altered; any edit is the user's own.
  - The record is available offline whenever the user needs to check it.

## EPIC 4 — Explore options & decide privately

*Epic story:* As a Confused Friend, I want to work out what to do in private and at my own pace, so that I can reach the right decision without fear of exposure before I'm ready.

> **Scope note:** this epic is recognition-stage decision support — helping the user weigh options privately. It is **not** exit logistics or leaving-safety planning (that intimate-partner research transfers poorly to friendship).

### Feature 4.1 — A private place to think

*Feature story:* As a Confused Friend, I want a private place to think this through, so that what I explore stays with me until I choose to share it.

**Task 4.1.1 — Private, outside-the-group reflection space**  *(MVP-critical · covers backlog 4.1.1–4.1.2)*

- **User story:** As a Confused Friend whose whole social world overlaps with this friend, when I want to make sense of things, I want a private space outside the group to think, so that exploring doesn't risk anyone finding out.
- **Background:** friend groups overlap across housemates, classmates, group chats and hobbies, so there's often no safe, neutral person to think out loud with.
- **Problem statement:** \[P4\] Close friend groups overlap in many parts of life — housemates, classmates, group chats, shared hobbies — and there's fear the group will find out they're questioning the friendship, leading to the user having nowhere private to work things through.
- **Task goals:** give a private, on-device space to reflect; keep everything the user explores to themselves by default; let them share only by explicit choice.
- **Expected deliverables:** the private reflection space (on-device notes / reflection); the "stays with you" privacy model; explicit, user-initiated sharing only.
- **Scope / definition of done:** reflection is private and on-device by default; nothing is shared or synced automatically; sharing is explicit and user-initiated; the space sits behind the global PIN and quick-exit. *Out of scope:* group / social features, cloud accounts.
- **Acceptance:**
  - The user has a private space to think, stored on-device, visible to no one else by default.
  - Nothing the user explores is shared, synced, or surfaced without an explicit action by them.
  - The space is reachable behind the PIN and clearable via the global wipe / quick-exit.
- **BDD:** `USE CASE:` thinking it through privately · `AS A` Confused Friend · `GIVEN` I'm unsure and don't want anyone to know · `WHEN` I use the reflection space · `THEN` what I write stays on my device `AND` nothing is shared unless I choose to share it.
- **Use-case scenarios:** *Happy path* — writes freely, reassured it's private. *Non-happy* — shared device (PIN + warning protect it); tries to share (explicit confirm, user chooses recipient); quick-exits (nothing left visible).
- **Technical acceptance:** *(developer-owned)*

### Feature 4.2 — Questioning without guilt

*Feature story:* As a Confused Friend, I want to feel that questioning the friendship is fair, so that guilt and fear don't stop me taking my own concern seriously.

**Task 4.2.1 — "Questioning isn't betrayal" framing**  *(MVP-critical · covers backlog 4.2.1–4.2.2)*

- **User story:** As a Confused Friend who feels disloyal for even wondering, when I explore my concern, I want reassurance that questioning a friend is reasonable, so that the guilt eases enough for me to take it seriously.
- **Background:** loyalty norms frame questioning a friend as betrayal, which is a leading reason Confused Friends suppress valid concern.
- **Problem statement:** \[P4\] Close friends expect loyalty and questioning a friend is seen as betrayal, leading to the user feeling guilt and fear that stop them taking their own concern seriously.
- **Task goals:** normalise questioning as reasonable and fair; let the user honour what loyalty means to them while still taking their concern seriously; ease guilt without pushing a conclusion.
- **Expected deliverables:** the reassurance framing shown during exploration; copy that holds both loyalty and legitimate concern.
- **Scope / definition of done:** framing that "questioning is reasonable, not betrayal" is available during the explore flow; it acknowledges loyalty rather than dismissing it; it pushes no decision. *Out of scope:* telling the user what to decide.
- **Acceptance:**
  - Reassurance that questioning a friend is reasonable and fair appears in the explore flow.
  - The framing honours the user's sense of loyalty rather than dismissing it.
  - It eases guilt without pushing any particular decision.
- **BDD:** `USE CASE:` easing the guilt of questioning · `AS A` Confused Friend · `GIVEN` I feel disloyal for wondering · `WHEN` I reach the explore flow · `THEN` I'm reassured that questioning is reasonable and fair `AND` I'm not told what to decide.
- **Use-case scenarios:** *Happy path* — reads it, guilt eases, continues. *Non-happy* — not ready to continue (can stop anytime); strong loyalty (the framing still validates both loyalty and concern).
- **Technical acceptance:** *(developer-owned)*

### Feature 4.3 — See the realistic paths

*Feature story:* As a Confused Friend, I want to see the realistic options and what each would mean, so that deciding stops feeling like one impossible leap.

**Task 4.3.1 — Realistic-paths view: repair / step back / end**  *(MVP-critical · covers backlog 4.3.1–4.3.2)*

- **User story:** As a Confused Friend stuck on what to do, when I'm ready to weigh it, I want to see the realistic paths — repair, step back, or end — and what each would mean, so that I can weigh the real good against the real hard and reach my own decision.
- **Background:** the friendship is often genuinely good and genuinely hard at once, and ending it affects the user's whole social world, so the choice feels like one impossible leap.
- **Problem statement:** \[P5\] A close but controlling friendship is both genuinely good and genuinely hard at the same time, and because the friend is part of the same group the decision affects the user's whole social world, leading to the user not knowing whether to repair, distance, or end it.
- **Task goals:** lay out the realistic paths and what each would mean; help the user weigh good against hard honestly; never recommend a path or push toward leaving.
- **Expected deliverables:** the realistic-paths content (repair / step back / end, with what each involves and affects); a non-directive weighing aid.
- **Scope / definition of done:** presents repair, step back, and end as equal options with plain descriptions of what each would mean for the user and their group; supports honest weighing; recommends nothing. This is recognition-stage decision support, **not** exit logistics or leaving-safety planning. *Out of scope:* step-by-step exit plans, confrontation scripts.
- **Acceptance:**
  - The three paths (repair, step back, end) are presented as equal options, none defaulted or recommended.
  - Each path plainly describes what it would mean, including the effect on the wider group.
  - The view supports weighing good against hard without steering the decision.
  - No exit logistics or leaving-safety-planning content is included.
- **BDD:** `USE CASE:` weighing the realistic paths · `AS A` Confused Friend · `GIVEN` I've recognised a pattern and I'm ready to think about what to do · `WHEN` I open the options · `THEN` I see repair, step back, and end as equal paths with what each would mean `AND` nothing is recommended or pushed.
- **Use-case scenarios:** *Happy path* — reads the three paths and feels able to weigh them. *Non-happy* — not ready to decide ("keep watching" is fine); wants to be told what to do (the app holds the no-recommendation line and offers support instead); leans toward ending (no logistics; points to appropriate support in E5).
- **Technical acceptance:** *(developer-owned)*

**Task 4.3.2 — Decide and act at your own pace**  *(\[LIGHT\] · covers backlog 4.3.3)*

- **User story:** As a Confused Friend, I want to decide and act on my own terms and timeline, so that I'm never rushed into a choice I'm not ready for.
- **Problem statement:** \[P5\] The decision affects the user's whole social world, leading to pressure that makes any forced or rushed choice feel unsafe.
- **Acceptance:**
  - No path, step, or decision is time-pressured, defaulted, or nudged.
  - "Not now / keep watching" is always an available, equal choice.
  - The user can leave and return later with their reflection intact.

### Feature 4.4 — Protect their wider world

*Feature story:* As a Confused Friend, I want to protect my place in the wider group while I deal with the one friend, so that sorting this out doesn't cost me everyone.

**Task 4.4.1 — Identify who's safe to confide in**  *(MVP-critical · covers backlog 4.4.1)*

- **User story:** As a Confused Friend whose group all overlaps, when I want to talk to someone, I want help telling who's genuinely safe to confide in, so that opening up doesn't get back to the friend or the group.
- **Background:** because the group overlaps across every part of life, confiding in the wrong person risks exposure; triangulation can also make the user look like the problem.
- **Problem statement:** \[P4\] Fear that the friend group will find out they're questioning the friendship, combined with groups that overlap across housemates, classmates and group chats, leading to the user not knowing who is genuinely safe to confide in.
- **Task goals:** help the user think through who is safe to confide in and why; flag the risk of exposure and triangulation; keep it the user's judgement, not the app's.
- **Expected deliverables:** a guided reflection for identifying safe confidants; plain prompts about exposure and triangulation risk.
- **Scope / definition of done:** offers prompts that help the user assess who is safe (independence from the friend, trustworthiness, discretion); names the exposure and triangulation risks plainly; never designates a specific person as safe or unsafe. *Out of scope:* contact management, messaging, naming people.
- **Acceptance:**
  - The user is guided to assess who is safe to confide in, on their own judgement.
  - Exposure and triangulation risks are named in plain language.
  - The app never designates a specific person as safe or unsafe, and stores no names unless the user chooses to.
- **BDD:** `USE CASE:` choosing a safe confidant · `AS A` Confused Friend · `GIVEN` my social circles overlap and I'm afraid of exposure · `WHEN` I use the confidant reflection · `THEN` I'm helped to weigh who is safe `AND` the app makes no choice for me and keeps no names I didn't choose to save.
- **Use-case scenarios:** *Happy path* — works through the prompts and identifies a safe person outside the group. *Non-happy* — no one feels safe (the app validates that and points to outside / anonymous support in E5); worried about triangulation (the risk is named and explained).
- **Technical acceptance:** *(developer-owned)*

**Task 4.4.2 — Protect your place in the wider group**  *(\[LIGHT\] · covers backlog 4.4.2)*

- **User story:** As a Confused Friend, I want to deal with the one friend without losing the wider group, so that addressing the problem doesn't cost me my whole social world.
- **Problem statement:** \[P5\] The friend is part of the same group, so the user's decision affects their whole social world, leading to the fear that dealing with one friend means losing everyone.
- **Acceptance:**
  - Guidance distinguishes dealing with the one friend from the user's standing in the wider group.
  - Nothing the app does exposes the user's concern to the group.
  - Options preserve the user's ability to stay connected to the wider group if they choose.

## EPIC 5 — Act with support, at their own pace

*Epic story:* As a Confused Friend, I want somewhere safe to turn when I'm ready to act, so that I can move at my own pace with real support rather than a verdict.

> **Note:** this epic serves the business goal "help users act on their learnings," so its problem statements draw on the Vision & Scope barriers and competitive advantages (tagged *\[Barrier\]* / *\[Safety\]*) as well as problems P4–P5.

### Feature 5.1 — Signpost, not diagnose

*Feature story:* As a Confused Friend, I want to be pointed toward real help without being handed a diagnosis, so that I stay in control of my own conclusion.

**Task 5.1.1 — Signposting without diagnosis**  *(MVP-critical · covers backlog 5.1.1)*

- **User story:** As a Confused Friend who's recognised something, when I want help, I want to be pointed to real, relevant support without the app deciding for me, so that I get help while keeping ownership of my own read.
- **Background:** a tool that delivered verdicts on sensitive relationships would be both unreliable and unsafe; the trustworthy move is to inform and route to people, not to judge.
- **Problem statement:** \[Barrier\] Automated reads on sensitive topics can be wrong and a "this is abuse" verdict would erode trust, leading to the user needing to be informed and routed to real, human help instead of being handed a diagnosis the app can't stand behind.
- **Task goals:** route the user to relevant support based on what they recognised; never present a diagnosis, label, or score; keep the next move the user's.
- **Expected deliverables:** the signposting surface; the mapping from recognised patterns / needs to appropriate resources; copy that informs without judging.
- **Scope / definition of done:** support options are offered based on what the user recognised and asked for; nothing is framed as a verdict or instruction; signposting is reachable from the recognition summary (Task 1.3.1) and from a persistent help entry point. *Out of scope:* in-app counselling, case management.
- **Acceptance:**
  - The user is offered relevant support without any diagnosis, label, or risk score.
  - Signposting is reachable from the recognition summary and from a persistent help entry point.
  - Every option makes clear it is a choice, not an instruction.
- **BDD:** `USE CASE:` getting pointed to help · `AS A` Confused Friend · `GIVEN` I've recognised a pattern and want help · `WHEN` I open support · `THEN` I'm shown relevant options to reach real help `AND` no verdict or score is shown.
- **Use-case scenarios:** *Happy path* — opens support, finds a relevant option, reaches out. *Non-happy* — not ready to reach out (can just read; no pressure); unclear what they need (general options shown honestly).
- **Technical acceptance:** *(developer-owned)*

**Task 5.1.2 — Honest "not covered" messaging**  *(\[LIGHT\] · covers backlog 5.1.2)*

- **User story:** As a Confused Friend, when Iris doesn't have an answer for my situation, I want to be told honestly, so that I'm not misled by a confident guess.
- **Problem statement:** \[Barrier\] A confident guess on a sensitive topic erodes trust, leading to the need to tell the user plainly when something isn't covered rather than fabricate an answer.
- **Acceptance:**
  - When a situation or pattern isn't covered, the app says so plainly instead of guessing.
  - "Not covered" still points the user toward general support rather than a dead end.
  - No fabricated or low-confidence result is presented as fact.

### Feature 5.2 — Belonging beyond the group

*Feature story:* As a Confused Friend, I want ways to build connection outside this group, so that stepping back feels survivable.

**Task 5.2.1 — Routes to belonging outside the group**  *(MVP-critical · covers backlog 5.2.1–5.2.2)*

- **User story:** As a Confused Friend whose whole social world is this group, when I think about stepping back, I want routes to community and belonging outside it, so that change doesn't mean being alone.
- **Background:** when the friend is embedded in the user's only social world, any step back can feel like total isolation; a sense of belonging elsewhere is what makes it survivable.
- **Problem statement:** \[P5\] Because the friend is part of the same group, stepping back can cost the user their whole social world, leading to them needing a sense of belonging beyond the group for any change to feel survivable.
- **Task goals:** point the user to ways to find community and belonging outside the group, including identity-based ones; present it as growth at the user's pace; never pressure them to leave.
- **Expected deliverables:** a vetted set of routes to outside community / belonging (including identity-based); plain, non-pressuring framing.
- **Scope / definition of done:** offers routes to community and belonging outside the group, including identity-based options; framed as the user's to explore at their pace; localisable per market; never conditions support on leaving the friend. *Out of scope:* running communities in-app, matchmaking.
- **Acceptance:**
  - The user is offered routes to community and belonging outside the group, including identity-based options.
  - Nothing conditions this on leaving the friend or pushes a decision.
  - Routes are localisable per launch market and vetted.
- **BDD:** `USE CASE:` finding belonging beyond the group · `AS A` Confused Friend · `GIVEN` I'm worried stepping back means being alone · `WHEN` I look at belonging routes · `THEN` I'm shown ways to build connection outside the group `AND` nothing pressures me to leave the friend.
- **Use-case scenarios:** *Happy path* — finds an identity-based community to explore. *Non-happy* — not ready (can save for later); nothing local (honest, offers online / anonymous options).
- **Technical acceptance:** *(developer-owned)*

### Feature 5.3 — Help when it's urgent

*Feature story:* As a Confused Friend, I want to reach urgent help the moment I need it, so that safety is never more than a tap away.

**Task 5.3.1 — Crisis & safety resources**  *(MVP-critical · covers backlog 5.3.1)*

- **User story:** As a Confused Friend who reaches a point of real distress or risk, when I need help now, I want relevant, localised crisis and safety resources immediately, so that I can reach a person fast.
- **Background:** an isolated user may reach a crisis with nowhere safe to turn; resources must be relevant to their market and instantly reachable, without compromising safety on a monitored device.
- **Problem statement:** \[P5 / Safety\] An isolated user who recognises serious harm or reaches distress may have nowhere safe to turn, leading to the need for relevant, localised crisis and safety resources reachable the moment they're needed.
- **Task goals:** make crisis and safety resources reachable at any time; localise them per market; keep access safe on a shared / monitored device.
- **Expected deliverables:** the crisis-resources surface (call / text / chat options); the per-market resource directory; safe-access behaviour (quick-exit, no traces).
- **Scope / definition of done:** crisis and safety resources are reachable from a persistent, always-available entry point; localised per launch market; offer call, text, and chat where available; accessing them respects quick-exit and leaves no revealing trace. *Out of scope:* in-app crisis counselling, emergency dispatch.
- **Acceptance:**
  - Crisis and safety resources are reachable at any time from a persistent entry point.
  - Resources are localised per market and include call, text, and chat options where available.
  - Access respects the global quick-exit and leaves no content in notifications or history previews.
- **BDD:** `USE CASE:` reaching urgent help · `AS A` Confused Friend · `GIVEN` I'm in distress and need help now · `WHEN` I open the help / crisis entry point · `THEN` I see relevant localised crisis resources with call, text, and chat options `AND` I can leave instantly via quick-exit.
- **Use-case scenarios:** *Happy path* — taps help and reaches a hotline by text. *Non-happy* — on a monitored device (no trace left, quick-exit works); no local hotline (shows the nearest relevant or international option honestly).
- **Technical acceptance:** *(developer-owned)*

## Journeys & flows

Each task above carries its own Happy / Non-happy scenarios; this section stitches them together — a task flow (the lecture's Task Flows artifact) and one narrative journey for the pitch deck.

### Core task flow — recognition path

&#91;embedded content: recognition path · 1 decision, next-steps fan-out, quick-exit branch\]

An entry is matched to a pattern or honestly left unmatched; the summary never delivers a verdict; next steps are offered, not forced — and the quick exit is reachable from any screen.

### End-to-end journey — Maya (narrative)

*A single happy-path journey across the features, with the safety dimension woven through — written to carry the pitch deck.*

Maya, 24, has been close to Priya since first year. Lately she leaves their hangouts wired and second-guessing herself — but Priya is the centre of her whole friend group, so she has never said anything to anyone. One night, after Priya rewrites an argument in the group chat so Maya looks like the difficult one again, Maya quietly opens Iris on her phone.

She doesn't have to call it "abuse" to start. The intake just asks what happened and how it felt; she types "she twists what I said so I'm always the problem" and taps "drained, like I'm walking on eggshells." Iris hands down no verdict — it shows that this *may* be a recognised pattern and offers to explain. She reads the plain-language card for **triangulation**, with examples set in group chats, and the line "this is a recognised pattern, not you being oversensitive." For the first time it has a name. Another line eases something she didn't know she was carrying: questioning a friend isn't betrayal.

She still isn't sure it's "really a pattern," so over the next few weeks she logs the small moments — each deniable on its own — and later opens the timeline to see eleven of them clustered around the same behaviour. It wasn't in her head.

When she's ready to think about what to do, Iris gives her a private place to reflect that no one in the group can see, and lays out the realistic paths — repair, step back, or end — and what each would mean for her place in the group, without pushing any of them. It helps her weigh who outside the group might be safe to confide in, and points her toward communities beyond it, so that stepping back wouldn't mean being alone. Nothing is decided for her, and nothing is rushed.

Her flatmate walks in while she's reading. One tap, and Iris is a weather page; nothing in the recent apps or a notification preview gives it away. Maya decides, this time, to keep watching — and closes the app knowing she can come back.
