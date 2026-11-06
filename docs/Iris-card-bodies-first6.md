# Iris — card bodies (the first 6 cards)

Bodies for the six cards you already created, in your 8-section format (Background · User Story · Problems to Solve · Task Goals · Expected Deliverables · Use Cases to Support · Acceptance · Technical Requirements). All six are full tasks. BDD omitted (it's in the User Requirements doc); Scope / definition of done is folded into Acceptance.

---

## task 1.1.1 combined intake

**Background:** Confused Friends often can't name "abuse," and many can describe either an event or a feeling but not both; forcing one lens — or the label — stops them at the door.
**User Story:** As a Confused Friend, when something with my friend leaves me unsettled, I want to note what they did and/or how it made me feel in one place, so that I don't have to decide it's "abuse" before I can start.
**Problems to Solve:** [P1] Friendship is held together and shown through choice and closeness, so the signals of a controlling friend and a caring friend get mixed up, leading to the user being unable to tell whether the behaviour is harmful or whether they're overreacting. [P2] The language for this harm is recent and search results assume a romantic partner, leading to the user having no everyday words to describe what's happening when they first try.
**Task Goals:** Let the user start from wherever they are (event, feeling, or both); capture the behaviour→feeling pairing the pattern-match depends on; never require the "abuse" frame.
**Expected Deliverables:** The intake flow; a data model for a paired behaviour + feeling entry; plain-language prompts with friendship examples.
**Use Cases to Support:** *Happy path* — enters both → saved → prompted to see the pattern. *Non-happy* — only a feeling (proceeds); only a behaviour (proceeds); nothing entered (gentle "add at least one"); quick-exits mid-entry (nothing left on screen).
**Acceptance:**
- The user can create an entry with a behaviour, a feeling, or both; at least one is required.
- Prompts and examples are written for friendships and social life, not romantic partners.
- The word "abuse" appears nowhere in the entry flow.
- The behaviour and feeling are stored as a linked pair for the pattern-match step.
- One task per screen; the global quick-exit is reachable throughout.
- *Scope / done when:* a paired behaviour + feeling entry (neither required, at least one) saved on-device and fed to the match step. Out of scope — batch import, voice input.

**Technical Requirements:** Developer-owned (data model, on-device storage).

---

## task 1.1.2 pattern-match read

**Background:** The recognition moment is linking a concrete behaviour + feeling to a named, established pattern; an over-confident or wrong read would erode trust — a key barrier — so the read must stay honest.
**User Story:** As a Confused Friend who has described what happened and how it felt, when I ask what it means, I want to see whether it matches a recognised pattern of harm, so that I'm not left stuck at "am I overreacting?"
**Problems to Solve:** [P1] Friendship is held together and shown through choice and closeness, so the signals of a controlling friend and a caring friend get mixed up, leading to the user being unable to tell whether what they just described is harmful or whether they're overreacting.
**Task Goals:** Return whether the input resembles one or more recognised patterns; express honest uncertainty; never deliver a verdict or score.
**Expected Deliverables:** The result / read view; the mapping from intake input to candidate patterns; honest-uncertainty copy.
**Use Cases to Support:** *Happy path* — entry clearly matches guilt-tripping → shows it + evidence + library link. *Non-happy* — ambiguous entry ("this isn't a clear match, here's what to watch"); matches several patterns (shows all, not just one); user disagrees (can dismiss; nothing asserted as fact).
**Acceptance:**
- The read names zero or more recognised patterns that match the entry, each tied to the user's own words.
- Results are framed as "this may be a pattern," never "you are being abused" or a score.
- A "nothing clearly matches" result is shown honestly, not forced into a pattern.
- Each named pattern links to its plain-language library entry (E2).
- *Scope / done when:* an honest candidate-pattern read tied to the user's words, with library links. Out of scope — multi-incident trend analysis (that is the log, E3).

**Technical Requirements:** Developer-owned (matching approach: on-device / rule-based vs model, per open question T13).

---

## task 1.2.1 friends can be abusive

**Background:** Cultural conditioning treats friends as inherently safe and questioning them as betrayal; this is a top reason Confused Friends dismiss real harm.
**User Story:** As a Confused Friend who was taught friends are the safe ones, when I first use Iris, I want plain framing that a friend can be harmful and that questioning a friendship is reasonable, so that I don't dismiss my concern as disloyalty.
**Problems to Solve:** [P1] When people learn about abuse, the examples are about couples and families, and everyone treats friends as the safe ones, leading to the user being unsure a friend can even be abusive. [P4] Close friends expect loyalty and questioning a friend is seen as betrayal, leading to the user feeling guilt and fear about even questioning the friendship.
**Task Goals:** Establish, early and gently, that friendship abuse is real and recognised, and that questioning is legitimate; ease the guilt that blocks recognition.
**Expected Deliverables:** The framing content shown early in the experience; real friendship examples; reassurance copy.
**Use Cases to Support:** *Happy path* — reads the framing, feels permission to continue. *Non-happy* — skips it (still proceeds); returns later to re-read it (reachable any time).
**Acceptance:**
- Framing that "a friend can be abusive" appears before deep content, in plain language with real friendship examples.
- A "questioning a friend is reasonable, not betrayal" reassurance is present.
- Neither pressures the user toward a conclusion.
- The content is skippable and reachable again later.
- *Scope / done when:* upfront "friends can be abusive" + "questioning isn't betrayal" framing with friendship examples, non-directive. Out of scope — the tactic definitions themselves (E2's library).

**Technical Requirements:** Developer-owned.

---

## task 1.3.1 recognition summary & reframe

**Background:** The research's core mechanism — shifting "what's wrong with me?" to "what was done to me?" — is what turns recognition into self-trust; self-blame otherwise keeps the user stuck.
**User Story:** As a Confused Friend who has recognised some patterns, when I reach a summary, I want it framed as what was done to me rather than what's wrong with me, so that I can trust my own read enough to act or to keep watching.
**Problems to Solve:** [P3] Each thing the friend does is small by itself, spread over months, and the friend often tells their own version of events, so small moments get fuzzy to remember, leading to the user doubting their own memory and perception, and not trusting their read enough to act on it.
**Task Goals:** Present recognised patterns as external actions, not personal failings; leave the user trusting their read enough to choose a next step (including "keep watching"); never a verdict.
**Expected Deliverables:** The summary view; the reframe copy; the hand-off to log / explore-options / support (E3–E5).
**Use Cases to Support:** *Happy path* — recognises patterns → validating summary → chooses to start a log. *Non-happy* — recognised nothing clear (summary validates the act of checking, offers to return); closes immediately (no nagging); wants to act now (support is one tap).
**Acceptance:**
- The summary lists only patterns the user recognised, framed as external actions, not personal failings.
- No verdict, label, or risk score appears.
- The summary offers, never forces, next steps: log, explore options, find support, or close.
- Language is validating, never pitying or alarming.
- *Scope / done when:* a validating, verdict-free summary of recognised patterns with optional next steps. Out of scope — the next-step content itself (E4 / E5).

**Technical Requirements:** Developer-owned.

---

## task 2.1.1 the tactic library content

**Background:** The vocabulary for this harm is new and almost always framed around romantic partners, so friends have nowhere to look up what's happening to them.
**User Story:** As a Confused Friend, when I'm trying to understand what's going on, I want to read plain-language explanations of the patterns that happen in friendships, so that I can put a clear name to my experience without having to be an expert.
**Problems to Solve:** [P2] The language for this harm is recent, so it is still new to everyday life, and the words that exist assume a romantic partner, leading to the user having no words that fit a friendship to name what's happening. [P2] Romantic and family relationships bind people together through home, law, money and children, so the concepts grew up around them, leading to the friendship versions of these patterns going unnamed.
**Task Goals:** Give each relevant pattern a plain-language name and explanation written for friendships; cover the core friendship tactics; keep it readable for a distressed, non-expert reader.
**Expected Deliverables:** The library content (an entry per tactic); the entry template (name, plain definition, friendship framing); the taxonomy of tactics covered.
**Use Cases to Support:** *Happy path* — opens "triangulation," recognises it immediately. *Non-happy* — can't find a matching pattern (the library says, honestly, what it does and doesn't cover); a pattern is close but not exact (the entry is clear enough to rule it in or out).
**Acceptance:**
- Every listed tactic has an entry with a plain-language name and a short definition written for friendships, not romance.
- Each entry names the framework it is grounded in.
- No entry requires prior knowledge or jargon to understand.
- Entries are reachable from a recognition read (task 1.1.2) and browsable on their own.
- *Scope / done when:* entries for triangulation, exclusion / freeze-outs, possessiveness & control, love-bombing, guilt-tripping (FOG), isolation, and gaslighting — each plain-language, friendship-framed, and grounded. Out of scope — the worked examples (2.2.1) and the "is it real" assurance (2.3.1).

**Technical Requirements:** Developer-owned (content storage, search / index).

---

## task 2.2.1 friendship examples & subtle-behaviour matching

**Background:** Generic or romantic examples don't land; harm in friendships is often subtle and "normal-seeming," so people need concrete, familiar examples to recognise it.
**User Story:** As a Confused Friend, when a pattern's definition still feels abstract, I want examples set in friendships, group chats and social life, so that I can match my own "normal-seeming" experience to the right name.
**Problems to Solve:** [P2] The words that exist assume a romantic partner and the language is still new to everyday life, leading to the user not recognising their own friendship experience in the available examples. [P1] A controlling friend and a caring friend can look alike, leading to subtle, normal-seeming behaviour being hard to match to a named tactic.
**Task Goals:** Give each pattern concrete friendship / social examples; help the user map subtle behaviour to the right tactic; keep examples realistic, not extreme.
**Expected Deliverables:** Example sets per tactic (friendships, group chats, socials); the mapping from each example to its tactic.
**Use Cases to Support:** *Happy path* — reads a group-chat example and recognises her own situation. *Non-happy* — none of the examples fit (she can browse other tactics; honest "this may not be your pattern"); an example feels too extreme (milder examples are present too).
**Acceptance:**
- Each tactic has concrete examples set in friendships, group chats, or social life.
- Examples include subtle, "normal-seeming" behaviour, not just obvious cases.
- A user can get from an example to the named tactic it illustrates.
- No example uses a romantic-couple framing.
- *Scope / done when:* each entry carries two or three friendship / social examples, including subtle cases, each linked to its tactic. Out of scope — the user's own logged incidents (E3).

**Technical Requirements:** Developer-owned.
