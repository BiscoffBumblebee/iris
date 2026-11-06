# Epics and Features — Iris

Oct 29, 2026 · @Lucy · MVP #1: Confused Friend

## Overview & MVP scope

Iris helps someone who is doubting a friend see the pattern clearly and privately — before they ever have to call it "abuse." MVP #1 serves one person deeply: the Confused Friend.

- **Primary persona:** the Confused Friend — caught in self-doubt about a friendship, unsure whether the behaviour is harmful or whether they are overreacting, and unsure a friend can even be abusive.
- **The hero:** a plain-language, friendship-specific library that lets people *name* what is happening (Epic 1). Naming is the research-backed first step to recognition.
- **What this release delivers (the three V&S value areas):** help the user (1) gain clarity about their own reality and hold it steady over time, (2) put words to the experience without the romantic framing, and (3) explore realistic options and decide next steps privately, without fear of exposure.
- **In scope:** recognition & naming, a device-local pattern log, private options / decision support, safety & privacy, support & signposting, trauma-informed onboarding, and an accessible, calm experience.
- **In scope but bounded:** exploring realistic paths — repair, step back, or end a friendship — and finding safe people to confide in, offered privately and without pushing. This is recognition-stage decision support, **not** exit logistics or leaving-safety planning (that intimate-partner research transfers poorly to friendship).
- **Out of scope (roadmapped):** the Trapped Professional (workplace) and Second-Guesser (family) audiences; community / peer features; cloud sync and multi-device accounts.
- **Guardrail:** Iris recognizes patterns and signposts. It never diagnoses, scores risk, or decides for the user.

## Assumptions & dependencies

- **Persona confirmed:** the Vision & Scope confirms the Confused Friend is the *person experiencing* possible abuse inside a friendship (first person) — "someone doubting a friend," questioning the friendship, worried about losing the whole group. Every user story is written in that voice.
- **One audience, deep:** MVP #1 serves only the Confused Friend; the Power & Control, coercive-control, and FOG framings stay general so the library extends to family and workplace later.
- **Device-local first:** the pattern log and any journal are stored on-device by default, never in the cloud — a tech-safety requirement and an architecture / cost driver in the V&S.
- **Signpost, never diagnose:** automated reads on sensitive topics can be wrong and erode trust, so Iris names patterns and points to help rather than returning a verdict (a V&S barrier and a competitive advantage).
- **Ethics guardrail:** no recruiting people in active abuse; content is grounded in published research and reviews of existing apps.
- **Now aligned with the Vision & Scope** for business goals, KPIs, barriers, and costs — the earlier open dependency is resolved. Remaining questions are listed in the final section.

## How this backlog is organised

Following the Tech Fleet example, Iris's backlog is split in two: a **functional** backlog of what Iris does for the Confused Friend (Epics 1–5, mapped to the three Vision & Scope value areas and problems P1–P5), and a **non-functional / technical** backlog of the safety, privacy, security, accessibility, trust, and delivery requirements every functional feature must meet (T1–T13). Functional outcomes are drawn from the Vision & Scope outcome table; non-functional items from its costs, barriers, and competitive-advantage notes.

## FUNCTIONAL BACKLOG

### EPIC 1 — The user can tell whether this is a real, recognised pattern  *(Value 1 · P1)*

**1.1 Recognise through feelings or behaviour**

- 1.1.1 — The user can start from how they feel in the friendship, without first accepting the word "abuse."
- 1.1.2 — The user can also start from what the friend does, through concrete behaviour set in friendship and social life.
- 1.1.3 — The user can tell whether what they are experiencing matches a recognised pattern of harm, instead of being stuck in "am I overreacting?"

**1.2 Understand that a friend can be abusive**

- 1.2.1 — The user understands that a friend, not only a partner or relative, can be abusive, so they stop dismissing the possibility.
- 1.2.2 — The user sees clear, upfront framing, with real friendship examples, before any heavy content.

**1.3 A read they can trust and act on**

- 1.3.1 — The user receives recognition framed as "what was done," not "what is wrong with me."
- 1.3.2 — The user trusts their own read enough to act on it, or to keep watching, without needing someone else to confirm it first.

### EPIC 2 — The user can name what is happening, in words that fit a friendship  *(Value 2 · P2)*

**2.1 A friendship-specific naming library**

