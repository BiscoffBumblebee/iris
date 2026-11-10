"use client";

import { useEffect, useState } from "react";
import { saveEntry } from "@/lib/entries";

import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";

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

type View = "explore" | "reflection";

export default function ReflectPage() {
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [familiar, setFamiliar] = useState<Record<string, boolean>>({});
  const [note, setNote] = useState("");
  const [view, setView] = useState<View>("explore");
  const [saved, setSaved] = useState(true);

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

  const familiarSlugs = patterns.map((p) => p.slug).filter((s) => familiar[s]);
  const familiarPatterns = patterns.filter((p) => familiar[p.slug]);

  function toggle(slug: string) {
    setFamiliar((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }

  function seeReflection() {
    const result = saveEntry({ familiarSlugs, note });
    setSaved(result !== null);
    setView("reflection");
    window.scrollTo({ top: 0 });
  }

  function startOver() {
    setFamiliar({});
    setNote("");
    setView("explore");
    window.scrollTo({ top: 0 });
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ flex: 1, py: 8 }}>
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress aria-label="Loading" />
        </Box>
      ) : view === "explore" ? (
        <Stack spacing={4}>
          <Stack spacing={1.5}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
              The reflection space
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Below are some patterns people sometimes notice in a friendship. This
              isn&apos;t a test or a diagnosis, and it says nothing about your
              friend. Mark anything that feels familiar — take what fits, leave
              what doesn&apos;t.
            </Typography>
          </Stack>

          {loadError && (
            <Alert severity="info" role="status">
              The patterns couldn&apos;t load right now. Please try again shortly.
            </Alert>
          )}

          {!loadError && patterns.length === 0 && (
            <Alert severity="info" role="status">
              There are no patterns to show yet.
            </Alert>
          )}

          <Stack spacing={2}>
            {patterns.map((p) => {
              const checked = !!familiar[p.slug];
              return (
                <Box
                  key={p.slug}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: "background.paper",
                    border: 1,
                    borderColor: checked ? "primary.main" : "divider",
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {p.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {p.summary}
                  </Typography>
                  {p.examples.length > 0 && (
                    <Box component="ul" sx={{ mt: 1.5, mb: 0, pl: 3 }}>
                      {p.examples.map((ex, i) => (
                        <Typography key={i} component="li" variant="body2" color="text.secondary">
                          {ex}
                        </Typography>
                      ))}
                    </Box>
                  )}
                  <FormControlLabel
                    sx={{ mt: 1 }}
                    control={<Checkbox checked={checked} onChange={() => toggle(p.slug)} />}
                    label="This feels familiar"
                  />
                </Box>
              );
            })}
          </Stack>

          <TextField
            label="Anything you want to note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            helperText="Private — this stays only on your device."
            multiline
            minRows={3}
            fullWidth
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
            <Button variant="contained" size="large" onClick={seeReflection} disabled={patterns.length === 0}>
              See my reflection
            </Button>
            <Button href="/" variant="text">
              ← Back
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Stack spacing={4}>
          <Stack spacing={1.5}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
              What you noticed
            </Typography>
            <Typography variant="body1" color="text.secondary">
              This is a reflection to sit with — not a verdict, and not a judgment
              of your friend. You decide what, if anything, it means, and at your
              own pace.
            </Typography>
          </Stack>

          {familiarPatterns.length === 0 ? (
            <Alert severity="info" role="status">
              You didn&apos;t mark anything as familiar, and that&apos;s completely
              okay. You can come back any time.
            </Alert>
          ) : (
            <Stack spacing={2}>
              {familiarPatterns.map((p) => (
                <Box
                  key={p.slug}
                  sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {p.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {p.framework}
                    {p.framework_element ? ` · ${p.framework_element}` : ""}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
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

          <Divider />

          <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              If you&apos;d like to talk to someone
            </Typography>
            <Typography variant="body2" color="text.secondary">
              You don&apos;t have to face this alone. A domestic-abuse or
              support helpline can talk things through with you, confidentially —
              including about friendships, not only romantic relationships.
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary">
            {saved
              ? "Saved on this device only — nothing was sent anywhere."
              : "Couldn't save to this device (that's okay — nothing was sent anywhere)."}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
            <Button variant="contained" onClick={startOver}>
              Start over
            </Button>
            <Button href="/" variant="text">
              ← Back home
            </Button>
          </Stack>
        </Stack>
      )}
    </Container>
  );
}
