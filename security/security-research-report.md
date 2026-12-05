# Security Research Report — Iris

**Layer examined:** Presentation / client layer

## Introduction

Iris is a free, device-local web app that helps someone recognise emotionally
abusive patterns in a non-romantic friendship. Its security model (ADR-0001 /
ADR-0004) is deliberately minimal: a user's **entries never leave the device**
(`localStorage` only — there is no `entries` table and no server path for entry
content); the server serves only a **public** pattern library; the only per-user
data stored in the cloud is a few **non-identifying preferences**, isolated per
account by Row-Level Security. This report examines the security of **one layer**
of that stack: the **Presentation / client layer** — the code that runs in the
user's browser, where the app's most sensitive data (the user's own entries)
lives and never leaves.

Focusing on the database layer would have been cleaner and self-contained with
RLS one-row isolation, enforced by the server and tested with two accounts, with
a small surface that's easy to cover completely. However, it is less
characteristic of the app I'm producing and the risks could sound generic. In
addition, all database tests passed, meaning I would be leaning on hypotheticals
and regression guards rather than finding real gaps and fixing them.

This is why, despite the focus being broad and an inability to guarantee
anything, I chose to focus on the presentation/client layer.

## Layer

The presentation/client layer is the part that runs in the user's browser and all
the items they see and interact with in the user experience. It also holds the
few things that the browser remembers about the user: their entries and their
login token.

This is where Iris differs from many other apps: device-local entries, the
shared-device threat model, quick exit from every page, CSP/clickjacking and
token-in-storage live here, making it the most sensitive layer.

## Vulnerabilities

### Clickjacking

An attacker can trick users into clicking/tapping something different from what
they perceive, so they think they are acting in Iris, but could reveal
information or accidentally allow attackers to take control of their device. This
matters because users can take actions they never meant to.

When trying to load Iris inside an iframe, the browser refuses and the frame
doesn't show the site.

### XSS

This is cross-site scripting. An attacker gets their own code to run inside Iris
by inserting it as text within HTML script tags in a text field. The app then
accidentally runs it instead of treating it as text. Once an attacker's code can
run inside Iris's pages, it can do anything a user can do, steal cookies,
sensitive data and even rewrite the pages.

When entering `<script>alert(1)</script>` into one of the /reflect text fields, it
displays as regular text when later shown and not as a popup.

### Token in storage

When someone makes an optional anonymous account, Supabase gives the browser a
login token that says this browser is signed in and stores it in localStorage. If
XSS happens, the login token in localStorage could be read by the script.

This is an acknowledged, accepted risk due to the device-local design of Iris. An
account holds only non-identifying preferences, such as helpline region, and
never the entries about a person the user knows. In this case, even a stolen token
does not reach anything sensitive.

### History trace

On a shared device, someone could press 'back' in the browser or view the history
and read what was read. Iris's whole threat model revolves around not having
absolute privacy and trying to keep what the user reads hidden to protect their
safety. A visible trail defeats the purpose of quick exit.

Since a browser's back button and history are controlled by the user's browser
and not by me, this is deferred to a later MVP where my audience may be living
with an abusive family member.

### Other

There is no option to upload files in Iris, so there is no file-handling risk.
Authorisation is handled server-side by RLS, which lies in the database layer and
not presentation/client layer.

## Challenges of Securing This Layer

The presentation/client layer can never be fully secured because I cannot control
the user's device or browser and client code can always be read and tampered
with, so there are no guarantees. The real guarantee is keeping all user entries
off the server entirely.

## How to Fix The Vulnerabilities

- Implemented a rule called **frame-ancestors 'none'**. This tells the browser to
  never allow a page to be put inside a frame on another site. With framing
  stopped, clickjacking is prevented.
- The connect-src allowlist to Iris itself and Supabase for XSS. This is a browser
  rule listing the places a page is allowed to send data to. Exfiltration happens
  when data is smuggled out. Even if a script did somehow run, this would prevent
  it from sending stolen data elsewhere. In addition to this, I am also adding an
  egress guard as part of the CI/CD security pipeline.
- React escaping and no dangerous sinks for XSS. React automatically turns
  everything a user types into harmless text and never code, which is called
  'escaping'. A sink is a doorway that would turn text into a script that runs
  anyway (a notorious one in React is dangerouslySetInnerHTML). If I don't use
  them, there's no gap for the escaping to leak through.
- Device-local design mitigates token concerns. This is the core architectural
  choice for Iris, covered in ADR-0001, where entries never leave a user's device
  and are only stored in the browser with no entries table on the server and no
  code path that sends entry content anywhere. Every client control is
  defence-in-depth (helpful, but never a 100% guarantee because I can't control
  someone's device) and device-local design is my one full guarantee. Data that
  never leaves the user's device can't be stolen from a server, leaked or
  subpoenaed from a cloud.

Frame-ancestors, connect-src and React escaping are like locks on doors, and my
device-local design is the fact the valuables were kept in a different building.