- 2.1.1 — The user can put a clear name to what is happening, in words that fit a friendship.
- 2.1.2 — The user meets these words as plain, everyday language, without having to be an expert or go searching.
- 2.1.3 — The library names friendship-relevant tactics: triangulation, exclusion, possessiveness, love-bombing, guilt-tripping (FOG), isolation, and gaslighting.

**2.2 Examples set in their world**

- 2.2.1 — The user sees examples that match their world — friends, group chats, and social life — rather than a romantic couple.
- 2.2.2 — The user can match subtle, "normal-seeming" behaviour to a named tactic.

**2.3 Patterns that are real, and shareable**

- 2.3.1 — The user understands these named patterns are real and recognised, not something they imagined or invented.
- 2.3.2 — The user can explain what is happening to someone they trust, in language that fits, if and when they choose.

### EPIC 3 — The user keeps a steady understanding over time  *(Value 1 · P3)*

**3.1 Capture incidents privately**

- 3.1.1 — The user can record what happened quickly, while it is fresh, on their own device.

**3.2 See one connected pattern**

- 3.2.1 — The user can see their separate experiences as one connected pattern, rather than a string of small, forgettable incidents.
- 3.2.2 — The user can link an incident to a named tactic from the library.

**3.3 Memory that holds up**

- 3.3.1 — The user's confidence in their own memory holds up over time, even when the friend or others deny or minimise what happened.

### EPIC 4 — The user can explore options and decide privately  *(Value 3 · P4, P5)*

**4.1 A private place to think**

- 4.1.1 — The user has a private, outside-the-group place to think things through, so what they explore stays with them.
- 4.1.2 — The user can get perspective in private, sharing only when and with whom they choose.

**4.2 Questioning without guilt**

- 4.2.1 — The user understands that questioning a friend's behaviour is reasonable and fair, so the guilt and fear ease.
- 4.2.2 — The user can honour what loyalty means to them and still take their own concern seriously.

**4.3 See the realistic paths**

- 4.3.1 — The user can see the realistic paths — repair, step back, or end — and what each would mean, so the choice stops feeling like one impossible leap.
- 4.3.2 — The user can weigh the real good against the real hard honestly, and reach the decision that is right for them.
- 4.3.3 — The user can decide and act at their own pace and on their own terms, free to choose any path.

**4.4 Protect their wider world**

- 4.4.1 — The user can tell who is genuinely safe to confide in.
- 4.4.2 — The user can protect their place in the wider group while dealing with the one friend.

### EPIC 5 — The user can act with support, at their own pace  *(Business goal: act on learnings)*

**5.1 Signpost, never diagnose**

- 5.1.1 — The user is informed and signposted without being given a diagnosis; the user decides.
- 5.1.2 — The user is told honestly when something is not covered, instead of getting a guess.

**5.2 Belonging beyond the group**

- 5.2.1 — The user can find routes to community and belonging outside the group, including identity-based ones.
- 5.2.2 — The user has, or can grow, a sense of belonging beyond this one group, so stepping back feels survivable.

**5.3 Help when it is urgent**

- 5.3.1 — The user can reach relevant crisis and safety resources, localised per market, when they need them.

## NON-FUNCTIONAL / TECHNICAL BACKLOG

These requirements apply across every functional feature. For Iris they are not polish — safety, privacy, and the no-diagnosis guardrail are the reasons the product can exist at all.

### T1 — Safety on shared or monitored devices

**T1.1 Discreet presence**

- T1.1.1 — Nothing in the app reveals its purpose to an onlooker.
- T1.1.2 — A quick-exit leaves fast and lands on a neutral page; it is taught on the landing page, because users do not recognise it on their own.
- T1.1.3 — A fast wipe clears the app's data in one action.

**T1.2 Access protection**

- T1.2.1 — An optional PIN / biometric gate protects entry and the log, independent of the device passcode.

**T1.3 Safe notifications**

- T1.3.1 — Notifications never show content in previews.

### T2 — Privacy & data ownership

**T2.1 Account-optional, no identity**

- T2.1.1 — Core recognition works with no account, email, or sign-up.
- T2.1.2 — Any account is undiscoverable and opt-in; location and contacts are never requested; defaults are set to privacy.

**T2.2 Local-first data**

- T2.2.1 — The log and journal are stored on the user's own device by default, with no cloud copy.
- T2.2.2 — The user can delete all stored data in one action.

