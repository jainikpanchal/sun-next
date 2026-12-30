import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve absolute paths from this file so the server works from any cwd.
const BACKEND_DIR = path.resolve(__dirname, '..', '..');
const PROJECT_ROOT = path.resolve(BACKEND_DIR, '..');
const ENV_FILE_PATH = path.join(BACKEND_DIR, '.env');
const FRONTEND_DIST_DIR = path.join(PROJECT_ROOT, 'web', 'public-website', 'dist');

// Load backend/.env using Node.js native env loader without overriding existing env vars.
if (fs.existsSync(ENV_FILE_PATH) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(ENV_FILE_PATH);
}

export const appConfig = {
  port: Number(process.env.PORT) || 8000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  jwtSecret: (process.env.JWT_SECRET || '').trim(),
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN || '1h').trim(),
  paths: {
    backendDir: BACKEND_DIR,
    envFile: ENV_FILE_PATH,
    projectRoot: PROJECT_ROOT,
    frontendDistDir: FRONTEND_DIST_DIR,
    indexHtml: path.join(FRONTEND_DIST_DIR, 'index.html'),
  },
};
