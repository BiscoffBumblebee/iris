/**
 * Security response headers — single source of truth (ADR-0016; ADR-0018).
 *
 * `next.config.ts` imports `buildSecurityHeaders()` to emit these on every
 * response. The executable BDD step definitions
 * (`features/support/steps/security-headers.steps.ts`) and the Vitest unit tests
 * import the SAME builder, so the Gherkin scenarios assert against the real
 * headers the app ships — not a copy, and not a text match on the config file.
 *
 * Pure and dependency-free: it takes its inputs as arguments and returns plain
 * data, so it is trivially unit-testable and the BDD runner can exercise it
 * without a browser or a running server.
 *
 * The shared-device threat model (ADR-0016): the highest-value controls are
 *  - `frame-ancestors 'none'` + `X-Frame-Options: DENY` — no clickjacking/framing,
 *  - `connect-src` locked to self + the Supabase project — reinforces the
 *    device-local promise (ADR-0001): the browser cannot exfiltrate to an
 *    arbitrary origin.
 */

export type SecurityHeader = { key: string; value: string };

export type SecurityHeaderOptions = {
  /** The Supabase project origin allowed in `connect-src`. */
  supabaseUrl: string;
  /** In dev, React Refresh / HMR needs `'unsafe-eval'`; production stays strict. */
  isDev: boolean;
};

/**
 * Build the Content-Security-Policy string. `'unsafe-inline'` is a pragmatic
 * start (Next injects inline hydration bootstrap scripts; MUI/Emotion inject
 * inline styles); tightening to nonces is deferred. `'unsafe-eval'` is dev-only.
 */
export function buildContentSecurityPolicy(options: SecurityHeaderOptions): string {
  const { supabaseUrl, isDev } = options;
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    `connect-src 'self' ${supabaseUrl}`,
    "object-src 'none'",
  ].join("; ");
}

/** The full ordered list of security headers emitted on every response. */
export function buildSecurityHeaders(options: SecurityHeaderOptions): SecurityHeader[] {
  return [
    { key: "Content-Security-Policy", value: buildContentSecurityPolicy(options) },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "no-referrer" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
}

/** Convenience lookup used by the BDD steps and tests. Case-insensitive on the name. */
export function headerValue(headers: SecurityHeader[], name: string): string | undefined {
  return headers.find((h) => h.key.toLowerCase() === name.toLowerCase())?.value;
}

/**
 * Parse a CSP string into a `{ directive: tokens[] }` map. Lets the BDD steps
 * assert on a single directive (e.g. `connect-src`) without substring guessing.
 */
export function parseCsp(csp: string): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const part of csp.split(";")) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;
    const [directive, ...values] = tokens;
    out[directive] = values;
  }
  return out;
}
