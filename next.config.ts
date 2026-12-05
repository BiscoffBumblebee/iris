import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./lib/security-headers";

/**
 * Security response headers (Week 6 pentest finding F1 → SEC-1, SEC-2; ADR-0016).
 *
 * The header values live in `lib/security-headers.ts` (ADR-0018) so the same
 * builder feeds both the emitted responses here and the executable BDD
 * scenarios + unit tests — one source of truth, no drift between what ships and
 * what the tests assert.
 *
 * Single source of truth for the Supabase origin: the same env var
 * lib/supabase/{client,server}.ts read. A project-ref change flows into
 * connect-src automatically. The literal is only a fallback so the CSP never
 * becomes "connect-src 'self' undefined" if the env var is missing at build time
 * (which would silently block all browser→Supabase calls).
 */
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://wzdjvyvzhuwnljtcbcxd.supabase.co";
const isDev = process.env.NODE_ENV !== "production";

const securityHeaders = buildSecurityHeaders({ supabaseUrl: SUPABASE_URL, isDev });

const nextConfig: NextConfig = {
  // Note: the scaffold enabled the experimental `cacheComponents` and
  // `partialPrefetching`. They caused runtime prefetch-validation errors on
  // dynamic client routes (e.g. /reflect) and we don't need them for Iris, so
  // they're left off for standard, predictable Next.js behaviour.
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
