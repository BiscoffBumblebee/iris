import { createClient } from "@supabase/supabase-js";

/**
 * Server-ONLY Supabase client.
 *
 * Per ADR-0003, the browser never talks to Supabase directly — only server
 * code (API routes under app/api) does, through this helper. That keeps the
 * key on the server and gives one place to apply the device-local rule.
 *
 * The env vars are intentionally NOT prefixed with NEXT_PUBLIC_, so Next.js
 * never ships them to the browser. Set them in .env.local (see .env.example).
 *
 * The check lives inside the function (not at module top level) so that
 * importing this file never crashes a build; it only errors if actually
 * called without the env configured.
 */
export function createServerSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_ANON_KEY. Add them to .env.local — see .env.example.",
    );
  }

  return createClient(url, anonKey, {
    // This server client is stateless: it reads public data and does not
    // carry a logged-in user's session.
    auth: { persistSession: false },
  });
}
