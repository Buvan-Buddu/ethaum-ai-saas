const express = require('express');
const controller = require('../controllers/startupController');
const { validateBody } = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { z } = require('zod');

const router = express.Router();

const startupCreateSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().min(20).max(4000),
  logo_url: z.string().url().optional().or(z.literal('')),
  category: z.string().min(2).max(80),
  arr_range: z.string().min(2).max(40),
  vision: z.number().int().min(0).max(100).optional(),
  execution: z.number().int().min(0).max(100).optional(),
  engagement_score: z.number().int().min(0).max(100).optional(),
});

const startupUpdateSchema = startupCreateSchema.partial();

router.get('/', controller.getAllStartups);
router.get('/:id', controller.getStartupById);
router.post('/', validateBody(startupCreateSchema), controller.createStartup);
router.put('/:id', requireAuth, validateBody(startupUpdateSchema), controller.updateStartup);
router.delete('/:id', requireAuth, controller.deleteStartup);
router.post('/:id/upvote', controller.upvoteStartup);

router.get('/:id/report.pdf', controller.downloadStartupReport);

module.exports = router;
