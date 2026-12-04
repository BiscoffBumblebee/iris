// Cucumber configuration (ADR-0018). Run via `npm run bdd`, which launches
// cucumber-js under the tsx loader so the TypeScript step definitions (and the
// lib/ modules they import) run without a separate build step.
//
// Scope: the statically-checkable security-header scenarios. Scenarios that need
// a real browser/DOM (@deferred:playwright), a live runtime response
// (@deferred:runtime), or that are owned by the `security` CI job
// (@covered:ci-security) are filtered out here — each is tagged and explained in
// the feature file so nothing is silently dropped.
const config = {
  paths: ["features/security/security-headers.feature"],
  import: ["features/support/**/*.ts"],
  tags: "not @deferred:playwright and not @deferred:runtime and not @covered:ci-security",
  format: ["summary", "progress"],
  // Fail the run if a kept scenario has an undefined/pending/ambiguous step,
  // so a half-wired scenario cannot pass silently green.
  strict: true,
};

export default config;
