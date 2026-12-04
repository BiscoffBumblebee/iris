import { describe, it, expect } from "vitest";
import nextConfig from "../next.config";
import { buildSecurityHeaders } from "./security-headers";

/**
 * Wiring test (ADR-0018; closes judge-arch finding F2).
 *
 * The static guard in scripts/ci-security-check.mjs proves the headers are
 * DEFINED in lib/security-headers.ts and that next.config.ts references the
 * builder — but a regex cannot prove `headers()` actually RETURNS the builder's
 * output. A refactor to `async headers() { return [] }` (import left in place)
 * would pass the static guard while shipping zero headers — a silently regressed
 * F1. This test asserts the real emitted output, so that regression fails the
 * `test` CI job.
 */

// Mirror exactly how next.config.ts derives its inputs, so the expected value
// tracks the config instead of hard-coding it.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://wzdjvyvzhuwnljtcbcxd.supabase.co";
const isDev = process.env.NODE_ENV !== "production";

describe("next.config security-header wiring", () => {
  it("emits the builder's headers on /:path* (not an empty or altered set)", async () => {
    expect(typeof nextConfig.headers).toBe("function");
    const rules = await nextConfig.headers!();
    const rule = rules.find((r) => r.source === "/:path*");
    expect(rule, "expected a headers() rule for /:path*").toBeDefined();
    expect(rule!.headers).toEqual(buildSecurityHeaders({ supabaseUrl, isDev }));
  });

  it("the emitted set is non-empty and includes the anti-clickjacking header", async () => {
    const rules = await nextConfig.headers!();
    const rule = rules.find((r) => r.source === "/:path*")!;
    expect(rule.headers.length).toBeGreaterThan(0);
    expect(rule.headers).toContainEqual({ key: "X-Frame-Options", value: "DENY" });
  });
});
