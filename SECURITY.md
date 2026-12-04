# Security Policy

Iris is a free, privacy-first web app that helps someone recognise emotionally abusive patterns
in a non-romantic friendship. Its core promise is architectural: **a user's entries never leave
their device** (see [ADR-0001](docs/adr/0001-device-local-entries-optional-anonymous-account.md)).
We take security and privacy reports seriously.

## Reporting a vulnerability

Please report security issues **privately** — do not open a public issue for a vulnerability.

Two private channels:

1. **GitHub Private Vulnerability Reporting** — use the **"Report a vulnerability"** button on the
   repository's **Security** tab. This is the preferred route; it keeps the report private and
   tracked in-platform.
2. **Email** — `decibel-oat-entrap@duck.com` (a forwarding alias; no personal address is published)

When reporting, please include (as much as you can):

- a description of the issue and the impact you think it has,
- the steps to reproduce it (a proof-of-concept if you have one),
- the affected page, component, or endpoint,
- any suggested remediation.

Please give us a reasonable time to investigate and fix the issue before any public disclosure.

## Scope

**In scope:** the Iris web application in this repository and its deployed instance.

**What is already by design (not vulnerabilities):**

- The Supabase **anonymous/public (anon) key** is published in the client by design; it is safe to
  expose and is constrained by Row-Level Security.
- Entries are stored **only** in the browser (device-local). There is no `entries` table and no
  server path that receives entry content — this is the intended model, not a gap.
- Quick Exit cannot erase the browser's own Back button / history; this limit is
  [documented](security/iris-pentest-report.md) and planned for a later release.

If you find something that breaks one of these promises — for example entry content leaving the
device, or a way to read another account's data — that is **in scope and high priority.**

## Our security practices

- An authorised white-hat penetration test and its findings are documented in
  [`security/iris-pentest-report.md`](security/iris-pentest-report.md).
- Security requirements are tracked in
  [`security/security-requirements.md`](security/security-requirements.md).
- CI enforces a device-local **egress guard** and **security headers** on every push
  (see [ADR-0017](docs/adr/0017-ci-device-local-egress-guard.md)).
