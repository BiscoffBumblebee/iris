-- Iris — initial database schema (Week 3, Step 7)
-- See docs/adr/0003-supabase-schema-patterns-preferences-rls.md for the "why".
--
-- GOLDEN RULE (ADR-0001): NO user entry content is EVER stored here.
-- A person's private entries (what happened / how it felt) live only on their
-- own device. This database holds exactly two things, both non-sensitive:
--   1. patterns     — public, read-only recognition/reference content
--   2. preferences  — a per-account row of non-identifying settings, locked by RLS
--
-- There is deliberately no "entries" table. That absence is the point.

-- ------------------------------------------------------------------
-- Shared helper: keep updated_at honest on every UPDATE.
-- ------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ==================================================================
-- Table 1: patterns  (public reference content)
-- ==================================================================
create table if not exists public.patterns (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique,          -- stable handle, e.g. 'walking-on-eggshells'
  name              text not null,                 -- plain-language name the user sees
  framework         text not null,                 -- Power & Control Wheel / coercive control / FOG
  framework_element text,                           -- the specific part it traces to
  summary           text not null,                 -- what it is, reframed for friendship
  examples          text[] not null default '{}',  -- how it can show up (the signals)
  reflection        text not null,                 -- the non-verdict reflection to sit with
  consider_next     text,                           -- a gentle "you might consider..." prompt
  sort_order        integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists patterns_framework_idx on public.patterns (framework);
create index if not exists patterns_sort_order_idx on public.patterns (sort_order);

create trigger patterns_set_updated_at
  before update on public.patterns
  for each row execute function public.set_updated_at();

-- ==================================================================
-- Table 2: preferences  (optional, per-account, non-identifying)
-- ==================================================================
create table if not exists public.preferences (
  user_id            uuid primary key references auth.users (id) on delete cascade,
  nickname           text,         -- chosen name only; no real name, no email
  helpline_region    text,         -- coarse region for signposting, e.g. 'UK'
  framework_emphasis text,         -- which lens to emphasise
  updated_at         timestamptz not null default now()
);

create trigger preferences_set_updated_at
  before update on public.preferences
  for each row execute function public.set_updated_at();

-- ==================================================================
-- Row Level Security
-- A Supabase table with RLS OFF is readable/writable by anyone with the
-- anon key, so we enable it on BOTH tables and add explicit policies.
-- ==================================================================
alter table public.patterns    enable row level security;
alter table public.preferences enable row level security;

-- patterns: everyone may READ; nobody may write from a client.
-- (No insert/update/delete policy exists, so those are denied by default.
--  Seeding/editing patterns happens via migrations or the service role.)
create policy "patterns are readable by everyone"
  on public.patterns
  for select
  using (true);

-- preferences: each account may read and change ONLY its own row.
create policy "read own preferences"
  on public.preferences
  for select
  using (auth.uid() = user_id);

create policy "insert own preferences"
  on public.preferences
  for insert
  with check (auth.uid() = user_id);

create policy "update own preferences"
  on public.preferences
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "delete own preferences"
  on public.preferences
  for delete
  using (auth.uid() = user_id);

-- ==================================================================
-- Table-level privileges (GRANTs)
-- RLS decides which ROWS a role sees; a role still needs a table GRANT
-- to touch the table at all. Supabase's API roles are:
--   anon          = not signed in
--   authenticated = signed in (includes anonymous sign-in users)
-- ==================================================================

-- patterns: public, read-only to everyone.
grant select on public.patterns to anon, authenticated;

-- preferences: only signed-in accounts; RLS still limits them to their own row.
grant select, insert, update, delete on public.preferences to authenticated;
