import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * GET /api/patterns — returns the public pattern library.
 *
 * The browser calls THIS route; only this server code talks to Supabase
 * (the "through Vercel" rule, ADR-0003). No user entry content ever passes
 * through here — entries stay on the device (ADR-0001).
 */

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase
      .from("patterns")
      .select(
        "id, slug, name, framework, framework_element, summary, examples, reflection, consider_next, sort_order",
      )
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
