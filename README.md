# Koskaer

A full-stack skincare product exhibition platform. Koskaer is an informational catalogue of skincare products — it **does not sell** anything. Users browse products by brand, routine step, and skin type. Admin users can manage the catalogue through a protected dashboard.

The repository is split in two:

- **`RestAPI/`** — Backend (Bun + Hono + Prisma + MySQL)
- **`WebClientApplication/`** — Frontend (Vite + React + TypeScript + Tailwind)

The backend also integrates the public [ZenQuotes](https://zenquotes.io) API to surface a "life" quote on the landing page hero.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Repository Layout](#repository-layout)
3. [Prerequisites](#prerequisites)
4. [Environment Variables](#environment-variables)
5. [Database Setup](#database-setup)
6. [Running the Backend](#running-the-backend)
7. [Running the Frontend](#running-the-frontend)
8. [Authentication: JWT + bcrypt](#authentication-jwt--bcrypt)
9. [API Reference](#api-reference)
10. [Frontend Architecture](#frontend-architecture)
11. [Seeded Data](#seeded-data)
12. [Default Admin Credentials](#default-admin-credentials)
13. [Troubleshooting](#troubleshooting)

---

## Tech Stack

### Backend (`RestAPI/`)

| Concern        | Tool                         |
| -------------- | ---------------------------- |
| Runtime        | Bun                          |
| HTTP framework | Hono + `@hono/node-server`   |
| ORM            | Prisma                       |
| Database       | MySQL (Railway)              |
| Validation     | Zod + `@hono/zod-validator`  |
| Auth           | `jsonwebtoken` + `bcryptjs`  |
| External API   | ZenQuotes (cached)           |

### Frontend (`WebClientApplication/`)

| Concern        | Tool                          |
| -------------- | ----------------------------- |
| Build tool     | Vite                          |
| UI             | React 18 + TypeScript         |
| Styling        | Tailwind CSS                  |
| HTTP client    | Axios (with interceptor)      |
| State          | Zustand (with `persist`)      |
| Routing        | React Router v6               |

---

## Repository Layout

```
skincare-exhibitor/
├── RestAPI/
│   ├── prisma/
│   │   ├── schema.prisma         # DB schema (Product, Brand, RoutineStep, SkinType, Admin)
│   │   └── seed.ts               # Seeds steps, skin types, admin, brands, products
│   ├── src/
│   │   ├── index.ts              # App entry, registers routes under /api
│   │   ├── lib/prisma.ts         # Shared PrismaClient instance
│   │   ├── middleware/
│   │   │   ├── cors.ts           # CORS middleware (CLIENT_URL)
│   │   │   └── authGuard.ts      # JWT verification, sets adminId on context
│   │   ├── routes/               # auth, products, brands, routineSteps, skinTypes, quotes
│   │   ├── services/             # productService, brandService, authService, quoteService
│   │   └── validators/           # Zod schemas for product/brand input
│   ├── .env                      # DATABASE_URL, JWT_SECRET, CLIENT_URL, PORT
│   └── package.json
│
└── WebClientApplication/
    ├── src/
    │   ├── api/                  # Typed API functions (auth, products, brands, quotes, client)
    │   ├── assets/               # Koskaer_logo.png
    │   ├── components/           # Navbar, Footer, FilterBar, CookieBanner, ProtectedRoute
    │   ├── pages/                # LandingPage, HomePage, ProductPage, BrandPage,
    │   │                         # LoginPage, DashboardPage, ProductFormPage, BrandFormPage,
    │   │                         # AboutPage, FaqPage, TermsPage, CookiePolicyPage
    │   ├── store/authStore.ts    # Zustand store (token, username, isAuthenticated)
    │   ├── types/index.ts        # TS interfaces shared across UI
    │   ├── App.tsx               # Router + layout
    │   └── main.tsx              # Entry
    ├── .env                      # VITE_API_URL
    └── package.json
```

---

## Prerequisites

- [Bun](https://bun.sh) >= 1.0 (backend runtime, also runs Prisma scripts)
- [Node.js](https://nodejs.org) >= 18 (frontend — Vite)
- A MySQL database. The project is configured against Railway; any MySQL 8+ instance works.
- Outbound HTTPS access to `zenquotes.io` (for the landing-page quote).

---

## Environment Variables

### `RestAPI/.env`

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="some-long-random-string"
CLIENT_URL="http://localhost:5173"
PORT=3000
```

> **Railway note:** If you use Railway, prefer the **public proxy URL** (`MYSQL_PUBLIC_URL`, e.g. `yamanote.proxy.rlwy.net:46872`) for local development. The internal URL (`mysql.railway.internal`) is only reachable from inside Railway's network and will fail locally with `P1001: Can't reach database server`. In Railway's runtime, switch back to the internal URL for lower latency and no proxy bandwidth costs.

> **`JWT_SECRET`** must be set. The server will throw `JWT_SECRET not set` on any login or protected-route request if it is missing. Use a long, random string (e.g. `openssl rand -hex 64`).

### `WebClientApplication/.env`

```env
VITE_API_URL=http://localhost:3000/api
```

---

## Database Setup

From inside `RestAPI/`:

```bash
# Install dependencies
bun install

# Push the Prisma schema to your database (creates tables)
bun run db:push

# Seed routine steps, skin types, admin, brands, and products
bun run db:seed
```

If you ever need to inspect the database visually:

```bash
bun run db:studio
```

---

## Running the Backend

From `RestAPI/`:

```bash
bun run dev      # Watch mode (auto-reload on file change)
# or
bun run start    # One-shot start
```

The server boots on `http://localhost:3000` and registers all routes under the `/api` prefix.

---

## Running the Frontend

From `WebClientApplication/`:

```bash
npm install      # (or bun install)
npm run dev
```

Vite serves the app at `http://localhost:5173`.

---

## Authentication: JWT + bcrypt

Authentication uses a classic two-part scheme:

1. **Password hashing** with `bcryptjs` (cost factor **12**)
2. **Stateless sessions** with JSON Web Tokens (`jsonwebtoken`)

### How passwords are stored

The admin password is **never** stored in plaintext. On seed (and on any future admin creation), the password is hashed:

```ts
// RestAPI/prisma/seed.ts
const passwordHash = await bcrypt.hash("admin123", 12);
await prisma.admin.upsert({
  where: { username: "admin" },
  update: {},
  create: { username: "admin", passwordHash },
});
```

bcrypt with cost factor **12** means `2^12` key-stretching iterations per hash. This makes brute-force attacks computationally expensive even if the password hash leaks. Each hash also embeds a unique salt, so identical passwords produce different hashes.

### How login works

`POST /api/auth/login` with `{ username, password }`:

```ts
// RestAPI/src/services/authService.ts
const admin = await prisma.admin.findUnique({ where: { username } });
if (!admin) return null;

const valid = await bcrypt.compare(password, admin.passwordHash);
if (!valid) return null;

const token = jwt.sign(
  { adminId: admin.id, username: admin.username },
  process.env.JWT_SECRET!,
  { expiresIn: "7d" }
);

return { token, username: admin.username };
```

Key points:

- `bcrypt.compare` is **constant-time** with respect to the hash structure — it does not leak information about the password through timing.
- The JWT payload contains only `adminId` and `username`. **No password, no hash, no PII.**
- The token expires in **7 days** (`expiresIn: "7d"`). After expiry the user must re-authenticate.
- The token is signed (HS256 default) with `JWT_SECRET`. Without the secret you cannot mint or verify tokens.

### How protected routes verify the token

Every admin-only route (create/update/delete products and brands) is wrapped in `authGuard`:

```ts
// RestAPI/src/middleware/authGuard.ts
const authHeader = c.req.header("Authorization");
if (!authHeader || !authHeader.startsWith("Bearer ")) {
  return c.json({ error: "Unauthorized" }, 401);
}

const token = authHeader.slice(7);
const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
  adminId: number;
  username: string;
};
c.set("adminId", payload.adminId);
c.set("username", payload.username);
await next();
```

Flow per protected request:

1. Reads the `Authorization: Bearer <token>` header.
2. Rejects with **401** if header is missing or malformed.
3. Calls `jwt.verify` — this checks the signature **and** the expiry. Tampered tokens, expired tokens, or tokens signed with a different secret all fail.
4. On success, attaches `adminId` and `username` to the Hono context, then calls `next()`.

### How the frontend attaches the token

The token is stored in Zustand with the `persist` middleware (key: `auth-storage` in `localStorage`). An Axios request interceptor reads it on every outgoing request:

```ts
// WebClientApplication/src/api/client.ts (pattern)
client.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

The `<ProtectedRoute>` component redirects to `/login` if `isAuthenticated` is false, so the admin dashboard is gated client-side as well as server-side.

### Security notes & limitations

- `JWT_SECRET` should be **long and random** in production. Rotate it if leaked (this invalidates all existing tokens).
- Tokens live in `localStorage`. This is convenient but exposes them to XSS. Keep frontend dependencies trustworthy and avoid `dangerouslySetInnerHTML` with untrusted data.
- There is **no token blacklist / revocation**. A leaked unexpired token is valid until its 7-day expiry. For high-stakes scenarios, switch to short-lived access tokens + refresh tokens, or move to a session-cookie scheme with server-side revocation.
- CORS is locked to `CLIENT_URL` via the `cors` middleware — set this correctly in production.
- The seeded admin password is the well-known `admin123`. **Change it before deploying.**

---

## API Reference

All routes are prefixed with `/api`. Mutating routes on `products` and `brands` require `Authorization: Bearer <token>`.

### Auth

| Method | Path                  | Auth | Body                            | Description                |
| ------ | --------------------- | ---- | ------------------------------- | -------------------------- |
| POST   | `/api/auth/login`     | —    | `{ username, password }`        | Returns `{ token, username }` |
| GET    | `/api/auth/me`        | ✅   | —                               | Returns the current admin  |

### Products

| Method | Path                                 | Auth | Description                              |
| ------ | ------------------------------------ | ---- | ---------------------------------------- |
| GET    | `/api/products`                      | —    | List (supports filters & sort via query) |
| GET    | `/api/products/:id`                  | —    | Get product by id                        |
| GET    | `/api/products/barcode/:code`        | —    | Look up by barcode                       |
| POST   | `/api/products`                      | ✅   | Create product                           |
| PUT    | `/api/products/:id`                  | ✅   | Update product                           |
| DELETE | `/api/products/:id`                  | ✅   | Delete product                           |

### Brands

| Method | Path                | Auth | Description              |
| ------ | ------------------- | ---- | ------------------------ |
| GET    | `/api/brands`       | —    | List all brands          |
| GET    | `/api/brands/:id`   | —    | Brand + its products     |
| POST   | `/api/brands`       | ✅   | Create brand             |
| PUT    | `/api/brands/:id`   | ✅   | Update brand             |
| DELETE | `/api/brands/:id`   | ✅   | Delete brand             |

### Lookups

| Method | Path                  | Description                |
| ------ | --------------------- | -------------------------- |
| GET    | `/api/routine-steps`  | List the 9 routine steps   |
| GET    | `/api/skin-types`     | List the 5 skin types      |

### Quotes (external)

| Method | Path                  | Auth | Description                                              |
| ------ | --------------------- | ---- | -------------------------------------------------------- |
| GET    | `/api/quotes/life`    | —    | Random life-themed quote from ZenQuotes. JSON shape:     |

```json
{ "quote": "...", "author": "...", "keyword": "life" }
```

Implementation notes:

- Source: `https://zenquotes.io/api/quotes` (free tier, ~50 quotes per fetch).
- The backend filters the pool for entries containing `"life"`; if none match, it falls back to the whole pool.
- Results are cached in-memory for **10 minutes** to stay well under ZenQuotes' free-tier rate limit (5 requests / 30s per IP).
- Upstream call has a **5s timeout** via `AbortController`. On failure the endpoint responds **502** and the landing page hides the quote block.

All payloads are validated with Zod. Invalid input yields **400** with a JSON error describing the failed field.

---

## Frontend Architecture

### Routing (`src/App.tsx`)

| Path                       | Page                | Auth |
| -------------------------- | ------------------- | ---- |
| `/`                        | LandingPage         | —    |
| `/products`                | HomePage (catalogue)| —    |
| `/products/:id`            | ProductPage         | —    |
| `/brands/:id`              | BrandPage           | —    |
| `/about`                   | AboutPage           | —    |
| `/faq`                     | FaqPage             | —    |
| `/terms`                   | TermsPage           | —    |
| `/cookie-policy`           | CookiePolicyPage    | —    |
| `/login`                   | LoginPage           | —    |
| `/admin`                   | DashboardPage       | ✅   |
| `/admin/products/new`      | ProductFormPage     | ✅   |
| `/admin/products/:id/edit` | ProductFormPage     | ✅   |
| `/admin/brands/new`        | BrandFormPage       | ✅   |
| `/admin/brands/:id/edit`   | BrandFormPage       | ✅   |

### State

`useAuthStore` (Zustand + `persist`) holds `{ token, username, isAuthenticated }` in `localStorage` under the key `auth-storage`. Exposes `login(token, username)` and `logout()`.

### Cookie consent

`CookieBanner.tsx` checks `localStorage["cookie-consent"]` on mount. If unset, it renders a fixed bottom banner offering Accept / Decline. The choice is persisted as `"accepted"` or `"declined"`.

---

## Seeded Data

`bun run db:seed` populates:

- **9 routine steps** (Oil-based cleanser → Sun protection)
- **5 skin types** (Oily, Dry, Combination, Sensitive, Normal)
- **1 admin** (username `admin`, password `admin123`)
- **4 brands** (COSRX, CeraVe, Paula's Choice, SkinCeuticals)
- **6 products** wired to their routine steps and skin types

The seed is idempotent — it uses `upsert` for steps/types/admin/brands, and a name-based existence check for products, so re-running it does not duplicate data.

---

## Default Admin Credentials

```
username: admin
password: admin123
```

**Change these before any non-local deployment.** The password is hashed with bcrypt at cost 12, but the value itself is documented here and in the seed file.

---

## Troubleshooting

**`P1001: Can't reach database server`**
You're probably using a Railway internal URL (`mysql.railway.internal`) outside of Railway. Switch `DATABASE_URL` in `RestAPI/.env` to the public proxy URL (`MYSQL_PUBLIC_URL`) from the Railway dashboard, or run via the Railway CLI tunnel.

**`JWT_SECRET not set`**
`RestAPI/.env` is missing `JWT_SECRET`. Set it to a long random string and restart the server.

**`401 Unauthorized` on admin actions**
The frontend is not attaching a token (check `localStorage["auth-storage"]`), or the token has expired (7-day lifetime). Log in again.

**CORS error from the browser**
`CLIENT_URL` in `RestAPI/.env` does not match the origin serving the frontend. Update it to match (e.g. `http://localhost:5173`) and restart the backend.

**Frontend cannot reach the API**
Check `VITE_API_URL` in `WebClientApplication/.env` — it should include the `/api` suffix and match the running backend's port.

**Landing page shows no quote**
The hero quote is hidden silently when `/api/quotes/life` fails. Hit the endpoint directly to diagnose — a **502** means ZenQuotes is unreachable (network block, rate limit, or upstream outage). The cache TTL is 10 minutes, so transient failures resolve themselves on the next fetch.
