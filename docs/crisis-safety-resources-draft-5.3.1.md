# Crisis & safety resources — draft on-screen text (card 5.3.1)

**This is a draft for you to edit.** Change any wording you like. It is the user-facing copy for the
"crisis & safety resources" surface (card 5.3.1) and the fuller version of the help signpost. Research and
sources behind it: [`docs/Iris-helpline-signpost-options.md`](Iris-helpline-signpost-options.md). Decision
recorded in [ADR-0011](adr/0011-help-signposting-via-find-a-helpline-and-persistent-entry.md).

Guardrails this copy keeps: trauma-informed and calm; reading level ~12-year-old; help is a **choice**,
never a command; no verdict about the friend; the word "abuse" appears only inside a helpline's own name;
nothing is stored or sent (ADR-0001).

> **Before any phone number below ships, confirm it on that service's own website.** The numbers are from
> research and are not yet verified live (see the options doc). Harmonised EU 116 numbers are not assigned
> in every country.

---

## Section heading
**If you'd like to talk to someone**

## Opening line (the honest, friendship-aware offer)
You don't have to face this alone. Talking to someone outside the friendship can help you think things
through — whenever you're ready, and only if you want to. You decide.

## Primary route (works in any country) — the tap-through
**Find a helpline near you.**
A free directory can show you confidential helplines for your own country — including lines that can talk
about friendships, not only romantic relationships.
→ **Find a Helpline** — findahelpline.com *(opens in a new tab; nothing you've written is shared)*

## A note on friendships (keeps it honest for our persona)
Many of these lines are known for supporting people in difficult relationships of any kind. Some are
described around partners or family — but most will still listen, and a general support line is always
there for anything that's weighing on you.

## If you're in the EU (your region) — optional named lines
*(Shown only once region-awareness is built — ADR-0011 defers this. Until then, the directory above
covers every country.)*

- **116 006** — support for victims of crime (feelings, your rights, and where to turn). Free across the
  EU.
- **116 123** — emotional support if things feel heavy, any reason at all. Available in many EU countries,
  day or night.

## If you're ever in immediate danger
If you or someone else is in danger right now, contact your local emergency number (112 across the EU,
999 in the UK & Ireland, 911 in the US & Canada, 000 in Australia).

## Privacy line (reassurance, matches the rest of the app)
Looking at these costs you nothing and tells no one. Iris keeps what you write on your device — opening a
helpline link shares nothing about you.

---

## Build notes (not shown to the user)
- The **primary route** (Find a Helpline) is already live as the persistent "Find a helpline" link in the
  global layout (ADR-0011). This 5.3.1 surface is the fuller page it can also point to.
- The **named per-region lines** (the EU block, plus UK/US/CA/AU/IE from the options doc) appear here only
  when keyed to the user's saved `helpline_region` (ADR-0004) — that is the region-localisation work this
  card owns. Default (no region saved): show the directory only.
- Keep it reachable by keyboard and screen reader; external links use `rel="noopener noreferrer"`.
