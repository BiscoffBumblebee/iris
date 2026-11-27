import { describe, it, expect } from "vitest";
import { resolveRegionHelp, REGION_HELP } from "./helplines";

/**
 * Unit tests for the region-help resolver (ADR-0004/0018). The safety-critical
 * property: an empty, "OTHER", or unknown value must resolve to null so /help
 * shows the universal directory, never a wrong-country number.
 */

describe("resolveRegionHelp", () => {
  it("returns the named lines for a known region", () => {
    const uk = resolveRegionHelp("UK");
    expect(uk).not.toBeNull();
    expect(uk!.label).toBe("the United Kingdom");
    expect(uk!.emergency).toBe("999");
  });

  it.each(["", "OTHER", "ZZ", "us", "  ", undefined, null])(
    "returns null for non-region value %p (→ universal directory, no wrong country)",
    (value) => {
      expect(resolveRegionHelp(value as string)).toBeNull();
    }
  );

  it("resolves every configured region key to its own entry", () => {
    for (const code of Object.keys(REGION_HELP)) {
      expect(resolveRegionHelp(code)).toBe(REGION_HELP[code]);
    }
  });
});

describe("REGION_HELP data integrity", () => {
  it("every region has an emergency number and both a specialist and general line", () => {
    for (const [code, region] of Object.entries(REGION_HELP)) {
      expect(region.emergency, `${code} emergency`).toBeTruthy();
      expect(region.specialist.contact, `${code} specialist`).toBeTruthy();
      expect(region.general.contact, `${code} general`).toBeTruthy();
    }
  });
});
