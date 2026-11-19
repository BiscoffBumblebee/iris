# Helpline signpost — options & research (feeds card 5.3.1, and the 5.1.1 step-2 fix)

> **What this is.** Reference notes for the help signpost (the line offering a helpline on `/reflect`
> and `/library`). It gathers real, friendship-appropriate helplines across several regions so a real
> service can be named. It is **input for building**, not a spec — Lucy owns which service(s) Iris
> points to. Researched 2026-11-18/19.
>
> **Why it exists.** Test Case #6 (card 5.1.1), step 2, failed on Lucy's live run: the signpost
> *describes* "a domestic-abuse or support helpline" but **names no actual service**, so there is no
> real route to reach. Naming a real, reachable helpline is really the job of card **5.3.1 "crisis &
> safety resources"** — the signpost over-promised ahead of that resource existing.

---

## The core nuance (read first)

Almost every **domestic-abuse** helpline is framed around **partner or family** abuse. A *friendship*
(non-romantic, non-family) does not cleanly fit their remit — though most will still take a call from
anyone, and a few use "any relationship" language. Iris serves the **Confused Friend**, so the honest
pattern is a **two-part signpost**:

- a **specialist** line (authoritative on abuse, but usually partner/family-framed), **and**
- a **general emotional-support** line (explicitly for anyone, any situation — a safe universal fit,
  though not abuse specialists).

This keeps the offer real *and* honest for a friendship, without implying Iris has judged the friend.

## The practical split (agreed)

- **Now — fixes 5.1.1 step 2 (the "no real helpline" finding).** The signpost is **static copy shown
  to everyone regardless of region** (until the region-localisation gap is fixed). So the minimal honest
  fix leans on a route that resolves to a real local line in *any* country: **Find a Helpline**. Naming
  only one region's numbers would show, e.g., EU numbers to a US visitor — avoid that.
- **Later — card 5.3.1 "crisis & safety resources."** The fuller, region-aware resource list with named
  specialist + general lines per region (and, once the region-localisation gap is fixed, keyed to the
  user's saved `helpline_region`).

## Design decision (Lucy, 2026-11-19)

**Tap/click through to Find a Helpline** rather than listing many numbers or a region dropdown in the
signpost. A long list or dropdown would clutter the quiet help section; a single "find a helpline for
your area" link is calmer and still gets the user to a real, local service. The per-region detail lives
behind the link (and, later, in 5.3.1), not on the reflection/library screen.

## The region-aware option (recommended default)

**[Find a Helpline](https://findahelpline.com/topics/abuse-domestic-violence)** — findahelpline.com, a
free directory by ThroughLine; 1,300+ helplines across 130+ countries; WHO- and IASP-endorsed. The user
picks their **country** and topic ("Abuse & domestic violence" or emotional support) and sees local
lines. One link, no hard-coded numbers; it is the single option that stays real in every region, and it
has its own built-in quick-exit (fits our privacy model).

## EU (Lucy's base — harmonised 116 numbers)

The same number works across EU member states, so one entry is region-aware by design. **Availability
varies by member state — confirm per country.**

| Number | For | Notes |
|---|---|---|
| **116 006** | Victims of crime — emotional support, rights info, referrals | Made **EU-wide by law, June 2026** (Victims' Rights Directive update). Best "any situation" abuse-adjacent fit. |
| **116 123** | Emotional support (loneliness, distress, crisis) | Pan-European emotional-support network (IFOTES/Samaritans); 24/7 in many countries. The always-appropriate general option. Not live in every country. |
| **116 016** | Victims of violence against women | Assigned in several EU states, but rollout is uneven — verify per country. |

EU suggested pairing: **116 006 + 116 123**, with Find a Helpline as the "elsewhere / not sure" fallback.

## Per-region shortlist (for card 5.3.1)

Confirm every number on the service's **own official site** before it ships — these are from search
snippets, several from third-party pages (see Evidence note).

| Region | Specialist (takes any caller) | General emotional-support line |
|---|---|---|
| **UK** | [National Domestic Abuse Helpline](https://nationaldahelpline.org.uk) — 0808 2000 247, 24/7 (Refuge; welcomes concerned friends) | [Samaritans](https://www.samaritans.org) — 116 123, 24/7 |
| **US** | National Domestic Violence Hotline — 1-800-799-7233 *(verify number/site)* | [988 Suicide & Crisis Lifeline](https://988lifeline.org) — call/text 988 |
| **Canada** | [canada.ca family-violence directory](https://www.canada.ca/en/public-health/services/health-promotion/stop-family-violence/services.html) (region-aware) · [Kids Help Phone](https://kidshelpphone.ca) — 1-800-668-6868 (ages 5–29) | 9-8-8 Suicide Crisis Helpline |
| **Australia** | [1800RESPECT](https://1800respect.org.au/violence-and-abuse) — 1800 737 732, 24/7 (its own wording: abuse can happen in *any kind of relationship*) | [Lifeline](https://www.lifeline.org.au) — 13 11 14 |
| **Ireland** | [Women's Aid](https://www.womensaid.ie) — 1800 341 900, 24/7 (takes calls from friends) | [Samaritans IE](https://www.samaritans.org/ireland/) — 116 123 |
| **EU-wide** | 116 006 (victims of crime) · 116 016 (violence against women) | 116 123 (emotional support) |
| **Anywhere** | [Find a Helpline](https://findahelpline.com) — country + topic directory | same |

Note: **1800RESPECT (AU)** is the only *specialist* line whose own wording explicitly covers any
relationship; the general lines (Samaritans, 988, 116 123) are the unambiguously-fine-for-a-friendship
options. That is the evidence behind the two-part signpost.

## Guardrail alignment

- **Device-local (ADR-0001).** A link out carries no entry content; nothing about the user is sent. Fine.
  When building, open the link with `rel="noopener noreferrer"` and avoid passing any referrer/query data.
- **No verdict (CLAUDE.md).** The signpost offers help as a *choice*; it never says the friend is abusive
  or that the user must leave. "Abuse" appears only inside a helpline's own name.
- **Trauma-informed tone.** Calm, optional, non-alarming. Reading level ~12-year-old.

## Evidence note (skeptical-audit)

State: **reported** (and, for the EU law, **documented**). Source: web search snippets on 2026-11-18/19,
several from third-party/directory pages and Wikipedia mirrors; numbers and current hours were **not**
verified against each service's official site in this pass. **Limitation:** before any number ships in
the app, confirm it on the service's own website — only the official page is the source of truth for a
live helpline number, and harmonised 116 numbers are not assigned in every country.

## Sources

- Find a Helpline — https://findahelpline.com/topics/abuse-domestic-violence
- UK National Domestic Abuse Helpline — https://nationaldahelpline.org.uk · Refuge — https://refuge.org.uk
- Samaritans (UK/IE) — https://www.samaritans.org
- US 988 Suicide & Crisis Lifeline — https://988lifeline.org
- Canada family-violence services directory — https://www.canada.ca/en/public-health/services/health-promotion/stop-family-violence/services.html · Kids Help Phone — https://kidshelpphone.ca
- Australia 1800RESPECT — https://1800respect.org.au/violence-and-abuse · Lifeline — https://www.lifeline.org.au
- Ireland Women's Aid — https://www.womensaid.ie
- EU 116 numbers (victims of crime / emotional support) — https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/criminal-justice/protecting-victims-rights_en · EU 116 006 law (June 2026) — https://cyprus-mail.com/2026/06/08/eu-introduces-new-hotline-for-victims-of-crime
