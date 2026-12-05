# ADR-0018 — Executable BDD + unit-test harness (Vitest + Cucumber) with a coverage gate

**Status:** Accepted — 2026-11-27 (built in the ADR-0018 task B branch). Tool choices stand; the
build added two implementation notes (see "Implementation notes"). Lucy may still revisit the tool
choices — a change would supersede this ADR, not erase it.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0016](0016-ci-cd-pipeline.md) (the pipeline; left BDD spec-only as "optional extra
credit"); the `bdd-comprehensive-testing` and `comprehensive-test-strategy` skills; the feature files
under `features/`.

---

## Context

The `.feature` files exist (e.g. `features/security/security-headers.feature`, 7 scenarios tagged
`@quality:security`) but are **spec-only** — no runner executes them, so in CI they document intent
and prove nothing. There are also **no unit tests**. ADR-0016 deferred this deliberately to keep Week
5 lean. We now want the Gherkin scenarios **executable** and a **unit layer** with a **coverage gate**,
so the behaviours and the core logic are actually tested on every push — closing the gap
`comprehensive-test-strategy` names (an escaped defect = a missing lower-level test).

## Decision

1. **Unit runner: Vitest.** Native ESM + TypeScript, fast, first-class with Next 16 / React 19;
   `jsdom` for the few component-level assertions. Unit targets first: `lib/` logic (e.g. the
   region-guess, slug lookup, entry store boundary) — the pure, high-value functions.
2. **BDD runner: `@cucumber/cucumber`.** Runs the existing `.feature` files faithfully with step
   definitions; it's the canonical Gherkin toolchain named in `bdd-comprehensive-testing`, and keeps
   the specs portable. Step defs assert against pure functions or the built config/response where they
   can.
3. **Coverage gate: start modest, ratchet.** An achievable first threshold on `lib/` (≈60–70% lines)
   that **blocks** below target, raised deliberately over time — not an aspirational number on day one.
4. **CI:** two new **blocking** jobs in `.github/workflows/ci.yml` — `test` (Vitest + coverage) and
   `bdd` (Cucumber). *(This touches `ci.yml`, which ADR-0019's work also touches — land them in
   sequence to avoid a merge clash.)*

## Options considered

**Vitest + @cucumber/cucumber (CHOSEN).** Standard, well-documented, Next-friendly; one unit runner +
the canonical BDD runner. _Cons:_ two runners to configure; browser-dependent scenarios (device-local
egress, live XSS rendering) aren't covered by jsdom and are **deferred to a later Playwright pass**
(flagged, not silently dropped).

**Jest instead of Vitest.** _Rejected:_ heavier ESM/TS config against Next 16; no advantage here.

**A Vitest-integrated Cucumber adapter (one runner).** _Considered:_ fewer moving parts, but a
less-standard, less-portable Gherkin story; rejected in favour of the canonical runner.

**Stay spec-only (status quo).** _Rejected:_ the specs prove nothing executable — the whole gap.

## Consequences

- **Better:** the security scenarios and core `lib/` logic become real tests with a coverage number;
  regressions fail CI.
- **Costs:** two new CI jobs and their config; a coverage baseline to maintain and ratchet.
- **Named limitation / deferred:** browser-driven scenarios need Playwright + a served preview; **out
  of scope for this task**, tracked for a follow-up. The coverage gate starts low on purpose.

## Confirmation

- `npm test` runs Vitest; `npm run bdd` (or equiv.) executes the `.feature` files; both run in CI and
  **block** on failure.
- **Mutation proof (`verifiable-quality-gates`):** neutralise one scenario's control (e.g. break the
  header the `@security` scenario asserts) → the BDD job **fails**; a stripped unit assertion → the
  `test` job fails. A green suite that still passes when a control is broken is a failed meta-test.

## Implementation notes (added when built)

1. **Single source of truth for security headers.** The header values moved from an inline array
   in `next.config.ts` to a pure module, `lib/security-headers.ts` (`buildSecurityHeaders()`).
   `next.config.ts`, the Vitest tests, and the Cucumber step defs all import it, so the spec and
   what ships cannot drift. `scripts/ci-security-check.mjs` (the existing header guard) was
   repointed at this module and gained a wiring check (next.config.ts must still call the builder
   in a `headers()` rule), so the break→fix gate stays honest.
2. **Dependency pins.** Vitest is pinned to `4.1.12` — the release that clears the critical
   `@vitest/mocker` + `tinypool` advisories, so the `security` job's `npm audit --audit-level=high`
   stays green. Vitest 4.x's peer graph trips a known npm 10.9.x arborist crash
   ("`edgesOut`"), so a repo-root `.npmrc` sets `legacy-peer-deps=true`; both `npm install` and
   `npm ci` read it, keeping the lockfile in sync. jsdom was dropped — the entry-store tests inject
   a small in-memory `localStorage`, which is lighter and avoids jsdom's `@napi-rs/canvas` peer.
3. **Coverage scope.** The gate measures `lib/` logic (entry store, header builder, region
   resolver, slug lookup); `lib/supabase/**` (thin SDK adapters, no own branching) is excluded as
   an integration boundary covered by `scripts/verify-rls.mjs`. Thresholds start modest
   (lines/statements 70, functions 80, branches 70) and ratchet; function/branch thresholds keep
   the gate discriminating (proven: dropping a test fails the gate).
4. **Deferred scenarios are tagged, not dropped.** The 4 non-static security scenarios carry
   `@deferred:runtime` / `@deferred:playwright` / `@covered:ci-security` tags naming their real
   owner; `cucumber.mjs` filters them out. See `features/README.md`.

## Next steps

Engineering **task B**, on its own branch + PR. Wire Vitest + Cucumber + the coverage gate, write the
first unit tests and the security step definitions, run `judge-arch` before the PR. Sequence relative
to ADR-0019 on `ci.yml`.