**T2.3 Opt-in external processing**

- T2.3.1 — By default, no user content leaves the device.
- T2.3.2 — If input analysis uses a model, content is sent only after explicit, informed consent, and only the minimum needed.
- T2.3.3 — The product complies with UK / EU data protection (GDPR); a privacy-by-design review passes before each release.

### T3 — Trust, accuracy & the no-diagnosis guardrail

**T3.1 No verdicts**

- T3.1.1 — No screen outputs a diagnosis, label, or risk score; outputs name patterns and offer resources.

**T3.2 Honest uncertainty**

- T3.2.1 — Reads are framed as "this may be a pattern"; low-confidence or uncovered cases are shown as uncertain, not as fact.

**T3.3 Grounded content**

- T3.3.1 — Every pattern is grounded in an established framework (Power & Control, coercive control, or FOG).

### T4 — Trauma-informed experience

**T4.1 Safety-first onboarding**

- T4.1.1 — First run teaches the quick-exit and offers the PIN before any abuse content.
- T4.1.2 — The app states plainly what it does and does not do.

**T4.2 User-paced, no surprises**

- T4.2.1 — Content warnings precede heavy material; nothing autoplays or auto-advances.
- T4.2.2 — The user can pause or exit at any point.

**T4.3 Trust through transparency**

- T4.3.1 — Data handling, retention, and permissions are explained in plain language where they matter.

### T5 — Accessibility & inclusive design

**T5.1 Standards**

- T5.1.1 — The app meets WCAG 2.2 AA and is reviewed through the COGA cognitive-accessibility lens.

**T5.2 Cognitive load**

- T5.2.1 — Plain language, one task per screen, and generous white space throughout.
- T5.2.2 — Navigation and labels are stable; there are no surprise actions; feedback and progress are always clear.

### T6 — Expert co-design & efficacy (release gate)

**T6.1 DV-advocate / clinician review**

- T6.1.1 — Recurring co-design and threat-modelling with a DV advocate or clinician.
- T6.1.2 — DV-advocate sign-off is required before release.

**T6.2 Usability evidence**

- T6.2.1 — The quick-exit is confirmed understood in usability testing with retrospective participants.

### T7 — Content & signposting directory

**T7.1 Tactic-library upkeep**

- T7.1.1 — The plain-language, friendship-first tactic library is written and kept current.

**T7.2 Vetted signposting**

- T7.2.1 — A per-market signposting / helpline directory is vetted and kept up to date.

### T8 — Delivery, hosting & reach

**T8.1 Quick-exit-friendly delivery**

- T8.1.1 — A quick-exit-friendly landing page and low-cost hosting, kept low by device-local storage.

**T8.2 Compatibility**

- T8.2.1 — The app works across current browsers and from small phone widths up, with no horizontal scrolling.

### T9 — Sustainability, legal & compliance

**T9.1 Free & maintained**

- T9.1.1 — The product stays free, private, and account-optional; upkeep of the library, helpline routes, legal information, and security is planned and resourced.

**T9.2 Legal & localisation**

- T9.2.1 — A duty-of-care review, any open-source licensing, and per-market localisation of helplines and legal framing are completed.

### T10 — Observability (privacy-safe)

**T10.1 Content-free metrics**

- T10.1.1 — Any telemetry is anonymous, aggregate, content-free, and opt-in, supporting the reach KPIs without storing identity.

### T11 — Security & secure coding

**T11.1 Safe client**

- T11.1.1 — Content the user types or pastes is sanitised and rendered as text, never executed.
- T11.1.2 — A strict Content-Security-Policy and subresource integrity on any third-party assets; HTTPS only; no user content in URLs.

**T11.2 Secrets & supply chain**

- T11.2.1 — Any secrets live in platform stores with least privilege; dependencies are pinned, audited, and scanned in CI.

**T11.3 Egress control**

- T11.3.1 — If a server path exists, it may call only its named services, with no arbitrary outbound requests.

### T12 — Accuracy & traceability

**T12.1 Evidence-backed reads**

- T12.1.1 — Every recognised pattern is backed by the user's own input and a named framework rule; nothing is shown without its basis.

**T12.2 No fabrication**

- T12.2.1 — The app never invents a tactic, example, or mapping outside the grounding frameworks; uncovered cases are shown as uncertain.

