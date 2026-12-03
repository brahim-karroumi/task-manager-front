import { after, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] }, appType: "custom" });
after(() => vite.close());
const { getHomePath, getSignInDestination } = await vite.ssrLoadModule("/src/features/auth/navigation.ts");
const { validateRegistration } = await vite.ssrLoadModule("/src/features/auth/validation.ts");
const { default: api } = await vite.ssrLoadModule("/src/shared/lib/api.ts");
const { signIn, signUp, signOut, getSession } = await vite.ssrLoadModule("/src/features/auth/api.ts");
const user = { id: "user-1", email: "user@example.test", role: "user" };
const admin = { ...user, id: "admin-1", role: "admin" };
const validRegistration = { firstName: "Ada", lastName: "Lovelace", email: "ada@example.test", password: "A-valid-password-2026", confirmPassword: "A-valid-password-2026" };

function mockResponse(data) {
  api.defaults.adapter = async (config) => ({ config, data, status: 200, statusText: "OK", headers: {} });
}

test("user and admin have separate landing pages", () => {
  assert.equal(getHomePath(user), "/app/tasks");
  assert.equal(getHomePath(admin), "/admin");
});

test("a safe return URL preserves query strings and fragments", () => {
  assert.equal(getSignInDestination(user, "/app/tasks?status=todo#today"), "/app/tasks?status=todo#today");
  assert.equal(getSignInDestination(admin, "/admin/users"), "/admin/users");
});

test("a regular user cannot return into an admin route", () => {
  for (const path of ["/admin", "/admin/users", "/admin/tasks?all=true"]) {
    assert.equal(getSignInDestination(user, path), "/app/tasks");
  }
});

test("return URLs reject external links, auth loops, and lookalike prefixes", () => {
  for (const path of ["https://evil.example", "//evil.example", "/login", "/register", "/application", "/administrator", null, {}]) {
    assert.equal(getSignInDestination(admin, path), "/admin");
  }
});

test("valid registration passes, but whitespace-only names and mismatched passwords fail", () => {
  assert.deepEqual(validateRegistration(validRegistration), {});
  const errors = validateRegistration({ ...validRegistration, firstName: "   ", confirmPassword: "different" });
  assert.ok(errors.firstName);
  assert.ok(errors.confirmPassword);
});

test("password validation enforces the backend minimum and UTF-8 byte limit", () => {
  assert.ok(validateRegistration({ ...validRegistration, password: "short", confirmPassword: "short" }).password);
  const boundary = "é".repeat(36);
  assert.equal(validateRegistration({ ...validRegistration, password: boundary, confirmPassword: boundary }).password, undefined);
  const tooLong = boundary + "é";
  assert.ok(validateRegistration({ ...validRegistration, password: tooLong, confirmPassword: tooLong }).password);
});

test("registration excludes confirmation and injected roles, and normalizes names and email", async () => {
  let sent;
  api.defaults.adapter = async (config) => {
    sent = config;
    return { config, data: { user }, status: 201, statusText: "Created", headers: {} };
  };
  await signUp({ ...validRegistration, firstName: " Ada ", email: " ADA@EXAMPLE.TEST ", role: "admin" });
  assert.equal(sent.url, "/auth/register");
  assert.equal(sent.withCredentials, true);
  assert.deepEqual(JSON.parse(sent.data), { firstName: "Ada", lastName: "Lovelace", email: "ada@example.test", password: validRegistration.password });
});

test("login keeps the password unchanged and uses cookies", async () => {
  let sent;
  api.defaults.adapter = async (config) => {
    sent = config;
    return { config, data: { user }, status: 200, statusText: "OK", headers: {} };
  };
  assert.deepEqual(await signIn({ email: " USER@EXAMPLE.TEST ", password: " keep spaces " }), user);
  assert.equal(sent.withCredentials, true);
  assert.deepEqual(JSON.parse(sent.data), { email: "user@example.test", password: " keep spaces " });
});

test("session responses must contain an ID, email, and supported role", async () => {
  for (const invalid of [null, {}, { user: { ...user, role: "superadmin" } }, { user: { ...user, id: "" } }]) {
    mockResponse(invalid);
    await assert.rejects(getSession(), /Invalid session response/);
  }
  mockResponse({ user: admin });
  assert.deepEqual(await getSession(), admin);
});

test("failed login is propagated so the form can show an error", async () => {
  const failure = new Error("Invalid email or password");
  api.defaults.adapter = async () => { throw failure; };
  await assert.rejects(signIn({ email: user.email, password: "wrong" }), /Invalid email or password/);
});

test("logout calls the backend instead of merely clearing frontend state", async () => {
  let sent;
  api.defaults.adapter = async (config) => {
    sent = config;
    return { config, data: {}, status: 200, statusText: "OK", headers: {} };
  };
  await signOut();
  assert.equal(sent.url, "/auth/logout");
  assert.equal(sent.method, "post");
  assert.equal(sent.withCredentials, true);
});
