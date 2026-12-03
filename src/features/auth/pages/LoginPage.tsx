import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useAuth } from "../useAuth";
import { getReturnPath, getSignInDestination } from "../navigation";
import { getErrorMessage } from "../../../shared/lib/api";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const registered = location.state && typeof location.state === "object" && "registered" in location.state && location.state.registered === true;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      const user = await login({ email, password });
      navigate(getSignInDestination(user, getReturnPath(location.state)), { replace: true });
    } catch (cause) {
      setError(getErrorMessage(cause, "We couldn't sign you in. Please try again."));
    } finally { setBusy(false); }
  }

  return (
    <>
      <span className="eyebrow form-eyebrow">WELCOME BACK</span>
      <Title order={2} className="auth-title">Pick up where you left off.</Title>
      <Text c="dimmed" mb="xl">Sign in to your workspace.</Text>
      <form onSubmit={handleSubmit} aria-label="Sign in">
        <Stack gap="lg">
          {registered && <Alert color="green" role="status">Your account is ready. Sign in to get started.</Alert>}
          {error && <Alert color="red" title="Sign-in failed" role="alert">{error}</Alert>}
          <TextInput label="Email address" placeholder="you@example.com" type="email" name="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.currentTarget.value)} disabled={busy} size="md" />
          <PasswordInput label="Password" placeholder="Enter your password" name="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.currentTarget.value)} disabled={busy} size="md" />
          <Button type="submit" size="md" loading={busy} rightSection={<FiArrowRight />}>Sign in</Button>
        </Stack>
      </form>
      <Text size="sm" c="dimmed" mt="xl" ta="center">New here? <Link to="/register" state={{ from: getReturnPath(location.state) }} className="text-link">Create an account</Link></Text>
    </>
  );
}
