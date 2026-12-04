#!/usr/bin/env node
// Mutation meta-test for the ADR-0017 device-local egress guard
// (verifiable-quality-gates). Proves the guard is NON-VACUOUS: it must CATCH each
// committed mutation fixture AND must PASS the clean production tree. If the guard
// logic in scripts/ci-security-check.mjs is neutralised, these assertions fail, so
// the guard can never silently stop detecting what it claims to detect.
//
// Two source files are checked, matching the ADR-0018 refactor:
//  - the connect-src DIRECTIVE lives in lib/security-headers.ts
//    → collectConnectSrcViolations
//  - the Supabase ORIGIN the directive allows is wired in next.config.ts
//    → collectSupabaseOriginViolations
//
// Run directly, or via `npm run security:check` (which runs it after the gate).

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  collectConnectSrcViolations,
  collectSupabaseOriginViolations,
  collectTrackerImports,
  collectEgressFailures,
} from "../ci-security-check.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..", "..");
const fixture = (p) => readFileSync(join(here, "fixtures", "egress", p), "utf8");

let failed = 0;
const check = (name, pass, detail = "") => {
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
  if (!pass) failed++;
};

// 1a) The clean production lib/security-headers.ts connect-src must PASS.
const cleanHeaders = readFileSync(join(root, "lib", "security-headers.ts"), "utf8");
const cleanConnect = collectConnectSrcViolations(cleanHeaders);
check("clean lib/security-headers.ts connect-src passes", cleanConnect.length === 0, cleanConnect.join("; "));

// 1b) The clean production next.config.ts Supabase origin must PASS.
const cleanConfig = readFileSync(join(root, "next.config.ts"), "utf8");
const cleanOrigin = collectSupabaseOriginViolations(cleanConfig);
check("clean next.config.ts Supabase origin passes", cleanOrigin.length === 0, cleanOrigin.join("; "));

// 2) Widened-connect-src fixture (extra literal origin in the lib directive) is
//    CAUGHT and names the offending origin.
const widened = fixture("widened-connect-src.security-headers.ts.txt");
const widenedViolations = collectConnectSrcViolations(widened);
check("widened connect-src fixture is caught", widenedViolations.length > 0, `${widenedViolations.length} violation(s)`);
check(
  "widened fixture names the offending origin",
  widenedViolations.some((v) => v.includes("https://evil.example.com"))
);

// 3) Repointed-fallback fixture: the directive looks untouched (`${supabaseUrl}`),
//    but the SUPABASE_URL fallback wired into buildSecurityHeaders is repointed to
//    an attacker origin. The guard must resolve it and CATCH it — not trust the
//    directive text blindly.
const repointed = fixture("repointed-fallback.next.config.ts.txt");
const repointedViolations = collectSupabaseOriginViolations(repointed);
check("repointed SUPABASE_URL fallback is caught", repointedViolations.length > 0, `${repointedViolations.length} violation(s)`);
check(
  "repointed fixture names the resolved attacker origin",
  repointedViolations.some((v) => v.includes("https://evil.example.com"))
);

// 4) Tracker-import fixture is CAUGHT and names the packages.
const trackerSource = fixture("tracker-import.ts.txt");
const caughtTrackers = collectTrackerImports(trackerSource);
check("tracker-import fixture is caught", caughtTrackers.length > 0, caughtTrackers.join(", "));
check("tracker-import fixture names @vercel/analytics", caughtTrackers.includes("@vercel/analytics/react"));
check("tracker-import fixture names mixpanel-browser", caughtTrackers.includes("mixpanel-browser"));

// 5) Legitimate first-party / allowlisted imports are NOT flagged (no false positive).
const cleanSource = [
  'import { createClient } from "@supabase/supabase-js";',
  'import Box from "@mui/material/Box";',
  'import { getEntries } from "@/lib/entries";',
  'import { HelpLink } from "./components/HelpLink";',
].join("\n");
check("clean/allowlisted imports are not flagged", collectTrackerImports(cleanSource).length === 0);

// 6) End-to-end orchestrator catches all four egress channels together: a widened
//    directive, a repointed Supabase origin, a tracker dependency, and a tracker
//    import.
const combined = collectEgressFailures({
  headersText: widened,
  configText: repointed,
  pkg: { dependencies: { "mixpanel-browser": "^2.0.0", "@mui/material": "^9.5.0" } },
  importFiles: [{ file: "fixture.ts", text: trackerSource }],
});
check(
  "orchestrator catches widened directive + repointed origin + tracker dependency + tracker import",
  combined.some((f) => f.includes("https://evil.example.com") && f.includes("lib/security-headers.ts")) &&
    combined.some((f) => f.includes("https://evil.example.com") && f.includes("next.config.ts")) &&
    combined.some((f) => f.includes("mixpanel-browser") && f.includes("package.json")) &&
    combined.some((f) => f.includes("@vercel/analytics/react"))
);

if (failed > 0) {
  console.error(`\n✖ egress-guard meta-test: ${failed} assertion(s) failed — the guard is not proven to catch its mutations.\n`);
  process.exit(1);
}
console.log("\n✓ egress-guard meta-test: guard catches every mutation fixture and passes the clean tree.");
