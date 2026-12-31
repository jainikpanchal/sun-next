import express from 'express';
import path from 'node:path';
import { appConfig } from './config/app.config.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import healthRouter from './routes/health.routes.js';
import authRouter from './routes/auth.routes.js';
import publicRouter from './routes/public.routes.js';
import { csrfOriginCheck } from './middleware/csrf.middleware.js';
import {
  apiNotFoundHandler,
  notFoundHandler,
  globalErrorHandler,
} from './middleware/error.middleware.js';

const app = express();
const { port, paths } = appConfig;

// Parse incoming JSON request bodies for API endpoints.
app.use(express.json());

// ---------------------------------------------------------------------------
// 1. API routes (mounted before static files and SPA fallback)
// ---------------------------------------------------------------------------
app.use('/api', csrfOriginCheck);
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/public', publicRouter);

// Any unmatched /api request returns a consistent JSON 404 (never index.html).
app.use('/api', apiNotFoundHandler);

// ---------------------------------------------------------------------------
// 2. Static file serving (React + Vite production build)
// ---------------------------------------------------------------------------
app.use(express.static(paths.frontendDistDir));

// Prevent harmless 404 logs if a browser requests /favicon.ico directly.
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// ---------------------------------------------------------------------------
// 3. SPA Fallback (Express 4 & 5 compatible)
// ---------------------------------------------------------------------------
// Only handles GET HTML navigation requests that did not match /api or a
// static file path with a file extension (e.g., .css, .js, .png, .svg, .ico).
app.use((req, res, next) => {
  if (req.method !== 'GET') {
    return next();
  }

  if (path.extname(req.path)) {
    return next();
  }

  if (!req.accepts('html')) {
    return next();
  }

  res.sendFile(paths.indexHtml, (err) => {
    if (err) {
      next(err);
    }
  });
});

// ---------------------------------------------------------------------------
// 4. Not-found & global error-handling middleware
// ---------------------------------------------------------------------------
app.use(notFoundHandler);
app.use(globalErrorHandler);

/**
 * Starts the HTTP server and attempts to connect to MongoDB if configured.
 */
const startServer = async () => {
  await connectDatabase();

  const server = app.listen(port, () => {
    console.log(`Sun Next server running at http://localhost:${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the other process or set a different PORT.`);
    } else {
      console.error('Failed to start server:', error);
    }
    process.exit(1);
  });

  let shuttingDown = false;
  const shutdown = async (signal) => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;
    console.log(`${signal} received. Shutting down Sun Next server...`);

    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

startServer();
