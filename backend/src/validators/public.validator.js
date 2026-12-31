import { ENQUIRY_SERVICES, PROPERTY_TYPES } from '../models/enquiry.model.js';
import { AppError } from '../utils/apiResponse.js';
import { requireEmail, requireString } from '../utils/validation.js';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PHONE_REGEX = /^[0-9+\-()\s]{6,30}$/;
const POSTCODE_REGEX = /^[A-Za-z0-9\-\s]{3,12}$/;

const SERVICE_SET = new Set(ENQUIRY_SERVICES);
const PROPERTY_TYPE_SET = new Set(PROPERTY_TYPES);

const optionalString = (value, fieldLabel, { maxLength } = {}) => {
  if (value === undefined || value === null || value === '') {
    return '';
  }

  if (typeof value !== 'string') {
    throw new AppError(`${fieldLabel} must be a string`, 400);
  }

  const normalized = value.trim();
  if (maxLength !== undefined && normalized.length > maxLength) {
    throw new AppError(`${fieldLabel} cannot exceed ${maxLength} characters`, 400);
  }

  return normalized;
};

const optionalBoolean = (value, fieldLabel) => {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  if (typeof value === 'boolean') {
    return value;
  }

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  throw new AppError(`${fieldLabel} must be a boolean`, 400);
};

/**
 * Validates optional query parameters for GET /api/public/pages.
 */
export const validatePagesQuery = (query) => {
  const rawSlug = query?.slug;
  if (rawSlug === undefined || rawSlug === null || rawSlug === '') {
    return {};
  }

  if (typeof rawSlug !== 'string') {
    throw new AppError('Slug must be a valid string', 400);
  }

  const slug = rawSlug.trim().toLowerCase();
  if (slug.length > 100 || !SLUG_REGEX.test(slug)) {
    throw new AppError('Invalid page slug format', 400);
  }

  return { slug };
};

/**
 * Validates and normalizes enquiry submission input for POST /api/public/enquiries.
 * Note: Client-supplied status fields are intentionally ignored.
 */
export const validateEnquiryInput = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new AppError('Invalid enquiry payload', 400);
  }

  const name = requireString(body.name, 'Name', {
    trim: true,
    minLength: 2,
    maxLength: 80,
  });

  const email = requireEmail(body.email, 'Email');

  const phone = requireString(body.phone, 'Phone number', {
    trim: true,
    minLength: 6,
    maxLength: 30,
  });
  if (!PHONE_REGEX.test(phone)) {
    throw new AppError('Please provide a valid phone number', 400);
  }

  const service = requireString(body.service, 'Service', {
    trim: true,
    maxLength: 50,
  }).toLowerCase();
  if (!SERVICE_SET.has(service)) {
    throw new AppError('Please select a valid service', 400);
  }

  const propertyType = requireString(body.propertyType, 'Property type', {
    trim: true,
    maxLength: 30,
  }).toLowerCase();
  if (!PROPERTY_TYPE_SET.has(propertyType)) {
    throw new AppError('Please select a valid property type', 400);
  }

  const rawEligibility = body.eligibilityInfo;
  if (
    rawEligibility !== undefined &&
    rawEligibility !== null &&
    (typeof rawEligibility !== 'object' || Array.isArray(rawEligibility))
  ) {
    throw new AppError('Eligibility information must be an object', 400);
  }

  const postcode = optionalString(rawEligibility?.postcode, 'Postcode', { maxLength: 12 });
  if (postcode && !POSTCODE_REGEX.test(postcode)) {
    throw new AppError('Please provide a valid postcode', 400);
  }

  const isOwnerOccupied = optionalBoolean(
    rawEligibility?.isOwnerOccupied,
    'Owner-occupied status'
  );

  const currentSystem = optionalString(rawEligibility?.currentSystem, 'Current system', {
    maxLength: 200,
  });

  const notes = optionalString(body.notes, 'Notes', { maxLength: 1000 });

  return {
    name,
    email,
    phone,
    service,
    propertyType,
    eligibilityInfo: {
      postcode,
      isOwnerOccupied,
      currentSystem,
    },
    notes,
  };
};
