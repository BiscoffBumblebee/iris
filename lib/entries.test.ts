import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { listEntries, saveEntry, clearEntries, type Entry } from "./entries";

/**
 * Unit tests for the device-local entry store (ADR-0001/0005) — the single
 * boundary through which entries are read/written. These assert the privacy
 * contract's observable behaviour: a clean round-trip on the device, graceful
 * degradation when storage is unavailable or corrupt (the app keeps working,
 * just without history), and a total wipe. No network is involved — by design.
 */

const STORAGE_KEY = "iris.entries";

/** A minimal in-memory localStorage faithful to the Web Storage contract. */
function makeStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    _map: map,
  };
}

let storage: ReturnType<typeof makeStorage>;

beforeEach(() => {
  storage = makeStorage();
  // entries.ts gates every access on `typeof window.localStorage !== "undefined"`.
  vi.stubGlobal("window", { localStorage: storage });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const sample = {
  behaviour: "They read my messages over my shoulder.",
  feeling: "Uneasy, like I couldn't say no.",
  familiarSlugs: ["monitoring"],
  note: "second time this week",
};

describe("saveEntry + listEntries (round-trip)", () => {
  it("saves an entry and lists it back with all fields and an id/timestamp", () => {
    const saved = saveEntry(sample);
    expect(saved).not.toBeNull();
    expect(saved!.id).toBeTruthy();
    expect(saved!.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);

    const all = listEntries();
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject(sample);
  });

  it("prepends newest-first", () => {
    const a = saveEntry({ ...sample, behaviour: "first" });
    const b = saveEntry({ ...sample, behaviour: "second" });
    const all = listEntries();
    expect(all.map((e) => e.behaviour)).toEqual(["second", "first"]);
    expect(all[0].id).toBe(b!.id);
    expect(all[1].id).toBe(a!.id);
  });

  it("persists the raw JSON under the entries key and nowhere else", () => {
    saveEntry(sample);
    expect(storage._map.has(STORAGE_KEY)).toBe(true);
    expect([...storage._map.keys()]).toEqual([STORAGE_KEY]);
  });
});

describe("listEntries tolerance", () => {
  it("returns [] when nothing is stored", () => {
    expect(listEntries()).toEqual([]);
  });

  it("returns [] on corrupt JSON instead of throwing", () => {
    storage.setItem(STORAGE_KEY, "{ not json");
    expect(listEntries()).toEqual([]);
  });

  it("returns [] when stored value is not an array", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ oops: true }));
    expect(listEntries()).toEqual([]);
  });

  it("backfills missing fields from an older build's entries", () => {
    storage.setItem(STORAGE_KEY, JSON.stringify([{ id: "x", createdAt: "2026-01-01T00:00:00.000Z" }]));
    const [e] = listEntries();
    expect(e).toEqual<Entry>({
      id: "x",
      createdAt: "2026-01-01T00:00:00.000Z",
      behaviour: "",
      feeling: "",
      familiarSlugs: [],
      note: "",
    });
  });
});

describe("graceful degradation (storage unavailable / SSR)", () => {
  it("listEntries returns [] with no window (server render)", () => {
    vi.stubGlobal("window", undefined);
    expect(listEntries()).toEqual([]);
  });

  it("saveEntry returns null with no window (server render)", () => {
    vi.stubGlobal("window", undefined);
    expect(saveEntry(sample)).toBeNull();
  });

  it("saveEntry returns null when setItem throws (e.g. quota / blocked site data)", () => {
    storage.setItem = () => {
      throw new DOMException("QuotaExceededError");
    };
    expect(saveEntry(sample)).toBeNull();
  });
});

describe("clearEntries", () => {
  it("removes all entries from the device", () => {
    saveEntry(sample);
    expect(listEntries()).toHaveLength(1);
    clearEntries();
    expect(listEntries()).toEqual([]);
    expect(storage._map.has(STORAGE_KEY)).toBe(false);
  });

  it("does not throw when storage is unavailable", () => {
    vi.stubGlobal("window", undefined);
    expect(() => clearEntries()).not.toThrow();
  });

  it("swallows a throwing removeItem", () => {
    storage.removeItem = () => {
      throw new Error("blocked");
    };
    expect(() => clearEntries()).not.toThrow();
  });
});
