import type { User } from "./types";

export function getHomePath(user: User): string {
  return user.role === "admin" ? "/admin" : "/app/tasks";
}

export function getSignInDestination(user: User, from: unknown): string {
  // Only return to known internal areas, never external URLs or auth pages.
  if (typeof from === "string" && from.startsWith("/") && !from.startsWith("//")) {
    const pathname = from.split(/[?#]/)[0];
    const inWorkspace = pathname === "/app" || pathname.startsWith("/app/");
    const inAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
    if (inWorkspace || (inAdmin && user.role === "admin")) return from;
  }
  return getHomePath(user);
}

export function getReturnPath(state: unknown): unknown {
  return state && typeof state === "object" && "from" in state ? state.from : undefined;
}
