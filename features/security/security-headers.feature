Feature: Security headers, safe errors, and the CI security gate (Week 5/6, ADR-0016)
  As the person responsible for a privacy-critical app used on shared devices
  I want hardened responses and a CI gate that blocks regressions
  So that a user's safety and device-local privacy are protected by default
  # Source: Week 6 PenTest Report findings F1–F4 → requirements SEC-1…SEC-5, SEC-8.
  # SEC-6 (RLS own-row) and SEC-7 (entry content never off-device) passed live and have
  # their own guards (scripts/verify-rls.mjs; the device-local BDDs in reflect/account).

  @audience:confused-friend @usecase:sec-headers-clickjacking @category:happy @quality:security @severity:high
  Scenario: Every response forbids framing (clickjacking on a shared device) — SEC-1, SEC-2
    When the browser loads any Iris route
    Then the response sends "Content-Security-Policy" containing "frame-ancestors 'none'"
    And the response sends "X-Frame-Options: DENY"

  @audience:confused-friend @usecase:sec-headers-baseline @category:happy @quality:security @severity:high
  Scenario: Every response sends the baseline hardening headers — SEC-2
    When the browser loads any Iris route
    Then the response sends "X-Content-Type-Options: nosniff"
    And the response sends "Referrer-Policy: no-referrer"
    And the response sends a "Permissions-Policy" that disables camera, microphone, and geolocation

  @audience:confused-friend @usecase:sec-connect-src-device-local @category:boundary @quality:security @severity:critical
  Scenario: The page can only talk to itself and Supabase — SEC-1 (reinforces device-local, ADR-0001)
    When the browser loads any Iris route
    Then the "connect-src" directive allows only 'self' and the Supabase project origin
    And the browser cannot send a request to any other origin

  # @covered:ci-security — executed by the `security` CI job (npm run security:check),
  # whose device-local egress guard + mutation meta-test own this guarantee; filtered
  # out of the Cucumber run so there is one owner per guarantee (ADR-0017/ADR-0018).
  @audience:operator @usecase:sec-ci-egress-gate @category:negative @quality:security @severity:critical @covered:ci-security
  Scenario: The page can only talk to itself and Supabase — CI egress gate (ADR-0017, enforces ADR-0001)
    # Static backstop to the runtime connect-src above: CI blocks a change that would
    # open a new egress channel before it can ship. Named limitation (ADR-0017): a
    # dynamically-built fetch URL isn't statically visible — the runtime CSP connect-src
    # is the backstop for that case; this gate keeps the config itself honest.
    # The connect-src directive lives in lib/security-headers.ts (ADR-0018); the
    # Supabase origin it allows is set in next.config.ts — the gate checks both.
    Given the device-local invariant that entry content never leaves the device (ADR-0001)
    When the CI security job runs "npm run security:check"
    Then a "connect-src" in lib/security-headers.ts widened beyond 'self' and the Supabase project fails the job, naming the offending origin
    And a Supabase origin in next.config.ts repointed off the allowlist fails the job, naming the origin
    And an analytics or tracking SDK added to package.json or imported under app/ or lib/ fails the job, naming the package
    And committed mutation fixtures prove the guard catches each case, so the gate is not vacuous

  # @deferred:runtime — exercises a live /api/patterns response; home is a Vitest
  # route unit test / later Playwright pass, not the static BDD runner (ADR-0018).
  @audience:confused-friend @usecase:sec-generic-api-errors @category:negative @quality:security @severity:medium @deferred:runtime
  Scenario: A failing API call never leaks internal detail — SEC-3 (F2)
    Given the patterns data source returns an error
    When the browser calls /api/patterns
    Then the client receives a generic "Something went wrong" message
    And no Supabase or internal error detail is sent to the client
    And the real detail is logged server-side only

  # @deferred:playwright — "rendered as escaped text" needs a real DOM render
  # (later Playwright pass). The static half ("no dangerouslySetInnerHTML/eval/
  # innerHTML under app/ or lib/") is OWNED by the `security` job's sink guard
  # (scripts/ci-security-check.mjs) — not re-checked here (one owner per guarantee).
  @audience:confused-friend @usecase:sec-no-xss-sinks @category:boundary @quality:security @severity:critical @deferred:playwright
  Scenario: User- and database-supplied text is always rendered as escaped text — SEC-5 (F4)
    Given any screen that renders text the user typed or that came from the database
    Then that text is rendered as escaped text, never as HTML
    And no dangerouslySetInnerHTML, eval(, or innerHTML is used under app/ or lib/

  # @covered:ci-security — executed by the `security` CI job (npm run security:check)
  # and proven by the break→fix mutation proof (scripts/verify-bdd-discrimination.mjs
  # + scripts/ci-security-check.mjs). Not duplicated in the static BDD runner.
  @audience:operator @usecase:sec-ci-header-gate @category:negative @quality:security @severity:critical @covered:ci-security
  Scenario: CI blocks a change that removes a required security header — the break→fix gate
    Given a change removes a required header (e.g. X-Frame-Options) from lib/security-headers.ts
    When the CI security job runs "npm run security:check"
    Then the job fails with a non-zero exit and names the missing header
    And the change cannot be merged until the header is restored

  # @covered:ci-security — executed by the `security` CI job (npm audit + secret
  # scan). Its home is that job, not the static BDD runner (one owner per guarantee).
  @audience:operator @usecase:sec-ci-supply-chain @category:negative @quality:security @severity:high @covered:ci-security
  Scenario: CI blocks high-severity dependency vulns and committed secrets — SEC-8
    When the CI security job runs
    Then "npm audit --audit-level=high" fails the job on a high or critical vulnerability
    And a committed service-role key or private key fails the secret scan
