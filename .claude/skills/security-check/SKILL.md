---
name: security-check
description: Build and review software so it protects users and their data by design and meets international security and privacy expectations, every time. Use it whenever you create, redesign, or review anything handling user data, accounts, auth, storage, APIs, or third-party services — even when the user never says "security" or "GDPR" — and whenever you need to check whether a deployed stack is exposed to a newly disclosed critical runtime or platform vulnerability (such as the PHP php2shell RCEs) and plan the patch response. It triages data sensitivity, applies a security baseline plus a high-risk module, checks the runtime/platform against current advisories, and produces an auditable Security Receipt splitting code-verified controls from expert/human sign-off (pentest, legal/DPIA, threat-model review). Strictly defensive: it hardens and reviews, never writes exploits.
---

# Security Check

## What this skill is for

Security fails when it is remembered late and unevenly. This skill makes it a fixed,
ordered practice: decide the threat model first, apply controls matched to how sensitive
the data is, and finish with a **Security Receipt** that records each control as met,
missing, not applicable, or — for the things code cannot settle — handed off to a human or
expert. It is a hardening-and-review skill; it never produces exploit code, malware, or
attack tooling, and a request to "test security" means reviewing and strengthening the
system, not attacking someone else's.

Two things stay fixed because they make outcomes reproducible: the control thresholds
(TLS versions, MFA, retention limits, the 72-hour breach clock — these are standards) and
the receipt. How a given control is implemented stays open to judgment, as long as it
clears the bar for its tier.

## The boundary that must never blur: code-verifiable vs. expert/human HANDOFF

Reviewing and hardening code catches a lot, but the decisions that matter most in security
are often not in the code at all. Every item is one of two kinds:

- **Code-verifiable** — confirmable by reading or running the system: TLS config, where
  secrets live, whether queries are parameterized, what gets logged, which fields are
  collected, whether encryption-at-rest is on, dependency vulnerabilities, security
  headers, access-control logic. Do these and record evidence.
- **Expert / human HANDOFF** — you cannot settle these yourself; record them as `HANDOFF`
  with a precise instruction, and never mark them Pass:
  - **Threat-model review** — a human confirms the assumed adversary and assets match
    reality, *at the earliest phase*, because every later control aims at this premise.
  - **Independent penetration test** — a skilled human attacks the running, deployed
    system before real users trust it with real data; finds what source review cannot.
  - **Legal / DPIA / data-protection sign-off** — lawful basis, handling of named third
    parties, retention, and whether a Data Protection Impact Assessment is required. You
    surface the questions and draft the structure; a lawyer or DPO decides. This is not
    legal advice.
  - **Compliance certification (non-blocking)** — ISO 27001 / SOC 2 / NIST posture is an
    external audit of a system already running. *Design toward the controls now; certify
    later when a partner or customer requires it.* Do not treat it as a gate on building.

Your job is to make each handoff precise and to do everything code-verifiable to a high
bar — not to simulate, skip, or over-claim the human parts.

## Workflow

### Phase 0 — Triage: sensitivity and threat model (decides the tier)

Before any control, classify the build, briefly and in writing:

- **What data and who is at risk.** Rate sensitivity: *low* (non-personal, internal
  tooling), *standard* (ordinary personal data, accounts), *high* (special-category data —
  health, sexuality, beliefs; abuse/safety data; content naming non-consenting third
  parties; anything where a breach endangers a person). The highest-matching label sets
  the tier.
- **Who the adversary is.** Name them concretely. A remote attacker after credentials is
  the default. **If the adversary could be someone physically near the user (an abusive
  partner, a family member with the unlocked phone), or the data is evidence of harm, this
  is a high-risk build** and the high-risk module (Phase 5) is required, not optional.
- **The assets and the worst-case.** One sentence: what is the worst thing that happens if
  this data leaks, and to whom.

**HANDOFF (high-risk):** a human signs off that this threat model matches reality before
build decisions lock in. Record it as a HANDOFF row now.

