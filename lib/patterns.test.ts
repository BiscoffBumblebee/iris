import { describe, it, expect } from "vitest";
import { isKnownSlug, findPatternBySlug } from "./patterns";

/**
 * Unit tests for the pattern slug lookup (ADR-0018) used by the /library deep
 * link. The important edges: an unknown or empty fragment must not match, so a
 * crafted `/library#<anything>` cannot resolve to the wrong card (or any card).
 */

const patterns = [
  { slug: "monitoring", name: "Monitoring" },
  { slug: "isolation", name: "Isolation" },
];

describe("isKnownSlug", () => {
  it("is true for a present slug", () => {
    expect(isKnownSlug(patterns, "isolation")).toBe(true);
  });

  it("is false for an unknown slug", () => {
    expect(isKnownSlug(patterns, "guilt-tripping")).toBe(false);
  });

  it("is false for an empty string", () => {
    expect(isKnownSlug(patterns, "")).toBe(false);
  });

  it("is false against an empty library", () => {
    expect(isKnownSlug([], "monitoring")).toBe(false);
  });
});

describe("findPatternBySlug", () => {
  it("returns the matching pattern with its full shape", () => {
    expect(findPatternBySlug(patterns, "monitoring")).toEqual({ slug: "monitoring", name: "Monitoring" });
  });

  it("returns undefined for an unknown slug", () => {
    expect(findPatternBySlug(patterns, "nope")).toBeUndefined();
  });

  it("returns undefined for an empty slug", () => {
    expect(findPatternBySlug(patterns, "")).toBeUndefined();
  });
});
