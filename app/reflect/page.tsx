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
import HelpSignpost from "../components/HelpSignpost";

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

type View = "intake" | "resonance" | "reflection";

export default function ReflectPage() {
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [patterns, setPatterns] = useState<Pattern[]>([]);

  // The user's own words (card 1.1.1). At least one of behaviour / feeling.
  const [behaviour, setBehaviour] = useState("");
  const [feeling, setFeeling] = useState("");
  const [note, setNote] = useState("");

  const [familiar, setFamiliar] = useState<Record<string, boolean>>({});
  const [view, setView] = useState<View>("intake");
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/patterns?surface=reflect");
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

  const hasEntry = behaviour.trim().length > 0 || feeling.trim().length > 0;
  const familiarSlugs = patterns.map((p) => p.slug).filter((s) => familiar[s]);
  const familiarPatterns = patterns.filter((p) => familiar[p.slug]);

  function toggle(slug: string) {
    setFamiliar((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }

  function goToResonance() {
    if (!hasEntry) return;
    setView("resonance");
    window.scrollTo({ top: 0 });
  }

  function seeReflection() {
    const result = saveEntry({
      behaviour: behaviour.trim(),
      feeling: feeling.trim(),
      familiarSlugs,
      note: note.trim(),
    });
    setSaved(result !== null);
    setView("reflection");
    window.scrollTo({ top: 0 });
  }

  function startOver() {
    setBehaviour("");
    setFeeling("");
    setNote("");
    setFamiliar({});
    setView("intake");
    window.scrollTo({ top: 0 });
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ flex: 1, py: 8 }}>
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress aria-label="Loading" />
        </Box>
      ) : view === "intake" ? (
        /* ---------- Step 1: intake (card 1.1.1) ---------- */
        <Stack spacing={4}>
          <Stack spacing={1.5}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
              Is there something on your mind about a friend? Would you like to
              think it through?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              You can write as much or as little as you like. There&apos;s no
              right way to say it, and you don&apos;t have to work out what it
              means yet.
            </Typography>
          </Stack>

          <TextField
            label="What happened?"
            placeholder="e.g. they went quiet for days after I said I couldn't make it"
            value={behaviour}
            onChange={(e) => setBehaviour(e.target.value)}
            multiline
            minRows={3}
            fullWidth
          />

          <TextField
            label="How did you feel?"
            placeholder="e.g. anxious, like I'd done something wrong"
            value={feeling}
            onChange={(e) => setFeeling(e.target.value)}
            multiline
            minRows={3}
            fullWidth
          />

          <TextField
            label="Anything else to add? (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            helperText="Private — this stays only on your device."
            multiline
            minRows={2}
            fullWidth
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
            <Button variant="contained" size="large" onClick={goToResonance} disabled={!hasEntry}>
              Continue
            </Button>
            <Button href="/friendships" variant="text">
              Can a friend really hurt you?
            </Button>
            <Button href="/" variant="text">
              ← Back home
            </Button>
          </Stack>
          {!hasEntry && (
            <Typography variant="caption" color="text.secondary">
              Add at least one — what happened, or how you felt — to continue.
            </Typography>
          )}
        </Stack>
      ) : view === "resonance" ? (
        /* ---------- Step 2: manual resonance (card 1.1.2, ADR-0007) ---------- */
        <Stack spacing={4}>
          <Alert
            severity="success"
            variant="outlined"
            role="status"
            sx={{ "& .MuiAlert-message": { fontSize: "1.15rem", fontWeight: 700 } }}
          >
            Thank you for sharing that.
          </Alert>
          <Stack spacing={1.5}>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
              Here are patterns people sometimes notice in a friendship.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              These are about the friendship as a whole, not only the moment you
              just wrote about. This isn&apos;t a test or a diagnosis, and it says
              nothing about your friend. Mark anything that feels familiar, and
              leave anything that doesn&apos;t.
            </Typography>
          </Stack>

          {loadError && (
            <Alert severity="info" role="status">
              The patterns couldn&apos;t load right now. You can still see your
              reflection, and try the patterns again shortly.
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

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
            <Button variant="contained" size="large" onClick={seeReflection}>
              See my reflection
            </Button>
            <Button variant="text" onClick={() => { setView("intake"); window.scrollTo({ top: 0 }); }}>
              ← Back
            </Button>
          </Stack>
        </Stack>
      ) : (
        /* ---------- Step 3: reflection (their own words + patterns) ---------- */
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

          {/* The user's own words, read back to them. */}
          {(behaviour || feeling || note) && (
            <Stack spacing={1.5}>
              <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
                In your own words
              </Typography>
              <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}>
                <Stack spacing={1.5}>
                {behaviour && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      What happened
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                      {behaviour}
                    </Typography>
                  </Box>
                )}
                {feeling && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      How you felt
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                      {feeling}
                    </Typography>
                  </Box>
                )}
                  {note && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        You also added
                      </Typography>
                      <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                        {note}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              </Box>
            </Stack>
          )}

          <Stack spacing={1.5}>
            <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
              Patterns that felt familiar
            </Typography>
            {familiarPatterns.length === 0 ? (
              <Alert severity="info" role="status">
                You didn&apos;t mark any patterns as familiar, and that&apos;s
                completely okay. What you wrote is yours to come back to any time.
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
                    {/* Card 1.1.2: a quiet link from a recognised pattern to its full
                        library entry. No automated match (deferred to T13); this is the
                        library-links half, unblocked by the /library build (ADR-0010). */}
                    <Button
                      href={`/library#${p.slug}`}
                      variant="text"
                      size="small"
                      aria-label={`Read more about ${p.name} in the library`}
                      sx={{ mt: 1.5, px: 0, justifyContent: "flex-start" }}
                    >
                      Read more about this in the library
                    </Button>
                  </Box>
                ))}
              </Stack>
            )}
          </Stack>

          <Divider />

          <HelpSignpost />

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
