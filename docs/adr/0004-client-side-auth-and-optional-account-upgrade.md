# ADR-0004 — Client-side auth with the publishable key; anonymous-first account with an optional passphrase upgrade

**Status:** Accepted — 2026-11-10.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (optional anonymous account; device-local entries) — this **extends** it with an optional upgrade path. [ADR-0003](0003-supabase-schema-patterns-preferences-rls.md) (schema + RLS + "through Vercel") — this **refines** its access rule for auth and preferences. Implemented by `lib/supabase/client.ts`, `app/account/page.tsx`, and the Quick-Exit wipe in `app/components/QuickExit.tsx`. Isolation proven by `scripts/verify-rls.mjs`.

---

## Context

Building the optional account's sign-in UI forced two decisions ADR-0003 had deliberately left open:

1. **Where auth and preference access happen.** ADR-0003 said "the browser never talks to Supabase directly." But Supabase auth is cleanest in the browser, and preferences are non-sensitive, user-owned, and already RLS-protected (proven). Holding the strict line would add session middleware, cookie handling, a server-side user client, and extra API routes — significant plumbing for a solo build, with little security gain because **no secret key is involved** (the publishable key is designed to be public).

2. **What kind of account.** Pure anonymous sign-in has no credentials, so it is unrecoverable: once the session ends, the account and its saved preferences are gone, and auto-sign-out would make preferences pointless. A remembered password makes the account recoverable but adds friction and a credential an at-risk person must manage — against Iris's low-barrier, leave-no-trace ethos.

## Decision

**Approach A (client-side), with an anonymous-first, optionally-upgradable account.**

1. **The browser uses the publishable key** (`lib/supabase/client.ts`) for auth and for reading/writing the user's **own** preferences, relying on RLS. **Patterns are still read through the Vercel server** (ADR-0003), **entry content still never leaves the device** (ADR-0001), and the **service-role key is never used** anywhere in this app.
2. **Anonymous-first.** A one-tap "Create a private space" calls `signInAnonymously()` — no form, no password. Preferences (nickname, helpline region; both optional, non-identifying) save to the `preferences` table under that account.
3. **Optional passphrase upgrade (follow-on increment).** A user may later set a nickname + passphrase to make the account recoverable, implemented by converting the anonymous user to a credentialed one with a **synthetic, non-deliverable email** (`<nickname>@iris.invalid`) — keeping "no real email / no real name." Returning users sign in with nickname + passphrase. This needs Supabase email-confirmation disabled (the synthetic address can't receive mail) and has **no password reset** (a forgotten passphrase locks the account out). Built in the next increment.
4. **Session: persist by default, wipe on Quick Exit.** The session persists (so preferences survive between visits); **Quick Exit does a local sign-out** so nothing lingers on a shared device when it matters most.

## Options considered

**Access path — client-side (CHOSEN) vs. through-Vercel.** Through-Vercel holds ADR-0003's line exactly but needs session middleware, cookies, a server user-client, and extra routes. Client-side is the standard Supabase pattern, far less code, and safe here (publishable key + proven RLS, no secret key). **Through-Vercel rejected for auth/preferences; still used for patterns.**

**Account type — anonymous-first + optional upgrade (CHOSEN) vs. credential-less-only vs. password-required.**
- *Credential-less only:* zero friction but unrecoverable; preferences can't survive a sign-out, so the feature is weak.
- *Password-required:* recoverable and matches the literal rubric, but adds friction, a coercible/forgettable credential, a Supabase no-email workaround, no reset, and would supersede ADR-0001.
- *Anonymous-first + optional upgrade (chosen):* zero-friction default, with recoverability only for those who opt in — best fit for Iris's ethos, at the cost of being the most to build.

## Consequences

**What gets easier / better**
- Much less code than the server-mediated path; standard, maintainable Supabase usage.
- Zero-barrier account by default (fits "fully usable with no login"); recoverability available only on opt-in.
- Quick Exit now also clears the local session — stronger leave-no-trace behaviour.

**What gets harder / the costs**
- The browser now talks to Supabase for auth + own preferences (a refinement of ADR-0003). Guard rails: publishable key only, never the service key; patterns stay server-read; entries stay on device.
- The upgrade uses a synthetic `@iris.invalid` email: nicknames must be unique, there is **no passphrase reset**, and Supabase email confirmation must be disabled. These are documented user-facing limits.
- A persisted session can linger on a shared device between visits; mitigated (not eliminated) by Quick Exit's local wipe and an explicit Sign out.

## Confirmation (how we hold the code to this)

- **Proven:** `scripts/verify-rls.mjs` passes — a signed-in account can read/write only its own `preferences` row, and others are blocked. This is the core safety property for client-side preference access.
- **Observed (this increment):** anonymous sign-in, saving/loading preferences, sign-out, and the Quick-Exit local wipe, verified manually in the browser.
- **Still future:** the passphrase upgrade + returning-user sign-in (next increment, needs the email-confirmation toggle), and wiring `verify-rls.mjs` into CI. The device-local guard (flag any entry content reaching the network) remains outstanding from ADR-0003.

## Next steps

1. **Passphrase upgrade + returning-user sign-in: deferred to post-MVP1** (decided 2026-11-10). The rubric is already met by anonymous sign-in (ADR-0001), and limited MVP1 time is better spent on the recognition flow. The anonymous-first design here means it can be added later with no rework; when built it will need Supabase email confirmation disabled for the synthetic-email flow.
2. Consider wiring `verify-rls.mjs` into CI so the isolation is re-checked on every change.
