"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { logIn, passwordProblem, safeNext, signUp, useUser, usernameProblem } from "@/lib/auth";
import { Page } from "./Page";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const creating = mode === "signup";
  const router = useRouter();
  const next = useSearchParams().get("next");
  const user = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Covers both a fresh login and someone who was already logged in.
  useEffect(() => {
    if (user) router.replace(safeNext(next));
  }, [user, next, router]);

  const nameError = creating && tried ? usernameProblem(username) : null;
  const passError = creating && tried ? passwordProblem(password) : null;

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    setTried(true);
    setError("");
    if (creating && (usernameProblem(username) || passwordProblem(password))) return;
    setBusy(true);
    try {
      await (creating ? signUp : logIn)(username, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
      setBusy(false);
    }
  }

  const other = `${creating ? "/login" : "/signup"}${next ? `?next=${encodeURIComponent(next)}` : ""}`;

  return (
    <Page title={creating ? "Create an account" : "Log in"} width="xs">
      <Paper component="form" noValidate onSubmit={submit} sx={{ p: 3, display: "grid", gap: 2.5 }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required
          error={!!nameError} helperText={nameError ?? (creating ? "3 to 20 letters, numbers, hyphens or underscores" : undefined)}
          slotProps={{ htmlInput: { autoCapitalize: "none", spellCheck: false } }}
        />
        <TextField
          label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
          autoComplete={creating ? "new-password" : "current-password"}
          error={!!passError} helperText={passError ?? (creating ? "At least 8 characters" : undefined)}
        />
        <Button type="submit" variant="contained" size="large" loading={busy}>{creating ? "Create account" : "Log in"}</Button>
        <Typography variant="body2">
          {creating ? "Already have an account? " : "New here? "}
          <MuiLink component={Link} href={other}>{creating ? "Log in" : "Create an account"}</MuiLink>
        </Typography>
        {creating && (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            This is a demo. Your account is saved in this browser only, so don&apos;t reuse a real password.
          </Typography>
        )}
      </Paper>
    </Page>
  );
}
