# Feature-file index (BDD)

The permanent index of Iris's Gherkin specs (per the `bdd-comprehensive-testing` skill).
Every `.feature` file is listed with its scenario count and **execution status** — whether a
runner executes it today, and if not, why. "Spec-only" files document intended behaviour and
are the backlog for future step definitions; they are not yet wired to a runner.

**Runner:** `@cucumber/cucumber` via `npm run bdd` (config: [`../cucumber.mjs`](../cucumber.mjs)),
launched under `tsx` so the TypeScript step definitions in [`support/`](support/) run without a
build step. Executed in CI by the blocking `bdd` job (ADR-0016, ADR-0018).

| Feature file | Scenarios | Status |
|---|---|---|
| [security/security-headers.feature](security/security-headers.feature) | 7 | **Executable** — 3 static header/config scenarios run via Cucumber; 4 tagged deferred/owned (see below) |
| [account/account-preferences.feature](account/account-preferences.feature) | 10 | Spec-only |
| [friendships/friendships-framing.feature](friendships/friendships-framing.feature) | 7 | Spec-only |
| [intake/combined-intake.feature](intake/combined-intake.feature) | 14 | Spec-only |
| [library/library.feature](library/library.feature) | 10 | Spec-only |
| [patterns/friendship-examples.feature](patterns/friendship-examples.feature) | 7 | Spec-only |
| [reflect/pattern-match-read.feature](reflect/pattern-match-read.feature) | 9 | Spec-only |
| [reflect/recognition-summary.feature](reflect/recognition-summary.feature) | 10 | Spec-only |
| [support/crisis-resources.feature](support/crisis-resources.feature) | 7 | Spec-only |
| [support/signposting.feature](support/signposting.feature) | 8 | Spec-only |

## security-headers.feature — scenario execution map

ADR-0018 made the **statically-checkable** security-header scenarios executable. The rest are
tagged so they are **deferred, not silently dropped**, and each names its real owner:

| Scenario | Executed by | Tag |
|---|---|---|
| Every response forbids framing (clickjacking) — SEC-1/2 | `bdd` (Cucumber) | — |
| Every response sends baseline hardening headers — SEC-2 | `bdd` (Cucumber) | — |
| connect-src allows only self + Supabase — SEC-1 | `bdd` (Cucumber) | — |
| A failing API call never leaks internal detail — SEC-3 | Deferred (route unit test / Playwright) | `@deferred:runtime` |
| User/DB text rendered as escaped text — SEC-5 | Sink half owned by `security` job; render half → Playwright | `@deferred:playwright` |
| CI blocks a removed security header (break→fix) | `security` job + BDD mutation proof | `@covered:ci-security` |
| CI blocks high-sev vulns + committed secrets — SEC-8 | `security` job (`npm audit` + secret scan) | `@covered:ci-security` |

The Cucumber scenarios assert against the **real** headers the app emits — both they and
`next.config.ts` import `buildSecurityHeaders()` from
[`../lib/security-headers.ts`](../lib/security-headers.ts), so the spec and what ships cannot drift.

**Out of scope (ADR-0018), tracked for a later Playwright pass:** browser-driven scenarios that
need a served preview and a real DOM — device-local egress blocking and live XSS rendering.

## Mutation proof

A green suite is only worth the failures it catches. `npm run bdd:mutation-proof`
([`../scripts/verify-bdd-discrimination.mjs`](../scripts/verify-bdd-discrimination.mjs)) removes
the `X-Frame-Options` control from the header source of truth, runs the BDD suite, and requires
it to go **red** (then restores the file). It runs in the `bdd` CI job.
