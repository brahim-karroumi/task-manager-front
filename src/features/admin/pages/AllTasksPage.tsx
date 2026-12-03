import { Text, Title } from "@mantine/core";
import { FiCheckSquare } from "react-icons/fi";
import EmptyState from "../../../shared/components/EmptyState";

export default function AllTasksPage() {
  return <><span className="eyebrow">ADMINISTRATION</span><Title order={1} className="page-title">Every task, one place.</Title><Text c="dimmed" mb="xl">A shared view of work across the workspace.</Text><EmptyState icon={FiCheckSquare} title="Task management is coming soon" description="This is where you'll manage tasks across the workspace." /></>;
}