**Gate:** tier chosen (baseline, or baseline + high-risk module) and threat model written.
Only then build. Apply Phases 1–4 and 6 to every build; add Phase 5 for high-risk.

### Phase 1 — Collect almost nothing (data minimization & identity)

Every field you don't collect can't leak, can't be subpoenaed, and isn't your GDPR
problem. So:

- **Minimize.** Collect only what the feature truly needs; justify each personal field. No
  IP/location logging unless genuinely required. Set short, explicit **retention windows**
  and delete on schedule.
- **Pseudonymous identity.** Don't require real names for accounts; make email optional or
  allow pseudonymous sign-in. Offer to **generate a random display name** for the user.
- **Alias the people users write about.** Where users describe real third parties, offer a
  generated label ("Person A") instead of a name field, and **never store a server-side
  mapping from alias to real identity** — any mapping lives only with the user (in their
  head or inside end-to-end-encrypted content). Gently steer the UX away from full names,
  employers, and addresses, because an alias over an identifying narrative still identifies
  the person — this is a mitigation that *feeds* the legal/DPIA handoff, not a replacement
  for it.

**Gate:** the data map lists every field with a reason and a retention window; identity is
pseudonymous where the tier calls for it. Only then wire up storage and transport.

### Phase 2 — Confidentiality (encryption)

- **In transit:** TLS 1.2+ (prefer 1.3) everywhere, HSTS, no mixed content, modern cipher
  suites; redirect all plaintext HTTP.
- **At rest:** encryption on for databases, backups, and object storage.
- **High-risk — end-to-end / zero-knowledge.** For sensitive content (diaries, messages,
  abuse records), encrypt on the device with a key derived from the user's passphrase via
  a strong KDF (Argon2id or scrypt), so the server only ever stores ciphertext. Then a
  breach, a subpoena, and your own staff all leak nothing readable. Record the deliberate
  trade-offs so they're a choice, not a surprise: passphrase reset means data loss, and
  server-side search/features get harder. Handle key management explicitly (recovery
  codes the user controls, not a server escrow that re-creates the risk).

**Gate:** transport and at-rest encryption verified; for high-risk, the server demonstrably
cannot read protected content. Only then build auth and access.

### Phase 3 — Authentication, authorization & access control

- **AuthN:** strong password policy with a breached-password check, **MFA available**
  (required for admins), secure session handling (rotation, sensible expiry, secure
  cookies). Account **recovery that doesn't become the weak link** — and for zero-knowledge
  data, recovery cannot silently restore content the server can't read; say so in the UX.
- **AuthZ:** enforce least privilege and check authorization on the server for every
  request (never trust the client); deny by default.
- **Operational:** staff get least-privilege, audited access — ideally **no staff can read
  user content at all** (which falls out naturally from zero-knowledge). Secrets live in a
  manager/vault, never in code or logs; rotate them.

**Gate:** authorization is enforced server-side on every protected path, MFA and recovery work,
no secret sits in source or logs. Only then harden the application surface.

### Phase 4 — Application hardening & secure SDLC

- **Input/output:** validate and sanitize input; parameterized queries (no string-built
  SQL); encode output to prevent injection/XSS; CSRF protection on state-changing
  requests; set security headers (CSP, HSTS, X-Content-Type-Options, frame limits).
- **Dependencies (your packages):** scan for known-vulnerable packages and patch; pin and
  review.
- **Runtime & platform currency (not just your packages):** the language runtime and
  platform are a separate attack surface from your app's dependencies — a flaw in the
  interpreter, web server, or base image is exploitable *before your code runs*, so a clean
  package scan does not cover it. This applies to any runtime (PHP, Node, Python, Ruby,
  Java), the web server, and the container/OS base image. For each deployed surface —
  including runtimes bundled inside appliances, control panels, CMS platforms, and
  containers — identify the exact version, confirm it is still supported (an end-of-life
  version gets no security fixes and must be upgraded or taken off the public internet),
  and check it against the current critical advisories listed in the dated appendix below.
  Where an advisory applies, the code-verifiable part is confirming the runtime is at (or
  above) the fixed version, or that the documented interim mitigation is set in a config
  the app cannot override; the actual patch rollout, fleet inventory, and isolating EOL
  systems are an **ops HANDOFF**.
