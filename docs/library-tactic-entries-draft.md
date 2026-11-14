# Tactic library — draft entries for review (card 2.1.1)

**These are drafts for you to edit.** Change any wording you like. Please keep the **bold field
labels** exactly as they are — I use them to map your edits straight into the database, so the
labels are the one thing not to rename. Everything after each label is yours to change.

Each entry becomes one row in the patterns table. The fields map to database columns like this:

- **Name** → `name` (the plain-language title the user sees)
- **Tactic** → just a note for us (the clinical term); not shown in the app, not stored
- **Framework** → `framework` + **Element** → `framework_element` (what it's grounded in)
- **What it is** → `summary` (the friendship-framed definition)
- **A few things people notice** → `examples` (kept light here; fuller sets are card 2.2.1)
- **To sit with** → `reflection` (the non-verdict reflection)
- **You might** → `consider_next` (a gentle, optional prompt)
- **slug / order** → `slug` + `sort_order` (ids; change the slug only if you rename heavily)

Your existing three entries (guilt-tripping, isolation, walking-on-eggshells) are untouched —
these five are the additions, numbered to sit after them.

---

## 1. Triangulation
- **Name:** Bringing other people in
- **Tactic:** triangulation *(note only — not shown)*
- **Framework:** Coercive control
- **Element:** Using others to pressure you
- **What it is:** Sometimes a friend brings other people into things between the two of you: telling you what others supposedly said about you, passing messages, or taking sides so you feel outnumbered. It can leave you unsure who's actually upset with you, or feeling you have to win people back.
- **A few things people notice:**
  - They tell you what other people "have been saying" about you, but it never quite checks out
  - Disagreements somehow always end with other friends on their side
  - You hear about plans or opinions through them, rather than from the people themselves
- **To sit with:** Friends talk to each other, and that's normal. It can still be worth noticing if you often feel outnumbered or unsure where you stand.
- **You might:** check one thing directly with the person it's about, rather than hearing it second-hand, and take note of how that feels.
- **slug:** `bringing-others-in` · **order:** 40

---

## 2. Exclusion / freeze-outs
- **Name:** Being shut out
- **Tactic:** exclusion / freeze-outs *(note only — not shown)*
- **Framework:** Power and Control Wheel
- **Element:** Isolation and the silent treatment (reframed for friendship)
- **What it is:** Sometimes a friend uses being left out, or going silent, to let you know you've displeased them. You're not being invited, being ignored in the group, or getting the cold shoulder until you smooth things over. Over time you might work hard to avoid it.
- **A few things people notice:**
  - You've been left out of plans after a disagreement
  - They go quiet or distant for days, and you're not sure what you did
  - The group chat turns cool toward you and no one will say why
- **To sit with:** People need space sometimes, and not every quiet spell means something. It can still be worth paying attention to whether shutting you out is being used to keep you in line.
- **You might:** notice how often you change what you do to avoid being frozen out.
- **slug:** `being-shut-out` · **order:** 50

---

## 3. Possessiveness & control
- **Name:** Wanting to come first
- **Tactic:** possessiveness & control *(note only — not shown)*
- **Framework:** Power and Control Wheel
- **Element:** Possessiveness and control
- **What it is:** Sometimes a friend wants to be the main one, expecting most of your time, getting upset when you have other plans, or wanting a say in who you see and how you spend your time. It can start to feel like you need their approval.
- **A few things people notice:**
  - They get hurt or annoyed when you spend time with other people
  - You check whether they'll mind before you make plans
  - They want to know where you were, or why you didn't reply sooner
- **To sit with:** Wanting to spend time together is part of being close. It's worth taking note if a friendship comes with unwritten rules about your time and other people.
- **You might:** notice which of your choices come with a worry about how they'll react.
- **slug:** `wanting-to-come-first` · **order:** 60

---

## 4. Love-bombing
- **Name:** Coming on strong
- **Tactic:** love-bombing *(note only — not shown)*
- **Framework:** Coercive control
- **Element:** Intensity and idealising (the warm phase of a cycle)
- **What it is:** Sometimes a friendship feels intense very fast, or very warm right after a rough patch — lots of praise, gifts, or "you're my best friend, no one gets me like you". It can feel wonderful, and it can also make it harder to step back or say no later.
- **A few things people notice:**
  - Early on, they called you their best friend almost straight away
  - After a falling-out, the warmth and gifts come flooding back
  - The praise can feel a bit much, or come with strings attached
- **To sit with:** Closeness and kind gestures are lovely, and often just that. Pay careful attention if the warmth runs hot and cold, or arrives just when you were about to pull back.
- **You might:** spot how the warm times and the hard times sit next to each other over a few weeks.
- **slug:** `coming-on-strong` · **order:** 70

---

## 5. Gaslighting
- **Name:** Making you doubt yourself
- **Tactic:** gaslighting *(note only — not shown)*
- **Framework:** Coercive control
- **Element:** Minimising, denying, and blaming
- **What it is:** Sometimes a friend tells the story so differently from how you remember it that you start to doubt yourself — saying it didn't happen, that you're too sensitive, or that you've got it wrong. Over time you might trust your own memory less.
- **A few things people notice:**
  - They say "that never happened" or "you're remembering it wrong" about things you're sure of
  - You're told you're too sensitive whenever something they did upset you
  - You start keeping notes or screenshots just to check your own memory
- **To sit with:** Everyone remembers things a little differently, and honest mix-ups happen. It can still be worth noticing if you often come away doubting your own memory after talking to them — and noticing it doesn't ask you to decide anything yet.
- **You might:** keep a short private note of moments as you remember them, just for yourself.
- **slug:** `doubting-yourself` · **order:** 80

---

*When you're done editing, tell me and I'll read this file back and wire the final wording into a
seed migration, then build the /library route. Reading level target: ~12-year-old; no "abuse", no
verdict.*
