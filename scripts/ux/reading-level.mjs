#!/usr/bin/env node
// UX check #1 — reading level over site copy + the patterns library (ADR-0019).
//
// Target: a ~12-year-old reading level (≈ Flesch–Kincaid grade 7). Trauma-
// informed copy must stay plain so a distressed reader can take it in.
//
// WHAT THIS GATES vs WHAT STAYS HUMAN (the recorded boundary, ADR-0019):
//   - Mechanized here: the Flesch–Kincaid GRADE of the authored corpus, as a
//     drift ceiling per copy area. A push that makes the wording measurably
//     harder than today's reviewed baseline fails the build.
//   - Human: whether a specific sentence is warm, safe, and well-phrased. The
//     metric cannot judge tone; Lucy's review owns that (see the ux-check
//     Receipt). So the gate is a guardrail against regression, not a rewriter.
//
// Thresholds are a DRIFT CEILING set above the current reviewed baseline (site
// ≈6.0, patterns ≈9.9, overall ≈7.9 as of 2026-11-27), not the 7.0 aspiration —
// the patterns library's nuanced reflections measure higher and are Lucy-
// reviewed content we must not fail. The aspiration is reported as advisory.
// Tune these when the baseline is deliberately changed (and say so in the ADR).

import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { collectCopyUnits } from "./lib/extract-copy.mjs";
import { score } from "./lib/flesch.mjs";

export const TARGET_GRADE = 7; // ~12-year-old reading level (the aspiration)
export const ADVISORY_GRADE = 9; // units above this are listed for human review

export const GATES = {
  site: 8.0, // baseline ≈6.0
  patterns: 11.5, // baseline ≈9.9 (reviewed, higher-nuance reflections)
  overall: 9.0, // baseline ≈7.9
};

// Minimum copy units expected per area. Well below current (site 74, patterns 63).
// A count under this means an extractor broke and a whole area went unmeasured —
// the gate must FAIL rather than silently drop that area while staying green.
export const MIN_UNITS = { site: 5, patterns: 5 };

/** Which areas are starved of copy (under their floor). Pure, for the meta-test. */
export function coverageStarved(counts, min = MIN_UNITS) {
  return Object.keys(min).filter((k) => (counts[k] || 0) < min[k]);
}

/**
 * Evaluate the corpus. Pure (no I/O): takes copy units, returns a verdict
 * object so the mutation meta-test can assert detection directly.
 */
export function evaluate(units, gates = GATES) {
  const byKind = { site: [], patterns: [] };
  for (const u of units) (byKind[u.kind] ||= []).push(u);

  const corpora = {
    site: score(byKind.site.map((u) => u.text).join(" ")),
    patterns: score(byKind.patterns.map((u) => u.text).join(" ")),
    overall: score(units.map((u) => u.text).join(" ")),
  };

  const failures = [];
  for (const area of Object.keys(gates)) {
    const s = corpora[area];
    if (s && s.gradeLevel > gates[area]) {
      failures.push(
        `${area} copy reads at grade ${s.gradeLevel} (ceiling ${gates[area]}; target ≤ ${TARGET_GRADE}).`
      );
    }
  }

  const advisories = units
    .map((u) => ({ ...u, s: score(u.text) }))
    .filter((u) => u.s && u.s.words >= 8 && u.s.gradeLevel > ADVISORY_GRADE)
    .sort((a, b) => b.s.gradeLevel - a.s.gradeLevel);

  return { corpora, failures, advisories, pass: failures.length === 0 };
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const units = collectCopyUnits(root);

  // Fail closed on under-measurement: the gate guards TWO corpora, so a break in
  // either extractor (seed SQL renamed/reformatted, app/ unreadable) must FAIL,
  // not silently drop that area's gate while the other keeps the build green.
  const counts = { site: 0, patterns: 0 };
  for (const u of units) counts[u.kind] = (counts[u.kind] || 0) + 1;
  const starved = coverageStarved(counts);
  if (starved.length) {
    console.error(
      `✖ ux-reading-level: extraction under-measured [${starved
        .map((k) => `${k}=${counts[k]}, need ≥${MIN_UNITS[k]}`)
        .join("; ")}] — a copy source likely moved or its format changed. The gate ` +
        `will not pass while a whole area is unmeasured.`
    );
    process.exit(1);
  }

  const { corpora, failures, advisories, pass } = evaluate(units);

  console.log(`ux-reading-level: ${units.length} copy units measured (Flesch–Kincaid grade).`);
  for (const area of ["site", "patterns", "overall"]) {
    const s = corpora[area];
    if (s) console.log(`  ${area.padEnd(9)} grade ${s.gradeLevel}  ease ${s.readingEase}  (ceiling ${GATES[area]})`);
  }
  if (advisories.length) {
    console.log(`\n  Advisory — ${advisories.length} unit(s) above grade ${ADVISORY_GRADE} (human review, not a failure):`);
    for (const u of advisories.slice(0, 10)) {
      console.log(`    grade ${u.s.gradeLevel}  [${u.kind}] ${u.source}: "${u.text.slice(0, 64)}${u.text.length > 64 ? "…" : ""}"`);
    }
  }

  if (!pass) {
    console.error(`\n✖ ux-reading-level: ${failures.length} area(s) over the drift ceiling:`);
    for (const f of failures) console.error("  - " + f);
    process.exit(1);
  }
  console.log("\n✓ ux-reading-level: all copy areas within the reading-grade ceiling.");
}

if (import.meta.url === `file://${process.argv[1]}`) main();
