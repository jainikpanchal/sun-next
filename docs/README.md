# Sun Next — React & Express Architecture Guide

This document explains how the **Sun Next** React full-stack starter template is structured and how to extend it for new applications.

---

## 1. Frontend Architecture (`frontend/`)

- **Entry & Root (`frontend/src/main.jsx`, `App.jsx`):** Loads `global.css` and `components.css`, wraps the app in `BrowserRouter` and `AuthProvider`, and renders `AppLayout` + `AppRoutes`.
- **Configuration (`frontend/src/config/app.config.js`):** Centralizes `appName`, `apiBaseUrl` (`/api`), `ROUTES`, `DEFAULT_REDIRECTS`, and environment detection.
- **Styles (`frontend/src/styles/global.css`, `components.css`):** CSS3 `:root` design tokens (`--color-primary`, `--color-bg`, `--color-surface`, `--color-text`, `--space-*`, `--radius-*`) and responsive layout/component styles.
- **Authentication State (`frontend/src/context/AuthContext.jsx`, `hooks/useAuth.js`):**
  - Stores only safe user fields (`{ id, name, email }`) in React state—never `localStorage` or `sessionStorage`.
  - Restores login state on browser refresh by calling `GET /api/auth/me` with `credentials: 'same-origin'`.
- **Routing & Guards (`frontend/src/routes/`):**
  - `AppRoutes.jsx` defines `/`, `/login`, `/register`, `/dashboard`, and `*` (Not Found).
  - `ProtectedRoute.jsx` waits for `initialized` and redirects unauthenticated users to `/login`.
  - `GuestRoute.jsx` redirects authenticated users away from `/login` and `/register` to `/dashboard`.
- **Services (`frontend/src/services/api.service.js`, `auth.service.js`):** Wraps `fetch` with `credentials: 'same-origin'` and structured error handling.
- **Reusable Components (`frontend/src/components/` & `layouts/`):**
  - `AppLayout`, `Header`, `Footer`, `Button`, `Input` (with `validateInputValue`), `Table`, `Dialog`.

---

## 2. Backend Architecture (`backend/`)

The Express 5 backend remains unchanged in API behavior and security:

- **`config/`:** Loads `backend/.env` (`app.config.js`) and manages Mongoose (`database.js`). `frontendDistDir` points to `frontend/dist`.
- **`routes/` & `controllers/`:** `/api/health`, `/api/health/db`, `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, and `/api/auth/me`.
- **`middleware/`:** `csrfOriginCheck` (validates `Origin`/`Referer` on state-changing `/api` requests), `authenticateUser` (verifies `sun_next_token` HttpOnly cookie or Bearer token), `validateBody`/`validateParams`/`validateQuery`, and `globalErrorHandler`.
- **`services/` & `models/`:** `auth.service.js` (`bcryptjs` hashing & JWT signing) and `user.model.js` (`User` schema with `select: false` on `password`).
- **`server.js`:** Mounts `/api/*` routes first, then serves `frontend/dist` static files, then falls back GET HTML navigation requests to `frontend/dist/index.html`.

---

## 3. Vite Dev Proxy & CSRF Compatibility

In `frontend/vite.config.js`, `/api` is proxied to `http://localhost:8000` with `changeOrigin: false`. This preserves the browser's `Host` and `Origin` headers so `csrfOriginCheck` and `HttpOnly` `SameSite=Lax` cookies work in both Vite dev mode (`http://localhost:5173`) and Express production serving (`http://localhost:8000`).
