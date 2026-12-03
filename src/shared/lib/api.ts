import axios from "axios";

// VITE_API_URL is the backend origin, without /api.
const backendOrigin = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");

const api = axios.create({
  baseURL: `${backendOrigin}/api`,
  withCredentials: true,
  timeout: 15_000,
});

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  if (axios.isAxiosError<{ message?: string; errors?: { message: string }[] }>(error)) {
    const details = error.response?.data;
    if (details?.errors?.length) {
      return [...new Set(details.errors.map((issue) => issue.message))].join(" ");
    }
    if (typeof details?.message === "string") return details.message;
    if (!error.response) return "We couldn't reach the server. Check your connection and try again.";
  }
  return fallback;
}

export default api;
