import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * robots.txt (ADR-0021). The POLITE layer — it advises well-behaved crawlers.
 * Cloudflare (ADR-0023) is the ENFORCING layer for bots that ignore this.
 *
 * - Public informational pages are crawlable.
 * - The sensitive tool surfaces (/reflect, /account) and the API are disallowed
 *   (a privacy control — kept out of search; CI-gated per ADR-0025).
 * - Reputable AI answer-engine crawlers are named explicitly so our intent to
 *   allow them on public pages is on record (ADR-0023).
 */
const DISALLOW = ["/reflect", "/account", "/api/"];

const AI_CRAWLERS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOW,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
