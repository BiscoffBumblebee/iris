# Iris — Pattern card slugs (deep-link reference)

> **What this is:** the lookup table for each library pattern card's **slug** — the bit after the
> `#` in a `/library#<slug>` deep link, and the card's HTML `id`. Keep it here so you (or anyone
> testing) can find a card's real slug without guessing, and update it whenever cards are added,
> renamed, or removed.
>
> **Why it's needed:** a slug is **chosen by hand** in the seed migration, not generated from the
> title — so for some cards the slug is *shorter or different* from the title and can't be guessed.
> The "read more" links in the reflect flow always carry the correct slug, so normal users never
> type one; this table is for manual deep links, address-bar edits, and QA (e.g. TC#9 step 5′).

**Source of truth:** the `patterns` table in Supabase (public, read-only to the app). Rows are
seeded by the migrations in `supabase/migrations/` — the starter patterns in
`20261110120000_seed_starter_patterns.sql` and the full set in `20261117120100_seed_tactic_library.sql`.
This table is a convenience copy; if they ever disagree, the database wins.

**Last synced:** 2026-11-24 (8 cards, from `GET /api/patterns`).

---

## The cards

Deep link = `https://iris-five-ecru.vercel.app/library#<slug>` (or `/library#<slug>` locally).

| # (sort) | Card title | **Slug** (`#…`) | Slug matches title? | Framework → element |
|---|---|---|---|---|
| 10 | Guilt as a lever | `guilt-as-a-lever` | ✅ yes | FOG → Guilt |
| 20 | Pulling you away from others | `pulling-you-away` | ⚠️ **no** (shortened) | Power & Control Wheel → Isolation |
| 30 | Walking on eggshells | `walking-on-eggshells` | ✅ yes | Coercive control → Unpredictability and fear |
| 40 | Bringing other people in | `bringing-others-in` | ⚠️ **no** (shortened) | Coercive control → Using others to pressure you |
| 50 | Being shut out | `being-shut-out` | ✅ yes | Power & Control Wheel → Isolation and the silent treatment |
| 60 | Wanting to come first | `wanting-to-come-first` | ✅ yes | Power & Control Wheel → Possessiveness and control |
| 70 | Coming on strong | `coming-on-strong` | ✅ yes | Coercive control → Intensity and idealising |
| 80 | Making you doubt yourself | `doubting-yourself` | ⚠️ **no** (different) | Coercive control → Minimising, denying, and blaming |

**The three that can't be guessed from the title** (the ones that look "broken" when you type the
title as a slug):

- Pulling you away from others → `#pulling-you-away`
- Bringing other people in → `#bringing-others-in`
- Making you doubt yourself → `#doubting-yourself`

An address with a slug that matches **no** card does nothing on purpose — no scroll, no error — so a
mistyped slug just looks like "it didn't work."

---

## How to update this table when cards change

1. **Adding a card:** add its row to the seed migration (a new `INSERT` into `patterns`, with a
   `slug`, `name`, `sort_order`, `framework`, `framework_element`, etc.). **You choose the slug** —
   so prefer the predictable form **`slug = the title in lowercase-with-hyphens`** (e.g.
   "Keeping score" → `keeping-score`) unless there's a reason to shorten it. Then add a row here.
2. **Renaming a card:** changing the **title** does **not** change the slug (the slug is a separate
   column), and **should not** — existing deep links and "read more" links point at the old slug.
   Update the title in the migration and in this table, and leave the slug alone. (If you *must*
   change a slug, treat it like a public-URL change: it breaks any shared `/library#<old-slug>`
   links, so it's worth an ADR note.)
3. **Removing a card:** delete its row from the migration and from this table.
4. **Re-sync check:** the quickest way to refresh this table from what's actually live —
   ```bash
   curl -sS "https://iris-five-ecru.vercel.app/api/patterns" \
     | python3 -c "import sys,json; rows=json.load(sys.stdin); rows=rows if isinstance(rows,list) else rows.get('patterns',[]); [print(f\"{p['sort_order']:>3}  {p['name']:38}  #{p['slug']}\") for p in sorted(rows, key=lambda p: p['sort_order'])]"
   ```
   then reconcile any differences here and bump **Last synced**.

---

## Where slugs are used (so a change ripples correctly)

- **The anchor:** each card renders with `id="<slug>"`, and the deep-link code scrolls to
  `getElementById(slug)` after checking the slug matches a real pattern (`app/library/page.tsx`).
- **The "read more" links** from the reflect summary are built from each pattern's `slug`, so they
  always match — change a slug in the DB and those links follow automatically (another reason not to
  change slugs casually: old *external* links won't).
