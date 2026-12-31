# Sun Next — Solar & Energy Services Web Application

**Sun Next** is a full-stack web application built with **React.js**, **Vite**, **React Router DOM**, **Express.js 5**, and **MongoDB (Mongoose)**. It includes public Services & Rebates pages, an online Check Eligibility enquiry form, and cookie-based JWT authentication.

For deeper architecture details, see [docs/README.md](docs/README.md).

---

## Features

- **Homepage & Services Overview (`/`):** Clean welcome section introducing Sun Next with a **Services Overview** grid linking to all five service pages (Solar Panels, Solar Batteries, Smart Air-Conditioning, Hot Water, and LED).
- **Public Services & Rebates Pages:**
  - `/services/solar-panels` — Solar Panels
  - `/services/solar-batteries` — Solar Batteries
  - `/services/air-conditioning` — Smart Air-Conditioning
  - `/services/hot-water` — Hot Water
  - `/services/led` — LED
  - `/rebates` — Rebate & Eligibility
  - All pages load published content from `GET /api/public/pages?slug=<slug>` and handle loading, empty-content, and API error states cleanly.
- **Check Eligibility Enquiry Form (`/check-eligibility`):** React controlled form (`Full Name`, `Email Address`, `Phone Number`, `Postcode`, `Service Interested In`, `Property Type`, and optional `Additional Information`) with inline validation, duplicate-submission prevention, and neutral submission feedback. Submits to `POST /api/public/enquiries` and saves enquiries in MongoDB with server-enforced `status: "new"`.
- **Responsive Navigation:** Header includes always-visible `Home`, `Services` dropdown, `Rebates`, and `Check Eligibility` links for both logged-out and logged-in visitors, plus auth-conditional `Login`/`Register` or `Dashboard`/greeting/`Logout`.
- **React 19 + Vite Frontend (`web/public-website/` & `web/shared-ui/`):** Reusable JSX components (`Header`, `Footer`, `Button`, `Input`, `Table`, `Dialog`, `AppLayout`) styled with CSS3 design tokens.
- **Express 5 + SPA Fallback:** Serves the Vite production build (`web/public-website/dist`) and falls back HTML navigation requests to `index.html`, while returning JSON `404` for unknown `/api` routes.
- **MongoDB + Mongoose Integration:** Models for `User`, `Page`, and `Enquiry`, with safe startup/shutdown, DB readiness checks (`503` when disconnected), and `/api/health/db`.
- **Cookie-Based JWT Authentication & Security:** Registration (`bcryptjs`), login (`jsonwebtoken` in `HttpOnly`, `SameSite=Lax` cookie), `/api/auth/me`, logout, Origin/Referer CSRF protection on all state-changing `/api/*` requests, reusable validation middleware, and centralized error handling.

---

## Technology Stack

- **Frontend:** React.js (`^19.0.0`), React Router DOM (`^7.1.0`), Vite (`^6.0.0`), JavaScript ES6+, CSS3, Fetch API
- **Backend:** Node.js, Express.js (`^5.3.0`)
- **Database:** MongoDB, Mongoose (`^9.13.6`)
- **Authentication & Security:** `bcryptjs` (`^3.0.3`), `jsonwebtoken` (`^9.0.3`), `HttpOnly` cookies, CSRF origin check

---

## API Endpoints

### Health
- `GET /api/health` — API status check
- `GET /api/health/db` — MongoDB connection status

### Public
- `GET /api/public/pages` — List published public pages (supports optional `?slug=<slug>`)
- `POST /api/public/enquiries` — Validate and store a new enquiry in MongoDB (server forces `status: "new"`, protected by CSRF origin check)

### Authentication
- `POST /api/auth/register` — Register a new account (`bcryptjs` password hash)
- `POST /api/auth/login` — Authenticate and set `HttpOnly` JWT cookie (`sun_next_token`)
- `POST /api/auth/logout` — Clear the authentication cookie
- `GET /api/auth/me` — Return the authenticated user (protected)

---

## Frontend Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | `HomePage` (Welcome + Services Overview) | Public |
| `/services/solar-panels` | `SolarPanelsPage` | Public |
| `/services/solar-batteries` | `SolarBatteriesPage` | Public |
| `/services/air-conditioning` | `SmartAirConditioningPage` | Public |
| `/services/hot-water` | `HotWaterPage` | Public |
| `/services/led` | `LedPage` | Public |
| `/rebates` | `RebateEligibilityPage` | Public |
| `/check-eligibility` | `CheckEligibilityPage` | Public |
| `/login` | `LoginPage` | Guest only |
| `/register` | `RegisterPage` | Guest only |
| `/dashboard` | `DashboardPage` (Account Information) | Protected |
| `*` | `NotFoundPage` | Public |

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
│   │       │   ├── CheckEligibilityPage.jsx
│   │       │   ├── DashboardPage.jsx
│   │       │   ├── HomePage.jsx
│   │       │   ├── HotWaterPage.jsx
│   │       │   ├── LedPage.jsx
│   │       │   ├── LoginPage.jsx
│   │       │   ├── NotFoundPage.jsx
│   │       │   ├── RebateEligibilityPage.jsx
│   │       │   ├── RegisterPage.jsx
│   │       │   ├── SmartAirConditioningPage.jsx
│   │       │   ├── SolarBatteriesPage.jsx
│   │       │   └── SolarPanelsPage.jsx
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
│       │   ├── jwt.service.js
│       │   └── public.service.js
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
        │   ├── health.controller.js
        │   └── public.controller.js
        ├── middleware/
        │   ├── auth.middleware.js
        │   ├── csrf.middleware.js
        │   ├── error.middleware.js
        │   └── validate.middleware.js
        ├── models/
        │   ├── enquiry.model.js
        │   ├── page.model.js
        │   └── user.model.js
        ├── routes/
        │   ├── auth.routes.js
        │   ├── health.routes.js
        │   └── public.routes.js
        ├── services/
        │   ├── auth.service.js
        │   └── public.service.js
        ├── tests/
        │   └── app.test.js
        ├── utils/
        │   ├── apiResponse.js
        │   ├── cookies.js
        │   ├── jwt.js
        │   └── validation.js
        ├── validators/
        │   ├── auth.validator.js
        │   └── public.validator.js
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

*(Or from the project root: `node --test backend/src/tests/app.test.js`.)*
