import api from "../../shared/lib/api";
import type { LoginInput, RegisterInput, User } from "./types";

type UserResponse = { user: User };

// A successful HTTP response still needs a usable user before unlocking routes.
function readUser(data: UserResponse): User {
  const user = data?.user;
  if (!user || typeof user.id !== "string" || !user.id ||
      typeof user.email !== "string" ||
      (user.role !== "user" && user.role !== "admin")) {
    throw new Error("Invalid session response");
  }
  return user;
}

export async function getSession(signal?: AbortSignal): Promise<User> {
  const { data } = await api.get<UserResponse>("/auth/me", { signal });
  return readUser(data);
}

export async function signIn(input: LoginInput): Promise<User> {
  const { data } = await api.post<UserResponse>("/auth/login", {
    email: input.email.trim().toLowerCase(), password: input.password,
  });
  return readUser(data);
}

export async function signUp(input: RegisterInput): Promise<void> {
  // Send only fields accepted by the backend's strict registration schema.
  await api.post("/auth/register", {
    firstName: input.firstName.trim(), lastName: input.lastName.trim(),
    email: input.email.trim().toLowerCase(), password: input.password,
  });
}

export async function signOut(): Promise<void> {
  await api.post("/auth/logout");
}
