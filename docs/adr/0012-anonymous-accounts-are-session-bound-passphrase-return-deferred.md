# ADR-0012 — An anonymous account is session-bound and not recoverable once its session ends; "passphrase to return" is deferred

**Status:** Accepted — 2026-11-19.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (no email / no real name; only non-identifying preferences in the cloud), [ADR-0004](0004-client-side-auth-and-optional-account-upgrade.md) (the optional anonymous account via Supabase `signInAnonymously()`). Surfaced by the "Curly Noodle" investigation and observed in Test Case #2 (account preferences persistence).

---

## Context

The optional account (ADR-0004) is a **Supabase anonymous account**: `signInAnonymously()` mints an opaque `user_id` and stores the session in the device's `localStorage`. There is deliberately **no email, no password, no real name** (ADR-0001) — so there is **no credential to re-authenticate with**.

What this means in practice:

- **Across visits, same device, no sign-out:** the stored session is restored, so the user returns as the **same `user_id`** and sees their saved nickname and helpline region. (Observed in Test Case #2: the account "Plump Waffle" persisted after going home and returning.)
- **Once the session ends** — the user taps **Sign out** (`app/account/page.tsx` → `supabase.auth.signOut()`), uses **Quick Exit** (which does `signOut({ scope: "local" })`), or the browser **clears site data** — there is nothing to restore it with. A later `signInAnonymously()` creates a **new** `user_id`, and the preferences tied to the old one are **not reachable**. (Observed: the earlier account "Curly Noodle" could not be returned to.)

This was first read as a bug. It is not — it is a **direct consequence of the privacy model**: an account with nothing identifying attached has nothing to recover it with. But it is an unrecorded, user-surprising property, and the account screen already advertises a future way around it ("Setting a passphrase to return later is coming soon.", `app/account/page.tsx:150`). That future feature is a real design decision in its own right, not yet made.

## Decision

1. **Accept, for MVP #1, that an anonymous account is session-bound and not recoverable once its session ends.** No credential is stored; recovery is intentionally impossible. This is the correct trade-off for the privacy promise (ADR-0001), not a defect to fix.
2. **Quick Exit ends the account on this device, by design.** Safety outranks persistence: the one-tap exit clears the local session (ADR-0004), which means preferences will not return after a Quick Exit. That is accepted.
3. **Defer "set a passphrase to return" to a later release, under its own ADR.** Letting a user come back requires either **linking an identifier** (email / phone / OAuth — which reintroduces identifying data, against ADR-0001) or **storing a derived secret** (its own privacy, UX, and recovery-failure design). The trade-off must be designed deliberately, so it is out of scope here. The "coming soon" copy stays as a roadmap signal, not a built feature.
4. **Keep the account UI honest** that the space is anonymous and lives on this device — it must not imply a durable, recoverable account.

## Options considered

**Accept session-bound anonymous accounts (CHOSEN).** Simplest; nothing identifying is stored; matches ADR-0001 exactly.
_Cons:_ a user who signs out, Quick Exits, or clears browser data **permanently loses** their nickname and region with no recovery, which can surprise them (the Curly Noodle case).

**Add passphrase / secret-based return now.** Lets users come back without an email.
_Rejected for MVP #1:_ needs its own design and ADR (where the secret lives, what happens when it is forgotten, how it avoids becoming identifying); adds a credential to manage; premature for the Confused Friend slice.

**Link an email or OAuth identity for recovery.** The standard, robust recovery path.
_Rejected:_ directly violates "no email, no real name" (ADR-0001, ADR-0004). Not an option for Iris without a superseding decision.

## Consequences

- **Better:** preferences stay fully anonymous — an opaque `user_id` with no PII, nothing to recover *with* because nothing identifying is stored. The privacy stance is unambiguous.
- **Costs:** a user can permanently lose their nickname and helpline region (no recovery); Quick Exit is one such path. The account screen must not over-promise durability. Until passphrase-return exists, "coming soon" is a promise we owe.
- **Guard rail:** **never** add email- or identity-based recovery without a superseding ADR that weighs it against ADR-0001. A future passphrase-return feature gets its **own** ADR (building on this one), rather than silently changing the model here.

## Confirmation

- **Observed (Test Case #2):** "Plump Waffle" persisted across visits with no sign-out; "Curly Noodle" was unrecoverable after its session ended. Evidence: TC#2 run record ([`docs/Iris-qa-testcases-2-account-preferences-persistence.md`](../Iris-qa-testcases-2-account-preferences-persistence.md)); `app/components/QuickExit.tsx` (`signOut({ scope: "local" })`); `app/account/page.tsx` (`signOut()`, and the "coming soon" copy at line 150).
- **Limitation:** not yet covered by an executable test. The `@usecase:sign-out-is-final` BDD scenario (`features/account/account-preferences.feature`) is owed to CI.

## Next steps

1. When "passphrase to return" is scoped, write a superseding/extending ADR for it (where the secret lives, forgotten-secret behaviour, how it stays non-identifying).
2. Consider a gentle one-line warning before Sign out that preferences won't return (optional UX follow-up).
3. Keep the account copy honest about device-and-session-bound persistence until then.