- **Logs/telemetry:** no secrets, tokens, or sensitive PII in logs, crash reports, or
  analytics. Scrub before send.
- **Pipeline:** automated dependency/secret scanning in CI; code review on security-
  relevant changes.

**Gate:** injection-safe, headers set, dependencies clean, runtime/platform current and
checked against the advisory appendix, logs scrubbed. For high-risk, continue to Phase 5;
otherwise go to Phase 6.

### Phase 5 — High-risk module: safety-first UX (when the adversary may hold the phone)

Security here extends into the interface, because the threat is physical proximity:

- **In-app lock** (PIN/biometric) separate from the device lock, with a short auto-lock.
- **Quick-exit / disguise:** a fast way to leave or mask the screen; optional discreet app
  name/icon.
- **No leakage at the edges:** keep sensitive content out of push notifications, the
  app-switcher preview/snapshot, clipboard history, and un-encrypted cloud backups
  (iCloud/Google). No plaintext sensitive data in logs, crash reports, or analytics.
- **Third-party-data care:** treat any "known/verified" reference library as a separate,
  carefully-sourced editorial product; don't let it blur into claims about specific named
  people. This content is both a safety and a legal exposure — route it through the
  legal/DPIA handoff.

**Gate:** the physical-adversary surfaces above are handled. Then produce the receipt.

### Phase 6 — Standards, governance & incident readiness

- **Baseline to GDPR** (strong GDPR compliance carries most of the way to the rest). Layer
  as your audience grows: UK GDPR and Switzerland's revFADP; California CPRA and other US
  state laws; PIPEDA, LGPD, POPIA, Australia's Privacy Act, APPI for worldwide reach.
- **Keep EU/EEA data residency** to sidestep most cross-border-transfer complexity; data
  leaving the EEA pulls in Standard Contractual Clauses and transfer impact assessments.
- **DPIA** for high-risk processing (effectively mandatory here) — draft it; route to the
  legal handoff.
- **Incident response:** a tested plan with the **GDPR 72-hour** authority-notification
  clock built in.
- **Design toward** ISO 27001 (globally portable) / SOC 2 Type II (US enterprise
  expectation) / NIST CSF & 800-53/800-63 now; certify later (non-blocking handoff).

**Gate:** governance items are drafted or scheduled and the right ones routed to handoff.
Produce the receipt.

### Phase 7 — Produce the Security Receipt, then verify and hand off

Walk every row, record a status, and **produce the full receipt even for Pass and N/A
rows** so each judgment is auditable — especially N/A, justified by this build, not by
effort. When unsure between N/A and Gap, choose Gap. Fix every Gap and re-run its row
before delivering; deliver only when each row is Pass, justified N/A, or HANDOFF, and hand
the receipt over with the build.

## The Security Receipt — required format

