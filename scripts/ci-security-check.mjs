#!/usr/bin/env node
// CI security guard (Week 5 pipeline / ADR-0016; Week 6 findings F1, F4 / SEC-5, SEC-1, SEC-2;
// ADR-0017 device-local egress guard enforcing ADR-0001).
//
// Dependency-free (Node fs/path only). Exits non-zero on any violation, printing
// what failed, so the CI `security` job blocks the merge. Three guards:
//
//   1. Sink guard (SEC-5 / XSS + device-local): no dangerous HTML/eval sinks in
//      the UI source. React escapes by default; these bypass that guarantee.
//   2. Header guard (SEC-1, SEC-2 — THE break->fix gate): next.config.ts must
//      declare every required security header AS AN EMITTED ARRAY ENTRY. Matching
//      the `key: "<Header>"` form (not bare text) is deliberate: the header names
//      also appear in next.config.ts's doc-comment, so a naive substring match
//      would pass even if the real header were deleted — the gate could certify a
//      regressed F1. The array-form regex fails when the emitted header is removed.
//   3. Egress guard (ADR-0017, enforces ADR-0001 "entry content never leaves the
//      device"): fail when the CSP `connect-src` allows any origin beyond the
//      allowlist ('self' + the Supabase project), OR when an analytics/tracking
//      SDK that phones home by design appears in package.json dependencies or is
//      imported under app/ or lib/. Named limitation: a dynamically-built fetch
//      URL is not statically visible here — the runtime CSP `connect-src` is the
//      backstop, and this guard keeps that config honest so it can't be loosened
//      quietly.
//
// The pure collectors below are exported so the committed mutation fixtures can
// prove the guard is non-vacuous (verifiable-quality-gates); the imperative scan
// + report only run when this file is executed directly (see `isMain`).

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ---- Guard 3 data: the egress allowlist + tracker denylist --------------------

// Single source of truth for origins the browser may send requests to. Widening
// this is a deliberate, reviewable one-line edit that should carry an ADR note
// (ADR-0017). The `${SUPABASE_URL}` placeholder in next.config.ts resolves to the
// literal Supabase origin listed here (it is that directive's documented fallback).
export const EGRESS_CONNECT_SRC_ALLOWLIST = [
  "'self'",
  "https://wzdjvyvzhuwnljtcbcxd.supabase.co",
];

// Maintained denylist of analytics / tracking SDKs that phone home by design.
// Matched on the package BASE name (scope + name), so subpaths like
// "posthog-js/react" and "@vercel/analytics/react" match too. A denylist is
// inherently best-effort (the connect-src allowlist above is the AUTHORITATIVE
// control: an unlisted tracker still can't reach a non-allowlisted origin at
// runtime); this list front-loads the obvious offenders ADR-0017 names.
export const TRACKER_PACKAGES = new Set([
  "@vercel/analytics",
  "segment",
  "analytics-node",
  "@segment/analytics-node",
  "mixpanel",
  "mixpanel-browser",
  "posthog-js",
  "posthog-node",
  "hotjar",
  "@hotjar/browser",
  "fullstory",
  "@fullstory/browser",
  "react-ga",
  "react-ga4",
  "gtag",
  "react-gtag",
  "@sentry/browser",
  // Facebook / Meta pixel (ADR-0017 names it explicitly).
  "react-facebook-pixel",
  "@rivercode/facebook-pixel",
  "facebook-pixel",
]);
// Whole scopes whose packages all phone home (covers e.g. @amplitude/analytics-browser,
// @sentry/nextjs). Any member of these scopes is treated as a tracker.
export const TRACKER_SCOPES = ["@amplitude/", "@sentry/"];

// ---- Guard 3 pure collectors (exported for the mutation meta-test) -------------

// The `@/*` alias (tsconfig paths) and relative specifiers are first-party, never
// a published package — never a tracker.
function packageBaseName(spec) {
  const s = spec.split("?")[0].split("#")[0];
  const parts = s.split("/");
  if (s.startsWith("@")) return parts.slice(0, 2).join("/");
  return parts[0];
}

export function isTrackerPackage(spec) {
  if (!spec || spec.startsWith(".") || spec.startsWith("@/")) return false;
  const base = packageBaseName(spec);
  if (TRACKER_PACKAGES.has(base)) return true;
  return TRACKER_SCOPES.some((scope) => base.startsWith(scope));
}

