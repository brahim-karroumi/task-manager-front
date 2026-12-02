import { createContext, useContext, useEffect } from "react";
import api from "../config/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { AuthContextType } from "../types/auth";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();

  const currentUser = async () => {
    try {
      const response = await api.get("/auth/me");
      if (response.status === 200) {
        toast.success("Current user fetched successfully");
        return response.data;
      } else {
        toast.error("Failed to get current user");
        navigate("/login");
        return null;
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to get current user");
      navigate("/login");
    }
  };

  useEffect(() => {
    currentUser();
  }, []);
  const register = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string,
  ) => {
    try {
      if (password !== confirmPassword) {
        toast.error("Passwords do not match");
        return;
      }
      const response = await api.post("/auth/register", {
        firstName,
        lastName,
        email,
        password,
      });
      if (response.status === 201) {
        toast.success("Account created successfully");
        navigate("/login");
      } else {
        toast.error("Failed to create account");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to create account");
    }
  };
  const login = async (email: string, password: string) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.status === 200) {
        toast.success("Login successful");
        navigate("/");
      } else {
        toast.error("Login failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Login failed");
    }
  };

  const logout = async () => {
    try {
      const response = await api.post("/auth/logout");
      if (response.status === 200) {
        toast.success("Logout successful");
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
      toast.error("Logout failed");
    }
  };

  return (
    <AuthContext.Provider value={{ login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
