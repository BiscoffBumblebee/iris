# ADR-0005 — Store a user's entries on their device with localStorage

**Status:** Accepted — 2026-11-10.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (device-local entries — this decides *how*). Iris `CLAUDE.md` device-local test. Implemented by `lib/entries.ts`, used by the `/reflect` flow.

---

## Context

ADR-0001 settled that a user's **entries never leave the device**. The recognition flow now needs to actually save something: which patterns a person marked as familiar, an optional private note, and a timestamp. This ADR decides the on-device mechanism for MVP1.

Entries are the most sensitive data in Iris, so the storage must be (a) strictly on-device, (b) simple and dependency-free, and (c) resilient to private-mode / blocked-storage so the app never crashes.

## Decision

**Use the browser's `localStorage`** for entries in MVP1, behind a small module (`lib/entries.ts`) that is the single place entries are read or written. An entry is a JSON object `{ id, createdAt, familiarSlugs: string[], note: string }`, stored as a JSON array under one key (`iris.entries`). Every access is wrapped in `try/catch`, and the app works (just without saved history) if storage is unavailable.

No entry data is ever sent to Supabase, Vercel, analytics, or any network call — enforced by keeping all entry access in this one client-only module and applying the `CLAUDE.md` device-local test to anything that touches it.

## Options considered

**localStorage (CHOSEN).** Simplest, synchronous, zero dependencies, obviously on-device. Enough for small text entries in MVP1.
_Cons:_ ~5 MB limit, string-only (we JSON-encode), synchronous; not ideal for large or binary data. Acceptable at MVP1 scale.

**IndexedDB.** Larger quota, async, structured, better for scale/search.
_Cons:_ more code and ceremony than MVP1 needs. **Deferred** — revisit if entries grow (a later ADR can supersede this).

**A server/cloud store.** **Rejected outright** — violates ADR-0001 and Iris's core safety promise.

## Consequences

- **Better:** the safety promise is kept by construction; trivial to implement; no dependency; easy to clear (a future "clear my data" control, or clearing site data, removes the key). _Open question for Lucy: should Quick Exit also delete saved entries, not just the session? That trades stronger no-trace safety against losing a user's history on an accidental tap — left as her call, not wired in yet._
- **Costs:** entries are per-device and per-browser (no sync, no cross-device recovery — on-brand for a leave-no-trace app); subject to localStorage limits; cleared if the user clears site data.
- **Guard rail:** all entry access stays in `lib/entries.ts`; no other module reads/writes entries, and none sends them anywhere.

## Confirmation (how we hold the code to this)

- **Observed:** entries save and reload across a page refresh in the browser; with storage blocked, the flow still runs and simply keeps no history.
- **Still future:** a device-local guard (a check/test that fails if any entry field reaches a network call) — carried over from ADR-0003/0004 as the outstanding automated safeguard.

## Next steps

1. Build the `/reflect` flow on top of `lib/entries.ts`.
2. Later: a "your past reflections" view, and consider the device-local guard test.