```
# Security Receipt — <system name> — Tier: <baseline | baseline+high-risk> — <date>

Threat model: <data sensitivity, named adversary, worst-case>

| # | Control | Status | Evidence / Fix / Reason / Handoff test |
|---|---------|--------|----------------------------------------|
| 1 | Data minimization: every field justified + retention window | | |
| 2 | Pseudonymous identity / alias generation; no server-side alias→identity map | | |
| 3 | Encryption in transit (TLS 1.2+/1.3, HSTS) | | |
| 4 | Encryption at rest (DB, backups, object storage) | | |
| 5 | High-risk: end-to-end/zero-knowledge; server stores only ciphertext | | |
| 6 | Strong auth + MFA; breached-password check; secure sessions | | |
| 7 | Secure, non-weak-link account recovery (ZK-aware) | | |
| 8 | Server-side authorization on every path; least privilege; deny by default | | |
| 9 | Staff access least-privilege & audited (ideally none to content) | | |
| 10 | Secrets in a vault; none in code or logs; rotated | | |
| 11 | Injection-safe: parameterized queries, output encoding, CSRF, headers | | |
| 12 | Dependency & secret scanning in CI; known-vuln packages patched | | |
| 13 | Runtime/platform current: supported (not EOL), at/above fixed version or mitigation config set, per advisory appendix | | |
| 14 | No secrets/sensitive PII in logs, crash reports, analytics, backups | | |
| 15 | High-risk UX: in-app lock, quick-exit, no notif/app-switcher/backup leakage | | |
| 16 | Third-party-data handling (editorial library separate; named-person care) | | |
| 17 | GDPR baseline + applicable regional laws; EU/EEA residency | | |
| 18 | Incident-response plan with 72-hour breach notification | | |
| 19 | Designed toward ISO 27001 / SOC 2 / NIST controls | | |
| 20 | Human threat-model review (earliest) | | HANDOFF |
| 21 | Independent penetration test before real users log real data | | HANDOFF |
| 22 | Emergency patch rollout + fleet inventory + isolate EOL systems for critical runtime/platform CVEs (ops) | | HANDOFF |
| 23 | Legal / DPIA / data-protection sign-off | | HANDOFF |
| 24 | Compliance certification (non-blocking: certify when a partner requires) | | HANDOFF |

## Summary
Pass: <n>   Gap: <n>   N/A: <n>   Handoff: <n>
Open Gaps to resolve before ship: <list, or "none">
Handoff items queued (owner + when): <list>
```

### Verification (do, don't claim)

Before marking a code-verifiable row Pass, actually check it:

- **Transport:** inspect the TLS version/headers (HSTS present, HTTP redirects); don't
  assume from config alone.
- **Secrets & logs:** grep the codebase and a sample of logs/telemetry for keys, tokens,
  and PII; confirm none are present.
- **Injection:** confirm queries are parameterized and output is encoded on the paths that
  take user input.
- **Dependencies:** run the vulnerability scanner the project supports and record the
  result.
- **Runtime/platform:** detect the runtime and its exact version for every deployed surface
  (and any bundled runtimes), compare against the advisory appendix and its end-of-life
  date, and where an advisory applies confirm the fixed version or the mitigation config
  flag *in the actual config file* — e.g. for php2shell, `session.upload_progress.enabled=0`
  set in `php.ini` or the FPM pool, not in `ini_set()` or `.user.ini`. A clean app-package
  scan does not cover this.
- **Collection:** read the actual schema/forms and confirm every stored field is on the
  data map with a retention window.
- **Zero-knowledge (high-risk):** confirm from the code that the server receives only
  ciphertext for protected content — if plaintext ever reaches the server, it's a Gap.

