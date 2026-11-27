#!/usr/bin/env node
// CI security guard (Week 5 pipeline / ADR-0016; Week 6 findings F1, F4 / SEC-5, SEC-1, SEC-2).
//
// Dependency-free (Node fs/path only). Exits non-zero on any violation, printing
// what failed, so the CI `security` job blocks the merge. Two guards:
//
//   1. Sink guard (SEC-5 / XSS + device-local): no dangerous HTML/eval sinks in
//      the UI source. React escapes by default; these bypass that guarantee.
//   2. Header guard (SEC-1, SEC-2 — THE break->fix gate): next.config.ts must
//      declare every required security header AS AN EMITTED ARRAY ENTRY. Matching
//      the `key: "<Header>"` form (not bare text) is deliberate: the header names
//      also appear in next.config.ts's doc-comment, so a naive substring match
//      would pass even if the real header were deleted — the gate could certify a
//      regressed F1. The array-form regex fails when the emitted header is removed.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

// ---- Guard 1: no dangerous sinks under the UI source dirs ---------------------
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

// ---- Guard 2: required security headers DEFINED in lib/security-headers.ts ----
// The header values moved to lib/security-headers.ts (ADR-0018) so one builder
// feeds both the emitted responses and the executable BDD/unit tests. This guard
// now targets that source of truth. Each check targets the array entry (or the
// CSP value), not any text, so a header name surviving only in a comment does
// NOT satisfy the gate.
const HEADER_CHECKS = [
  { label: "Content-Security-Policy header", re: /key:\s*["']Content-Security-Policy["']/ },
  { label: "CSP frame-ancestors directive", re: /["']frame-ancestors\s/ },
  { label: "X-Frame-Options header", re: /key:\s*["']X-Frame-Options["']/ },
  { label: "X-Content-Type-Options header", re: /key:\s*["']X-Content-Type-Options["']/ },
  { label: "Referrer-Policy header", re: /key:\s*["']Referrer-Policy["']/ },
  { label: "Permissions-Policy header", re: /key:\s*["']Permissions-Policy["']/ },
];
const HEADERS_SRC = join("lib", "security-headers.ts");
let headersSrc = "";
try {
  headersSrc = readFileSync(join(root, HEADERS_SRC), "utf8");
} catch {
  failures.push(`HEADER: ${HEADERS_SRC} not found — security headers cannot be verified (SEC-1/SEC-2).`);
}
if (headersSrc) {
  for (const check of HEADER_CHECKS) {
    if (!check.re.test(headersSrc)) {
      failures.push(`HEADER: ${HEADERS_SRC} does not define the ${check.label} (SEC-1/SEC-2).`);
    }
  }
}

// Wiring check: the headers are worthless if next.config.ts no longer emits them.
// Require next.config.ts to import the builder AND register it in a headers() rule.
let config = "";
try {
  config = readFileSync(join(root, "next.config.ts"), "utf8");
} catch {
  failures.push("HEADER: next.config.ts not found — cannot verify the headers are emitted (SEC-1/SEC-2).");
}
if (config) {
  if (!/buildSecurityHeaders\b/.test(config)) {
    failures.push(
      "HEADER: next.config.ts does not use buildSecurityHeaders() — defined headers are not emitted (SEC-1/SEC-2)."
    );
  }
  if (!/async\s+headers\s*\(/.test(config)) {
    failures.push(
      "HEADER: next.config.ts has no headers() rule — security headers are not attached to responses (SEC-1/SEC-2)."
    );
  }
}

// ---- Report -------------------------------------------------------------------
if (failures.length > 0) {
  console.error(`\n✖ ci-security-check: ${failures.length} violation(s)\n`);
  for (const f of failures) console.error("  - " + f);
  console.error("");
  process.exit(1);
}
console.log("✓ ci-security-check: no dangerous sinks in UI source; all required security headers emitted.");
