import {
    Button,
    Paper,
    PasswordInput,
    Stack,
    Text,
    TextInput,
    Title
} from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleLogin = async () => {
    await login(email, password);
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
            <Title order={2}>Sign in</Title>
            <Text c="dimmed" size="sm" mt={4}>
              Welcome back. Enter your details to continue.
            </Text>
          </div>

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
            placeholder="Your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button fullWidth type="button" onClick={handleLogin}>
            Sign in
          </Button>

          <Text size="sm" ta="center">
            Don&apos;t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-blue-500 cursor-pointer"
            >
              Register
            </span>
          </Text>
        </Stack>
      </Paper>
    </div>
  );
};

export default Login;
