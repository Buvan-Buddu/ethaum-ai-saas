const express = require('express');
const controller = require('../controllers/reviewController');
const { validateBody } = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { z } = require('zod');

const router = express.Router();

const reviewCreateSchema = z.object({
  startup_id: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  roi_score: z.number().int().min(1).max(10).optional(),
  integration_difficulty: z.number().int().min(1).max(5).optional(),
  review_text: z.string().min(5).max(5000),
});

const reviewUpdateSchema = reviewCreateSchema.omit({ startup_id: true }).partial();

router.get('/startup/:startupId', controller.getReviewsByStartup);
router.post('/', validateBody(reviewCreateSchema), controller.addReview);
router.put('/:id', requireAuth, validateBody(reviewUpdateSchema), controller.updateReview);
router.delete('/:id', requireAuth, controller.deleteReview);

module.exports = router;
