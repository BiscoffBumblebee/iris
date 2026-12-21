#!/usr/bin/env node
// UX mutation meta-test (ADR-0019 + verifiable-quality-gates).
//
// A gate is only worth having if it can still FAIL when the property it guards
// is broken. This meta-test feeds each UX check a deliberately broken fixture
// and asserts the check REPORTS the break. If a check has been neutered (e.g. a
// threshold loosened into uselessness, or a parser that no longer sees the
// tokens), the matching case here fails and CI goes red.
//
// Fails closed: a case that cannot run (e.g. the browser won't launch for the
// axe case) is a FAILURE, not a skip — an unprovable gate is treated as broken.

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

import { evaluate as evalReading, coverageStarved } from "./reading-level.mjs";
import { parseTypeScale, evaluate as evalType } from "./type-scale.mjs";
import { scanSpacing } from "./spacing-grid.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const fx = (name) => resolve(here, "__fixtures__", name);

const results = [];
function record(name, detected, detail) {
  results.push({ name, detected, detail });
  console.log(`${detected ? "✓" : "✗"} ${name} — ${detail}`);
}

// 1. Reading level detects over-grade copy. ------------------------------------
{
  const text = readFileSync(fx("over-grade-copy.txt"), "utf8");
  const units = [{ kind: "site", source: "fixture", text }];
  const r = evalReading(units);
  const grade = r.corpora.overall?.gradeLevel;
  record(
    "reading-level catches over-grade copy",
    r.pass === false && r.failures.length > 0,
    `fixture grade ${grade} → ${r.failures.length} failure(s)` + (r.pass ? " (NOT flagged!)" : "")
  );
}

// 1b. Reading level fails CLOSED when an area goes unmeasured (vacuous-pass guard).
{
  const healthy = coverageStarved({ site: 74, patterns: 63 });
  const broken = coverageStarved({ site: 74, patterns: 0 }); // patterns extractor broke
  record(
    "reading-level fails closed on under-measurement",
    healthy.length === 0 && broken.length > 0,
    `healthy=[${healthy}] broken=[${broken}]`
  );
}

// 2. Type scale detects an inverted hierarchy. ---------------------------------
{
  const src = readFileSync(fx("bad-type-scale.theme.txt"), "utf8");
  const scale = parseTypeScale(src);
  const r = evalType(scale);
  record(
    "type-scale catches inverted hierarchy",
    r.pass === false && r.failures.length > 0,
    `${Object.keys(scale).length} tokens parsed → ${r.failures.length} violation(s)` + (r.pass ? " (NOT flagged!)" : "")
  );
}

// 3. Spacing grid detects off-grid values. -------------------------------------
{
  const src = readFileSync(fx("bad-spacing.tsx.txt"), "utf8");
  const v = scanSpacing(src);
  record(
    "spacing-grid catches off-grid spacing",
    v.length > 0,
    `${v.length} off-grid value(s) detected`
  );
}

// 4. axe detects contrast + tap-target failures (needs a browser). -------------
async function axeCase() {
  let chromium, AxeBuilder, launchOptions, UX_RULES;
  try {
    ({ chromium } = await import("playwright"));
    ({ AxeBuilder } = await import("@axe-core/playwright"));
    ({ launchOptions, UX_RULES } = await import("./axe-ux.mjs"));
  } catch (e) {
    record("axe catches contrast + tap-target", false, `could not load axe/playwright: ${e.message}`);
    return;
  }
  let browser;
  try {
    browser = await chromium.launch(launchOptions());
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(pathToFileURL(fx("bad-contrast.html")).href, { waitUntil: "load" });
    await page.waitForTimeout(200);
    const results = await new AxeBuilder({ page })
      .options({ runOnly: { type: "rule", values: UX_RULES } })
      .analyze();
    const ids = new Set(results.violations.map((v) => v.id));
    const gotContrast = ids.has("color-contrast");
    const gotTarget = ids.has("target-size");
    const gotHeadingOrder = ids.has("heading-order");
    record(
      "axe catches contrast + tap-target + heading-order",
      gotContrast && gotTarget && gotHeadingOrder,
      `violations: [${[...ids].join(", ") || "none"}]` +
        (gotContrast && gotTarget && gotHeadingOrder
          ? ""
          : " (expected color-contrast AND target-size AND heading-order)")
    );
  } catch (e) {
    record("axe catches contrast + tap-target", false, `fixture run failed: ${e.message}`);
  } finally {
    if (browser) await browser.close();
  }
}

await axeCase();

// 4b. axe fails CLOSED on an empty/dead preview (the HIGH vacuous-pass guard).
// Spawn the real CLI against a dead port; it must exit non-zero BECAUSE nothing
// was analyzed (not merely because the browser is missing — we assert the message).
{
  const axeScript = resolve(here, "axe-ux.mjs");
  const r = spawnSync(process.execPath, [axeScript, "/"], {
    env: { ...process.env, BASE_URL: "http://127.0.0.1:59999" },
    encoding: "utf8",
    timeout: 60000,
  });
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  const detected = r.status !== 0 && /could be analyzed|0 of/.test(out);
  record(
    "axe fails closed on empty/dead preview",
    detected,
    `exit ${r.status}` + (detected ? " (reported 0 routes analyzed)" : ` — unexpected: ${out.slice(0, 120)}`)
  );
}

// Report. ----------------------------------------------------------------------
const failed = results.filter((r) => !r.detected);
if (failed.length) {
  console.error(`\n✖ ux-meta-test: ${failed.length}/${results.length} gate(s) failed to detect their mutation:`);
  for (const f of failed) console.error(`  - ${f.name}: ${f.detail}`);
  process.exit(1);
}
console.log(`\n✓ ux-meta-test: all ${results.length} UX gates detect a deliberate break.`);