**T12.3 Measured quality**

- T12.3.1 — A labelled set of friendship scenarios with expected reads exists; a precision-weighted accuracy threshold is met before release and re-checked on every change.

### T13 — Opt-in model path & inference gateway  *(conditional — only if input analysis uses a model)*

**T13.1 Secure, grounded gateway**

- T13.1.1 — Any model call runs server-side through a gateway that holds no accounts and logs no user content; keys never reach the client.
- T13.1.2 — The user's text is treated as untrusted; instructions embedded in it are never followed (prompt-injection defence).

**T13.2 Validated output & fallback**

- T13.2.1 — Model output is schema-validated and constrained to the grounding frameworks; on failure or declined consent, the app falls back to the on-device read.

## Post-MVP roadmap

Two further audiences follow, each a future release that reuses Iris's functional engine and the whole non-functional backlog. Each mainly adds content — examples, framing, resources — not new architecture.

### Release 2 — Second-Guesser (family)

- Recognising control in family relationships, with FOG-forward framing (obligation and guilt dominate family ties).
- "You can't leave a parent" reframes: recognition and boundaries without exit pressure.
- Family-context examples across the naming library; boundary-focused support resources.
- Note: coercive-control law covers family only in some jurisdictions.

### Release 3 — Trapped Professional (workplace)

- Recognising workplace abuse and mobbing (weaponised incompetence, mobbing, moral harassment).
- An evidence log framed for records / HR, with a different retention and risk profile from the personal log.
- Routing to EAP and employment resources rather than DV hotlines; workplace-specific legal framing.
- Note: the workplace is a separate legal regime; keep its resources and framing distinct.

## Traceability & open questions

Functional epics trace to the Vision & Scope value areas and problems; non-functional items trace to its costs, barriers, and competitive advantages.

| Backlog area | Grounded in (V&S + research) |
| --- | --- |
| Functional E1 — Clarity | Value 1; P1; research B1, B4, A3–A4 |
| Functional E2 — Naming | Value 2; P2; research A3–A4, B4, F |
| Functional E3 — Over time | Value 1 (steady understanding); P3; research F, D4 |
| Functional E4 — Explore & decide | Value 3; P4, P5; V&S use cases |
| Functional E5 — Act with support | Business goal "act on learnings"; competitive advantage; crisis note |
| Non-functional T1–T2 | V&S costs (safety engineering); competitive advantage (safety, account-optional); research D4 |
| Non-functional T3 | Competitive advantage (signpost, not diagnose); barrier (wrong reads erode trust) |
| Non-functional T4–T5 | Research C, D1–D3; V&S costs (design, UX & accessibility) |
| Non-functional T6 | V&S costs (expert involvement); barrier (efficacy rests on DV review); KPI guardrail gate |
| Non-functional T7–T10 | V&S costs (content, hosting, legal, ongoing); KPI observability |
| Non-functional T11–T13 | the instructor's technical benchmark + research; barrier (wrong reads erode trust); T13 is conditional on the model-path decision |

**KPI alignment (from the Vision & Scope).** Reach (visits, % reaching the recognition entry point, referrals) → Epics 1 & 5. Recognise & name (% completing a read, % using the library) → Epics 1–2. Turn recognition into change safely (confidence lift, next step taken) → Epics 3–4. Trust (rated accuracy, would-recommend) → T3. Guardrail gates (privacy-by-design, quick-exit understood, DV sign-off) → T2, T1, T6.

**Open questions:**

- [ ] Is the pattern log (Epic 3) in MVP #1, or deferred? The V&S lists a device-local log as a core cost, which suggests it is in.
- [ ] Minimum viable tactic set for launch: the seven friendship tactics above, or a smaller core?
- [ ] Platform: web-first (quick-exit works best on web) vs native app — affects T1 and T8.
- [ ] Does input analysis use a model (T2.3), or is matching fully on-device / rule-based? This shapes privacy and cost.
- [ ] How much of the realistic-paths content (Epic 4.3) is in MVP vs roadmap, given the "no exit planning" boundary?

*Source: drawn from the Vision & Scope FigJam (vision, audience, problems P1–P5, value areas, business goals, barriers, costs, KPIs, use cases) and the uploaded research reference. Structure follows the instructor's functional / non-functional example.*
