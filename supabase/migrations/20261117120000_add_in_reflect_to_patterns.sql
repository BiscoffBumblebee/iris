-- Iris — add the `in_reflect` flag to patterns (E2 library, card 2.1.1).
-- See docs/adr/0010-tactic-library-and-reflect-scope.md for the "why".
--
-- Patterns now feed TWO surfaces:
--   /reflect  — the gentle in-flow recognition step  (in_reflect = true)
--   /library  — the fuller browse reference          (ALL patterns)
--
-- The three starter patterns stay in the reflect flow. The library tactics are
-- browse-only, so heavier tactics (e.g. gaslighting, love-bombing) are not
-- surfaced as checkboxes right after someone has shared something raw.
--
-- Still non-sensitive, public, read-only reference content (ADR-0001 holds:
-- no user entry content is ever stored here).

alter table public.patterns
  add column if not exists in_reflect boolean not null default true;

comment on column public.patterns.in_reflect is
  'true = also shown in the /reflect in-flow step. Every pattern shows in /library regardless of this flag.';
