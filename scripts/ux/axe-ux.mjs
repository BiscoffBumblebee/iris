#!/usr/bin/env node
// UX check #2 — colour contrast + tap-target size + heading order via axe-core (ADR-0019).
//
// Runs axe-core (the standard, free OSS accessibility engine) through Playwright
// against the RUNNING preview, limited to the measurable structural rules this
// check owns:
//   - color-contrast  → 4.5:1 body text, 3:1 large text & UI components
//   - target-size     → interactive targets ≥ 24×24 CSS px (44×44 preferred)
//   - heading-order   → headings descend without skipping a level (no h1→h3/h6).
//                       Selected by rule id, so it runs even though axe tags it
//                       "best-practice" rather than a WCAG success criterion.
//
// Boundary (ADR-0019): these are ratios, sizes, and an ordering a machine
// measures exactly.
// The rest of accessibility/usability (screen-reader flow, focus order sense,
// trauma-informed tone) stays the documented human handoff (ux-check Receipt;
// the jsx-a11y slice in the `accessibility` job covers code-checkable a11y).
//
// Usage:
//   BASE_URL=http://localhost:3000 node scripts/ux/axe-ux.mjs [/path ...]
// The caller starts the server; this script only drives the browser. Set
// PLAYWRIGHT_CHROMIUM_PATH to use a system Chromium (local hosts Playwright's
// bundled build doesn't support); CI uses the bundled browser.

import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

export const UX_RULES = ["color-contrast", "target-size", "heading-order"];

const DEFAULT_PATHS = ["/", "/friendships", "/help", "/account", "/library", "/reflect"];

export function launchOptions() {
  const opts = { headless: true };
  if (process.env.PLAYWRIGHT_CHROMIUM_PATH) opts.executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH;
  return opts;
}

/** Run the two UX rules against the currently-loaded page. Pure-ish helper so
 *  the mutation meta-test can point it at a fixture file:// URL. */
export async function analyze(page) {
  const results = await new AxeBuilder({ page })
    .options({ runOnly: { type: "rule", values: UX_RULES } })
    .analyze();
  return results.violations;
}

function summarize(violations, where) {
  const lines = [];
  for (const v of violations) {
    lines.push(`  [${where}] ${v.id} (${v.impact ?? "n/a"}): ${v.nodes.length} element(s) — ${v.help}`);
    for (const n of v.nodes.slice(0, 4)) {
      lines.push(`      · ${n.target.join(" ")}`);
    }
  }
  return lines;
}

async function main() {
  const base = process.env.BASE_URL || "http://localhost:3000";
  const paths = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_PATHS;

  const browser = await chromium.launch(launchOptions());
  const context = await browser.newContext();
  const page = await context.newPage();
  const allViolations = [];
  const unreachable = [];
  let analyzedCount = 0; // pages axe actually ran against — a gate that measures 0 pages must FAIL, not pass.

  for (const p of paths) {
    const url = base.replace(/\/$/, "") + p;
    let resp;
    try {
      resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    } catch (e) {
      unreachable.push(`${p} (navigation failed: ${e.message})`);
      continue;
    }
    // Any 4xx/5xx is not a real page to audit — a 404/500 would let the gate
    // "pass" on an error page it never meant to check.
    if (resp && resp.status() >= 400) {
      unreachable.push(`${p} (HTTP ${resp.status()})`);
      continue;
    }
    // Give client-rendered content a beat to settle.
    await page.waitForTimeout(400);
    const violations = await analyze(page);
    analyzedCount++;
    console.log(`ux-axe: ${p} → ${violations.length} violation(s)`);
    for (const v of violations) allViolations.push({ ...v, where: p });
  }

  await browser.close();

  if (unreachable.length) {
    console.log(`\nux-axe: routes not checked (server/data not available):`);
    for (const u of unreachable) console.log(`  - ${u}`);
  }

  // Fail closed: if NOTHING was analyzed (dead preview, every route 4xx/5xx), the
  // gate has proven nothing — a green here would be a vacuous pass.
  if (analyzedCount === 0) {
    console.error(
      `\n✖ ux-axe: 0 of ${paths.length} route(s) could be analyzed — the preview was not reachable, ` +
        `so contrast/tap-target were NOT verified. Is the server up at ${base}?`
    );
    process.exit(1);
  }

  if (allViolations.length) {
    console.error(`\n✖ ux-axe: ${allViolations.length} contrast/target-size/heading-order violation(s):`);
    const lines = [];
    for (const v of allViolations) lines.push(...summarize([v], v.where));
    for (const l of lines) console.error(l);
    process.exit(1);
  }
  console.log("\n✓ ux-axe: no colour-contrast, tap-target, or heading-order violations on checked routes.");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error("✖ ux-axe: fatal —", e.message);
    process.exit(1);
  });
}
