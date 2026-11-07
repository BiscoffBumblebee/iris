# ADR-0002 — Next.js (App Router) + Material UI for the Tier-1 web app, themed with Iris's own transparency-based palette

**Status:** Accepted — 2026-11-07.

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (the privacy-first hybrid architecture this sits inside); Week 3 rubric; Iris `CLAUDE.md` hard constraints; `docs/architecture-sketch.md`.

---

## Context

ADR-0001 settled *where data lives* (device-local entries; Supabase for non-sensitive
data; optional anonymous account). This ADR settles *what the user-facing tier is built
with* — Tier 1 in the architecture sketch.

The forces:

- **The Week 3 rubric requires Next.js + Material UI, deployed on Vercel.** This is an
  external constraint, not a free choice. Recording it honestly matters: the genuinely
  *decided* parts are the sub-choices made within that constraint (routing model, styling
  approach, SSR integration, and the design system / palette).
- **Iris's hard constraints shape how we use the stack:** device-local entries (so a
  *server* framework must be used carefully), quick exit, no tracking, a trauma-informed and
  accessible UI, and free / open-source tooling.
- **Builder context:** effectively solo and beginner-friendly; fewer moving parts is better.

## Decision

Use **Next.js with the App Router** (TypeScript, ESLint) as the Tier-1 framework, and
**Material UI (MUI) with Emotion** as the component library, wired per MUI's official
Next.js App Router guide: `AppRouterCacheProvider` → `ThemeProvider` → `CssBaseline` in the
root layout, with the version-matched adapter (`@mui/material-nextjs/v16-appRouter`).

Within that:

1. **App Router over the Pages Router** — it is the current Next.js default and direction;
   the Pages Router is legacy.
2. **MUI's own theming/`sx` system as the single styling approach — no Tailwind.** One
   styling system (not two overlapping ones) is simpler for a solo build and keeps the look
   consistent. This is reversible: Tailwind can be added later if ever wanted.
3. **MUI is themed with Iris's own design system, built in-house.** The palette is derived
   using a "transparency levels" *technique* (neutrals are one base "ink" colour at different
   opacity levels). The technique is a general method; **no third-party design-system assets,
   tokens, or files are used** (see Consequences for the licensing reason). Starter values:
   brand `#634B78` (a deep muted violet), ink `#1E2233`, a deliberately *warm* off-white page
   `#FAF9F7`, white card surfaces, and muted semantic colours.

## Options considered

**Option A — Next.js App Router + MUI, themed in-house (CHOSEN).** Matches the rubric, best
Vercel fit, MUI ships accessible components, single styling system, our own palette keeps
Iris free/open-source.
_Cons:_ MUI + Emotion adds bundle weight; using a server framework carries an accidental
"send entry data to the server" risk that must be actively guarded.

**Option B — Next.js *Pages* Router + MUI.** Simpler/older mental model.
_Cons:_ legacy direction; worse long-term fit. **Rejected.**

**Option C — A non-mandated stack** (e.g. Vite + React, or SvelteKit, with another UI kit).
_Cons:_ violates the Week 3 rubric even if technically fine. **Rejected.**

**Sub-option — styling: MUI-only vs MUI + Tailwind.** MUI-only chosen: one coherent system,
less for a solo builder to reconcile, easier to keep the calm/consistent look. Tailwind's
utility-class speed was the trade-off accepted. **MUI + Tailwind rejected for MVP.**

**Sub-option — design system: adapt a third-party kit (Practical UI) vs build our own.**
Lucy liked Practical UI's transparency-based colour approach. Its licence, however, permits
use in commercial/client projects but **forbids distributing or publishing any part of the
file for free** and sharing with unlicensed parties (https://www.practical-ui.com/license/).
Iris is **free and open-source**, so baking Practical UI's actual assets into a public repo
would conflict with that licence. **Decision: adopt only the general *technique* and build
Iris's own palette from scratch** — the look Lucy wanted, with no licence entanglement and no
cost. (Practical read of the licence, not legal advice.)

## Consequences

**What gets easier / better**
- Accessible components out of the box; clean Vercel deployment; SSR with no colour flash
  (`cssVariables: true`).
- A single, coherent styling system and an in-house palette that is free to tune and carries
  no third-party licence.
- Contrast is verified to **WCAG 2.2 AA** (see Confirmation), which matters for an app used
  under stress and on varied devices.

**What gets harder / the costs**
- **MUI + Emotion adds bundle weight** → watch performance on low-end devices (ties to the
  universal browser/device support goal).
- **Server-framework risk (important, ties to ADR-0001):** Next.js can run code on the server
  (Server Components / Server Actions). Entry content must **never** be sent there. Mitigation:
  keep entry storage client-side only and apply the `CLAUDE.md` device-local test to every new
  data call.
- **The palette leans cool;** it is balanced by the deliberately *warm* off-white page
  background. Keep that warm off-white as an intentional choice — moving it toward pure white
  would make the app feel cooler/more distant.
- Info-blue and the brand-violet are near-neighbours; keep them in distinct roles (brand =
  actions, info = notices) and use semantic colours sparingly so the brand stays the primary
  voice.

## Confirmation (how we hold the code to this)

- **Today:** the production build passes with the MUI App Router integration wired the
  official way, and a repeatable contrast check (`contrast-check` script) confirms primary
  text, secondary text, button text, and input outlines all clear WCAG AA. This is the current
  evidence; it proves the setup is correct now, not that it can never regress.
- **Future (noted, not yet built):** a device-local guard check that flags if entry data ever
  reaches a Server Action / the server, plus wiring the contrast check into CI so AA is
  enforced on every change.

## Next steps

1. Remaining follow-up ADRs flagged in ADR-0001: Vercel (hosting), Supabase (database), and
   the on-device data model.
2. Replace the default Next.js starter page with the first real recognition-flow screens,
   using this theme.
