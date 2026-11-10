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
  familiarSlugs: string[]; // patterns the user marked as familiar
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
    return Array.isArray(parsed) ? (parsed as Entry[]) : [];
  } catch {
    return [];
  }
}

export function saveEntry(input: { familiarSlugs: string[]; note: string }): Entry | null {
  if (!isBrowser()) return null;
  const entry: Entry = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : String(Date.now()),
    createdAt: new Date().toISOString(),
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
