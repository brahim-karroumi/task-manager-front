import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, PasswordInput, SimpleGrid, Stack, Text, TextInput, Title } from "@mantine/core";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useAuth } from "../useAuth";
import { getReturnPath } from "../navigation";
import { validateRegistration } from "../validation";
import type { RegistrationForm } from "../types";
import { getErrorMessage } from "../../../shared/lib/api";

const initialValues: RegistrationForm = { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" };

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationForm, string>>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  function update(field: keyof RegistrationForm, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const validation = validateRegistration(values);
    setErrors(validation);
    setError(null);
    if (Object.keys(validation).length) return;
    setBusy(true);
    try {
      await register(values);
      navigate("/login", { replace: true, state: { registered: true, from: getReturnPath(location.state) } });
    } catch (cause) {
      setError(getErrorMessage(cause, "We couldn't create your account. Please try again."));
    } finally { setBusy(false); }
  }

  return (
    <>
      <span className="eyebrow form-eyebrow">YOUR NEXT CHAPTER</span>
      <Title order={2} className="auth-title">A fresh start, organized.</Title>
      <Text c="dimmed" mb="xl">Create your account and make space for what matters.</Text>
      <form onSubmit={handleSubmit} aria-label="Create account">
        <Stack gap="md">
          {error && <Alert color="red" title="Couldn't create account" role="alert">{error}</Alert>}
          <SimpleGrid cols={{ base: 1, xs: 2 }}>
            <TextInput label="First name" name="firstName" autoComplete="given-name" required maxLength={50} value={values.firstName} onChange={(event) => update("firstName", event.currentTarget.value)} error={errors.firstName} disabled={busy} size="md" />
            <TextInput label="Last name" name="lastName" autoComplete="family-name" required maxLength={50} value={values.lastName} onChange={(event) => update("lastName", event.currentTarget.value)} error={errors.lastName} disabled={busy} size="md" />
          </SimpleGrid>
          <TextInput label="Email address" placeholder="you@example.com" type="email" name="email" autoComplete="email" required value={values.email} onChange={(event) => update("email", event.currentTarget.value)} error={errors.email} disabled={busy} size="md" />
          <PasswordInput label="Password" description="At least 12 characters, up to 72 bytes." name="password" autoComplete="new-password" required value={values.password} onChange={(event) => update("password", event.currentTarget.value)} error={errors.password} disabled={busy} size="md" />
          <PasswordInput label="Confirm password" name="confirmPassword" autoComplete="new-password" required value={values.confirmPassword} onChange={(event) => update("confirmPassword", event.currentTarget.value)} error={errors.confirmPassword} disabled={busy} size="md" />
          <Button type="submit" size="md" loading={busy} mt="xs" rightSection={<FiArrowRight />}>Create account</Button>
        </Stack>
      </form>
      <Text size="sm" c="dimmed" mt="xl" ta="center">Already have an account? <Link to="/login" state={{ from: getReturnPath(location.state) }} className="text-link">Sign in</Link></Text>
    </>
  );
}
