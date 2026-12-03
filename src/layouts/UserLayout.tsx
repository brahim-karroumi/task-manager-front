import { FiCheckSquare } from "react-icons/fi";
import WorkspaceLayout from "../shared/components/WorkspaceLayout";

export default function UserLayout() {
  return <WorkspaceLayout navigation={[{ to: "/app/tasks", label: "My tasks", icon: FiCheckSquare }]} />;
}
