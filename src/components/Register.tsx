import {
  Button,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    await register(firstName, lastName, email, password, confirmPassword);
  };
  return (
    <div className="flex min-h-svh items-center justify-center px-4 py-10">
      <Paper
        withBorder
        p="xl"
        radius="md"
        className="w-full max-w-md text-left"
      >
        <Stack gap="md">
          <div>
            <Title order={2}>Create account</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Fill in your details to get started.
            </Text>
          </div>

          <TextInput
            label="First Name"
            placeholder="Enter your first name"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <TextInput
            label="Last Name"
            placeholder="Enter your last name"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <TextInput
            label="Email"
            placeholder="you@example.com"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordInput
            label="Password"
            placeholder="Create a password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordInput
            label="Confirm password"
            placeholder="Repeat your password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button fullWidth type="button" onClick={handleRegister}>
            Register
          </Button>

          <Text size="sm" ta="center">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-500 cursor-pointer"
            >
              Sign in
            </span>
          </Text>
        </Stack>
      </Paper>
    </div>
  );
};

export default Register;
