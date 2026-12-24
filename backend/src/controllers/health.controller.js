import { isDatabaseConnected } from '../config/database.js';
import { sendSuccess } from '../utils/apiResponse.js';

/**
 * Handles GET /api/health to verify that the API is up and responding.
 */
export const getHealth = (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'Sun Next API is running',
  });
};

/**
 * Handles GET /api/health/db to report the actual MongoDB connection state.
 */
export const getDatabaseHealth = (req, res) => {
  const connected = isDatabaseConnected();

  return res.status(connected ? 200 : 503).json({
    success: connected,
    database: connected ? 'connected' : 'disconnected',
  });
};
