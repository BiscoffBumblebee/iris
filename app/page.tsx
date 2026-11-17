import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Home() {
  return (
    <Container
      component="main"
      maxWidth="sm"
      sx={{ flex: 1, display: "flex", alignItems: "center", py: 8 }}
    >
      <Stack spacing={4} sx={{ width: "100%" }}>
        <Stack spacing={2}>
          <Typography component="h1" variant="h3" sx={{ fontWeight: 600 }}>
            A quiet place to notice what&apos;s happening in a friendship
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Iris helps you gently recognise and name patterns in a friendship,
            at your own pace. It doesn&apos;t judge the other person or tell you
            what to do — it simply reflects back what you describe.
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
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
            Your privacy comes first
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Anything you write stays on this device. Nothing you describe is ever
            sent to a server or tied to your name. You can use Iris with no
            account, and the <strong>Quick exit</strong> button (top right)
            leaves this site at any time.
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ alignItems: "flex-start" }}>
          <Button href="/reflect" variant="contained" size="large">
            Begin
          </Button>
          <Button href="/friendships" variant="text">
            Can a friend really hurt you?
          </Button>
          <Button href="/library" variant="text">
            Explore the patterns
          </Button>
          <Button href="/account" variant="text">
            Set up a private space (optional)
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
