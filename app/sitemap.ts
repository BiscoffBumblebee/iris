import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * sitemap.xml (ADR-0021). Lists ONLY the public informational pages. The sensitive
 * tool surfaces (/reflect, /account) are deliberately excluded — they are noindex
 * and must never be advertised for crawling (a privacy control; CI-gated, ADR-0025).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/friendships", priority: 0.8 },
    { path: "/library", priority: 0.8 },
    { path: "/help", priority: 0.8 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
