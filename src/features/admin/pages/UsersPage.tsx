import { Text, Title } from "@mantine/core";
import { FiUsers } from "react-icons/fi";
import EmptyState from "../../../shared/components/EmptyState";

export default function UsersPage() {
  return <><span className="eyebrow">ADMINISTRATION</span><Title order={1} className="page-title">People in your workspace.</Title><Text c="dimmed" mb="xl">A space to manage your team.</Text><EmptyState icon={FiUsers} title="User management is coming soon" description="This is where you'll manage workspace accounts." /></>;
}
