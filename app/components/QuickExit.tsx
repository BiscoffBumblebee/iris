"use client";

import Button from "@mui/material/Button";
import { supabase } from "@/lib/supabase/client";

/**
 * Quick Exit — a hard constraint (CLAUDE.md): a one-tap way to leave Iris
 * immediately, on every screen.
 *
 * On exit it:
 *  1. clears any local sign-in session (scope "local" = no network wait), so no
 *     account lingers on this device (ADR-0004);
 *  2. replaces the current history entry with a neutral site, so the back
 *     button does not return straight here.
 *
 * Honest limitation: JavaScript cannot fully erase browser history or close a
 * tab it did not open, so this reduces — but does not perfectly eliminate —
 * traces. The stronger privacy guarantee is that entry content never leaves the
 * device in the first place (ADR-0001).
 */

// A neutral, innocuous destination. Kept as a constant so it is easy to change.
const SAFE_URL = "https://www.google.com";

export default function QuickExit() {
  const leaveNow = () => {
    // Clear the local session first (synchronous local wipe, no network round
    // trip), then leave immediately.
    void supabase.auth.signOut({ scope: "local" });
    // replace() swaps the current history entry rather than adding one.
    window.location.replace(SAFE_URL);
  };

  return (
    <Button
      onClick={leaveNow}
      variant="contained"
      color="error"
      aria-label="Quick exit. Leave this site immediately."
      sx={{
        position: "fixed",
        top: 12,
        right: 12,
        // Stays above HelpLink (tooltip + 1) so the safety-critical exit is
        // never obscured if the two fixed pills collide at narrow widths.
        zIndex: (theme) => theme.zIndex.tooltip + 2,
        borderRadius: 2,
        fontWeight: 600,
        textTransform: "none",
      }}
    >
      Quick exit
    </Button>
  );
}
