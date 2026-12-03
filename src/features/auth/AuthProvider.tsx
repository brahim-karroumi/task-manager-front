import { useCallback, useEffect, useRef, useState } from "react";
import type { PropsWithChildren } from "react";
import axios from "axios";
import api, { getErrorMessage } from "../../shared/lib/api";
import { AuthContext } from "./auth-context";
import { getSession, signIn, signOut, signUp } from "./api";
import type { AuthStatus, LoginInput, RegisterInput, User } from "./types";

type Session = { user: User | null; status: AuthStatus; sessionError: string | null };
const signedOut: Session = { user: null, status: "unauthenticated", sessionError: null };

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session>({ user: null, status: "loading", sessionError: null });
  // A stale /me response must not restore a session after logout or a newer login.
  const revision = useRef(0);

  const loadSession = useCallback(async (signal?: AbortSignal) => {
    const requestRevision = ++revision.current;
    try {
      const user = await getSession(signal);
      if (!signal?.aborted && requestRevision === revision.current) {
        setSession({ user, status: "authenticated", sessionError: null });
      }
    } catch (error) {
      if (signal?.aborted || axios.isCancel(error) || requestRevision !== revision.current) return;
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setSession(signedOut);
      } else {
        setSession({ user: null, status: "error", sessionError: getErrorMessage(error, "We couldn't verify your session. Please try again.") });
      }
    }
  }, []);

  const refreshSession = useCallback(async () => {
    setSession((previous) => ({ ...previous, status: "loading", sessionError: null }));
    await loadSession();
  }, [loadSession]);

  useEffect(() => {
    const controller = new AbortController();
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error: unknown) => {
        // A failed login isn't an expired existing session.
        if (axios.isAxiosError(error) && error.response?.status === 401 &&
            !error.config?.url?.startsWith("/auth/")) {
          revision.current++;
          setSession(signedOut);
        }
        return Promise.reject(error);
      },
    );
    const bootstrap = window.setTimeout(() => { void loadSession(controller.signal); }, 0);
    const recheck = () => {
      if (document.visibilityState === "visible") void loadSession(controller.signal);
    };
    window.addEventListener("focus", recheck);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      window.clearTimeout(bootstrap);
      controller.abort();
      api.interceptors.response.eject(interceptor);
      window.removeEventListener("focus", recheck);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, [loadSession]);

  const login = async (input: LoginInput) => {
    revision.current++;
    const user = await signIn(input);
    revision.current++;
    setSession({ user, status: "authenticated", sessionError: null });
    return user;
  };

  const register = async (input: RegisterInput) => { await signUp(input); };

  const logout = async () => {
    revision.current++;
    try {
      await signOut();
    } catch (error) {
      // An already-expired server session is also safely signed out.
      if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error;
    }
    revision.current++;
    setSession(signedOut);
  };

  return <AuthContext.Provider value={{ ...session, refreshSession, login, register, logout }}>{children}</AuthContext.Provider>;
}
