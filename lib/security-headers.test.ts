import { describe, it, expect } from "vitest";
import {
  buildSecurityHeaders,
  buildContentSecurityPolicy,
  headerValue,
  parseCsp,
} from "./security-headers";

/**
 * Unit tests for the security-header builder (ADR-0016/0018). The BDD scenarios
 * assert the same contract at the behaviour level; these pin the unit edges
 * (dev vs prod CSP, the connect-src allowlist, the Permissions-Policy value).
 */

const prod = { supabaseUrl: "https://proj.supabase.co", isDev: false };
const dev = { supabaseUrl: "https://proj.supabase.co", isDev: true };

describe("buildSecurityHeaders", () => {
  it("emits all five required headers", () => {
    const h = buildSecurityHeaders(prod);
    const names = h.map((x) => x.key);
    expect(names).toEqual([
      "Content-Security-Policy",
      "X-Frame-Options",
      "X-Content-Type-Options",
      "Referrer-Policy",
      "Permissions-Policy",
    ]);
  });

  it("forbids framing (clickjacking) via both mechanisms", () => {
    const h = buildSecurityHeaders(prod);
    expect(headerValue(h, "X-Frame-Options")).toBe("DENY");
    expect(headerValue(h, "Content-Security-Policy")).toContain("frame-ancestors 'none'");
  });

  it("sends the baseline hardening values", () => {
    const h = buildSecurityHeaders(prod);
    expect(headerValue(h, "X-Content-Type-Options")).toBe("nosniff");
    expect(headerValue(h, "Referrer-Policy")).toBe("no-referrer");
    expect(headerValue(h, "Permissions-Policy")).toBe("camera=(), microphone=(), geolocation=()");
  });

  it("headerValue is case-insensitive and misses cleanly", () => {
    const h = buildSecurityHeaders(prod);
    expect(headerValue(h, "x-frame-options")).toBe("DENY");
    expect(headerValue(h, "X-Nope")).toBeUndefined();
  });
});

describe("buildContentSecurityPolicy", () => {
  it("locks connect-src to self + the Supabase origin only", () => {
    const csp = parseCsp(buildContentSecurityPolicy(prod));
    expect(csp["connect-src"]).toEqual(["'self'", "https://proj.supabase.co"]);
  });

  it("keeps script-src strict in production (no unsafe-eval)", () => {
    const csp = buildContentSecurityPolicy(prod);
    expect(csp).not.toContain("'unsafe-eval'");
  });

  it("allows unsafe-eval only in dev (HMR)", () => {
    const csp = parseCsp(buildContentSecurityPolicy(dev));
    expect(csp["script-src"]).toContain("'unsafe-eval'");
  });

  it("sets object-src and base-uri defensively", () => {
    const csp = parseCsp(buildContentSecurityPolicy(prod));
    expect(csp["object-src"]).toEqual(["'none'"]);
    expect(csp["base-uri"]).toEqual(["'self'"]);
  });
});

describe("parseCsp", () => {
  it("splits directives into token lists and ignores empty segments", () => {
    const map = parseCsp("default-src 'self';  img-src 'self' data: ; ");
    expect(map["default-src"]).toEqual(["'self'"]);
    expect(map["img-src"]).toEqual(["'self'", "data:"]);
    expect(Object.keys(map)).toHaveLength(2);
  });
});
