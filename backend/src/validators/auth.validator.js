import { requireEmail, requireString } from '../utils/validation.js';

const BCRYPT_MAX_BYTES = 72;

/**
 * Validates registration input and returns normalized fields or throws AppError(400).
 */
export const validateRegistrationInput = (body) => {
  const { name, email, password } = body ?? {};

  return {
    name: requireString(name, 'Name', {
      trim: true,
      minLength: 2,
      maxLength: 50,
    }),
    email: requireEmail(email, 'Email'),
    password: requireString(password, 'Password', {
      trim: false,
      minLength: 8,
      maxBytes: BCRYPT_MAX_BYTES,
    }),
  };
};

/**
 * Validates login input and returns normalized email and password or throws AppError(400).
 */
export const validateLoginInput = (body) => {
  const { email, password } = body ?? {};

  return {
    email: requireEmail(email, 'Email'),
    password: requireString(password, 'Password', {
      trim: false,
    }),
  };
};
