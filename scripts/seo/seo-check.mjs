#!/usr/bin/env node
// SEO/AEO + indexing-privacy CI gate (ADR-0025, extends ADR-0019). Dependency-free
// (Node + fetch only). Exits non-zero on any violation so the CI `seo` job blocks
// the merge. Runs against a SERVED preview (BASE_URL), like the ADR-0019 axe pass.
//
// The deterministic checks here are the privacy-and-correctness core of the gate:
//   - Informational pages carry title / description / canonical, are indexable, and
//     ship at least one valid, PII-free JSON-LD block (ADR-0021/0024).
//   - The sensitive tool surfaces (/reflect, /account) are noindex AND carry no
//     analytics marker — a PRIVACY control, fail-closed (ADR-0021/0022).
//   - robots.txt disallows the tool surfaces + /api, names the AI crawlers, and
//     links the sitemap; sitemap.xml lists ONLY the informational routes.
//
// The pure collectors are exported so the committed mutation meta-test can prove
// the gate is non-vacuous (verifiable-quality-gates). The imperative fetch + report
// only runs when this file is executed directly (see isMain).

import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

export const INFO_ROUTES = ["/", "/friendships", "/library", "/help"];
export const TOOL_ROUTES = ["/reflect", "/account"];
// A representative subset that must be named in robots.txt (ADR-0023).
export const REQUIRED_AI_CRAWLERS = ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

// ---- HTML/text extractors (regex-level; the served HTML is our own output) -----

export function getTitle(html) {
  const m = html.match(/<title>([^<]*)<\/title>/i);
  return m ? m[1].trim() : null;
}
export function getMeta(html, name) {
  const m = html.match(new RegExp('<meta name="' + name + '" content="([^"]*)"', "i"));
  return m ? m[1] : null;
}
export function getCanonical(html) {
  const m = html.match(/<link rel="canonical" href="([^"]*)"/i);
  return m ? m[1] : null;
}
export function getJsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => m[1],
  );
}
// Markers that mean an analytics/tracking SDK is wired into the page. Deliberately
// specific (hostnames + gtag init) so ordinary prose never trips it.
export function hasAnalyticsMarker(html) {
  return /googletagmanager\.com|google-analytics\.com|clarity\.ms|gtag\s*\(/i.test(html);
}

// ---- Pure collectors (exported for the mutation meta-test) ---------------------

export function collectInfoPageViolations(route, html) {
  const v = [];
  const title = getTitle(html);
  if (!title) v.push(`${route}: missing <title>`);
  else if (title.length > 70) v.push(`${route}: <title> too long (${title.length} > 70)`);

  const desc = getMeta(html, "description");
  if (!desc) v.push(`${route}: missing meta description`);
  else if (desc.length < 50 || desc.length > 200)
    v.push(`${route}: meta description length ${desc.length} outside 50..200`);

  const canonical = getCanonical(html);
  if (!canonical) v.push(`${route}: missing canonical link`);
  else if (route !== "/" && !canonical.includes(route))
    v.push(`${route}: canonical "${canonical}" does not include the route path`);

  const robots = getMeta(html, "robots");
  if (robots && /noindex/i.test(robots))
    v.push(`${route}: informational page is noindex (should be indexable)`);

  const blocks = getJsonLdBlocks(html);
  if (blocks.length === 0) v.push(`${route}: no JSON-LD structured data`);
  for (const b of blocks) {
    try {
      JSON.parse(b);
    } catch (e) {
      v.push(`${route}: invalid JSON-LD (${String(e.message || e)})`);
      continue;
    }
    if (/[\w.+-]+@[\w-]+\.[\w.-]+/.test(b))
      v.push(`${route}: JSON-LD contains an email address (possible PII)`);
  }
  return v;
}

export function collectToolPageViolations(route, html) {
  const v = [];
  const robots = getMeta(html, "robots");
  if (!robots || !/noindex/i.test(robots))
    v.push(`${route}: PRIVACY — tool surface is not noindex`);
  if (hasAnalyticsMarker(html))
    v.push(`${route}: PRIVACY — an analytics marker is present on a tool surface`);
  return v;
}

export function collectSitemapViolations(sitemapXml, infoRoutes = INFO_ROUTES, toolRoutes = TOOL_ROUTES) {
  const v = [];
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  if (locCount !== infoRoutes.length)
    v.push(`sitemap lists ${locCount} URLs, expected ${infoRoutes.length}`);
  for (const r of infoRoutes) {
    if (r === "/") continue; // the root loc is the bare origin; count check covers it
    if (!sitemapXml.includes(r)) v.push(`sitemap missing informational route ${r}`);
  }
  for (const r of toolRoutes) {
    if (sitemapXml.includes(r)) v.push(`sitemap PRIVACY — must not list tool route ${r}`);
  }
  return v;
}

export function collectRobotsViolations(
  robotsTxt,
  toolRoutes = TOOL_ROUTES,
  crawlers = REQUIRED_AI_CRAWLERS,
) {
  const v = [];
  for (const r of toolRoutes) {
    if (!new RegExp("Disallow:\\s*" + r, "i").test(robotsTxt))
      v.push(`robots.txt missing "Disallow: ${r}"`);
  }
  if (!/Disallow:\s*\/api/i.test(robotsTxt)) v.push('robots.txt missing "Disallow: /api"');
  if (!/Sitemap:\s*http/i.test(robotsTxt)) v.push("robots.txt missing a Sitemap reference");
  for (const c of crawlers) {
    if (!new RegExp("User-Agent:\\s*" + c, "i").test(robotsTxt))
      v.push(`robots.txt does not name AI crawler ${c}`);
  }
  return v;
}

// ---- Imperative fetch + report (only when run directly) ------------------------

const isMain =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
  const failures = [];
  const fetchText = async (p) => {
    const r = await fetch(BASE + p);
    if (!r.ok) throw new Error(`${p} -> HTTP ${r.status}`);
    return r.text();
  };

  try {
    for (const route of INFO_ROUTES) {
      failures.push(...collectInfoPageViolations(route, await fetchText(route)));
    }
    for (const route of TOOL_ROUTES) {
      failures.push(...collectToolPageViolations(route, await fetchText(route)));
    }
    failures.push(...collectRobotsViolations(await fetchText("/robots.txt")));
    failures.push(...collectSitemapViolations(await fetchText("/sitemap.xml")));
  } catch (e) {
    failures.push(`fetch error against ${BASE}: ${String(e.message || e)}`);
  }

  if (failures.length) {
    console.error(`\n✖ seo-check: ${failures.length} violation(s)\n`);
    for (const f of failures) console.error("  - " + f);
    process.exit(1);
  }
  console.log(
    `✓ seo-check: metadata, indexing-privacy (noindex + analytics), robots, sitemap, and JSON-LD all pass against ${BASE}.`,
  );
}
