import { isDatabaseConnected } from '../config/database.js';
import Enquiry from '../models/enquiry.model.js';
import Page from '../models/page.model.js';
import { AppError } from '../utils/apiResponse.js';

const formatPublicEnquiry = (enquiry) => ({
  id: String(enquiry._id),
  name: enquiry.name,
  email: enquiry.email,
  phone: enquiry.phone,
  service: enquiry.service,
  propertyType: enquiry.propertyType,
  eligibilityInfo: {
    postcode: enquiry.eligibilityInfo?.postcode || '',
    isOwnerOccupied:
      typeof enquiry.eligibilityInfo?.isOwnerOccupied === 'boolean'
        ? enquiry.eligibilityInfo.isOwnerOccupied
        : null,
    currentSystem: enquiry.eligibilityInfo?.currentSystem || '',
  },
  notes: enquiry.notes || '',
  status: enquiry.status,
  createdAt: enquiry.createdAt,
});

/**
 * Retrieves published public pages from MongoDB.
 */
export const getPublicPages = async ({ slug } = {}) => {
  if (!isDatabaseConnected()) {
    throw new AppError('Database service is unavailable', 503);
  }

  const filter = { isPublished: true };
  if (slug) {
    filter.slug = slug;
  }

  const pages = await Page.find(filter)
    .select('slug title summary content sections updatedAt -_id')
    .sort({ slug: 1 })
    .lean();

  return pages;
};

/**
 * Saves a validated public enquiry to MongoDB with server-enforced initial status.
 */
export const createEnquiry = async ({
  name,
  email,
  phone,
  service,
  propertyType,
  eligibilityInfo,
  notes,
}) => {
  if (!isDatabaseConnected()) {
    throw new AppError('Database service is unavailable', 503);
  }

  const enquiry = await Enquiry.create({
    name,
    email,
    phone,
    service,
    propertyType,
    eligibilityInfo: {
      postcode: eligibilityInfo?.postcode || '',
      isOwnerOccupied:
        typeof eligibilityInfo?.isOwnerOccupied === 'boolean'
          ? eligibilityInfo.isOwnerOccupied
          : null,
      currentSystem: eligibilityInfo?.currentSystem || '',
    },
    notes: notes || '',
    status: 'new',
  });

  return formatPublicEnquiry(enquiry);
};
