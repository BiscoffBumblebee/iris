# ADR-0013 — A `/help` crisis-&-safety-resources route, with region-aware named helplines

**Status:** Accepted — 2026-11-20.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** builds on [ADR-0011](0011-help-signposting-via-find-a-helpline-and-persistent-entry.md) (external directory + persistent entry; region-localisation deferred to here) and [ADR-0004](0004-client-side-auth-and-optional-account-upgrade.md) (the account that stores `helpline_region`); keeps [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local; no verdict) and [ADR-0009](0009-stage-the-external-action-reframe-to-accumulation.md) (non-accusatory). Delivers backlog card **5.3.1** (crisis & safety resources) and closes the two findings from Test Case #6 (card 5.1.1): the signpost named no real helpline, and the saved region was unused. Research & sources: [`docs/Iris-helpline-signpost-options.md`](../Iris-helpline-signpost-options.md); draft copy: [`docs/crisis-safety-resources-draft-5.3.1.md`](../crisis-safety-resources-draft-5.3.1.md).

---

## Context

ADR-0011 added a persistent "Find a helpline" link that pointed straight at findahelpline.com, and left two things to card 5.3.1: **naming real helplines**, and **using the saved `helpline_region`** so a user sees lines for their own country. There are also three near-identical help affordances today (the static signpost blocks on `/reflect` and `/library`, plus the persistent link) — duplicated copy with no single owner (the LOW-1 finding from the ADR-0011 review).

We now have **official-site-verified** helplines for the regions the account offers (UK, US, CA, AU, IE) plus the EU, and a universal directory (Find a Helpline) for everywhere else. The account region picker had no EU option, so EU users — including Lucy — fell under "Somewhere else" and saw only the directory.

## Decision

1. **Add a `/help` route — the single "crisis & safety resources" surface.** It shows: a calm opening offer; the **region-aware named helplines** for the user's saved region (a specialist line and a general support line); **Find a Helpline** as the universal route (always shown); local **emergency numbers**; and a privacy line. It is read-only reference content — no verdict, nothing stored or sent (ADR-0001, ADR-0009).
2. **Make `/help` the one destination** for the persistent link (previously external, per ADR-0011) and the in-flow signposts on `/reflect` and `/library`. This closes the "no real helpline" finding on every surface and consolidates the duplicated copy into one owner.
3. **Region-awareness from the saved preference (ADR-0004).** On `/help`, if the user is signed in and has a `helpline_region` saved (UK/US/CA/AU/IE/EU), show that region's named lines. Otherwise (no account, "Prefer not to say", or "Somewhere else") show the directory + emergency guidance only — no wrong-country numbers.
4. **Add an "Europe (EU)" option** to the account region picker, mapped to the harmonised **116 006** (victims of crime) and **116 123** (emotional support) lines, with Find a Helpline as the per-country resolver (116 availability varies by member state).
5. **Helpline data lives in a small static module** (`app/help/helplines.ts`), not a database table. The list is short, public, rarely-changing reference content; a static module avoids a migration and a round-trip, and is trivially reviewable. (Patterns live in Supabase per ADR-0003 because they are the app's core editable content; helplines are not.)

## Options considered

**`/help` route + static region→helpline module, all help affordances point to it (CHOSEN).** One owner for help content; region-aware; no migration; closes both TC#6 findings and the DRY finding.
_Cons:_ one extra tap from the persistent link to an actual helpline (vs. ADR-0011's direct external link); a small static list to keep correct by hand.

**Keep numbers out of the app entirely; rely only on Find a Helpline (ADR-0011 as-is).** Zero maintenance; always current.
_Rejected:_ never names a real, reassuring line; doesn't use the saved region; leaves the TC#6 findings open. The directory stays as the universal fallback, but naming a line for the user's own country is the point of 5.3.1.

**Store helplines in a Supabase table (like patterns).** Editable without a deploy; consistent with patterns.
_Rejected for now:_ over-built for ~7 short public entries; adds schema, RLS, an API, and a fetch for content that changes rarely and is not user-authored. Revisit only if the list grows or needs non-developer editing.

## Consequences

- **Better:** a user sees a **real, named** helpline for their own country, framed as a choice; help is one calm page reachable from everywhere; the saved region finally does something; the three duplicated signposts collapse to one source.
- **Costs:** the static list must be kept accurate — **every number was verified against its official site on 2026-11-20**, and must be re-checked periodically (helpline numbers and 116 availability change). One extra hop from the persistent link to a specific helpline. EU "116" lines may not be live in every member state, so Find a Helpline remains the per-country resolver.
- **Guard rail:** `/help` stays verdict-free and device-local — it reads only the public helpline list and the user's own `helpline_region` (a non-identifying preference, ADR-0004); no entry content, nothing sent. External links keep `rel="noopener noreferrer"`.

## Confirmation

- **To observe (local):** `/help` renders the directory + emergency guidance with no account; after saving each region on `/account`, `/help` shows that region's named lines; no network request carries entry content; the persistent link and both signposts land on `/help`.
- **Verified (2026-11-20, official sites):** UK National Domestic Abuse Helpline 0808 2000 247 (refuge.org.uk); Samaritans 116 123 (samaritans.org); US National DV Hotline 1-800-799-7233 / text START to 88788 (thehotline.org); Canada Kids Help Phone 1-800-668-6868 (kidshelpphone.ca) & 9-8-8 (988.ca); Australia 1800RESPECT 1800 737 732 (1800respect.org.au) & Lifeline 13 11 14 (lifeline.org.au); Ireland Women's Aid 1800 341 900 (womensaid.ie); EU 116 006 & 116 123 (European Commission). US 988 is the long-standing Lifeline (988lifeline.org).
- **Owed:** the `@usecase:help-localised-by-region` BDD scenario wired into CI; manual Test Case #7 (Lucy's run).

## Next steps

1. Build `app/help/helplines.ts`, `app/help/page.tsx`, add EU to the account picker, point `HelpLink` and the two signposts to `/help`.
2. Co-write the use case + BDD + Test Case #7; Lucy runs it.
3. Re-check the helpline numbers periodically; keep Find a Helpline as the universal fallback.