Then write each HANDOFF row as an owner-assignable instruction (e.g. *"Engage a pentest
firm to test the deployed staging environment before launch; target auth, session, and
the diary export flow."*). For a high-stakes delivery, offer to have a fresh reviewer
re-run the code-verifiable rows.

## Current critical advisories (dated — prune as resolved)

This section is deliberately time-stamped, and it is *inputs*, not the mechanism. The
durable control is "check the runtime/platform against current critical advisories"
(Phase 4); this list is just today's known-critical entries to check against. Remove an
entry once the fleet is confirmed patched — a stale advisory list breeds false confidence —
and when reviewing, confirm against a live source (the vendor advisory, CISA KEV) because a
new entry may have appeared since this skill was last edited.

### php2shell — CVE-2026-109618 & CVE-2026-109619 (PHP core RCE) — as of 2026-10-26

- **What:** two unauthenticated remote-code-execution flaws in the PHP interpreter itself
  (CVE-2026-109618: use of partially-initialized request data after an out-of-memory
  interruption; CVE-2026-109619: use of request state that persists after its memory is
  freed — a use-after-free reachable by a later request on the same worker). Both CVSS v4.0
  **9.2**. Exploitable *before any application code runs*, so every site on a vulnerable PHP
  version is exposed regardless of framework; demonstrated against WordPress, Drupal, and
  Joomla. A separate memory-disclosure path can leak passwords, tokens, API keys. Highest
  risk on `mod_php`; also affects PHP-FPM, php-cgi, FrankenPHP, LiteSpeed. (A further
  unpatched PHP RCE was reported days later — re-check the advisory for follow-on CVEs.)
- **Affected:** PHP serving web requests, reportedly back to 5.4. PHP 8.1 and older are
  end-of-life and will not get an official patch.
- **Fixed in:** PHP **8.5.12, 8.4.27, 8.3.36, 8.2.35** (released 2026-10-21), or a vendor
  backport. (PHP 8.2 receives security fixes only through 2026-12-31 — aim for 8.4/8.5.)
- **Code-verifiable now (what this skill checks):** runtime version is at/above the fixed
  release for its branch; if not yet patched, the interim mitigations are set where the app
  cannot override them — `session.upload_progress.enabled=0` in `php.ini`/FPM pool/server
  config (not `ini_set()` or `.user.ini`); a constrained `post_max_size` with
  `upload_max_filesize` below it; on PHP 8.5 `fatal_error_backtraces=0`; and EOL PHP is not
  reachable from the public internet.
- **Ops HANDOFF (not Claude):** inventory every PHP install including bundled/container/CMS
  copies; roll out the patched version to internet-facing systems first; take EOL PHP
  offline or behind a VPN/WAF; add alerting for PHP workers (`php-fpm`, `php-cgi`,
  `apache2`, `httpd`) spawning shells, interpreters, or download tools; if any detection
  sign below is present, treat the host as compromised and rotate every credential it holds.
- **Detection signs:** PHP worker processes spawning `sh`/`bash`/`python`/`curl`/`wget`/`nc`
  or containing `/dev/tcp/`, `fsockopen`, `mkfifo`; recon commands (`whoami`, `id`,
  `uname -a`) from the web server; malformed/oversized `PHPSESSID` cookies; unexplained
  worker restarts or repeated HTTP 500s; new files/webshells in the web root.
- **Sources:** PHP release announcements at https://www.php.net/ · Patchstack advisory
  https://patchstack.com/articles/php-major-vulnerability-alert-10-2026/ · Huntress rapid
  response https://www.huntress.com/blog/php2shell-leaked-critical-php-vulnerabilities ·
  Google Cloud https://cloud.google.com/blog/products/identity-security/responding-to-core-php-vulnerabilities-cve-2026-109618-cve-2026-109619

## Keeping the language consistent

One term per concept: "control" (a security measure), "code-verifiable" vs "handoff",
"tier" (baseline vs high-risk), "zero-knowledge" (server can't read it), "data map" (the
list of fields collected), "runtime/platform" (the interpreter, web server, and base image,
distinct from your app's dependencies). Consistent naming keeps the receipt auditable at a
glance.

## Authoritative references

- GDPR — https://gdpr-info.eu/ · EDPB DPIA guidance — https://edpb.europa.eu/
- OWASP Top 10 — https://owasp.org/Top10/ · OWASP ASVS — https://owasp.org/www-project-application-security-verification-standard/
- OWASP Cheat Sheets (auth, crypto storage, logging) — https://cheatsheetseries.owasp.org/
- NIST CSF — https://www.nist.gov/cyberframework · SP 800-63 Digital Identity — https://pages.nist.gov/800-63-3/
- ISO/IEC 27001 — https://www.iso.org/standard/27001 · SOC 2 (AICPA) — https://www.aicpa-cima.com/
- Runtime/platform advisories to check live: CISA Known Exploited Vulnerabilities —
  https://www.cisa.gov/known-exploited-vulnerabilities-catalog · NVD — https://nvd.nist.gov/ ·
  the runtime vendor's own security page (e.g. PHP — https://www.php.net/, Node —
  https://nodejs.org/en/blog/vulnerability)
- Domestic-abuse-aware design: refer to current survivor-safety design guidance when building the high-risk module.
