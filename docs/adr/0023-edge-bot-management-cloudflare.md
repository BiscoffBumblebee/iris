# ADR-0023 — Edge layer and bot management via Cloudflare

**Status:** Accepted — 2026-12-16 (confirmed by Lucy).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0006](0006-vercel-hosting.md) (Vercel hosting — Cloudflare sits in front);
[ADR-0021](0021-seo-aeo-strategy-and-privacy-scoped-indexing.md) (`robots.txt` is the polite layer;
this ADR is the enforcing layer); [ADR-0001](0001-device-local-entries-optional-anonymous-account.md)
(device-local invariant, unaffected).

---

## Context

Two needs pull in opposite directions: **let reputable AI answer-engine crawlers read the
informational pages** (so Iris can be quoted as a source), and **keep malicious/abusive bots out**.
`robots.txt` only *asks* — well-behaved crawlers obey it, malicious ones ignore it — and Vercel's
free tier has no real web-application firewall. We need a control plane that can actually allow some
bots and block others.

## Decision

Put **Cloudflare (free tier)** in front of the Vercel-hosted site.

- **Allow** reputable search + AI crawlers: Googlebot, Google-Extended, Bingbot, GPTBot,
  OAI-SearchBot, ChatGPT-User, ClaudeBot / anthropic-ai, PerplexityBot (and peers).
- **Block / challenge** malicious + abusive traffic: **Bot Fight Mode** on; Cloudflare **WAF**
  managed rules; **rate limiting** on sensitive endpoints.
- **Keep `robots.txt`** (ADR-0021) as the polite advisory layer; Cloudflare is the enforcing layer
  for actors that ignore it.
- **TLS:** Full (strict) between Cloudflare and Vercel.

**Trade-off recorded (deliberate):** proxying through Cloudflare means Cloudflare terminates TLS and
sees visitor traffic and IPs — one more party in the request path for a privacy tool. This is
accepted as the standard, widely-trusted way to get real bot management, and **the device-local
invariant is unaffected** (no entry content transits any server, Cloudflare included). If this
trade-off is later rejected, the documented fallback is **Vercel-only + `robots.txt` + a recorded
deviation** (no enforced malicious-bot blocking).

## Options considered

**Cloudflare free in front of Vercel (CHOSEN).** The only option here that can honestly *enforce*
allow/block, plus free CDN/TLS/DDoS protection.

**Vercel-only + `robots.txt`.** _Rejected:_ cannot block bots that ignore `robots.txt`; the
"thwart malicious bots" need would be unmet and only hand-waved.

**Vercel Firewall (paid) / Pro.** _Rejected:_ cost; keeping Iris free is a hard constraint.

## Consequences

- **Better:** real, enforced bot control (allow good AI crawlers, block bad actors), plus free CDN,
  TLS, and DDoS protection at the edge.
- **Costs:** DNS moves to Cloudflare (a new point of failure if misconfigured); one more party in
  front of a privacy tool (recorded above). Full value wants a **custom domain** rather than
  `*.vercel.app` (optional — note if skipped).
- **Named limitation:** the free-tier WAF and bot categorization are not perfect; some sophisticated
  bots evade Bot Fight Mode, and crawler user-agents can be spoofed.

## Confirmation

- A blocked/abusive user-agent is challenged or blocked (reproduced with `curl -A`); an allowed AI
  crawler user-agent passes.
- The site still serves through Cloudflare (`dig` / response headers show a `cf-ray`); `robots.txt`
  and `sitemap.xml` are live and correct.
- Bot Fight Mode + the WAF managed ruleset show active in the dashboard.

## Next steps

Build in Phase E: Lucy performs the Cloudflare account + DNS + dashboard setup (account actions) with
click-by-click steps; Claude supplies the matching `robots.txt` allowlist and any headers/middleware.
Decide D2 (custom domain) alongside.
