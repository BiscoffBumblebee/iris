#!/usr/bin/env node
// Mutation proof for the BDD security gate (ADR-0018; verifiable-quality-gates).
//
// A green BDD suite is only worth something if it goes RED when a control it
// asserts is broken. This script proves that mechanically: it neutralises one
// control (removes the `X-Frame-Options: DENY` header from the single source of
// truth, lib/security-headers.ts), runs `npm run bdd`, and REQUIRES the run to
// fail. Then it restores the file and confirms the suite is green again.
//
// Fail-closed: the original file is always restored (finally), and any
// unexpected state exits non-zero. Dependency-free (node built-ins only).
//
// Limitation: restoration is finally-safe, not signal-safe — a SIGKILL/power
// loss in the narrow window between the mutating write and the finally would
// leave lib/security-headers.ts mutated on disk. The file is git-tracked, so
// `git checkout -- lib/security-headers.ts` recovers it; the window is a couple
// of hundred ms and this script is a proof, not a hot path.

import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, "lib", "security-headers.ts");
const CONTROL = '{ key: "X-Frame-Options", value: "DENY" },';

function runBdd() {
  try {
    execSync("npm run bdd", { cwd: root, stdio: "pipe" });
    return 0;
  } catch (err) {
    return err.status ?? 1;
  }
}

const original = readFileSync(target, "utf8");

if (!original.includes(CONTROL)) {
  console.error(
    `✖ mutation proof: control line not found in ${target}\n` +
      `  expected: ${CONTROL}\n` +
      "  (the header may have been renamed — update this proof to match.)"
  );
  process.exit(1);
}

let mutatedExit = null;
let restoredExit = null;
try {
  // 1. Baseline: the unbroken suite must be GREEN, or the proof is meaningless.
  const baselineExit = runBdd();
  if (baselineExit !== 0) {
    console.error(`✖ mutation proof: BDD suite is not green before mutation (exit ${baselineExit}).`);
    process.exit(1);
  }

  // 2. Neutralise the control and require the suite to go RED.
  writeFileSync(target, original.replace(CONTROL, ""), "utf8");
  mutatedExit = runBdd();
} finally {
  // 3. Always restore the source of truth.
  writeFileSync(target, original, "utf8");
}

// 4. Confirm the restore left the suite green.
restoredExit = runBdd();

const detected = mutatedExit !== 0;
const restoredGreen = restoredExit === 0;

console.log("\nBDD mutation proof");
console.log("  baseline (unbroken) BDD : pass");
console.log(`  mutated (X-Frame-Options removed) BDD exit : ${mutatedExit}  ${detected ? "(RED — detected ✓)" : "(GREEN — NOT detected ✗)"}`);
console.log(`  restored BDD exit : ${restoredExit}  ${restoredGreen ? "(green ✓)" : "(still red ✗)"}`);

if (detected && restoredGreen) {
  console.log("\n✓ mutation proof PASSED: breaking the header makes the bdd job fail.");
  process.exit(0);
}
console.error("\n✖ mutation proof FAILED: the BDD suite did not discriminate the broken control.");
process.exit(1);
