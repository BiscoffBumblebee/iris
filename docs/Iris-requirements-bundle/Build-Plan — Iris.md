# Build Plan — Iris

Oct 31, 2026 · @Lucy · MVP #1: Confused Friend

## Overview

This is the build order for Iris MVP #1 (the Confused Friend). It turns the Vision & Scope and the functional / non-functional backlog into a sequence: what to build first, what to prove before building on it, and what gates the launch. It follows the phase shape of the instructor's example but is re-sequenced for Iris's own risk profile, where safety and the no-diagnosis guardrail — not raw capability — are the highest risk.

Each build item references the backlog it delivers: **E#** = a functional epic (E1 Clarity, E2 Naming, E3 Over time, E4 Explore & decide, E5 Act with support) and **T#** = a technical / non-functional item (T1 Safety … T13). Items are numbered within each phase; the phase order is itself the build order.

## Sequencing rationale

Five principles decide the order, and they are where this plan departs from a generic "prove the engine, then build the UI" plan:

1. **Safety rails before any content.** You cannot put a single line of abuse content in front of anyone — including testers — until the device is safe to hold and leave. Quick-exit, PIN, device-local storage, and fast wipe are built in Phase 0, not bolted on in Phase 3. For most apps safety is hardening; for Iris it is a precondition for existing (T1, T2).
2. **The guardrail is a design constraint, not a feature.** "Signpost, never diagnose" shapes the engine's output from the first line of code. The engine is built to name patterns and express honest uncertainty — never a verdict or risk score — so we never have to retrofit the guardrail out of a working classifier (T3).
3. **Measure before you build the engine.** The eval and safety-test harness comes first, so recognition is tuned against labelled friendship scenarios from day one. Iris optimises for **precision over recall**: a false "this is abuse" read erodes trust worse than a missed one, and trust is a named Vision & Scope barrier.
4. **Expert co-design starts in Phase 0, not at the gate.** DV-advocate / clinician review is treated as a principle, so the cadence and the release-gate sign-off are set up before the engine exists — the research calls this a principle, not a nicety (T6).
5. **Prove recognition before building the product around it.** The on-device recognition engine and the friendship-specific library are the core bet. Phase 2's surface is only built once Phase 1 has shown recognition is accurate, private, and trusted.

## Phase 0 — Foundations, safety rails & ethics  *(before any user-facing content)*

*Rationale:* safety, privacy, and expert involvement are preconditions for Iris, not later polish. Nothing — not even a usability test — can happen with real abuse content until the device is safe to hold and leave, and the grounding content and the way we measure it must exist before the engine does.

1. **Project rails** — repo, TypeScript, hosting (preview + production), secrets in environment config, and the license in place. *(T8, T9)*
2. **Privacy baseline** — a device-local storage layer with one-tap clear-all, the "no user content leaves the device by default" guarantee, CSP, and dependency pinning. *(T2, T11)*
3. **Safety rails** — quick-exit (taught on the landing page), PIN / biometric gate, fast wipe, discreet presence, and content-free notifications. Built first, because nothing else can be tested safely without them. *(T1)*
4. **Engage the DV advocate / clinician** — set up the recurring co-design cadence and the release-gate sign-off now, while the design is still soft. *(T6)*
5. **Content & framework foundation** — fix the grounding frameworks (Power & Control, coercive control, FOG) and draft the friendship-first tactic taxonomy that both the engine and the library depend on. *(T3.3, T7, E2)*
6. **Evaluation & safety-test harness** — a labelled set of friendship scenarios with expected recognised patterns, a precision-weighted accuracy target, and a safety / threat-test checklist. Built before the engine so recognition is measurable from day one. *(T3, T12, T6.2)*

## Phase 1 — Prove recognition  *(highest risk first)*

*Rationale:* Iris's core bet is recognising a friendship pattern accurately, grounded in real frameworks, without ever sounding like a verdict. If recognition is wrong or feels like a diagnosis, trust collapses — a named barrier. Prove it on-device and private before building the product around it.

1. **Recognition engine (on-device, private by default)** — effects-based and behaviour-based entry → match to candidate tactics, output as named patterns with honest uncertainty ("this may be a pattern"), never a verdict or score. *(E1, T2, T3)*
2. **Friendship-specific tactic library** — write the full plain-language entries with group-chat / social examples, each grounded in a framework and reviewed by the DV advocate. *(E2, T7)*
3. **Recognition summary & framing** — the "what was done, not what is wrong with me" reframe, plus the "a friend can be abusive" and "questioning is not betrayal" framing. *(E1, E4.2)*
4. **Prove it** — run the eval + safety harness against the engine; tune for precision (minimise false reads); confirm no screen produces a verdict; DV-advocate review of the outputs. Do not build the UI around a recognition you have not proven. *(T3, T12, T6)*

## Phase 2 — Make it usable  *(the product surface)*

*Rationale:* only once recognition is trustworthy do we build the surface around it. Every screen is trauma-informed and one task at a time, so the usability work and the safety work stay the same work.

