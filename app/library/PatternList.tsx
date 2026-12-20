"use client";

import { useEffect, useState } from "react";

import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { isKnownSlug } from "@/lib/patterns";
import type { Pattern } from "@/lib/patterns-query";

/**
 * Client view for the server-fetched pattern list (ADR-0027).
 *
 * The patterns arrive as a prop already rendered into the server HTML — this
 * component adds only the deep-link behaviour: when arriving from a "read more"
 * link (/library#slug, card 1.1.2) it scrolls to and briefly highlights that
 * pattern. No data fetching happens here.
 */
export default function PatternList({ patterns }: { patterns: Pattern[] }) {
  const [highlighted, setHighlighted] = useState<string | null>(null);

  // Honour a #slug in the URL: scroll to that entry and highlight it. Runs on
  // mount, on hash change (address-bar edit or an in-page link), and when a
  // background tab becomes visible — so deep links work even in a new tab or
  // after editing the hash (card 1.1.2; TC#9 BUG-1 new-tab, BUG-2 address-bar).
  useEffect(() => {
    if (patterns.length === 0) return;

    // The hash we've already scrolled to while visible, so we don't re-scroll
    // every time the reader tabs back after scrolling away themselves.
    let handled: string | null = null;
    let raf = 0;
    let clearTimer: ReturnType<typeof setTimeout>;

    const scrollToHash = (force: boolean) => {
      if (document.visibilityState !== "visible") return; // a hidden tab can't scroll
      let slug: string;
      try {
        // A malformed fragment (e.g. "#%") makes decodeURIComponent throw; treat an
        // undecodable hash the same as no hash.
        slug = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      } catch {
        return;
      }
      if (!isKnownSlug(patterns, slug)) return;
      if (!force && handled === slug) return; // already landed on this one
      const el = document.getElementById(slug);
      if (!el) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      handled = slug;
      // Defer the highlight state into rAF so we don't setState synchronously in the
      // effect body (react-hooks/set-state-in-effect); the scroll fires immediately.
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setHighlighted(slug);
        clearTimeout(clearTimer);
        clearTimer = setTimeout(() => setHighlighted(null), 2500);
      });
    };

    scrollToHash(false); // initial load (if we're the foreground tab)
    const onHashChange = () => scrollToHash(true); // address-bar edit / in-page link
    const onVisible = () => scrollToHash(false); // background tab becomes visible
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("visibilitychange", onVisible);
      cancelAnimationFrame(raf);
      clearTimeout(clearTimer);
    };
  }, [patterns]);

  return (
    <Stack spacing={2.5}>
      {patterns.map((p) => (
        <Box
          key={p.slug}
          id={p.slug}
          component="article"
          sx={{
            p: 2.5,
            borderRadius: 2,
            bgcolor: "background.paper",
            border: 1,
            borderColor: highlighted === p.slug ? "primary.main" : "divider",
            scrollMarginTop: 72,
            transition: "border-color 0.3s ease",
          }}
        >
          <Typography component="h2" variant="subtitle1" sx={{ fontWeight: 600 }}>
            {p.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {p.framework}
            {p.framework_element ? ` · ${p.framework_element}` : ""}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {p.summary}
          </Typography>

          {p.examples.length > 0 && (
            <>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5, fontWeight: 600 }}>
                A few things people notice
              </Typography>
              <Box component="ul" sx={{ mt: 0.5, mb: 0, pl: 3 }}>
                {p.examples.map((ex, i) => (
                  <Typography key={i} component="li" variant="body2" color="text.secondary">
                    {ex}
                  </Typography>
                ))}
              </Box>
            </>
          )}

          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5, fontWeight: 600 }}>
            To sit with
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {p.reflection}
          </Typography>

          {p.consider_next && (
            <Typography variant="body2" sx={{ mt: 1.5, fontStyle: "italic" }}>
              {p.consider_next}
            </Typography>
          )}
        </Box>
      ))}
    </Stack>
  );
}
