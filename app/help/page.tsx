"use client";

import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/lib/supabase/client";
import { resolveRegionHelp, FIND_A_HELPLINE_URL, type RegionHelp, type Helpline } from "./helplines";

import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import CircularProgress from "@mui/material/CircularProgress";

/**
 * /help — the crisis & safety resources surface (card 5.3.1, ADR-0013).
 *
 * Shows Find a Helpline (universal, always) plus, if the signed-in account has a
 * saved helpline_region (ADR-0004), the real named lines for that region. Nothing
 * is stored or sent; it reads only the public helpline list and the user's own
 * region preference (device-local promise, ADR-0001). Verdict-free (ADR-0009).
 */

function HelplineCard({ line }: { line: Helpline }) {
  return (
    <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}>
      <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 600 }}>
        {line.name}
      </Typography>
      <Typography variant="h6" component="p" sx={{ my: 0.25 }}>
        {line.contact}
      </Typography>
      {line.detail && (
        <Typography variant="body2" color="text.secondary">
          {line.detail}
        </Typography>
      )}
      {line.url && (
        <Button
          href={line.url}
          target="_blank"
          rel="noopener noreferrer"
          variant="text"
          size="small"
          aria-label={`Visit the ${line.name} website (opens in a new tab)`}
          sx={{ px: 0, mt: 0.5, textTransform: "none" }}
        >
          Visit their website
        </Button>
      )}
    </Box>
  );
}

/** A prominent, quick-to-find emergency callout (Lucy's QA note, TC#7). */
function EmergencyCallout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        border: 2,
        borderColor: "error.main",
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="subtitle2" component="h2" sx={{ fontWeight: 700, color: "error.main", mb: 0.25 }}>
        In an emergency
      </Typography>
      <Typography variant="body1">{children}</Typography>
    </Box>
  );
}

export default function HelpPage() {
  const [loading, setLoading] = useState(true);
  const [regionHelp, setRegionHelp] = useState<RegionHelp | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          // Reads only this account's own row (RLS enforces it); a public,
          // non-identifying preference, never entry content.
          const { data } = await supabase
            .from("preferences")
            .select("helpline_region")
            .eq("user_id", user.id)
            .maybeSingle();
          const help = resolveRegionHelp(data?.helpline_region);
          if (active && help) {
            setRegionHelp(help);
          }
        }
      } finally {
        // Always stop loading — even if the lookup throws (e.g. network down on
        // a crisis page), so the directory + emergency fallback still renders.
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          If you&apos;d like to talk to someone
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          A free, confidential helpline can help — including lines that can talk
          about friendships, not only romantic relationships. Looking costs
          nothing and tells no one.
        </Typography>
        <Typography color="text.secondary">
          Talking to someone outside the friendship can help you think things
          through — whenever you&apos;re ready, and only if you want to. You decide.
        </Typography>

        {/* Find a Helpline — the universal route, shown to everyone. */}
        <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}>
          <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 600, mb: 0.5 }}>
            How do I find a helpline near me?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            A free directory can show you confidential helplines for your own
            country — including lines that can talk about friendships, not only
            romantic relationships.
          </Typography>
          <Button href={FIND_A_HELPLINE_URL} target="_blank" rel="noopener noreferrer" variant="contained">
            Find a Helpline
          </Button>
        </Box>

        {/* Region-aware named lines, when a region is saved. */}
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
            <CircularProgress aria-label="Loading helplines for your region" />
          </Box>
        ) : regionHelp ? (
          <>
            <Divider />
            <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 600 }}>
              Helplines in {regionHelp.label}
            </Typography>
            <HelplineCard line={regionHelp.specialist} />
            <HelplineCard line={regionHelp.general} />
            {regionHelp.extra?.map((line) => (
              <HelplineCard key={line.name} line={line} />
            ))}
            {regionHelp.note && (
              <Typography variant="body2" color="text.secondary">
                {regionHelp.note}
              </Typography>
            )}
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Save a region on your <Link href="/account">private space</Link> to
            see named helplines for your country — or use Find a Helpline above,
            which works anywhere.
          </Typography>
        )}

        {/* Emergency guidance — ALWAYS visible, including during the region lookup
            and before any region is saved. The one baseline safety message must
            never be gated behind a loading state (refines ADR-0013); it is also the
            visible source for the "emergency" FAQ answer (ADR-0024). Upgrades to the
            region-specific number once a saved region is known. */}
        <EmergencyCallout>
          {regionHelp ? (
            <>
              If you or someone else is in immediate danger, call{" "}
              <Box component="strong" sx={{ fontSize: "1.2rem" }}>
                {regionHelp.emergency}
              </Box>
              .
            </>
          ) : (
            <>
              Call your local emergency number — <strong>112</strong> in the EU,{" "}
              <strong>999</strong> in the UK &amp; Ireland, <strong>911</strong> in
              the US &amp; Canada, <strong>000</strong> in Australia.
            </>
          )}
        </EmergencyCallout>

        {/* Privacy reassurance, consistent with the rest of the app. */}
        <Box>
          <Typography variant="subtitle2" component="h2" sx={{ fontWeight: 600, mb: 0.5 }}>
            Will anyone know I looked at this?
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Looking at these costs you nothing and tells no one. Iris keeps what you
            write on your device — opening a helpline link shares nothing about you.
          </Typography>
        </Box>

        <Button href="/" variant="text" sx={{ alignSelf: "flex-start" }}>
          ← Back home
        </Button>
      </Stack>
    </Container>
  );
}
