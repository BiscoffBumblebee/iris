#!/usr/bin/env node
// Mutation meta-test for the ADR-0017 device-local egress guard
// (verifiable-quality-gates). Proves the guard is NON-VACUOUS: it must CATCH each
// committed mutation fixture AND must PASS the clean production tree. If the guard
// logic in scripts/ci-security-check.mjs is neutralised, these assertions fail, so
// the guard can never silently stop detecting what it claims to detect.
//
// Run directly, or via `npm run security:check` (which runs it after the gate).

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  collectConnectSrcViolations,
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

// 1) The clean production next.config.ts must PASS (no false positive).
const cleanConfig = readFileSync(join(root, "next.config.ts"), "utf8");
const cleanConnect = collectConnectSrcViolations(cleanConfig);
check("clean next.config.ts connect-src passes", cleanConnect.length === 0, cleanConnect.join("; "));

// 2) Widened-connect-src fixture is CAUGHT and names the offending origin.
const widened = fixture("widened-connect-src.next.config.ts.txt");
const widenedViolations = collectConnectSrcViolations(widened);
check("widened connect-src fixture is caught", widenedViolations.length > 0, `${widenedViolations.length} violation(s)`);
check(
  "widened fixture names the offending origin",
  widenedViolations.some((v) => v.includes("https://evil.example.com"))
);

// 2b) Repointed-fallback fixture: connect-src looks untouched (`${SUPABASE_URL}`),
//     but the fallback literal is repointed to an attacker origin. The guard must
//     resolve the placeholder and CATCH it (not trust the token blindly).
const repointed = fixture("repointed-fallback.next.config.ts.txt");
const repointedViolations = collectConnectSrcViolations(repointed);
check("repointed SUPABASE_URL fallback is caught", repointedViolations.length > 0, `${repointedViolations.length} violation(s)`);
check(
  "repointed fixture names the resolved attacker origin",
  repointedViolations.some((v) => v.includes("https://evil.example.com"))
);

// 3) Tracker-import fixture is CAUGHT and names the packages.
const trackerSource = fixture("tracker-import.ts.txt");
const caughtTrackers = collectTrackerImports(trackerSource);
check("tracker-import fixture is caught", caughtTrackers.length > 0, caughtTrackers.join(", "));
check("tracker-import fixture names @vercel/analytics", caughtTrackers.includes("@vercel/analytics/react"));
check("tracker-import fixture names mixpanel-browser", caughtTrackers.includes("mixpanel-browser"));

// 4) Legitimate first-party / allowlisted imports are NOT flagged (no false positive).
const cleanSource = [
  'import { createClient } from "@supabase/supabase-js";',
  'import Box from "@mui/material/Box";',
  'import { getEntries } from "@/lib/entries";',
  'import { HelpLink } from "./components/HelpLink";',
].join("\n");
check("clean/allowlisted imports are not flagged", collectTrackerImports(cleanSource).length === 0);

// 5) End-to-end orchestrator catches a widened CSP + a tracker dependency + a
//    tracker import together (all three egress channels).
const combined = collectEgressFailures({
  configText: widened,
  pkg: { dependencies: { "mixpanel-browser": "^2.0.0", "@mui/material": "^9.5.0" } },
  importFiles: [{ file: "fixture.ts", text: trackerSource }],
});
check(
  "orchestrator catches widened CSP + tracker dependency + tracker import",
  combined.some((f) => f.includes("https://evil.example.com")) &&
    combined.some((f) => f.includes("mixpanel-browser") && f.includes("package.json")) &&
    combined.some((f) => f.includes("@vercel/analytics/react"))
);

if (failed > 0) {
  console.error(`\n✖ egress-guard meta-test: ${failed} assertion(s) failed — the guard is not proven to catch its mutations.\n`);
  process.exit(1);
}
console.log("\n✓ egress-guard meta-test: guard catches every mutation fixture and passes the clean tree.");
