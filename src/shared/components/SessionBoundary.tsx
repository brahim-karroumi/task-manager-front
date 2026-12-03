import type { PropsWithChildren } from "react";
import { Alert, Button, Loader, Stack, Text } from "@mantine/core";
import { useAuth } from "../../features/auth/useAuth";

export default function SessionBoundary({ children }: PropsWithChildren) {
  const { status, sessionError, refreshSession } = useAuth();
  if (status === "loading") return (
    <div className="session-screen" role="status" aria-live="polite">
      <Stack align="center"><Loader color="violet" /><Text c="dimmed">Checking your session…</Text></Stack>
    </div>
  );
  if (status === "error") return (
    <div className="session-screen">
      <Stack className="session-message">
        <Alert color="red" title="Unable to connect" role="alert">{sessionError}</Alert>
        <Button onClick={() => void refreshSession()}>Try again</Button>
      </Stack>
    </div>
  );
  return children;
}
