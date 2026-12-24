import bcrypt from 'bcryptjs';
import { isDatabaseConnected } from '../config/database.js';
import User from '../models/user.model.js';
import { AppError } from '../utils/apiResponse.js';
import { generateToken } from '../utils/jwt.js';

const BCRYPT_SALT_ROUNDS = 12;

const formatPublicUser = (user) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
});

/**
 * Creates a new user with a bcryptjs-hashed password and returns public user data.
 */
export const registerAccount = async ({ name, email, password }) => {
  if (!isDatabaseConnected()) {
    throw new AppError('Database service is unavailable', 503);
  }

  const existingUser = await User.findOne({ email }).select('_id').lean();
  if (existingUser) {
    throw new AppError('Email is already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return formatPublicUser(newUser);
};

/**
 * Verifies user credentials and returns a signed JWT and public user data.
 */
export const authenticateAccount = async ({ email, password }) => {
  if (!isDatabaseConnected()) {
    throw new AppError('Database service is unavailable', 503);
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = generateToken(user._id);

  return {
    token,
    user: formatPublicUser(user),
  };
};
