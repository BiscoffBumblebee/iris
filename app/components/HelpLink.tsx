"use client";

import Button from "@mui/material/Button";

/**
 * HelpLink — a quiet, persistent route to real help on every screen (ADR-0011).
 *
 * The in-flow signpost on /reflect and /library stays the warm, contextual
 * offer; this is the always-on entry point so help is one tap away without
 * finishing a reflection (closes the "persistent help" gap from Test Case #6).
 *
 * It goes to the in-app /help route (the crisis & safety resources surface,
 * ADR-0013), which shows Find a Helpline plus the real named lines for the
 * user's saved region. Keeping it internal means it is region-aware and the user
 * stays in Iris; /help carries no entry content and nothing is sent (ADR-0001).
 */

export default function HelpLink() {
  return (
    <Button
      href="/help"
      variant="text"
      aria-label="Find a helpline. Opens the help and support page."
      sx={{
        position: "fixed",
        top: 12,
        left: 12,
        zIndex: (theme) => theme.zIndex.tooltip + 1,
        // A calm pill that stays legible over any page background, quieter than
        // Quick Exit so it never competes with it.
        bgcolor: "background.paper",
        color: "primary.main",
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        px: 1.5,
        py: 0.75,
        fontWeight: 600,
        textTransform: "none",
        "&:hover": { bgcolor: "background.paper", borderColor: "primary.main" },
      }}
    >
      Find a helpline
    </Button>
  );
}
