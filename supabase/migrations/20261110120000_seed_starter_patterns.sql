-- Iris — STARTER pattern content (Week 4, recognition flow).
--
-- DRAFT FOR REVIEW: these three patterns are a starting set, grounded in the
-- named frameworks (Power & Control Wheel, coercive control, FOG) and reframed
-- for a non-romantic friendship. Lucy owns the Vision & Scope and should review,
-- edit, and expand this content. Tone is deliberately non-alarming and offers a
-- reflection, never a verdict or diagnosis (CLAUDE.md hard constraints).
--
-- Safe to re-run: upserts on the unique slug.

insert into public.patterns
  (slug, name, framework, framework_element, summary, examples, reflection, consider_next, sort_order)
values
  (
    'guilt-as-a-lever',
    'Guilt as a lever',
    'FOG (Fear, Obligation, Guilt)',
    'Guilt',
    'A friend may use guilt to steer what you do — making you feel that saying no, or having other priorities, makes you a bad friend. Over time you might agree to things mainly to avoid feeling guilty.',
    array[
      'They remind you how much they''ve done for you whenever you can''t help',
      'You often apologise even when you''re not sure what you did wrong',
      'Saying no leaves you feeling selfish for days'
    ],
    'Feeling guilty sometimes is part of any friendship. Noticing guilt as the main reason behind many of your choices is a pattern some people recognise — and noticing it doesn''t ask you to decide anything yet.',
    'Over the next week, you might notice which choices feel driven by guilt rather than by what you actually want.',
    10
  ),
  (
    'pulling-you-away',
    'Pulling you away from others',
    'Power and Control Wheel',
    'Isolation (reframed for friendship)',
    'Sometimes a friendship slowly becomes the main one, as a friend discourages or sours your other connections — not always openly, sometimes through disapproval, jealousy, or needing so much of your time that little is left for anyone else.',
    array[
      'They''re cool or critical about your other friends',
      'You''ve drifted from people because it felt easier than the friction',
      'Plans with others often come with guilt or pushback'
    ],
    'Many close friendships take up a lot of time without anything being wrong. It can still be worth noticing whether your world has quietly narrowed, and whether that felt like your choice.',
    'You might gently reconnect with one person you''ve drifted from, and notice how that feels.',
    20
  ),
  (
    'walking-on-eggshells',
    'Walking on eggshells',
    'Coercive control',
    'Unpredictability and fear',
    'When a friend''s reactions are hard to predict — warm one day, cold or sharp the next — you may find yourself managing your words and moods around them to avoid setting something off.',
    array[
      'You rehearse how to phrase things before messaging them',
      'Their mood sets the tone for your whole day',
      'You feel relief when plans with them fall through'
    ],
    'Adjusting to a friend''s mood now and then is normal. Constantly monitoring yourself to keep the peace is a pattern worth noticing — and simply noticing it is enough for now.',
    'You might keep a private note, just for yourself, of moments you felt you had to tread carefully.',
    30
  )
on conflict (slug) do update set
  name = excluded.name,
  framework = excluded.framework,
  framework_element = excluded.framework_element,
  summary = excluded.summary,
  examples = excluded.examples,
  reflection = excluded.reflection,
  consider_next = excluded.consider_next,
  sort_order = excluded.sort_order,
  updated_at = now();