1. **Trauma-informed onboarding** — teaches the quick-exit, offers the PIN, states what Iris does and does not do, shows content warnings, and is fully user-paced. *(T4, E1.4)*
2. **Recognition flows** — the effects path and the behaviour path, one task per screen, in plain language. *(E1)*
3. **Tactic library UI** — browsable entries with friendship examples, the "real and recognised" framing, and matching subtle behaviour to a named tactic. *(E2)*
4. **Pattern log** — device-local quick capture, the accumulation / timeline view, tag-to-tactic, and the storage-risk warning. *(E3, T1, T2)*
5. **Explore options & decide privately** — a private reflection space, the realistic-paths view (repair / step back / end) offered without pushing, safe-confidant guidance, and words to share. *(E4)*
6. **Support & signposting** — no-diagnosis signposting, routes to belonging outside the group, and localised crisis resources. *(E5)*

## Phase 3 — Trust, accessibility & launch-readiness

*Rationale:* Iris lives or dies on trust and safety. This phase proves the non-functional promises before anyone vulnerable relies on the product.

1. **Accessibility pass** — WCAG 2.2 AA plus a COGA cognitive-load review, and a plain-language copy pass. *(T5)*
2. **Trust & transparency** — plain-language data handling, retention, and permissions; the privacy-by-design review passes. *(T2, T4.3)*
3. **Safety hardening & threat-model review** — confirm the quick-exit is understood in usability testing (retrospective participants), verify fast wipe, monitoring-risk warnings, and no content in notifications. *(T1, T11, T6.2)*
4. **Observability & the opt-in model path** — content-free, opt-in telemetry; if any input analysis uses a model, the consent gate, minimal egress, and GDPR review. *(T10, T13, T2.3)*
5. **Performance & compatibility** — across current browsers and from small phone widths up, with no horizontal scroll. *(T8.2)*
6. **Legal & sustainability** — duty-of-care review, licensing, per-market helpline localisation, and the upkeep plan. *(T9)*

## Phase 4 — Launch  *(gated)*

*Rationale:* launch is a gate, not a date. Nothing ships until the DV advocate signs off and the eval + safety tests pass.

1. **Release gate & launch** — seed the MVP tactic set and one market's helpline directory end-to-end; run the eval + safety harness once more as the release gate; obtain DV-advocate sign-off; deploy; then watch the content-free reach and recognition metrics. *(gates: T3, T12, T6, T10)*

## Risks addressed by sequencing

The plan's order is chosen to retire the Vision & Scope barriers as early as possible. Each barrier and where it is handled:

| Barrier (V&S) | How the plan addresses it | Phase |
| --- | --- | --- |
| Automated reads can be wrong, eroding trust | Eval harness built first; engine tuned for precision; DV review of outputs | 0, 1 |
| Safety on shared / monitored devices is a must | Safety rails built before any content; threat-model review before launch | 0, 3 |
| Efficacy rests on DV-advocate review | Co-design from Phase 0; advocate sign-off is the release gate | 0, 4 |
| "This may be a pattern" feels less satisfying than a verdict | Honest-uncertainty framing and the reframe designed into the engine, not patched on | 1 |
| Audience is hard to reach / cannot search safely | Quick-exit-friendly landing, discreet presence, content-free reach metrics | 0, 3, 4 |
| Ethics guardrail + privacy limit normal validation | Labelled scenarios and retrospective-participant testing instead of recruiting people in active abuse | 0, 3 |
| Research is romantic-relationship-centric | Friendship-first taxonomy and library, DV-reviewed | 0, 1 |
| Sustainability / duty of care for a free product | Low-cost device-local architecture; upkeep and legal plan | 0, 3 |

## Dependencies & open questions

Four decisions from the Epics & Features backlog change this plan and are worth settling early:

- [ ] **Platform (web-first vs native)** — decides the Phase 0 safety-rail approach (quick-exit and fast wipe behave differently on web vs native).
- [ ] **Does input analysis use a model?** — decides whether the opt-in inference gateway (T13) in Phase 1 / 3 is built at all, or matching stays fully on-device / rule-based.
- [ ] **Minimum viable tactic set** — scopes the Phase 0 taxonomy and the Phase 1 library (the seven friendship tactics, or a smaller core).
- [ ] **Is the pattern log (E3) in MVP?** — decides whether Phase 2 item 4 is in or deferred to Release 2.

Two dependencies sit on the critical path and are not fully in the team's control:

- [ ] **Securing a DV advocate / clinician** for co-design and the release-gate sign-off (Phase 0) — if this slips, Phases 1 and 4 slip with it.
- [ ] **Access to retrospective-participant testers** for the Phase 3 usability and safety testing.

*Source: built on the Iris Vision & Scope (vision, problems P1–P5, value areas, business goals, barriers, costs, KPIs) and the Iris Epics & Features backlog. Phase structure follows the instructor's build-plan example, re-sequenced for Iris's risk profile.*
