export type Role = "user" | "admin";

export type User = {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  role: Role;
};

export type LoginInput = { email: string; password: string };
export type RegisterInput = LoginInput & { firstName: string; lastName: string };
export type RegistrationForm = RegisterInput & { confirmPassword: string };
export type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error";

export type AuthContextValue = {
  user: User | null;
  status: AuthStatus;
  sessionError: string | null;
  refreshSession: () => Promise<void>;
  login: (input: LoginInput) => Promise<User>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
};
