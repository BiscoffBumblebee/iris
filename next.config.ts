import type { NextConfig } from "next";

/**
 * Security response headers (Week 6 pentest finding F1 → SEC-1, SEC-2; ADR-0016).
 *
 * The shared-device threat model (someone glancing at the user's screen or a
 * malicious frame) is why F1 is rated High. The highest-value controls here are:
 *  - `frame-ancestors 'none'` + `X-Frame-Options: DENY` — no clickjacking / framing.
 *  - `connect-src` locked to self + the Supabase project — reinforces device-local
 *    (ADR-0001): the browser cannot exfiltrate to an arbitrary origin.
 *
 * CSP note: the Next.js App Router injects inline hydration bootstrap scripts and
 * MUI/Emotion injects inline styles, so `'unsafe-inline'` is a pragmatic start
 * (tightening to nonces is deferred). `'unsafe-eval'` is allowed ONLY in dev,
 * where React Refresh / HMR needs it — production stays strict.
 */
// Single source of truth: the same env var lib/supabase/{client,server}.ts read.
// A project-ref change flows into connect-src automatically. The literal is only a
// fallback so the CSP never becomes "connect-src 'self' undefined" if the env var
// is missing at build time (which would silently block all browser→Supabase calls).
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://wzdjvyvzhuwnljtcbcxd.supabase.co";
const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  `connect-src 'self' ${SUPABASE_URL}`,
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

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
