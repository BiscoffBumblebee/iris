// Headless verification of Iris's Row Level Security (no UI needed).
//
// Proves the "each account sees only its own data" guarantee from ADR-0001 /
// ADR-0003 by driving Supabase's anonymous sign-in directly:
//   - anon (not signed in) cannot read `preferences`
//   - two anonymous users can each write their OWN preferences row
//   - user B sees ONLY its own row (isolation)
//   - a user cannot insert or update a row for someone else
//
// Run with:  node --env-file=.env.local scripts/verify-rls.mjs
//
// Requires: Supabase dashboard -> Authentication -> enable "Anonymous sign-ins".
// This creates two throwaway anonymous auth users each run and deletes the
// preference ROWS afterwards (the anon auth users themselves can be cleared in
// the dashboard; deleting them needs the service-role key, which this test
// deliberately does not use).

import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error("Missing SUPABASE_URL / SUPABASE_ANON_KEY (did you use --env-file=.env.local?)");
  process.exit(1);
}

// Each call gets its own client so sessions don't share state.
const newClient = () =>
  createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

let failures = 0;
const check = (name, pass, detail = "") => {
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
  if (!pass) failures++;
};

// --- 1) anon (not signed in) must NOT be able to read preferences ---
{
  const anon = newClient();
  const { data, error } = await anon.from("preferences").select("*");
  check(
    "anon (not signed in) cannot read preferences",
    !!error || (Array.isArray(data) && data.length === 0),
    error ? `blocked: ${error.message}` : `rows seen: ${data?.length}`,
  );
}

// --- 2) User A signs in anonymously and writes its own row ---
const a = newClient();
const { data: aAuth, error: aSignInErr } = await a.auth.signInAnonymously();
if (aSignInErr) {
  console.error("\nAnonymous sign-in failed:", aSignInErr.message);
  console.error("Enable it: Supabase dashboard -> Authentication -> Sign In / Providers -> Anonymous sign-ins.\n");
  process.exit(2);
}
const aId = aAuth.user.id;
check("User A anonymous sign-in", !!aId, aId);

const { error: aInsErr } = await a
  .from("preferences")
  .insert({ user_id: aId, nickname: "A", helpline_region: "UK" });
check("User A can insert its OWN preferences", !aInsErr, aInsErr?.message);

// --- 3) User B signs in anonymously and writes its own row ---
const b = newClient();
const { data: bAuth } = await b.auth.signInAnonymously();
const bId = bAuth.user.id;
check("User B anonymous sign-in", !!bId, bId);

const { error: bInsErr } = await b
  .from("preferences")
  .insert({ user_id: bId, nickname: "B", helpline_region: "US" });
check("User B can insert its OWN preferences", !bInsErr, bInsErr?.message);

// --- 4) Isolation: B reads preferences and must see ONLY its own row ---
{
  const { data, error } = await b.from("preferences").select("user_id, nickname");
  const onlyB = !error && Array.isArray(data) && data.length === 1 && data[0].user_id === bId;
  check(
    "User B sees ONLY its own row (RLS read isolation)",
    onlyB,
    error ? error.message : `saw ${JSON.stringify(data)}`,
  );
}

// --- 5) A must NOT be able to insert a row owned by someone else ---
{
  const otherId = crypto.randomUUID();
  const { error } = await a.from("preferences").insert({ user_id: otherId, nickname: "forged" });
  check("User A CANNOT insert a row for another user_id", !!error, error ? `blocked: ${error.message}` : "ALLOWED (bad!)");
}

// --- 6) A must NOT be able to update B's row ---
{
  const { data, error } = await a
    .from("preferences")
    .update({ nickname: "hacked" })
    .eq("user_id", bId)
    .select();
  // RLS makes this match zero rows rather than erroring.
  const blocked = !error && (!data || data.length === 0);
  check("User A CANNOT update User B's row", blocked, error ? error.message : `rows changed: ${data?.length ?? 0}`);
}

// --- cleanup: each user deletes its own row ---
await a.from("preferences").delete().eq("user_id", aId);
await b.from("preferences").delete().eq("user_id", bId);
console.log("\nCleaned up test preference rows (two anonymous auth users remain; clear in dashboard if desired).");

console.log(failures === 0 ? "\n✅ ALL RLS CHECKS PASSED" : `\n❌ ${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
