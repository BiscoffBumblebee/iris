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
        return NextResponse.json({ patterns: filtered.data ?? [] });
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
        return NextResponse.json(
          { error: filtered.error.message },
          { status: 500 }
        );
      }
    }

    const { data, error } = await supabase
      .from("patterns")
      .select(COLUMNS)
      .order("sort_order", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ patterns: data ?? [] });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
