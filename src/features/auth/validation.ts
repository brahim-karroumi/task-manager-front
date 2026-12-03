import type { RegistrationForm } from "./types";

export function validateRegistration(values: RegistrationForm): Partial<Record<keyof RegistrationForm, string>> {
  const errors: Partial<Record<keyof RegistrationForm, string>> = {};
  if (!values.firstName.trim() || values.firstName.trim().length > 50) errors.firstName = "Enter a first name of 1–50 characters.";
  if (!values.lastName.trim() || values.lastName.trim().length > 50) errors.lastName = "Enter a last name of 1–50 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.password.length < 12) errors.password = "Use at least 12 characters.";
  if (new TextEncoder().encode(values.password).length > 72) errors.password = "Use a password of at most 72 bytes (fewer accented characters or emoji).";
  if (values.confirmPassword !== values.password) errors.confirmPassword = "Passwords do not match.";
  return errors;
}
