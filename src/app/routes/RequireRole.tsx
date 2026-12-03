import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import type { Role } from "../../features/auth/types";

export default function RequireRole({ roles }: { roles: Role[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return roles.includes(user.role) ? (
    <Outlet />
  ) : (
    <Navigate to="/forbidden" replace />
  );
}
