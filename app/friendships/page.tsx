import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

/**
 * /friendships — early, gentle framing for the Confused Friend (card 1.2.1, ADR-0008).
 *
 * Says plainly that a friend can hurt you, and that wondering about it is reasonable —
 * WITHOUT naming "abuse". Recognition before naming: the user arrives at any label in
 * their own time, the app never plants it. Non-directive, skippable, reachable again.
 * Static content only — nothing is stored or sent.
 *
 * First of a planned audience set (/work, /family are roadmapped for later personas).
 */
export default function Friendships() {
  return (
    <Container component="main" maxWidth="sm" sx={{ flex: 1, py: 8 }}>
      <Stack spacing={4}>
        <Stack spacing={1.5}>
          <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
            Friends can hurt you too
          </Typography>
          <Typography variant="body1" color="text.secondary">
            We&apos;re often told that friends are the safe ones. So when a
            friend leaves you feeling small or anxious, it&apos;s easy to think
            the problem is you. It might not be.
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Hurt from a friend isn&apos;t always loud or easy to spot. It can be
            small things, again and again, over months. Each one feels tiny on
            its own. Together, they can wear you down.
          </Typography>
        </Stack>

        <Box
          sx={{
            p: 2.5,
            borderRadius: 2,
            bgcolor: "background.paper",
            border: 1,
            borderColor: "divider",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Some things people notice
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3 }}>
            <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
              A friend who makes you feel you always owe them something.
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
              A friend who goes cold or quiet when you say no, until you give in.
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary">
              A friend who tells the story so differently that you start to
              doubt what you remember.
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
            This page isn&apos;t about any one friend. These are just things some
            people see.
          </Typography>
        </Box>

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
            Wondering about it is okay
          </Typography>
          <Typography variant="body2" color="text.secondary">
            You&apos;re not a bad friend for noticing this. Asking yourself
            whether a friendship feels right is fair and reasonable. It
            isn&apos;t betrayal, and it isn&apos;t being disloyal. You can care
            about someone and still feel unsure.
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          There&apos;s no rush. You can take your time, and you can come back to
          this page whenever you like.
        </Typography>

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
