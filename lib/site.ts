// Single source of truth for the public site origin, used by metadata, robots,
// sitemap, and structured data (ADR-0021). Overridable per environment via
// NEXT_PUBLIC_SITE_URL (e.g. once a custom domain lands behind Cloudflare, ADR-0023);
// falls back to the current Vercel deployment. Trailing slashes are stripped so
// `${SITE_URL}/path` is always well-formed.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iris-five-ecru.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Iris";
