import { useState } from "react";
import type { IconType } from "react-icons";
import { Alert, Avatar, Badge, Button, Group, Text } from "@mantine/core";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiCheckSquare, FiLogOut, FiArrowUpRight } from "react-icons/fi";
import { useAuth } from "../../features/auth/useAuth";
import { getErrorMessage } from "../lib/api";

type NavigationItem = { to: string; label: string; icon: IconType; end?: boolean };

export default function WorkspaceLayout({ admin = false, navigation }: { admin?: boolean; navigation: NavigationItem[] }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "Your account";
  async function handleLogout() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try { await logout(); navigate("/login", { replace: true }); }
    catch (cause) { setError(getErrorMessage(cause, "We couldn't sign you out. Please try again.")); }
    finally { setBusy(false); }
  }
  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">
        <Link to={admin ? "/admin" : "/app/tasks"} className="brand"><span className="brand-icon"><FiCheckSquare /></span>Task Manager</Link>
        <div className="workspace-label">{admin ? "ADMINISTRATION" : "YOUR WORKSPACE"}</div>
        <nav className="workspace-navigation" aria-label={admin ? "Admin navigation" : "Workspace navigation"}>
          {navigation.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `workspace-nav-link${isActive ? " active" : ""}`}><Icon aria-hidden="true" />{label}</NavLink>)}
        </nav>
        <div className="workspace-sidebar-footer">
          {(admin || user?.role === "admin") && <Link className="workspace-nav-link" to={admin ? "/app/tasks" : "/admin"}><FiArrowUpRight aria-hidden="true" />{admin ? "My workspace" : "Admin console"}</Link>}
          <p>A little progress, every day.</p>
        </div>
      </aside>
      <div className="workspace-body">
        <header className="workspace-header">
          <Text size="sm" c="dimmed">{admin ? "Admin console" : "My workspace"}</Text>
          <Group gap="sm">
            <Avatar color="violet" radius="xl" size="sm">{(user?.firstName || user?.email || "U").slice(0, 1).toUpperCase()}</Avatar>
            <Text size="sm" fw={500} className="account-name">{name}</Text>
            <Badge variant="light" color={admin ? "violet" : "gray"}>{user?.role}</Badge>
            <Button variant="subtle" color="gray" size="xs" leftSection={<FiLogOut />} loading={busy} onClick={() => void handleLogout()}>Sign out</Button>
          </Group>
        </header>
        <main className="workspace-main" id="main-content">
          {error && <Alert color="red" role="alert" mb="lg">{error}</Alert>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
