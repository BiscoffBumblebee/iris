"use client";

import { createClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client (ADR-0004, Approach A).
 *
 * Uses the publishable key, which is safe in the browser by design and is
 * protected by Row Level Security (proven in scripts/verify-rls.mjs). Handles
 * the optional anonymous account and reads/writes the user's OWN preferences.
 *
 * The session persists (localStorage) so preferences survive between visits;
 * Quick Exit clears it for safety. Entry content never touches this — it stays
 * on the device (ADR-0001).
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(url, anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
