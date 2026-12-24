# ☀️ Sun Next — Full-Stack Starter Template

A reusable full-stack starter template built with **React.js, Vite, Node.js, Express.js, and MongoDB**.

Sun Next provides a clean foundation for building modern web applications with reusable components, authentication, protected routes, and database integration.

## ✨ Features

- React-based frontend with reusable components.
- Client-side routing using React Router DOM.
- Responsive UI with CSS3.
- Reusable Header, Footer, Button, Input, Dialog, and Dynamic Table.
- User registration and login.
- JWT authentication with HttpOnly cookies.
- Protected and guest routes.
- CSRF protection and input validation.
- MongoDB integration using Mongoose.
- Centralized API responses and error handling.
- Backend health-check endpoints.

## 🛠️ Technology Stack

| Frontend | Backend | Database & Security |
|---|---|---|
| React.js 19 | Node.js | MongoDB |
| Vite 6 | Express.js 5 | Mongoose |
| React Router DOM 7 | REST API | bcryptjs |
| JavaScript ES6+ | Fetch API | JWT |
| CSS3 | | HttpOnly Cookies |

## 📁 Project Structure

```text
sun-next/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── config/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       └── styles/
│
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── tests/
│       ├── utils/
│       └── validators/
│
├── docs/
├── .gitignore
└── README.md
```

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/sun-next.git
cd sun-next
```

**2. Configure environment variables**

```bash
cd backend
```

Copy `.env.example` to `.env` and configure your MongoDB connection and JWT secret.

**3. Install dependencies**

```bash
cd backend
npm install

cd ../frontend
npm install
```

**4. Start the application**

Backend:

```bash
node backend/src/server.js
```

Frontend (new terminal):

```bash
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:8000`

## 🔐 Security

- Password hashing with bcryptjs.
- JWT-based authentication.
- HttpOnly authentication cookies.
- CSRF Origin/Referer checks.
- Protected API routes.
- Input validation.
- Environment-based secrets.

**Never commit your `.env` file or publish private credentials.**

## 🧪 Testing

Backend tests:

```bash
cd backend
npm test
```

Frontend production build:

```bash
cd frontend
npm run build
```

## 📚 Documentation

See [docs/README.md](docs/README.md) for detailed project architecture and implementation.

## 👨‍💻 Author

**Jainikkumar Panchal**

GitHub: [@jainikpanchal](https://github.com/jainikpanchal)

---

**Sun Next — Build faster. Reuse more.**