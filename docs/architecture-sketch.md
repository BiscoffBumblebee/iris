# Iris — Architecture Sketch (MVP #1)

> The big-picture map: which pieces Iris has, **where each one lives**, and **how they
> talk**. This is the "floor plan," not the "recipes inside the kitchen" (those are the
> software patterns, decided later). Reflects ADR-0001 (device-local entries; Supabase for
> non-sensitive data + optional anonymous accounts). ADR-0001 is **Proposed** pending
> instructor confirmation, so this sketch is provisional too.

## The picture

```mermaid
flowchart TB
    subgraph device["User's device — the browser (Tier 1)"]
        ui["Iris screens<br/>Next.js + Material UI"]
        entries[("A person's private entries<br/>what happened / how it felt<br/>stored on-device only")]
        ui --- entries
    end

    subgraph vercel["Vercel — hosting (Tier 2)"]
        server["Next.js server code / API routes"]
    end

    subgraph supabase["Supabase — database + auth (Tier 3)"]
        auth["Anonymous sign-in<br/>nickname, no email/name"]
        patterns[("Pattern library<br/>public reference content")]
        prefs[("Optional account prefs<br/>nickname, helpline region<br/>Row Level Security")]
    end

    ui -- "read patterns (HTTPS)" --> server
    server --> patterns
    ui -- "optional sign-in" --> auth
    ui -- "save prefs (optional, HTTPS)" --> server
    server --> prefs

    entries -. "NEVER sent to the cloud" .-x supabase
```

*(The dotted, crossed-out arrow is the important one: a person's entries never travel to
Vercel or Supabase. That line does not exist in the real app — it's drawn only to make the
rule visible.)*

## The three pieces, in plain words

1. **The device (Tier 1 — what the user sees).** Iris's screens, built with Next.js and
   Material UI, run in the user's browser. The user's **private entries live here and only
   here** (in the browser's `localStorage` / `IndexedDB`), for everyone, whether or not they
   have an account.

2. **Vercel (Tier 2 — the server code).** The small amount of server code / API routes that
   fetch the pattern library and save optional preferences. It runs on Vercel. It never
   receives or stores entry content.

3. **Supabase (Tier 3 — the database + sign-in).** Holds only **non-sensitive** things:
   - the **pattern library** (Power & Control Wheel, coercive control, FOG, friendship
     reframes) — public reference content the app reads;
   - **optional account preferences** (nickname, helpline region) — protected per-user by
     **Row Level Security**;
   - **anonymous sign-in** (a hidden user ID + a chosen nickname; no email, no real name).

## How a typical moment flows

- **Someone uses Iris with no account:** screens load from Vercel → the app reads the
  pattern library from Supabase to reflect patterns back → the person's entries are saved
  on their own device. Nothing personal leaves the device.
- **Someone opts into an account:** they pick a nickname (anonymous sign-in) → only
  non-identifying preferences are saved to Supabase, isolated to their account by RLS →
  their actual entries still stay on the device.

## The golden rules this sketch enforces

- **Sensitive data = device. Non-sensitive data = Supabase.** No exceptions.
- **The app is fully usable with no login.** The account is an optional extra.
- **The screen never talks to the database directly** — it goes through the Vercel server
  code. All traffic is over HTTPS; secret keys stay on the server.
- **The device-local test** (from `CLAUDE.md`): before adding any storage or request, ask
  "does any user entry leave the device?" If yes, stop.

## What this sketch is *not*

This is the floor plan (where things live and how they connect). It does **not** decide how
the code is organized *inside* each piece — that's **software patterns** (e.g. Transaction
Script vs. Table Module vs. Domain Model, and design patterns). Those are a separate,
later decision, each with its own ADR. For an app this small and mostly device-local, expect
simple patterns.
