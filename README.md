# Task Manager frontend

React, TypeScript, Vite, and Mantine with cookie-based authentication and separate user/admin workspaces.

## Run locally

Use a Node version supported by both Vite and ESLint: Node 22.13+ within the 22.x series, or Node 24+ (Node 20.19.x is also supported by these installed tools). Node 18 is unsupported.

1. Install dependencies with `npm install`.
2. Create `.env.local` using `.env.example` if you do not already have API configuration.
3. Set `VITE_API_URL` to the backend origin, for example `http://localhost:3006`, without `/api`.
4. Start your backend and set its `CORS_ORIGIN` to the exact frontend origin printed by Vite.
5. Run `npm run dev`.

An existing `.env` with `VITE_API_URL` also works. Without a value, requests use `/api` on the frontend origin, which requires an API reverse proxy. Never put backend secrets in Vite environment variables.

## Authentication

- `POST /api/auth/register`: names, email, password; registration returns to sign-in.
- `POST /api/auth/login`: email and password; returns `{ user }` and sets the HTTP-only cookie.
- `GET /api/auth/me`: returns `{ user: { id, firstName, lastName, email, role } }` or 401.
- `POST /api/auth/logout`: clears the cookie.

The Axios client sends credentials; the app never stores tokens in browser storage. The provider restores the session on startup and rechecks it when the tab regains focus. Network/server failures show a retry screen instead of being treated as a successful session check or bad credentials. A 401 from a protected API clears frontend authentication.

Users land at `/app/tasks`; admins land at `/admin`. Guards preserve permitted return URLs and reject external return destinations. Admins can also open their personal workspace. Backend authorization is still required for every protected endpoint.

Tasks and user-management screens are placeholders for the next implementation stage; no task or user data is fabricated.

## Structure

- `src/features/auth`: API contract, session state, forms, validation, and redirect policy.
- `src/app/routes`: public, authenticated, and admin route groups.
- `src/layouts`: authentication, user, and admin layouts.
- `src/shared`: API client and shared presentation components.

## Verification

```sh
npm test
npm run lint
npm run build
```

Tests cover API payloads, credential handling, malformed session responses, role-based redirects, external return URL rejection, and password validation including UTF-8 byte limits. Browser verification should also cover registration, login failures, both roles, page refresh, session expiry, retry, and logout against a running backend.
