# ADR-0017 — CI device-local egress guard (fitness function enforcing ADR-0001)

**Status:** Proposed — 2026-11-27 (pending Lucy's confirmation; becomes Accepted when built).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local, no
entry content off device — the invariant this guard enforces); [ADR-0016](0016-ci-cd-pipeline.md)
(the CI pipeline and the `security` job this extends); [ADR-0018](0018-executable-bdd-and-unit-test-harness.md)
(moved the CSP into `lib/security-headers.ts`); `security/security-requirements.md` (SEC-7).

> **Update (2026-12-04, reconciled with ADR-0018):** the CSP `connect-src` **directive** has since
> moved into `lib/security-headers.ts` (ADR-0018's single source of truth), while the **Supabase
> origin** it allows stays wired in `next.config.ts`. The guard was split to match: it reads the
> directive from `lib/security-headers.ts` and resolves the origin from `next.config.ts`, and the
> mutation meta-test plants a widened directive in the former and a repointed origin in the latter.
> The invariant and the two failure modes below are unchanged — only the file each is read from.
> Wherever this ADR says the `connect-src` lives in `next.config.ts`, read "the directive in
> `lib/security-headers.ts`; the origin it allows in `next.config.ts`."

---

## Context

ADR-0001 makes one promise absolute: a user's **entry content never leaves the device**. Today that
promise is held by **design + review + two existing guards** in `scripts/ci-security-check.mjs` (the
sink guard and the security-header guard). But nothing mechanically stops a *future* change from
opening the one channel ADR-0001 forbids — **egress**:

- widening the CSP `connect-src` in `next.config.ts` to a new origin (so the browser is allowed to
  send data somewhere new), or
- importing an **analytics / tracking SDK** (Segment, Mixpanel, GA, PostHog, Amplitude, Hotjar, a
  Facebook pixel, …) that phones home by design.

Either is a silent regression of the crown-jewel invariant, and neither is caught by the current
checks. This is exactly the kind of greppable, high-value rule that should become a **fitness
function** (per `verifiable-quality-gates` and the `arch-encode` ratchet), not a thing a reviewer has
to remember.

## Decision

Extend the existing `security` job (`scripts/ci-security-check.mjs`) with an **egress-allowlist
check** that **fails the build** when either holds:

1. **CSP `connect-src` drift** — `next.config.ts`'s `connect-src` contains any origin other than the
   allowlist: `'self'` and the Supabase project URL. The allowlist is a single named constant in the
   check, so widening it is a deliberate, reviewable one-line edit.
2. **Tracker import** — any dependency in `package.json`, or any `import`/`require` under `app/` or
   `lib/`, matches a maintained **denylist** of analytics/tracking SDK package names.

## Options considered

**Allowlist fitness function in CI (CHOSEN).** Mechanical, discriminating, built on the existing
security script; turns ADR-0001's egress promise into a check that runs on every push.
_Cons:_ a static import/config scan cannot catch a dynamically-constructed exfiltration URL (see the
limitation below); the `connect-src` allowlist needs maintaining.

**Review-only (status quo).** _Rejected:_ not mechanical — the exact gap this ADR exists to close.

**Runtime CSP as the sole control.** _Rejected as sole control:_ the runtime CSP *is* the backstop
(even if code tried to exfiltrate, the browser blocks a non-allowlisted `connect-src`), but it does
**not** stop a maintainer from widening that very `connect-src`. The CI check guards the config
itself; the two are complementary, not redundant.

## Consequences

- **Better:** the ADR-0001 egress boundary is now enforced on every push, not trusted to review; a new
  fetch destination or a tracker dependency fails CI until explicitly allowlisted.
- **Costs:** a new allowlist/denylist to maintain (documented in the script); adding a legitimate new
  destination is a deliberate edit that will, correctly, require an ADR note.
- **Named limitation:** the static check catches *declared* egress (config + imports). A dynamically
  built URL passed to `fetch()` is not statically visible — the **runtime CSP `connect-src` is the
  backstop** for that case, and the check keeps the config honest so the backstop can't be quietly
  loosened.

## Confirmation

- Add an origin to `connect-src` → `security` job **fails**, naming the offending origin. Revert → passes.
- **Repoint the `SUPABASE_URL` fallback literal** (e.g. `?? "https://evil.example.com"`) while the
  `connect-src` line reads an untouched `'self' ${SUPABASE_URL}` → job **fails**. The check resolves the
  `${SUPABASE_URL}` placeholder to its source value and validates *that* against the allowlist, so the
  pinned Supabase literal is load-bearing — it never trusts the token blindly (closes the one static hole
  the first review found; the env var CI injects at build is out of static scope, see the limitation).
- `npm i` a denylisted tracker and import it → job **fails**, naming the package. Remove → passes. The
  denylist is best-effort (the `connect-src` allowlist is the authoritative control); it front-loads the
  trackers named above, including a Facebook/Meta pixel.
- **Mutation proof (`verifiable-quality-gates`):** three committed fixtures — a widened `connect-src`, a
  repointed `SUPABASE_URL` fallback, and a tracker import — must **each** be caught by the check, or the
  meta-test fails (the guard is proven non-vacuous). The meta-test runs after the gate in
  `npm run security:check`.
- A `@security` BDD scenario ("the page can only talk to itself and Supabase") covers the same
  invariant at the behaviour level.

## Next steps

Engineering **task A**, on its own branch + PR. Implement the check in `scripts/ci-security-check.mjs`,
add the mutation fixtures, add the `@security` BDD scenario to the feature index, and run `judge-arch`
before the PR.
