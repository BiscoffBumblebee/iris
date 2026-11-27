#!/usr/bin/env node
// UX check #4 (optional) — spacing uses the MUI 8px grid (ADR-0019).
//
// Static scan of app/**/*.tsx. MUI's spacing unit is 8px, so a numeric spacing
// token (p: 2 → 16px, mb: 0.5 → 4px) is on-grid by construction. The anti-
// pattern this guards against is hardcoded pixels that bypass the token system
// (sx={{ p: "13px" }}, style={{ margin: 13 }}) and fractional tokens finer than
// the quarter-step (2px) grid. Those drift the rhythm away from the system.
//
// Boundary (ADR-0019): mechanical grid adherence only. Whether the resulting
// rhythm *looks* balanced stays a human judgment (ux-check Receipt). Optional:
// it reports drift; keep it advisory-strict as the codebase grows.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Spacing-related MUI sx / style props.
const SPACING_PROPS =
  "p|m|px|py|pt|pb|pl|pr|mx|my|mt|mb|ml|mr|gap|rowGap|columnGap|spacing|padding|margin";
const QUARTER_STEP = 0.25; // MUI token grid: multiples of 0.25 (= 2px)

function walk(dir, out) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "node_modules" || name === ".next") continue;
      walk(full, out);
    } else if (extname(name) === ".tsx" || extname(name) === ".jsx") {
      out.push(full);
    }
  }
  return out;
}

/** Scan one source string. Returns [{ prop, raw, reason }]. Pure (meta-test). */
export function scanSpacing(src) {
  const violations = [];
  const re = new RegExp(
    `\\b(${SPACING_PROPS})\\s*[:=]\\s*\\{?\\s*(?:"([^"]+)"|'([^']+)'|([0-9]+(?:\\.[0-9]+)?)(px)?)`,
    "g"
  );
  let m;
  while ((m = re.exec(src)) !== null) {
    const prop = m[1];
    const strVal = m[2] ?? m[3];
    const numVal = m[4];
    const hasPxSuffix = m[5];

    if (strVal !== undefined) {
      // String value: only a px string is a spacing concern here.
      const px = /^(-?[0-9]+(?:\.[0-9]+)?)px$/.exec(strVal.trim());
      if (px) {
        const n = parseFloat(px[1]);
        if (n % 4 !== 0) {
          violations.push({ prop, raw: `${prop}: "${strVal}"`, reason: `${n}px is off the 4px grid` });
        }
      }
      continue;
    }

    if (numVal !== undefined) {
      const n = parseFloat(numVal);
      if (hasPxSuffix) {
        // e.g. 13px written unquoted — hardcoded pixels, bypasses tokens.
        if (n % 4 !== 0) violations.push({ prop, raw: `${prop}: ${numVal}px`, reason: `${n}px is off the 4px grid` });
      } else {
        // Numeric MUI spacing token — must be a multiple of the quarter step.
        const steps = n / QUARTER_STEP;
        if (Math.abs(steps - Math.round(steps)) > 1e-9) {
          violations.push({ prop, raw: `${prop}: ${numVal}`, reason: `token ${numVal} is finer than the 0.25 (2px) grid step` });
        }
      }
    }
  }
  return violations;
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const files = walk(join(root, "app"), []);
  // Fail closed: scanning 0 files is not a pass, it is a broken scan (app/ moved
  // or unreadable). A green "0 files" would be a vacuous pass.
  if (files.length === 0) {
    console.error("✖ ux-spacing-grid: no source files found under app/ — the scan measured nothing.");
    process.exit(1);
  }
  const all = [];
  for (const file of files) {
    const rel = relative(root, file);
    for (const v of scanSpacing(readFileSync(file, "utf8"))) all.push({ ...v, file: rel });
  }

  console.log(`ux-spacing-grid: scanned ${files.length} source file(s) for off-grid spacing.`);
  if (all.length) {
    console.error(`\n✖ ux-spacing-grid: ${all.length} off-grid spacing value(s):`);
    for (const v of all) console.error(`  - ${v.file}: ${v.raw} — ${v.reason}`);
    process.exit(1);
  }
  console.log("✓ ux-spacing-grid: all spacing is on the MUI 8px grid (quarter-step tokens, no stray px).");
}

if (import.meta.url === `file://${process.argv[1]}`) main();
