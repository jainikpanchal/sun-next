# Sun Next — Full-Stack Starter Template

**Sun Next** is a reusable full-stack web starter template built with **React.js**, **Vite**, **React Router DOM**, **Express.js 5**, and **MongoDB (Mongoose)**.

For deeper architecture details, see [docs/README.md](docs/README.md).

---

## Features

- **React 19 + Vite Frontend (`web/public-website/` & `web/shared-ui/`):** Modular JSX components (`Header`, `Footer`, `Button`, `Input`, `Table`, `Dialog`, `AppLayout`) styled with CSS3 design tokens.
- **Client-Side Routing:** React Router DOM (`BrowserRouter`, `Routes`) with `LoginGuard` (`ProtectedRoute`) and `GuestGuard` (`GuestRoute`) for `/`, `/login`, `/register`, `/dashboard`, and `*` (404).
- **Centralized Config & Theme:** Single frontend configuration (`web/shared-ui/config/app.config.js`) and CSS theme variables (`web/shared-ui/styles/global.css`).
- **Express 5 + SPA Fallback:** Serves the Vite production build (`web/public-website/dist`) and falls back HTML navigation requests to `index.html`, while returning JSON `404` for unknown `/api` routes.
- **MongoDB + Mongoose Integration:** Reusable database connection manager with safe startup/shutdown and `/api/health/db`.
- **Cookie-Based JWT Authentication:** Registration (`bcryptjs`), login (`jsonwebtoken` in `HttpOnly`, `SameSite=Lax` cookie), `/api/auth/me`, logout, and Origin/Referer CSRF protection.
- **Reusable Validation & Error Handling:** `validateBody` / `validateParams` / `validateQuery` middleware, shared validation helpers, and centralized JSON error responses.

---

## Technology Stack

- **Frontend:** React.js (`^19.0.0`), React Router DOM (`^7.1.0`), Vite (`^6.0.0`), JavaScript ES6+, CSS3, Fetch API
- **Backend:** Node.js, Express.js (`^5.3.0`)
- **Database:** MongoDB, Mongoose (`^9.13.6`)
- **Authentication & Security:** `bcryptjs` (`^3.0.3`), `jsonwebtoken` (`^9.0.3`), `HttpOnly` cookies, CSRF origin check

---

## Folder Structure

```text
sun-next/
├── .gitignore
├── README.md
├── docs/
│   └── README.md
├── web/
│   ├── public-website/
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   ├── vite.config.js
│   │   ├── public/
│   │   │   └── favicon.svg
│   │   └── src/
│   │       ├── App.jsx
│   │       ├── main.jsx
│   │       ├── pages/
│   │       │   ├── DashboardPage.jsx
│   │       │   ├── HomePage.jsx
│   │       │   ├── LoginPage.jsx
│   │       │   ├── NotFoundPage.jsx
│   │       │   └── RegisterPage.jsx
│   │       └── routes/
│   │           └── AppRoutes.jsx
│   └── shared-ui/
│       ├── components/
│       │   ├── Button.jsx
│       │   ├── Dialog.jsx
│       │   ├── Footer.jsx
│       │   ├── Header.jsx
│       │   ├── Input.jsx
│       │   └── Table.jsx
│       ├── config/
│       │   └── app.config.js
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── guards/
│       │   └── LoginGuard.jsx
│       ├── hooks/
│       │   └── useAuth.js
│       ├── layouts/
│       │   └── AppLayout.jsx
│       ├── services/
│       │   ├── api.service.js
│       │   ├── auth.service.js
│       │   └── jwt.service.js
│       └── styles/
│           ├── components.css
│           └── global.css
└── backend/
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── config/
        │   ├── app.config.js
        │   └── database.js
        ├── controllers/
        │   ├── auth.controller.js
        │   └── health.controller.js
        ├── middleware/
        │   ├── auth.middleware.js
        │   ├── csrf.middleware.js
        │   ├── error.middleware.js
        │   └── validate.middleware.js
        ├── models/
        │   └── user.model.js
        ├── routes/
        │   ├── auth.routes.js
        │   └── health.routes.js
        ├── services/
        │   └── auth.service.js
        ├── tests/
        │   └── app.test.js
        ├── utils/
        │   ├── apiResponse.js
        │   ├── cookies.js
        │   ├── jwt.js
        │   └── validation.js
        ├── validators/
        │   └── auth.validator.js
        └── server.js
```

---

## Prerequisites

- **Node.js** (v20.12+ or v24+ recommended)
- **npm** (included with Node.js)
- **MongoDB Server** running locally on port `27017`

---

## Installation

Install dependencies for both `backend/` and `web/public-website/`:

```bash
cd backend
npm install

cd ../web/public-website
npm install
```

*(On Windows PowerShell if `npm.ps1` script execution is restricted, use `npm.cmd`.)*

---

## Running the Application

### Production Build + Express Server (Port `8000`)

1. Build the React frontend:
   ```bash
   cd web/public-website
   npm run build
   ```
2. Start the Express server from the project root (or `cd backend && npm start`):
   ```bash
   node backend/src/server.js
   ```
3. Open **http://localhost:8000** in your browser.

### Development Mode (Vite HMR + Express API Proxy)

1. Terminal 1 — Start the Express backend on port `8000`:
   ```bash
   node backend/src/server.js
   ```
2. Terminal 2 — Start the Vite dev server on port `5173` (proxies `/api/*` to `localhost:8000`):
   ```bash
   cd web/public-website
   npm run dev
   ```
3. Open **http://localhost:5173** in your browser.

---

## Running Tests

Make sure MongoDB is running and `web/public-website/dist` is built, then run:

```bash
cd backend
npm test
```
