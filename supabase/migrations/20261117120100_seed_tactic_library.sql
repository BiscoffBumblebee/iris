-- Iris — tactic LIBRARY content (E2, card 2.1.1).
--
-- Five additional recognition patterns, grounded in the named frameworks
-- (Power & Control Wheel, coercive control) and reframed for a non-romantic
-- friendship. Lucy reviewed and edited this wording. Tone is deliberately
-- non-alarming and offers a reflection, never a verdict or diagnosis
-- (CLAUDE.md hard constraints). Reading level target ~12-year-old; no "abuse".
--
-- These are BROWSE-ONLY: in_reflect = false, so they appear on /library but not
-- in the in-flow /reflect step (ADR-0010). They sort AFTER the three starters.
--
-- Safe to re-run: upserts on the unique slug.

insert into public.patterns
  (slug, name, framework, framework_element, summary, examples, reflection, consider_next, sort_order, in_reflect)
values
  (
    'bringing-others-in',
    'Bringing other people in',
    'Coercive control',
    'Using others to pressure you',
    'Sometimes a friend brings other people into things between the two of you: telling you what others supposedly said about you, passing messages, or taking sides so you feel outnumbered. It can leave you unsure who''s actually upset with you, or feeling you have to win people back.',
    array[
      'They tell you what other people "have been saying" about you, but it never quite checks out',
      'Disagreements somehow always end with other friends on their side',
      'You hear about plans or opinions through them, rather than from the people themselves'
    ],
    'Friends talk to each other and share things — that''s part of any friendship. You could ask yourself: do I often end up feeling outnumbered, or unsure where I really stand? Do I hear what others supposedly think through this friend, rather than from those people themselves? When I check something directly, does it hold up?',
    'You might check one thing directly with the person it''s about, rather than hearing it second-hand, and take note of how that feels.',
    40,
    false
  ),
  (
    'being-shut-out',
    'Being shut out',
    'Power and Control Wheel',
    'Isolation and the silent treatment (reframed for friendship)',
    'Sometimes a friend uses being left out, or going silent, to let you know you''ve displeased them. You''re not being invited, being ignored in the group, or getting the cold shoulder until you smooth things over. Over time you might work hard to avoid it.',
    array[
      'You''ve been left out of plans after a disagreement',
      'They go quiet or distant for days, and you''re not sure what you did',
      'The group chat turns cool toward you and no one will say why'
    ],
    'Everyone needs space now and then, and a quiet spell doesn''t always mean something is wrong. Some questions worth putting to yourself: when they go quiet, do I scramble to fix something I can''t quite name? Does being left out tend to follow a disagreement? How much do I change what I do to avoid the cold shoulder?',
    'You might notice how often you change what you do to avoid being frozen out.',
    50,
    false
  ),
  (
    'wanting-to-come-first',
    'Wanting to come first',
    'Power and Control Wheel',
    'Possessiveness and control',
    'Sometimes a friend wants to be the main one, expecting most of your time, getting upset when you have other plans, or wanting a say in who you see and how you spend your time. It can start to feel like you need their approval.',
    array[
      'They get hurt or annoyed when you spend time with other people',
      'You check whether they''ll mind before you make plans',
      'They want to know where you were, or why you didn''t reply sooner'
    ],
    'Wanting to spend time together is part of being close, and most friends miss each other. A few questions to ask yourself: do I check how they''ll react before I make other plans? Do I feel I need their approval for how I spend my time? Are there unwritten rules here about who else I see?',
    'You might notice which of your choices come with a worry about how they''ll react.',
    60,
    false
  ),
  (
    'coming-on-strong',
    'Coming on strong',
    'Coercive control',
    'Intensity and idealising (the warm phase of a cycle)',
    'Sometimes a friendship feels intense very fast, or very warm right after a rough patch — lots of praise, gifts, or "you''re my best friend, no one gets me like you". It can feel wonderful, and it can also make it harder to step back or say no later.',
    array[
      'Early on, they called you their best friend almost straight away',
      'After a falling-out, the warmth and gifts come flooding back',
      'The praise can feel a bit much, or come with strings attached'
    ],
    'Closeness and warm gestures are lovely, and most of the time they''re just that. You might ask yourself: does the warmth run hot and cold? Does it tend to arrive right when I was about to step back? Do the kind gestures ever seem to come with strings?',
    'You might spot how the warm times and the hard times sit next to each other over a few weeks.',
    70,
    false
  ),
  (
    'doubting-yourself',
    'Making you doubt yourself',
    'Coercive control',
    'Minimising, denying, and blaming',
    'Sometimes a friend tells the story so differently from how you remember it that you start to doubt yourself, saying it didn''t happen, that you''re too sensitive, or that you''ve got it wrong. Over time you might trust your own memory less.',
    array[
      'They say "that never happened" or "you''re remembering it wrong" about things you''re sure of',
      'You''re told you''re too sensitive or "it was just a joke" whenever something they did upset you',
      'You start keeping notes or screenshots just to check your own memory'
    ],
    'Everyone remembers things a bit differently, and honest mix-ups happen between friends. It can help to ask yourself a few quiet questions: after we talk, do I often come away doubting my own memory? Do I feel I need notes or screenshots to be sure of what really happened? Is this a one-off, or has it come up more than once?',
    'You might keep a short private note of moments as you remember them, just for yourself.',
    80,
    false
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
  in_reflect = excluded.in_reflect,
  updated_at = now();
