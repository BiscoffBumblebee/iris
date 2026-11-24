import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * GET /api/patterns — returns the public pattern library.
 *
 * The browser calls THIS route; only this server code talks to Supabase
 * (the "through Vercel" rule, ADR-0003). No user entry content ever passes
 * through here — entries stay on the device (ADR-0001).
 *
 * Query param (ADR-0010):
 *   ?surface=reflect — only patterns flagged for the in-flow /reflect step.
 *   (omitted)        — every pattern, for the /library browse page.
 */

const COLUMNS =
  "id, slug, name, framework, framework_element, summary, examples, reflection, consider_next, sort_order";

// F3 (SEC-4): the pattern library is public reference content that changes
// rarely, so let the CDN serve it briefly from cache. No user/entry content is
// involved, so this is safe to cache (ADR-0001).
const CACHE_HEADERS = { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" };

function okPatterns(patterns: unknown[] | null) {
  return NextResponse.json({ patterns: patterns ?? [] }, { headers: CACHE_HEADERS });
}

// F2 (SEC-3): never expose internal / Supabase error detail to the client. Log
// the real detail server-side (visible in Vercel logs) and return a generic,
// non-revealing message.
function serverError(detail: unknown) {
  console.error("[/api/patterns] request failed:", detail);
  return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    const supabase = createServerSupabaseClient();
    const surface = new URL(request.url).searchParams.get("surface");

    // Prefer the in_reflect filter for the in-flow /reflect step. If the
    // `in_reflect` column isn't present yet (e.g. the ADR-0010 migration hasn't
    // been applied to Supabase), fall back to all patterns so /reflect — the
    // core flow — never breaks on deploy ordering. Before the seed migration
    // runs, "all patterns" is just the three starters anyway.
    if (surface === "reflect") {
      const filtered = await supabase
        .from("patterns")
        .select(COLUMNS)
        .eq("in_reflect", true)
        .order("sort_order", { ascending: true });

      if (!filtered.error) {
        return okPatterns(filtered.data);
      }

      // Only fall through to the unfiltered query when the `in_reflect` column
      // genuinely isn't there yet — Postgres undefined_column (42703). That is
      // the sole deploy-ordering case the fallback is meant to cover. For ANY
      // other error (e.g. a transient statement timeout returned as an error
      // object, not a throw) we must NOT silently widen /reflect to every
      // pattern: doing so would surface the heavier browse-only tactics as
      // in-flow checkboxes right after someone has shared — the exact harm
      // ADR-0009 / ADR-0010 exist to prevent. Fail loud instead.
      if (filtered.error.code !== "42703") {
        return serverError(filtered.error);
      }
    }

    const { data, error } = await supabase
      .from("patterns")
      .select(COLUMNS)
      .order("sort_order", { ascending: true });

    if (error) {
      return serverError(error);
    }

    return okPatterns(data);
  } catch (err) {
    return serverError(err);
  }
}
