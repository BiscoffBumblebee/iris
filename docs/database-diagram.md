# Iris — Database Diagram (Supabase / Postgres)

This is the database behind Iris MVP #1. It is deliberately tiny, and the most
important thing about it is what it **does not** contain.

> **The golden rule (ADR-0001):** a person's private **entries** — what happened in
> the friendship and how it felt — are the most sensitive data in Iris, and they
> **never reach this database.** They live only on the user's own device
> (`localStorage`, see [ADR-0005](adr/0005-on-device-entry-storage.md)). There is no
> `entries` table here, and that absence is the whole point of the design.
>
> The database holds just two non-sensitive things: the public **pattern library**
> that everyone reads, and an optional row of **non-identifying preferences** per
> anonymous account, locked down so each account can only ever see its own.

For *why* it is shaped this way, see
[ADR-0003 — Supabase schema, patterns & preferences, RLS](adr/0003-supabase-schema-patterns-preferences-rls.md).

---

## Entity-relationship diagram

```mermaid
erDiagram
    AUTH_USERS ||--o| PREFERENCES : "has at most one"

    AUTH_USERS {
        uuid id PK "Supabase-managed. Anonymous sign-in: no email, no real name"
    }

    PREFERENCES {
        uuid user_id PK,FK "= auth.users.id (on delete cascade)"
        text nickname "chosen name only — never a real name or email"
        text helpline_region "coarse region for signposting, e.g. 'UK'"
        text framework_emphasis "which lens to emphasise"
        timestamptz updated_at "kept current by a trigger"
    }

    PATTERNS {
        uuid id PK "gen_random_uuid()"
        text slug UK "stable handle, e.g. 'walking-on-eggshells'"
        text name "plain-language name the user sees"
        text framework "Power & Control Wheel / coercive control / FOG"
        text framework_element "the specific part it traces to (nullable)"
        text summary "what it is, reframed for friendship"
        text_array examples "how it can show up (the signals)"
        text reflection "the non-verdict reflection to sit with"
        text consider_next "a gentle 'you might consider…' prompt (nullable)"
        integer sort_order "display order (default 0)"
        timestamptz created_at
        timestamptz updated_at "kept current by a trigger"
    }
```

`PATTERNS` stands on its own — it has no foreign keys, because it is shared public
content that belongs to no one. `PREFERENCES` is tied one-to-one to a Supabase
auth user: the row's primary key *is* the user id, so an account can have at most
one preferences row, and deleting the account deletes the row automatically.

---

## Access rules (Row Level Security)

RLS is turned **on** for both tables. On Supabase, a table with RLS off is readable
by anyone holding the public key, so leaving it off is the mistake to avoid. The two
API roles are `anon` (not signed in) and `authenticated` (signed in — this includes
anonymous-sign-in users).

| Table | `anon` (not signed in) | `authenticated` (signed in) |
|---|---|---|
| **patterns** | read only | read only |
| **preferences** | no access | read / write **only its own row** (`auth.uid() = user_id`) |

This is what satisfies the rubric's "each person sees only their own data": two
different accounts can never see each other's preferences, and a signed-out visitor
can't read preferences at all. This isolation was verified end-to-end with the
headless test in [`scripts/verify-rls.mjs`](../scripts/verify-rls.mjs).

---

## Where each kind of data actually lives

| Data | Where it lives | Why |
|---|---|---|
| A user's **entries** (what happened, how it felt) | **The device only** (`localStorage`) | The most sensitive data — never transmitted (ADR-0001) |
| The **pattern library** (reference content) | Supabase `patterns` | Public, non-sensitive, the same for everyone |
| **Preferences** (nickname, helpline region, emphasis) | Supabase `preferences`, RLS-locked | Non-identifying, and useful to keep across devices for an account |

---

*Generated as part of Week 4, Step 14. Schema source of truth:*
[`supabase/migrations/20261107120000_init_patterns_and_preferences.sql`](../supabase/migrations/20261107120000_init_patterns_and_preferences.sql).
