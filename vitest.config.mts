import { defineConfig } from "vitest/config";

/**
 * Unit-test + coverage config (ADR-0018).
 *
 * Scope: the pure logic in `lib/` — the entry-store boundary (ADR-0001/0005),
 * the security-header builder, the region-help resolver, and the slug lookup.
 * The Supabase client wrappers (`lib/supabase/**`) are thin SDK adapters with no
 * branching logic of our own; they are an integration boundary exercised by
 * `scripts/verify-rls.mjs`, not unit-testable without mocking the SDK, so they
 * are excluded from the coverage denominator rather than padding it with
 * uncoverable lines.
 *
 * The gate starts modest and ratchets (ADR-0018). Thresholds `fail` the run when
 * coverage drops below them, so the `test` CI job BLOCKS on a regression — and
 * `function`/`branch` thresholds (which data literals cannot inflate) make the
 * gate discriminating: delete a test and a real function/branch goes uncovered.
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["lib/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "text-summary", "json-summary"],
      include: ["lib/**/*.ts"],
      exclude: ["lib/**/*.test.ts", "lib/supabase/**", "lib/**/*.d.ts"],
      thresholds: {
        lines: 70,
        statements: 70,
        functions: 80,
        branches: 70,
      },
    },
  },
});
