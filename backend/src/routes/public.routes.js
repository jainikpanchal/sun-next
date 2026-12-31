import { Router } from 'express';
import { listPublicPages, submitEnquiry } from '../controllers/public.controller.js';
import { validateBody, validateQuery } from '../middleware/validate.middleware.js';
import { validateEnquiryInput, validatePagesQuery } from '../validators/public.validator.js';

const router = Router();

// GET /api/public/pages
router.get('/pages', validateQuery(validatePagesQuery), listPublicPages);

// POST /api/public/enquiries
router.post('/enquiries', validateBody(validateEnquiryInput), submitEnquiry);

export default router;
