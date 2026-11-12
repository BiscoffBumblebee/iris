/**
 * Device-local entry storage (ADR-0005).
 *
 * This is the SINGLE place entries are read or written. Entries are the most
 * sensitive data in Iris and NEVER leave the device — nothing here touches the
 * network, Supabase, or analytics (ADR-0001 device-local rule).
 *
 * Every access is wrapped in try/catch so the app still works (just without
 * saved history) when storage is unavailable, e.g. private mode or blocked
 * site data.
 */

const STORAGE_KEY = "iris.entries";

export type Entry = {
  id: string;
  createdAt: string; // ISO timestamp
  behaviour: string; // "what happened" in the user's own words (may be empty)
  feeling: string; // "how it felt" in the user's own words (may be empty)
  familiarSlugs: string[]; // patterns the user marked as resonant
  note: string; // optional private note
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function listEntries(): Entry[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Tolerate entries saved by an earlier build (no behaviour/feeling fields).
    return (parsed as Partial<Entry>[]).map((e) => ({
      id: e.id ?? String(Date.now()),
      createdAt: e.createdAt ?? new Date().toISOString(),
      behaviour: e.behaviour ?? "",
      feeling: e.feeling ?? "",
      familiarSlugs: e.familiarSlugs ?? [],
      note: e.note ?? "",
    }));
  } catch {
    return [];
  }
}

export function saveEntry(input: {
  behaviour: string;
  feeling: string;
  familiarSlugs: string[];
  note: string;
}): Entry | null {
  if (!isBrowser()) return null;
  const entry: Entry = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : String(Date.now()),
    createdAt: new Date().toISOString(),
    behaviour: input.behaviour,
    feeling: input.feeling,
    familiarSlugs: input.familiarSlugs,
    note: input.note,
  };
  try {
    const all = listEntries();
    all.unshift(entry);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return entry;
  } catch {
    return null;
  }
}

/** Remove all entries from this device (used by Quick Exit's wipe, etc.). */
export function clearEntries(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
