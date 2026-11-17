# Chatbot — parked post-MVP exploration

**Status:** Parked (not MVP #1). A record of the thinking so far, kept so it can be
picked up later without re-deriving it. **Not a decision.** If Iris ever builds a
chatbot, that is a big architectural change and needs its own ADR that **amends
ADR-0001** — with Lucy's sign-off and almost certainly the instructor's.

**Date parked:** 2026-11-14.

---

## The idea

A chatbot users could talk to about a friend's behaviour — a back-and-forth, rather
than the current write-and-reflect flow. Lucy raised it as a possible future feature.

## Why it is hard for Iris specifically

Iris's core promise (ADR-0001) is **device-local**: a user's entries never leave their
device. A chatbot that sends the user's words to a model in the cloud **breaks that
promise** — the words travel to a third party. "Use an API" is not a workaround for
this; it *is* the thing that sends the words off-device.

There are **two separate risks**, and they do not have the same fix:

1. **Over-the-shoulder** (someone sees the screen / goes through the device). Handled
   the same way the rest of Iris is: quick exit, no stored history, nothing tied to
   identity — regardless of where inference runs.
2. **Data leaving the device** (cloud/API exposure). Can only be **reduced and
   disclosed**, never eliminated, once text goes to a third party.

## The options, worst-to-best on privacy

- **Plain cloud chatbot (rejected).** Sends the user's words to a provider with no
  special terms. Conflicts with ADR-0001, with "no verdict / not an opaque model's
  opinion," and with the whole trust proposition. Do not do this.
- **Consented, harm-reduced API chatbot (possible, with heavy caveats).** A
  *separate*, opt-in space — never woven into the private core — that is **ephemeral**
  (no history), **identity-free** (no account linkage), **data-minimised** (actively
  coaches the user not to type names/identifying details), on the **strongest data
  terms available** (zero data retention, no training), with crisis detection that
  routes to real helplines. This is real harm-reduction, **not** safety. See duck.ai
  below.
- **On-device / in-browser model (best fit).** Inference runs in the browser, so the
  words **never leave the device** — keeps the whole ADR-0001 promise *and* offers real
  conversation. Weaker and heavier to load; quality is the open question. **If a
  chatbot is ever built, this is the path to try first** — worth a small technical
  spike to see whether in-browser model quality is good enough yet.

## duck.ai as a working reference

DuckDuckGo's AI Chat (duck.ai) is the consented-API path done well and documented
honestly. Worth studying if this is revisited.

- It is a **proxy that anonymises *you*** — strips IP/metadata, so providers see the
  request coming from DuckDuckGo, not the user.
- **Privacy by contract:** agreements with every provider for **zero data retention**
  and **no training** on the chats.
- **Local by default, no account.** Optional sync is end-to-end encrypted.
- **Honest about limits**, in their own words: *"privacy is contractual, not
  cryptographic,"* the models *"still run on third-party cloud servers,"* and
  anonymisation covers what DDG passes on, **not** details the user types into the
  prompt.
- A **"zero provider visibility"** tier for a couple of open models (provider can't tie
  content to a session).

**What Iris could and could not borrow:**
- duck.ai solves the **identity** problem, not the **content** problem. It hides *who*
  you are; it does not stop the *words* ("my friend Sarah at [workplace]…") reaching a
  third party. For Iris's population the content **is** the sensitive thing.
- Iris **cannot easily replicate the proxy** — DDG built the infrastructure and
  negotiated the ZDR contracts; a residency project can't. Realistic paths: (a) point
  interested users *toward* duck.ai, (b) use a provider API that itself offers
  zero-retention, or (c) the on-device model (the only one that keeps content on the
  device).
- duck.ai's **disclaimer wording is a gift** — concrete and honest, far better than a
  generic "this may not be private."

Sources: DuckDuckGo AI Chat privacy help page
(`https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy`); TechCrunch
coverage (2025-03-06); Tom's Guide coverage.

## On the "just add a clear warning" fallback

Legitimate and better than a silent leak — but for Iris's users, informed consent is
**necessary, not sufficient**: they are often in a fog, self-doubting, sometimes in real
danger, and not in a clear-headed state to weigh a privacy disclaimer. People click past
warnings. A user who *underestimates* the risk and types identifying details could be
genuinely endangered (breach, subpoena, an abuser with device access). And it **dilutes
Iris's promise** — a user may not cleanly track "the reflection is private but the
chatbot isn't," so any such space must be *visibly* a different room, not a blurred line.

If the warning route is taken, make it **concrete**, e.g.: *"What you type here is sent
over the internet to [provider] to answer you. Unlike the rest of Iris, it is not
private. Please don't include names or details that could identify you or your friend."*

## Honest bottom line

A chatbot can be offered **responsibly and honestly**, and the duck.ai-style path can
even reduce the identity risk — but **no cloud/API path matches Iris's current "never
leaves your device" promise. Only an on-device model does.** For the most at-risk users,
the safest human option remains a **real helpline** (confidential, trained), which Iris
already signposts; a chatbot should point toward that, not crowd it out.

## If revisited, the first questions

1. On-device model: is in-browser quality good enough yet? (spike)
2. If not, is a consented, walled-off, ephemeral, identity-free, ZDR API space
   acceptable given the population — or do we send interested users to duck.ai instead?
3. Either way: write the ADR that amends ADR-0001, with sign-off.
