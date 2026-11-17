"use client";

import { useEffect, useState } from "react";

import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

type Pattern = {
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

/**
 * /library — the browse reference for recognised patterns (E2, card 2.1.1, ADR-0010).
 *
 * A calm place to read the full set of patterns at your own pace — not a test, not
 * a verdict, and not about any one friend. Shows EVERY pattern (the in-flow starters
 * plus the browse-only tactics); the in-flow /reflect step shows only the gentler
 * starters. Reads public reference content via /api/patterns; nothing is stored or
 * sent, and no entry content is involved (ADR-0001).
 */
export default function LibraryPage() {
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [patterns, setPatterns] = useState<Pattern[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/patterns");
        const body = await res.json();
        if (!active) return;
        if (!res.ok) {
          setLoadError(true);
        } else {
          setPatterns(body.patterns ?? []);
        }
      } catch {
        if (active) setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <Container component="main" maxWidth="sm" sx={{ flex: 1, py: 8 }}>
      <Stack spacing={4}>
        <Stack spacing={1.5}>
          <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
            Patterns people sometimes notice in a friendship
          </Typography>
          <Typography variant="body1" color="text.secondary">
            This is a library to read at your own pace. It isn&apos;t a test or a
            diagnosis, and it isn&apos;t about any one friend. Each pattern is
            grounded in how people describe friendships that wear them down, and
            offers a few questions to sit with — nothing you have to decide.
          </Typography>
        </Stack>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress aria-label="Loading" />
          </Box>
        ) : loadError ? (
          <Alert severity="info" role="status">
            The library couldn&apos;t load right now. Please try again shortly.
          </Alert>
        ) : patterns.length === 0 ? (
          <Alert severity="info" role="status">
            There are no patterns to show yet.
          </Alert>
        ) : (
          <Stack spacing={2.5}>
            {patterns.map((p) => (
              <Box
                key={p.slug}
                component="article"
                sx={{
                  p: 2.5,
                  borderRadius: 2,
                  bgcolor: "background.paper",
                  border: 1,
                  borderColor: "divider",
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
        )}

        <Box
          sx={{
            p: 2.5,
            borderRadius: 2,
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
            If you&apos;d like to talk to someone
          </Typography>
          <Typography variant="body2" color="text.secondary">
            You don&apos;t have to face this alone. A domestic-abuse or support
            helpline can talk things through with you, confidentially — including
            about friendships, not only romantic relationships.
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
          <Button href="/reflect" variant="contained" size="large">
            Think something through
          </Button>
          <Button href="/" variant="text">
            ← Back home
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
