"use client";

import Button from "@mui/material/Button";

/**
 * HelpLink — a quiet, persistent route to real help on every screen (ADR-0011).
 *
 * The in-flow signpost on /reflect and /library stays the warm, contextual
 * offer; this is the always-on entry point so help is one tap away without
 * finishing a reflection (closes the "persistent help" gap from Test Case #6).
 *
 * It points to Find a Helpline (findahelpline.com), a free directory that shows
 * confidential helplines for the user's own country — so the route is real in
 * every region without Iris hard-coding or maintaining numbers (ADR-0011).
 *
 * Privacy: it is an ordinary outbound link. It carries no entry content; we open
 * it in a new tab with rel="noopener noreferrer" so the destination gets no
 * referrer and no window.opener, and Iris stays open behind it (ADR-0001).
 * Honest limitation (as with Quick Exit): the destination still lands in the new
 * tab's own browser history — unavoidable for a real external link.
 */

const FIND_A_HELPLINE_URL = "https://findahelpline.com";

export default function HelpLink() {
  return (
    <Button
      href={FIND_A_HELPLINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      variant="text"
      aria-label="Find a helpline. Opens a directory of confidential helplines in a new tab."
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
