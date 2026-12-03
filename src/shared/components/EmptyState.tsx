import type { IconType } from "react-icons";
import { Text, Title } from "@mantine/core";

export default function EmptyState({ icon: Icon, title, description }: { icon: IconType; title: string; description: string }) {
  return <section className="empty-state"><span className="empty-state-icon"><Icon aria-hidden="true" /></span><Title order={2} size="h3">{title}</Title><Text c="dimmed" size="sm" maw={360}>{description}</Text></section>;
}
