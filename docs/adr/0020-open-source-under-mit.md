# ADR-0020 — Open-source Iris publicly under the MIT License

**Status:** Accepted — 2026-12-04 (Tech Fleet IP/ownership clearance confirmed with the instructor).

> **Update (2026-12-06, scrub completed and force-pushed).** The pre-publish history scrub has
> been run. Its scope was **wider than this ADR first anticipated**: the maintainer's personal email
> address was present not only in commit **author** fields but also in **committer** fields (55
> commits) and in one file's **content** — `docs/Iris-week6-handoff-2026-12-01.md`, an internal
> handoff that quoted it. The scrub therefore **(a)** rewrote both author *and* committer email to the
> noreply address across all 67 commits, and **(b)** removed that handoff doc from the entire history
> (Lucy's decision). `git filter-branch` was used rather than `git filter-repo` (the latter could not
> be installed in this environment). The three merged feature branches were also deleted from the
> remote. Verified on a fresh clone of `origin/main`: author/committer emails are noreply-only, a
> pickaxe for the personal address is empty, and the handoff doc is gone — all **before** the repo is
> made public. (The literal personal address is deliberately not written out here, to avoid
> re-introducing it into the very history this scrub cleaned.) This supersedes the "only the author
> field is rewritten" note under *Consequences* below. Remaining before the public flip: a "what is
> safe to be public" review of repo contents (e.g. `security/iris-pentest-report.md`, internal
> residency docs).

**Deciders:** Lucy (Technical Architect / Product Owner), with Claude consulting.

**Related:** [ADR-0001](0001-device-local-entries-optional-anonymous-account.md) (the device-local
privacy model that makes a public repo safe to publish — no entry content has ever lived in this
codebase); the Week 6 security work (`security/iris-pentest-report.md`, `security/security-requirements.md`).

---

## Context

Iris is a residency project built to be free and open (see the project guardrails: *"Free &
open-source. Keep it free; prefer low/no-cost, open tooling and hosting."*). Through Week 6 the repo
has been **private**. The remaining step is to make it genuinely open: a public GitHub repository with
an explicit licence, a security-disclosure contact, and a clean commit history.

Two things had to be settled before this could be recorded as a decision rather than an intention:

1. **Clearance to publish.** Iris is produced inside the Tech Fleet Fall 2026 AI Development Residency,
   so ownership/IP had to be confirmed before going public. **Resolved 2026-12-04:** Lucy confirmed
   with the instructor that she is cleared to open-source the project publicly, and that **her own name** goes
   on the copyright line (not Tech Fleet Professional Association).
2. **Author-email exposure.** All existing commits carry Lucy's private personal email in the author
   field. Publishing as-is would expose it. GitHub's email-privacy setting does **not** rewrite
   existing history, so a history rewrite is required before the repo is public.

## Decision

1. **Licence: MIT.** Permissive, widely understood, one file, no patent-grant machinery to administer.
   Iris has no patent to defend and wants the widest, lowest-friction reuse, so MIT's implicit patent
   position is sufficient; a stronger explicit grant (Apache-2.0) would add ceremony without benefit
   here. Copyright line: **`Copyright (c) 2026 Lucy Kwok`**.
2. **Security disclosure via a forwarding alias.** `SECURITY.md` names a dedicated
   **Duck (`@duck.com`) forwarding alias** as the disclosure contact, so Lucy's personal address is
   never published. GitHub **Private Vulnerability Reporting** is enabled as a second, in-platform
   channel.
3. **Scrub the author email from history before publishing.** Rewrite every commit's author email from
   the private personal address to the GitHub **noreply** address
   (`342580053+BiscoffBumblebee@users.noreply.github.com`), then force-push. Local `git config
   user.email` was already pointed at the noreply address on 2026-12-01 so *new* commits stop
   re-introducing the private address.

## Options considered

- **MIT (CHOSEN).** Minimal, permissive, no patent-grant administration. _Cons:_ no explicit patent
  grant — accepted, because there is no patent at stake.
- **Apache-2.0.** Explicit patent grant and NOTICE handling. _Rejected:_ ceremony with no payoff for a
  single-author project with nothing to patent.
- **No licence (stay "all rights reserved").** _Rejected:_ contradicts the free/open guardrail and
  blocks the reuse the project wants.
- **Publish history as-is.** _Rejected:_ exposes a private email on every commit; privacy hygiene
  requires the scrub.
- **Publish the author's real email as the security contact.** _Rejected:_ same exposure; the Duck
  alias plus GitHub Private Vulnerability Reporting gives a contactable route without publishing a
  personal address.

## Consequences

- **Better:** the project is genuinely open and reusable; the licence and disclosure route are explicit;
  no private contact detail is published anywhere in the repo or its history.
- **Costs / ordering constraint:** the history rewrite changes **every commit SHA**, which would break
  the three open PRs (#12 → #14 → #13). So the scrub must run **only after** those PRs are merged. The
  required order is: (1) land `LICENSE` / `SECURITY.md` / this ADR → (2) merge the open PRs →
  (3) scrub history and force-push → (4) flip the repo to public.
- **Named limitation:** a history rewrite is irreversible on the remote and invalidates every existing
  clone and SHA reference. It is deliberately sequenced last-but-one for that reason, and only the
  author field is rewritten.

## Confirmation

- `LICENSE` exists at the repo root with the MIT text and the `Copyright (c) 2026 Lucy Kwok` line.
- `SECURITY.md` exists and names the Duck alias (and Private Vulnerability Reporting), with no personal
  email anywhere in the repo.
- After the scrub: `git log --all --format='%ae' | sort -u` returns only the noreply address (no
  personal address), verified before the repo is made public.

## Next steps

Land this ADR with `LICENSE` and `SECURITY.md`. Then merge the open PRs, run the author-email scrub
(`git filter-repo` / mailmap) and force-push, verify with the `%ae` check above, and flip the repo to
public — in that order.
