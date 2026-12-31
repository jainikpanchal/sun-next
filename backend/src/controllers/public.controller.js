import { createEnquiry, getPublicPages } from '../services/public.service.js';
import { asyncHandler, sendSuccess } from '../utils/apiResponse.js';

/**
 * Handles GET /api/public/pages to retrieve published public content pages.
 */
export const listPublicPages = asyncHandler(async (req, res) => {
  const query = req.validated?.query ?? {};
  const pages = await getPublicPages(query);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Public pages retrieved successfully',
    data: pages,
  });
});

/**
 * Handles POST /api/public/enquiries using validated input from req.validated.body.
 */
export const submitEnquiry = asyncHandler(async (req, res) => {
  const input = req.validated?.body ?? req.body;
  const enquiry = await createEnquiry(input);

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Enquiry submitted successfully',
    data: enquiry,
  });
});
