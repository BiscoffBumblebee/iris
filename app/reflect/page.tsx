import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Reflect() {
  return (
    <Container
      component="main"
      maxWidth="sm"
      sx={{ flex: 1, display: "flex", alignItems: "center", py: 8 }}
    >
      <Stack spacing={3} sx={{ width: "100%" }}>
        <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
          The reflection space
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This is where you&apos;ll describe what happened and how it felt, and
          Iris will reflect back any patterns it recognises — gently, and without
          a verdict. We&apos;re building this part next.
        </Typography>
        <Button href="/" variant="text" sx={{ alignSelf: "flex-start" }}>
          ← Back
        </Button>
      </Stack>
    </Container>
  );
}
