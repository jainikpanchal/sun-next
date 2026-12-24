import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { validateParams } from '../middleware/validate.middleware.js';
import { requireObjectId } from '../utils/validation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKEND_DIR = path.resolve(__dirname, '..', '..');
const SERVER_PATH = path.join(BACKEND_DIR, 'src', 'server.js');
const TEST_PORT = 8145;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

const testEmail = `starter.test.${Date.now()}@example.com`;
const testPassword = 'ExamplePassword123';
let serverProcess = null;
let sessionCookie = '';

const waitForServer = async (timeoutMs = 12000) => {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/api/health/db`);
      if (res.status === 200) {
        return;
      }
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Server did not become ready with MongoDB connected.');
};

before(async () => {
  serverProcess = spawn(process.execPath, [SERVER_PATH], {
    cwd: BACKEND_DIR,
    env: { ...process.env, PORT: String(TEST_PORT), NODE_ENV: 'development' },
    stdio: 'pipe',
  });
  await waitForServer();
});

after(async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/sun_next');
    await mongoose.connection.db.collection('users').deleteOne({ email: testEmail });
  } finally {
    await mongoose.disconnect().catch(() => {});
    serverProcess?.kill('SIGTERM');
  }
});

test('GET /api/health and /api/health/db report healthy status', async () => {
  const health = await fetch(`${BASE_URL}/api/health`);
  assert.equal(health.status, 200);
  const healthJson = await health.json();
  assert.equal(healthJson.success, true);

  const db = await fetch(`${BASE_URL}/api/health/db`);
  assert.equal(db.status, 200);
  const dbJson = await db.json();
  assert.equal(dbJson.database, 'connected');
});

test('POST /api/auth/register validates required and invalid fields with HTTP 400', async () => {
  const invalidCases = [
    [{ email: testEmail, password: testPassword }, 'Name is required'],
    [{ name: 'A', email: testEmail, password: testPassword }, 'Name must be at least 2 characters'],
    [{ name: 'Asha Patel', email: 'not-an-email', password: testPassword }, 'Please provide a valid email address'],
    [{ name: 'Asha Patel', email: testEmail, password: 'short' }, 'Password must be at least 8 characters'],
    [{ name: 'Asha Patel', email: testEmail, password: 'A'.repeat(73) }, 'Password cannot exceed 72 UTF-8 bytes'],
  ];

  for (const [payload, expectedMessage] of invalidCases) {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(body.message, expectedMessage);
  }
});

test('POST /api/auth/register creates user without exposing password', async () => {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Asha Patel', email: testEmail, password: testPassword }),
  });

  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal(body.user.email, testEmail);
  assert.equal('password' in body.user, false);
});

test('POST /api/auth/login sets HttpOnly cookie and omits JWT from JSON', async () => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: testEmail, password: testPassword }),
  });

  assert.equal(res.status, 200);
  const setCookie = res.headers.get('set-cookie') || '';
  assert.match(setCookie, /sun_next_token=/);
  assert.match(setCookie, /HttpOnly/i);
  sessionCookie = setCookie.split(';')[0];

  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal('token' in body, false);
  assert.equal(body.user.email, testEmail);
});

test('GET /api/auth/me authenticates via HttpOnly cookie', async () => {
  const unauth = await fetch(`${BASE_URL}/api/auth/me`);
  assert.equal(unauth.status, 401);

  const authed = await fetch(`${BASE_URL}/api/auth/me`, {
    headers: { Cookie: sessionCookie },
  });
  assert.equal(authed.status, 200);
  const body = await authed.json();
  assert.equal(body.user.email, testEmail);
});

test('POST /api/auth/logout clears cookie and rejects cross-origin CSRF', async () => {
  const csrf = await fetch(`${BASE_URL}/api/auth/logout`, {
    method: 'POST',
    headers: { Origin: 'https://evil.example', Cookie: sessionCookie },
  });
  assert.equal(csrf.status, 403);

  const logout = await fetch(`${BASE_URL}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: sessionCookie },
  });
  assert.equal(logout.status, 200);
  const clearedCookie = logout.headers.get('set-cookie') || '';
  assert.match(clearedCookie, /sun_next_token=;/);
});

test('Unknown /api routes and centralized error handling return consistent JSON', async () => {
  const api404 = await fetch(`${BASE_URL}/api/unknown`);
  assert.equal(api404.status, 404);
  assert.match(api404.headers.get('content-type') || '', /application\/json/);
  const api404Json = await api404.json();
  assert.equal(api404Json.success, false);

  // Duplicate email -> 409
  const dupRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Duplicate', email: testEmail, password: testPassword }),
  });
  assert.equal(dupRes.status, 409);
  const dupJson = await dupRes.json();
  assert.equal(dupJson.success, false);
  assert.equal(dupJson.message, 'Email is already registered');

  // Malformed JSON -> 400
  const badJsonRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{broken-json',
  });
  assert.equal(badJsonRes.status, 400);
  const badJson = await badJsonRes.json();
  assert.equal(badJson.success, false);
  assert.equal(badJson.message, 'Invalid JSON payload');

  const missingCss = await fetch(`${BASE_URL}/css/missing.css`);
  assert.equal(missingCss.status, 404);

  const dashboardHtml = await fetch(`${BASE_URL}/dashboard`, {
    headers: { Accept: 'text/html' },
  });
  assert.equal(dashboardHtml.status, 200);
  assert.match(dashboardHtml.headers.get('content-type') || '', /text\/html/);
});

test('Reusable validateParams + requireObjectId rejects invalid route params with HTTP 400', () => {
  const middleware = validateParams((params) => ({ id: requireObjectId(params.id, 'User ID') }));
  let forwardedError = null;
  middleware({ params: { id: 'not-an-object-id' } }, {}, (err) => {
    forwardedError = err;
  });
  assert.equal(forwardedError?.statusCode, 400);
  assert.equal(forwardedError?.message, 'Invalid User ID');

  let validError = null;
  const req = { params: { id: '65f1a2b3c4d5e6f7a8b9c0d1' } };
  middleware(req, {}, (err) => {
    validError = err || null;
  });
  assert.equal(validError, null);
  assert.equal(req.validated.params.id, '65f1a2b3c4d5e6f7a8b9c0d1');
});
