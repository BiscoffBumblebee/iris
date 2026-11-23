-- Iris — tidy the reflect-flow patterns' `reflection` copy so "notice/noticing" isn't overused.
-- Lucy's content edit (2026-11-23), affecting only the three in_reflect starter patterns'
-- `reflection` field:
--   * guilt-as-a-lever   — drop the trailing "— and noticing it doesn't ask you to decide…" clause
--   * walking-on-eggshells — drop the trailing "— and simply noticing it is enough for now." clause
--   * pulling-you-away    — swap the one "noticing" for "asking" (no em-dash tail to drop)
--
-- The italic `consider_next` soft reminders are intentionally LEFT UNCHANGED (they help the user
-- see patterns over time). Public, read-only reference content (ADR-0001 holds: no user entry
-- content here). Idempotent: safe to re-run (matches on slug; new text has nothing further to trim).

update public.patterns
  set reflection = 'Feeling guilty sometimes is part of any friendship. Noticing guilt as the main reason behind many of your choices is a pattern some people recognise.',
      updated_at = now()
  where slug = 'guilt-as-a-lever';

update public.patterns
  set reflection = 'Many close friendships take up a lot of time without anything being wrong. It can still be worth asking whether your world has quietly narrowed, and whether that felt like your choice.',
      updated_at = now()
  where slug = 'pulling-you-away';

update public.patterns
  set reflection = 'Adjusting to a friend''s mood now and then is normal. Constantly monitoring yourself to keep the peace is a pattern worth noticing.',
      updated_at = now()
  where slug = 'walking-on-eggshells';
