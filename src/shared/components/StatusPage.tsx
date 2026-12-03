import { Button, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import { getHomePath } from "../../features/auth/navigation";

export default function StatusPage({ forbidden = false }: { forbidden?: boolean }) {
  const { user } = useAuth();
  return <main className="session-screen"><Stack align="center" ta="center" p="xl"><span className="eyebrow">{forbidden ? "403 · ACCESS RESTRICTED" : "404 · PAGE NOT FOUND"}</span><Title order={1}>{forbidden ? "This area is for admins." : "A little off track."}</Title><Text c="dimmed">{forbidden ? "Your account doesn't have access to this page." : "We couldn't find the page you're looking for."}</Text><Button component={Link} to={user ? getHomePath(user) : "/login"}>{user ? "Back to my workspace" : "Go to sign in"}</Button></Stack></main>;
}
