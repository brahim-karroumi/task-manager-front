import { Paper, SimpleGrid, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckSquare, FiUsers } from "react-icons/fi";
import { useAuth } from "../../auth/useAuth";

export default function DashboardPage() {
  const { user } = useAuth();
  return <><span className="eyebrow">THE BIG PICTURE</span><Title order={1} className="page-title">{user?.firstName ? `Welcome back, ${user.firstName}.` : "Workspace overview."}</Title><Text c="dimmed" mb="xl">Your starting point for managing the workspace.</Text><SimpleGrid cols={{ base: 1, sm: 2 }}>
    <Paper component={Link} to="/admin/users" withBorder p="xl" className="dashboard-card"><FiUsers className="dashboard-card-icon" /><Title order={2} size="h3" mt="lg">People</Title><Text c="dimmed" size="sm" mt="xs">Open user management.</Text><FiArrowUpRight className="dashboard-card-arrow" aria-hidden="true" /></Paper>
    <Paper component={Link} to="/admin/tasks" withBorder p="xl" className="dashboard-card"><FiCheckSquare className="dashboard-card-icon" /><Title order={2} size="h3" mt="lg">Tasks</Title><Text c="dimmed" size="sm" mt="xs">Open the workspace task area.</Text><FiArrowUpRight className="dashboard-card-arrow" aria-hidden="true" /></Paper>
  </SimpleGrid></>;
}
