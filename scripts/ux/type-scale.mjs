#!/usr/bin/env node
// UX check #3 — type-scale hierarchy (ADR-0019).
//
// Static assertion that the MUI theme's typography tokens keep the intended
// hierarchy: headings descend (h1 ≥ h2 ≥ … ≥ h6) and every heading sits at or
// above body text. Read straight from theme.ts — no browser, no build. A theme
// edit that inverts the scale (e.g. h2 larger than h1) fails the build.
//
// Boundary (ADR-0019): this proves the SIZE ORDER is sane. Whether the chosen
// scale *feels* calm and readable is a human judgment (ux-check Receipt).

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Variants we read a fontSize for. The hierarchy invariant is grouped (below),
// not a single flat order, because MUI's own scale is not flat (body1 1rem sits
// above subtitle2 0.875rem by design).
const RANK = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "subtitle1", "subtitle2", "body1", "body2", "caption",
];
const HEAD_ORDER = ["h1", "h2", "h3", "h4", "h5", "h6"]; // must be non-increasing
const BODY = new Set(["body1", "body2"]);

/** Convert a CSS font size + unit to px (rem/em → ×base). */
export function toPx(value, unit, base = 16) {
  const v = parseFloat(value);
  if (unit === "px" || unit === undefined || unit === "") return v;
  if (unit === "rem" || unit === "em") return v * base;
  return v; // unknown unit: treat as px (reported)
}

/**
 * Parse the fontSize token for each typography variant out of theme source.
 * Returns { [variant]: px }. Pure, so the meta-test can feed it a mutated theme.
 */
export function parseTypeScale(themeSrc, base = 16) {
  const out = {};
  for (const variant of RANK) {
    // Match e.g.  h1: { fontWeight: 600, fontSize: "2.5rem" }
    const re = new RegExp(
      `\\b${variant}\\s*:\\s*\\{[^}]*?fontSize\\s*:\\s*["']?([\\d.]+)(rem|em|px)?["']?`,
      "s"
    );
    const m = themeSrc.match(re);
    if (m) out[variant] = toPx(m[1], m[2], base);
  }
  return out;
}

/** Assert the hierarchy. Returns { pass, failures, present }. */
export function evaluate(scale) {
  const present = RANK.filter((v) => v in scale);
  const failures = [];

  // 1. Headings strictly non-increasing: h1 ≥ h2 ≥ … ≥ h6.
  const headsPresent = HEAD_ORDER.filter((v) => v in scale);
  for (let i = 1; i < headsPresent.length; i++) {
    const prev = headsPresent[i - 1];
    const cur = headsPresent[i];
    if (scale[cur] > scale[prev]) {
      failures.push(
        `${cur} (${scale[cur]}px) is larger than ${prev} (${scale[prev]}px) — breaks the descending heading scale.`
      );
    }
  }

  // 2. Every heading must be ≥ the largest body variant.
  const bodyPx = present.filter((v) => BODY.has(v)).map((v) => scale[v]);
  if (bodyPx.length && headsPresent.length) {
    const maxBody = Math.max(...bodyPx);
    for (const h of headsPresent) {
      if (scale[h] < maxBody) {
        failures.push(`heading ${h} (${scale[h]}px) is smaller than body text (${maxBody}px).`);
      }
    }
  }

  // 3. Paired variants descend within their pair.
  if ("body1" in scale && "body2" in scale && scale.body2 > scale.body1) {
    failures.push(`body2 (${scale.body2}px) is larger than body1 (${scale.body1}px).`);
  }
  if ("subtitle1" in scale && "subtitle2" in scale && scale.subtitle2 > scale.subtitle1) {
    failures.push(`subtitle2 (${scale.subtitle2}px) is larger than subtitle1 (${scale.subtitle1}px).`);
  }

  return { pass: failures.length === 0, failures, present };
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const themeSrc = readFileSync(resolve(root, "theme.ts"), "utf8");
  const scale = parseTypeScale(themeSrc);
  const present = Object.keys(scale);

  if (present.length < 2) {
    console.error(
      "✖ ux-type-scale: theme.ts defines fewer than 2 typography fontSize tokens — " +
        "the type scale is not explicit enough to verify. Add fontSize tokens to the " +
        "theme's `typography` block (h1…body)."
    );
    process.exit(1);
  }

  const { pass, failures } = evaluate(scale);
  console.log("ux-type-scale: typography tokens (px):");
  for (const v of RANK.filter((x) => x in scale)) console.log(`  ${v.padEnd(10)} ${scale[v]}px`);

  if (!pass) {
    console.error(`\n✖ ux-type-scale: ${failures.length} hierarchy violation(s):`);
    for (const f of failures) console.error("  - " + f);
    process.exit(1);
  }
  console.log("\n✓ ux-type-scale: headings descend and sit above body text.");
}

if (import.meta.url === `file://${process.argv[1]}`) main();
