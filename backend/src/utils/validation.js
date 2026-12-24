import mongoose from 'mongoose';
import { AppError } from './apiResponse.js';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and normalizes a required string field.
 */
export const requireString = (
  value,
  fieldLabel,
  {
    trim = true,
    minLength,
    maxLength,
    maxBytes,
    requiredMessage,
    minLengthMessage,
    maxLengthMessage,
    maxBytesMessage,
  } = {}
) => {
  if (typeof value !== 'string') {
    throw new AppError(requiredMessage || `${fieldLabel} is required`, 400);
  }

  const normalized = trim ? value.trim() : value;
  if (normalized.length === 0) {
    throw new AppError(requiredMessage || `${fieldLabel} is required`, 400);
  }

  if (minLength !== undefined && normalized.length < minLength) {
    throw new AppError(
      minLengthMessage || `${fieldLabel} must be at least ${minLength} characters`,
      400
    );
  }

  if (maxLength !== undefined && normalized.length > maxLength) {
    throw new AppError(
      maxLengthMessage || `${fieldLabel} cannot exceed ${maxLength} characters`,
      400
    );
  }

  if (maxBytes !== undefined && Buffer.byteLength(normalized, 'utf8') > maxBytes) {
    throw new AppError(
      maxBytesMessage || `${fieldLabel} cannot exceed ${maxBytes} UTF-8 bytes`,
      400
    );
  }

  return normalized;
};

/**
 * Validates, trims, and lowercases a required email address.
 */
export const requireEmail = (value, fieldLabel = 'Email') => {
  const email = requireString(value, fieldLabel, { trim: true }).toLowerCase();

  if (!EMAIL_REGEX.test(email)) {
    throw new AppError('Please provide a valid email address', 400);
  }

  return email;
};

/**
 * Validates that a value (e.g., route param :id) is a valid MongoDB ObjectId.
 */
export const requireObjectId = (value, fieldLabel = 'ID') => {
  if (typeof value !== 'string' || !mongoose.Types.ObjectId.isValid(value)) {
    throw new AppError(`Invalid ${fieldLabel}`, 400);
  }

  return value;
};
