import { Router } from 'express';
import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
} from '../controllers/auth.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
import { validateBody } from '../middleware/validate.middleware.js';
import {
  validateRegistrationInput,
  validateLoginInput,
} from '../validators/auth.validator.js';

const router = Router();

// POST /api/auth/register
router.post('/register', validateBody(validateRegistrationInput), registerUser);

// POST /api/auth/login
router.post('/login', validateBody(validateLoginInput), loginUser);

// POST /api/auth/logout
router.post('/logout', logoutUser);

// GET /api/auth/me (protected)
router.get('/me', authenticateUser, getCurrentUser);

export default router;
