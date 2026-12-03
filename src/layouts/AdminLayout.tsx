import { FiCheckSquare, FiGrid, FiUsers } from "react-icons/fi";
import WorkspaceLayout from "../shared/components/WorkspaceLayout";

export default function AdminLayout() {
  return <WorkspaceLayout admin navigation={[
    { to: "/admin", label: "Overview", icon: FiGrid, end: true },
    { to: "/admin/users", label: "Users", icon: FiUsers },
    { to: "/admin/tasks", label: "All tasks", icon: FiCheckSquare },
  ]} />;
}
