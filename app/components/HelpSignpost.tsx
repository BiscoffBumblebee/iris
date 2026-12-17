import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

/**
 * HelpSignpost — the warm, in-flow offer of real help, shown at the end of
 * /reflect and in /library. One shared source for copy that used to be
 * duplicated verbatim across both screens (ADR-0013 consolidation).
 *
 * It leads to /help (the crisis & safety resources surface), so the offer points
 * to real, region-aware named lines rather than only describing "a helpline".
 * Framed as a choice, never a verdict (ADR-0009); nothing stored or sent.
 */
export default function HelpSignpost() {
  return (
    <Box sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}>
      <Typography component="h2" variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
        If you&apos;d like to talk to someone
      </Typography>
      <Typography variant="body2" color="text.secondary">
        You don&apos;t have to face this alone. A domestic-abuse or support
        helpline can talk things through with you, confidentially — including
        about friendships, not only romantic relationships.
      </Typography>
      <Button href="/help" variant="text" size="small" sx={{ px: 0, mt: 1, textTransform: "none" }}>
        See helplines →
      </Button>
    </Box>
  );
}
