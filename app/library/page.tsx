import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";

import HelpSignpost from "../components/HelpSignpost";
import PatternList from "./PatternList";
import { fetchAllPatterns } from "@/lib/patterns-query";

/**
 * /library — the browse reference for recognised patterns (E2, card 2.1.1, ADR-0010).
 *
 * A calm place to read the full set of patterns at your own pace — not a test, not
 * a verdict, and not about any one friend. Shows EVERY pattern (the in-flow starters
 * plus the browse-only tactics); the in-flow /reflect step shows only the gentler
 * starters.
 *
 * Patterns are fetched on the SERVER (ADR-0027) so the content ships in the initial
 * HTML: no layout shift, and the pattern content is visible to search crawlers and
 * answer engines (ADR-0021). Patterns are public reference content — no entry
 * content is involved, and the device-local promise (ADR-0001) is unaffected.
 */

// Public reference content that changes rarely — cache the rendered page for 5
// minutes (ISR), matching the old /api/patterns CDN window (ADR-0027).
export const revalidate = 300;

export default async function LibraryPage() {
  const { patterns, error } = await fetchAllPatterns();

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

        {error ? (
          <Alert severity="info" role="status">
            The library couldn&apos;t load right now. Please try again shortly.
          </Alert>
        ) : patterns.length === 0 ? (
          <Alert severity="info" role="status">
            There are no patterns to show yet.
          </Alert>
        ) : (
          <PatternList patterns={patterns} />
        )}

        <HelpSignpost />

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
