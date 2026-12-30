# Sun Next — React & Express Architecture Guide

This document explains how the **Sun Next** React full-stack starter template is structured and how to extend it for new applications.

---

## 1. Frontend Architecture (`web/`)

- **Application (`web/public-website/`):**
  - `index.html`, `src/main.jsx`, and `src/App.jsx` boot React, load shared styles, and wrap `AppRoutes` in `BrowserRouter`, `AuthProvider`, and `AppLayout`.
  - `src/routes/AppRoutes.jsx` maps `/`, `/login`, `/register`, `/dashboard`, and `*` (Not Found).
  - `src/pages/` contains `HomePage.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `DashboardPage.jsx`, and `NotFoundPage.jsx`.
- **Shared UI (`web/shared-ui/`):**
  - `components/`: `Header.jsx`, `Footer.jsx`, `Button.jsx`, `Input.jsx`, `Table.jsx`, `Dialog.jsx`.
  - `layouts/`: `AppLayout.jsx`.
  - `services/`: `api.service.js`, `auth.service.js`, `jwt.service.js`.
  - `guards/`: `LoginGuard.jsx` (`LoginGuard`/`ProtectedRoute` and `GuestGuard`/`GuestRoute`).
  - `context/` & `hooks/`: `AuthContext.jsx` and `useAuth.js`.
  - `config/` & `styles/`: `app.config.js`, `global.css`, `components.css`.

---

## 2. Backend Architecture (`backend/`)

- **`config/`:** Loads `backend/.env` (`app.config.js`) and manages Mongoose (`database.js`). `frontendDistDir` points to `web/public-website/dist`.
- **`routes/` & `controllers/`:** `/api/health`, `/api/health/db`, `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, and `/api/auth/me`.
- **`middleware/`:** `csrfOriginCheck` (validates `Origin`/`Referer` on state-changing `/api` requests), `authenticateUser` (verifies `sun_next_token` HttpOnly cookie or Bearer token), `validateBody`/`validateParams`/`validateQuery`, and `globalErrorHandler`.
- **`services/` & `models/`:** `auth.service.js` (`bcryptjs` hashing & JWT signing) and `user.model.js` (`User` schema with `select: false` on `password`).
- **`server.js`:** Mounts `/api/*` routes first, then serves `web/public-website/dist` static files, then falls back GET HTML navigation requests to `web/public-website/dist/index.html`.

---

## 3. Vite Dev Proxy & CSRF Compatibility

In `web/public-website/vite.config.js`, `/api` is proxied to `http://localhost:8000` with `changeOrigin: false` and `server.fs.allow: ['..']` to allow importing from `web/shared-ui/`. This preserves browser `Host` and `Origin` headers so `csrfOriginCheck` and `HttpOnly` `SameSite=Lax` cookies work in both Vite dev mode (`http://localhost:5173`) and Express production serving (`http://localhost:8000`).
