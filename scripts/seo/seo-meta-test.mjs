#!/usr/bin/env node
// Mutation proof for the SEO/AEO gate (verifiable-quality-gates; ADR-0025). Feeds
// the pure collectors a clean input (must pass) and a set of seeded regressions
// (each MUST be caught). If any mutation slips through — or the clean input fails —
// this exits non-zero, so the gate can never silently become vacuous.

import {
  collectInfoPageViolations,
  collectToolPageViolations,
  collectSitemapViolations,
  collectRobotsViolations,
} from "./seo-check.mjs";

const ORIGIN = "https://iris-five-ecru.vercel.app";

const cleanInfoHtml =
  `<title>Can a friend hurt you? · Iris</title>` +
  `<meta name="description" content="${"A gentle, plain-language description of this page. ".repeat(2)}"/>` +
  `<link rel="canonical" href="${ORIGIN}/friendships"/>` +
  `<meta name="robots" content="index, follow"/>` +
  `<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>`;

const cleanToolHtml = `<meta name="robots" content="noindex, nofollow"/>`;

const cleanSitemap =
  `<loc>${ORIGIN}/</loc><loc>${ORIGIN}/friendships</loc>` +
  `<loc>${ORIGIN}/library</loc><loc>${ORIGIN}/help</loc>`;

const cleanRobots =
  `User-Agent: *\nAllow: /\nDisallow: /reflect\nDisallow: /account\nDisallow: /api/\n` +
  `User-Agent: GPTBot\nUser-Agent: ClaudeBot\nUser-Agent: PerplexityBot\n` +
  `User-Agent: Google-Extended\nSitemap: ${ORIGIN}/sitemap.xml\n`;

/** @type {[string, () => number][]} name -> number of violations the collector returns */
const cases = [
  // Clean inputs must produce ZERO violations.
  ["clean info page passes", () => collectInfoPageViolations("/friendships", cleanInfoHtml), 0],
  ["clean tool page passes", () => collectToolPageViolations("/reflect", cleanToolHtml), 0],
  ["clean sitemap passes", () => collectSitemapViolations(cleanSitemap), 0],
  ["clean robots passes", () => collectRobotsViolations(cleanRobots), 0],

  // Each seeded regression MUST be caught (>0 violations).
  [
    "PRIVACY: tool page missing noindex is caught",
    () => collectToolPageViolations("/reflect", `<meta name="robots" content="index, follow"/>`),
    "nonzero",
  ],
  [
    "PRIVACY: analytics marker on a tool page is caught",
    () =>
      collectToolPageViolations(
        "/account",
        cleanToolHtml + `<script src="https://www.googletagmanager.com/gtag/js"></script>`,
      ),
    "nonzero",
  ],
  [
    "PRIVACY: sitemap listing a tool route is caught",
    () => collectSitemapViolations(cleanSitemap + `<loc>${ORIGIN}/reflect</loc>`),
    "nonzero",
  ],
  [
    "info page missing <title> is caught",
    () => collectInfoPageViolations("/friendships", cleanInfoHtml.replace(/<title>[\s\S]*?<\/title>/, "")),
    "nonzero",
  ],
  [
    "info page with malformed JSON-LD is caught",
    () =>
      collectInfoPageViolations(
        "/friendships",
        cleanInfoHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">{ not json </script>'),
      ),
    "nonzero",
  ],
  [
    "info page gone noindex is caught",
    () => collectInfoPageViolations("/friendships", cleanInfoHtml.replace("index, follow", "noindex")),
    "nonzero",
  ],
  [
    "robots.txt missing a tool Disallow is caught",
    () => collectRobotsViolations(cleanRobots.replace("Disallow: /reflect\n", "")),
    "nonzero",
  ],
  [
    "robots.txt missing an AI crawler is caught",
    () => collectRobotsViolations(cleanRobots.replace("User-Agent: ClaudeBot\n", "")),
    "nonzero",
  ],
];

let failed = 0;
for (const [name, fn, expect] of cases) {
  const n = fn().length;
  const ok = expect === "nonzero" ? n > 0 : n === expect;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  (violations: ${n})`);
  if (!ok) failed++;
}

if (failed) {
  console.error(`\n✖ seo-meta-test: ${failed} case(s) failed — the gate is not discriminating.`);
  process.exit(1);
}
console.log("\n✓ seo-meta-test: the gate catches every seeded regression and passes the clean input.");
