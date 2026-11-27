import { setWorldConstructor, World } from "@cucumber/cucumber";
import type { SecurityHeader } from "@/lib/security-headers";

/**
 * BDD World for the security-headers scenarios (ADR-0018).
 *
 * The scenarios assert against the REAL headers the app emits: the "When the
 * browser loads any Iris route" step builds them from the same
 * `buildSecurityHeaders()` that `next.config.ts` uses, so a drift between what
 * ships and what the Gherkin asserts is impossible. A fixed Supabase origin
 * stands in for the deployed project so the connect-src assertion is exact.
 */
export const SUPABASE_ORIGIN = "https://proj.supabase.co";

export class IrisWorld extends World {
  headers: SecurityHeader[] = [];
  supabaseOrigin: string = SUPABASE_ORIGIN;
}

setWorldConstructor(IrisWorld);
