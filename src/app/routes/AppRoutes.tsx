import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import { getHomePath } from "../../features/auth/navigation";
import AuthLayout from "../../layouts/AuthLayout";
import UserLayout from "../../layouts/UserLayout";
import AdminLayout from "../../layouts/AdminLayout";
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";
import MyTasksPage from "../../features/tasks/pages/MyTasksPage";
import DashboardPage from "../../features/admin/pages/DashboardPage";
import UsersPage from "../../features/admin/pages/UsersPage";
import AllTasksPage from "../../features/admin/pages/AllTasksPage";
import StatusPage from "../../shared/components/StatusPage";
import RequireAuth from "./RequireAuth";
import RequireRole from "./RequireRole";

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? getHomePath(user) : "/login"} replace />;
}

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route element={<AuthLayout />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Route>
    <Route element={<RequireAuth />}>
      <Route path="/app" element={<UserLayout />}>
        <Route index element={<Navigate to="tasks" replace />} />
        <Route path="tasks" element={<MyTasksPage />} />
      </Route>
      <Route element={<RequireRole roles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="tasks" element={<AllTasksPage />} />
        </Route>
      </Route>
      <Route path="/forbidden" element={<StatusPage forbidden />} />
    </Route>
    <Route path="*" element={<StatusPage />} />
  </Routes>;
}