// Pull every module specifier out of import/export-from, bare import, require(),
// and dynamic import() forms, then keep only the ones that are trackers.
const IMPORT_RE =
  /(?:import|export)\b[^'"]*?\bfrom\s*['"]([^'"]+)['"]|\bimport\s*['"]([^'"]+)['"]|\brequire\s*\(\s*['"]([^'"]+)['"]\s*\)|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;

export function collectTrackerImports(text) {
  const trackers = [];
  IMPORT_RE.lastIndex = 0;
  let m;
  while ((m = IMPORT_RE.exec(text)) !== null) {
    const spec = m[1] || m[2] || m[3] || m[4];
    if (spec && isTrackerPackage(spec)) trackers.push(spec);
  }
  return trackers;
}

// Remove `//` line and `/* */` block comments while preserving string/template
// literals (the ordered alternation matches a whole string before it can be read
// as a comment, so a `//` inside "https://…" or a backtick directive is safe).
// We parse only the EMITTED CSP, never prose: next.config.ts's doc-comment itself
// contains the literal "connect-src 'self' undefined" to explain the env fallback,
// and a comment must neither satisfy nor trip this gate.
function stripComments(src) {
  return src.replace(
    /("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|(`(?:\\.|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
    (match, dq, sq, tmpl) => dq || sq || tmpl || ""
  );
}

// Resolve a `${VAR}` connect-src token to the string it stands for, read from the
// config SOURCE, so a placeholder is validated by what it RESOLVES TO rather than
// trusted blindly. Today only `${SUPABASE_URL}` is used; its value is the string
// literal in `const SUPABASE_URL = process.env.X ?? "<literal>"` (CI may inject the
// env var at build, but the statically-visible default must itself be allowlisted
// — otherwise repointing that fallback to evil.example.com would widen the runtime
// connect-src with CI green, the exact regression this guard exists to stop).
// Returns the literal, or null when it can't be found (→ caller fails closed).
function resolveConfigPlaceholder(configText, varName) {
  const re = new RegExp(
    `\\b${varName}\\b\\s*=\\s*(?:process\\.env\\.[A-Za-z0-9_]+\\s*\\?\\?\\s*)?["'\`]([^"'\`]+)["'\`]`
  );
  const m = configText.match(re);
  return m ? m[1] : null;
}

// Parse the authored `connect-src` directive string(s) out of next.config.ts and
// flag any origin outside the allowlist. A bare `connect-src` mention with no
// origins is skipped; if NO directive declares origins, that is itself a failure
// (the guard must never silently find nothing).
export function collectConnectSrcViolations(configText) {
  const stripped = stripComments(configText);
  // A string literal (', ", or `) whose content starts with `connect-src`.
  const re = /(['"`])connect-src((?:(?!\1).)*)\1/g;
  const violations = [];
  let declared = false;
  let m;
  while ((m = re.exec(stripped)) !== null) {
    const tokens = m[2].trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue; // bare `connect-src` mention (comment/prose)
    declared = true;
    for (const tok of tokens) {
      // A whole-token `${VAR}` placeholder is resolved against the config source
      // and validated by its value; anything else is checked as the literal origin.
      const ph = tok.match(/^\$\{([A-Za-z0-9_]+)\}$/);
      let resolved = tok;
      if (ph) {
        const value = resolveConfigPlaceholder(configText, ph[1]);
        if (value === null) {
          violations.push(
            `EGRESS: connect-src token \`${tok}\` in next.config.ts can't be resolved to a value — cannot verify the egress allowlist (ADR-0001/ADR-0017).`
          );
          continue;
        }
        resolved = value;
      }
      if (EGRESS_CONNECT_SRC_ALLOWLIST.includes(resolved)) continue;
      const shown = resolved === tok ? tok : `${tok} → ${resolved}`;
      violations.push(
        `EGRESS: connect-src allows non-allowlisted origin \`${shown}\` in next.config.ts — only 'self' and the Supabase project may receive requests (ADR-0001/ADR-0017).`
      );
    }
  }
  if (!declared) {
    return [
      "EGRESS: next.config.ts declares no connect-src origins — device-local egress is unguarded (ADR-0001/ADR-0017).",
    ];
  }
  return violations;
}

export function collectTrackerDependencies(pkg) {
  const deps = Object.keys((pkg && pkg.dependencies) || {});
  return deps
    .filter(isTrackerPackage)
    .map(
      (name) =>
        `EGRESS: tracking/analytics dependency \`${name}\` in package.json — Iris must not ship an SDK that phones home (ADR-0001/ADR-0017).`
    );
}

// Orchestrator: all egress violations from a config text, a parsed package.json,
// and a list of { file, text } sources to scan for tracker imports.
export function collectEgressFailures({ configText, pkg, importFiles = [] }) {
  const failures = [];
  failures.push(...collectConnectSrcViolations(configText));
  failures.push(...collectTrackerDependencies(pkg));
  for (const { file, text } of importFiles) {
    for (const spec of collectTrackerImports(text)) {
      failures.push(
        `EGRESS: tracking/analytics import \`${spec}\` in ${file} — Iris must not import an SDK that phones home (ADR-0001/ADR-0017).`
      );
    }
  }
  return failures;
}

// ---- Shared scan constants ----------------------------------------------------
const SINKS = [
  { label: "dangerouslySetInnerHTML", re: /dangerouslySetInnerHTML/g },
  { label: "innerHTML", re: /\binnerHTML\b/g },
  { label: "outerHTML", re: /\bouterHTML\b/g },
  { label: "insertAdjacentHTML", re: /\binsertAdjacentHTML\b/g },
  { label: "document.write", re: /\bdocument\.write\b/g },
  { label: "eval(", re: /\beval\s*\(/g },
  { label: "new Function(", re: /\bnew\s+Function\s*\(/g },
];
const SCAN_DIRS = ["app", "lib", "components", "src"]; // absent dirs are skipped
const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

function lineOf(text, index) {
  return text.slice(0, index).split(/\r?\n/).length;
}

// ---- Imperative scan + report (only when run directly) ------------------------
// Guarded so importing this module for the meta-test has no side effects (no scan,
// no process.exit).
const isMain =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const failures = [];

  // Guard 1: no dangerous sinks under the UI source dirs.
  function walk(dir) {
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return; // directory absent — skip
    }
    for (const name of entries) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        if (name === "node_modules" || name === ".next") continue;
        walk(full);
      } else if (CODE_EXT.has(extname(name))) {
        // Scan the WHOLE file text (not line-by-line) so a sink split across lines
        // is still caught; derive the line number from the match index.
        const text = readFileSync(full, "utf8");
        for (const sink of SINKS) {
          sink.re.lastIndex = 0;
          let m;
          while ((m = sink.re.exec(text)) !== null) {
            failures.push(
              `SINK: \`${sink.label}\` found in ${full}:${lineOf(text, m.index)} — render user/DB text as escaped text (SEC-5).`
            );
          }
        }
      }
    }
  }
  for (const d of SCAN_DIRS) walk(join(root, d));

  // Guard 2: required security headers EMITTED in next.config.ts.
  // Each check targets the securityHeaders array entry (or the CSP value), not any
  // text, so a header name surviving only in a comment does NOT satisfy the gate.
  const HEADER_CHECKS = [
    { label: "Content-Security-Policy header", re: /key:\s*["']Content-Security-Policy["']/ },
    { label: "CSP frame-ancestors directive", re: /["']frame-ancestors\s/ },
    { label: "X-Frame-Options header", re: /key:\s*["']X-Frame-Options["']/ },
    { label: "X-Content-Type-Options header", re: /key:\s*["']X-Content-Type-Options["']/ },
    { label: "Referrer-Policy header", re: /key:\s*["']Referrer-Policy["']/ },
    { label: "Permissions-Policy header", re: /key:\s*["']Permissions-Policy["']/ },
  ];
  let config = "";
  try {
    config = readFileSync(join(root, "next.config.ts"), "utf8");
  } catch {
    failures.push("HEADER: next.config.ts not found — security headers cannot be verified (SEC-1/SEC-2).");
  }
  if (config) {
    for (const check of HEADER_CHECKS) {
      if (!check.re.test(config)) {
        failures.push(`HEADER: next.config.ts does not emit the ${check.label} (SEC-1/SEC-2).`);
      }
    }
  }

  // Guard 3: device-local egress allowlist (ADR-0017, enforces ADR-0001).
  if (config) {
    const importFiles = [];
    const collectCodeFiles = (dir) => {
      let entries;
      try {
        entries = readdirSync(dir);
      } catch {
        return; // directory absent — skip
      }
      for (const name of entries) {
        const full = join(dir, name);
        if (statSync(full).isDirectory()) {
          if (name === "node_modules" || name === ".next") continue;
          collectCodeFiles(full);
        } else if (CODE_EXT.has(extname(name))) {
          importFiles.push({ file: full, text: readFileSync(full, "utf8") });
        }
      }
    };
    for (const d of ["app", "lib"]) collectCodeFiles(join(root, d));

    let pkg = null;
    try {
      pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
    } catch {
      failures.push("EGRESS: package.json not found/parseable — cannot scan for tracker dependencies (ADR-0001/ADR-0017).");
    }
    failures.push(...collectEgressFailures({ configText: config, pkg, importFiles }));
  }

  // Report.
  if (failures.length > 0) {
    console.error(`\n✖ ci-security-check: ${failures.length} violation(s)\n`);
    for (const f of failures) console.error("  - " + f);
    console.error("");
    process.exit(1);
  }
  console.log(
    "✓ ci-security-check: no dangerous sinks in UI source; all required security headers emitted; egress locked to 'self' + Supabase (no trackers)."
  );
}
