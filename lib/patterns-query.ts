import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Server-side pattern reads for the /library browse page (ADR-0027).
 *
 * Patterns are PUBLIC, non-sensitive reference content — never entry content
 * (ADR-0001). Only server code talks to Supabase (ADR-0003); the library page
 * calls this during server render so the pattern content ships in the initial
 * HTML (no client fetch, no layout shift, and visible to answer engines per
 * ADR-0021).
 *
 * The /reflect flow keeps using the /api/patterns route (?surface=reflect,
 * ADR-0010); this helper is only for the full browse list.
 */

export type Pattern = {
  id: string;
  slug: string;
  name: string;
  framework: string;
  framework_element: string | null;
  summary: string;
  examples: string[];
  reflection: string;
  consider_next: string | null;
};

const COLUMNS =
  "id, slug, name, framework, framework_element, summary, examples, reflection, consider_next, sort_order";

/**
 * Fetch every pattern, ordered for display. Never throws: on any failure it
 * returns `{ patterns: [], error: true }` so the page can render a calm
 * "couldn't load" message instead of crashing the render (BDD
 * library-load-failure). The real detail is logged server-side only (SEC-3).
 */
export async function fetchAllPatterns(): Promise<{ patterns: Pattern[]; error: boolean }> {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("patterns")
      .select(COLUMNS)
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[library] pattern fetch failed:", error);
      return { patterns: [], error: true };
    }

    return { patterns: (data ?? []) as Pattern[], error: false };
  } catch (err) {
    console.error("[library] pattern fetch threw:", err);
    return { patterns: [], error: true };
  }
}
