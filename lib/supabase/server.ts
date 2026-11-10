import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client, used by API routes (e.g. /api/patterns) to read
 * public content. It uses the publishable key (safe to expose) and carries no
 * user session — reads are limited by Row Level Security. See ADR-0003/ADR-0004.
 *
 * The check lives inside the function (not at module top level) so importing
 * this file never crashes a build; it only errors if actually called without
 * the env configured.
 */
export function createServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to .env.local — see .env.example.",
    );
  }

  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}
