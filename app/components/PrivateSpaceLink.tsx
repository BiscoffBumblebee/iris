"use client";

import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import { supabase } from "@/lib/supabase/client";

/**
 * Home-page call to action for the optional private space (ADR-0001 / ADR-0004).
 *
 * The label reflects whether an anonymous account already exists on this device:
 *  - no space yet -> "Set up a private space (optional)"  (the invitation)
 *  - space exists -> "See your private space"             (a quiet way back to it)
 * Either way it links to /account, which shows the matching view (the create
 * prompt, or the signed-in preferences), so this only changes the wording.
 *
 * Privacy: it reads ONLY local auth-session state — getSession() reads
 * localStorage with no network round trip — to decide the label. It never reads
 * or transmits entry content; entries stay on the device (ADR-0001). The session
 * is the same anonymous one the account page and Quick Exit already use.
 *
 * Hydration: initial state is `false`, so the first client render shows the
 * default label and matches the server-rendered HTML (no mismatch). The effect
 * then updates the label once the local session is read; if that read fails, the
 * button safely stays on the default label and the page still works.
 */
export default function PrivateSpaceLink() {
  const [hasSpace, setHasSpace] = useState(false);

  useEffect(() => {
    let active = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) setHasSpace(Boolean(data.session));
      })
      .catch(() => {
        // On any failure, leave the default label — the page still works.
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSpace(Boolean(session));
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return (
    <Button href="/account" variant="text">
      {hasSpace ? "See your private space" : "Set up a private space (optional)"}
    </Button>
  );
}
