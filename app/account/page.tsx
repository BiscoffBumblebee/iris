"use client";

import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

const REGIONS = [
  { value: "", label: "Prefer not to say" },
  { value: "UK", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "IE", label: "Ireland" },
  { value: "EU", label: "Europe (EU)" },
  { value: "OTHER", label: "Somewhere else" },
];

type Message = { type: "success" | "error"; text: string } | null;

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [nickname, setNickname] = useState("");
  const [region, setRegion] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  // Load the signed-in account's own saved preferences. Declared before the
  // effect that uses it and memoised with useCallback, so the reference is
  // stable and can sit in the effect's dependency list (no "used before
  // declaration" hazard). Reads only this account's own row (RLS enforces it).
  const loadPrefs = useCallback(async (userId: string) => {
    const { data } = await supabase
      .from("preferences")
      .select("nickname, helpline_region")
      .eq("user_id", userId)
      .maybeSingle();
    if (data) {
      setNickname(data.nickname ?? "");
      setRegion(data.helpline_region ?? "");
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const {
        data: { user: current },
      } = await supabase.auth.getUser();
      if (!active) return;
      setUser(current);
      if (current) await loadPrefs(current.id);
      setLoading(false);
    })();
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [loadPrefs]);

  async function createSpace() {
    setBusy(true);
    setMessage(null);
    const { data, error } = await supabase.auth.signInAnonymously();
    setBusy(false);
    if (error || !data.user) {
      setMessage({ type: "error", text: "Couldn't create your private space. Please try again." });
      return;
    }
    setUser(data.user);
  }

  async function savePrefs() {
    if (!user) return;
    setBusy(true);
    setMessage(null);
    const { error } = await supabase.from("preferences").upsert({
      user_id: user.id,
      nickname: nickname.trim() || null,
      helpline_region: region || null,
    });
    setBusy(false);
    setMessage(
      error
        ? { type: "error", text: "Couldn't save your preferences. Please try again." }
        : { type: "success", text: "Your preferences are saved." },
    );
  }

  async function signOut() {
    setBusy(true);
    await supabase.auth.signOut();
    setBusy(false);
    setUser(null);
    setNickname("");
    setRegion("");
    setMessage(null);
  }

  return (
    <Container
      component="main"
      maxWidth="sm"
      sx={{ flex: 1, display: "flex", alignItems: "center", py: 8 }}
    >
      <Stack spacing={4} sx={{ width: "100%" }}>
        <Stack spacing={1.5}>
          <Typography component="h1" variant="h4" sx={{ fontWeight: 600 }}>
            Your private space
          </Typography>
          <Typography variant="body1" color="text.secondary">
            This is optional. You can use Iris fully without it. A private space
            just lets Iris remember a few non-identifying preferences — no email,
            no real name, and never anything you write.
          </Typography>
        </Stack>

        {message && (
          <Alert severity={message.type} role={message.type === "error" ? "alert" : "status"}>
            {message.text}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress aria-label="Loading your account" />
          </Box>
        ) : !user ? (
          <Stack spacing={2}>
            <Button variant="contained" size="large" onClick={createSpace} disabled={busy} sx={{ alignSelf: "flex-start" }}>
              {busy ? "Creating…" : "Create a private space"}
            </Button>
            <Typography variant="body2" color="text.secondary">
              No sign-up form, no password — a private space is created for you
              anonymously. (Setting a passphrase to return later is coming soon.)
            </Typography>
          </Stack>
        ) : (
          <Stack spacing={3}>
            <Box
              sx={{ p: 2.5, borderRadius: 2, bgcolor: "background.paper", border: 1, borderColor: "divider" }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                You have a private, anonymous space
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your preferences below are saved only to this anonymous account
                and are protected so no one else can read them.
              </Typography>
            </Box>

            <TextField
              label="Nickname (optional)"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              helperText="Anything you like — not your real name."
              slotProps={{ htmlInput: { maxLength: 40 } }}
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel id="region-label">Helpline region (optional)</InputLabel>
              <Select
                labelId="region-label"
                label="Helpline region (optional)"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                {REGIONS.map((r) => (
                  <MenuItem key={r.value || "none"} value={r.value}>
                    {r.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button variant="contained" onClick={savePrefs} disabled={busy}>
                {busy ? "Saving…" : "Save preferences"}
              </Button>
              <Button variant="text" color="inherit" onClick={signOut} disabled={busy}>
                Sign out
              </Button>
            </Stack>
          </Stack>
        )}

        <Button href="/" variant="text" sx={{ alignSelf: "flex-start" }}>
          ← Back
        </Button>
      </Stack>
    </Container>
  );
}
