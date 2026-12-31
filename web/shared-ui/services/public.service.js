import { apiRequest } from './api.service.js';

/**
 * Retrieves published public pages from GET /api/public/pages.
 * Pass { slug } to filter for a single page by slug.
 */
export const getPublicPages = async ({ slug } = {}) => {
  const query = slug ? `?slug=${encodeURIComponent(slug)}` : '';
  const response = await apiRequest(`/public/pages${query}`, {
    method: 'GET',
  });

  return Array.isArray(response?.data) ? response.data : [];
};

/**
 * Submits a public enquiry to POST /api/public/enquiries.
 */
export const submitEnquiry = (payload) =>
  apiRequest('/public/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

