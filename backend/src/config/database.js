import mongoose from 'mongoose';
import { appConfig } from './app.config.js';

const CONNECTION_TIMEOUT_MS = 5000;
const PLACEHOLDER_PATTERN = /<username>|<password>|<cluster>/i;

let listenersRegistered = false;
let connectionPromise = null;

/**
 * Redacts MongoDB connection strings and credentials from log messages.
 */
const sanitizeMessage = (message) => {
  if (!message) {
    return 'Unknown database error';
  }
  return String(message)
    .replace(/mongodb(?:\+srv)?:\/\/[^\s'"]+/gi, '[REDACTED_MONGODB_URI]')
    .trim();
};

/**
 * Registers Mongoose lifecycle listeners only once to prevent duplicate logs.
 */
const registerListeners = () => {
  if (listenersRegistered) {
    return;
  }
  listenersRegistered = true;

  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected successfully.');
  });

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', sanitizeMessage(err?.message));
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
  });
};

/**
 * Returns true when Mongoose currently has an active connection.
 */
export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

/**
 * Returns the public database health state ("connected" | "disconnected").
 */
export const getDatabaseStatus = () => (isDatabaseConnected() ? 'connected' : 'disconnected');

/**
 * Connects to MongoDB via Mongoose while reusing existing connections and
 * handling missing, placeholder, invalid, or unreachable URIs safely.
 */
export const connectDatabase = async (uri = appConfig.mongodbUri) => {
  registerListeners();

  // Reuse an active connection.
  if (mongoose.connection.readyState === 1) {
    return { connected: true, status: 'connected' };
  }

  // Reuse an in-flight connection attempt.
  if (connectionPromise) {
    return connectionPromise;
  }

  const trimmedUri = typeof uri === 'string' ? uri.trim() : '';

  if (!trimmedUri || PLACEHOLDER_PATTERN.test(trimmedUri)) {
    console.warn(
      'MongoDB warning: MONGODB_URI is not configured in backend/.env. Server is running without a database connection.'
    );
    return { connected: false, status: 'disconnected', reason: 'missing_uri' };
  }

  if (!trimmedUri.startsWith('mongodb://') && !trimmedUri.startsWith('mongodb+srv://')) {
    console.error(
      'MongoDB error: Invalid MONGODB_URI scheme. Expected a string starting with "mongodb://" or "mongodb+srv://".'
    );
    return { connected: false, status: 'disconnected', reason: 'invalid_uri' };
  }

  connectionPromise = (async () => {
    try {
      await mongoose.connect(trimmedUri, {
        serverSelectionTimeoutMS: CONNECTION_TIMEOUT_MS,
        connectTimeoutMS: CONNECTION_TIMEOUT_MS,
      });
      return { connected: true, status: 'connected' };
    } catch (err) {
      console.error('MongoDB connection failed:', sanitizeMessage(err?.message));
      return { connected: false, status: 'disconnected', reason: 'connection_failed' };
    } finally {
      connectionPromise = null;
    }
  })();

  return connectionPromise;
};

/**
 * Gracefully closes the active MongoDB connection if one exists.
 */
export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  try {
    await mongoose.disconnect();
  } catch (err) {
    console.error('MongoDB disconnect error:', sanitizeMessage(err?.message));
  }
};
