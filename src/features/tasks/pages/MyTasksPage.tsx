import { Text, Title } from "@mantine/core";
import { FiCheckSquare } from "react-icons/fi";
import { useAuth } from "../../auth/useAuth";
import EmptyState from "../../../shared/components/EmptyState";

export default function MyTasksPage() {
  const { user } = useAuth();
  return <><span className="eyebrow">MAKE TODAY COUNT</span><Title order={1} className="page-title">{user?.firstName ? `Hello, ${user.firstName}.` : "Your workspace."}</Title><Text c="dimmed" mb="xl">A little focus goes a long way.</Text><div className="section-heading"><Title order={2} size="h3">My tasks</Title></div><EmptyState icon={FiCheckSquare} title="A clear space to get started" description="Your personal task workspace is coming soon." /></>;
}
