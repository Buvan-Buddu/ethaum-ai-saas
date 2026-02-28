const express = require('express');
const controller = require('../controllers/matchmakingController');
const { validateBody } = require('../middleware/validate');
const { z } = require('zod');

const router = express.Router();

const matchmakingSchema = z.object({
  name: z.string().max(160).optional(),
  industry: z.string().min(2).max(120),
  budget_range: z.string().min(2).max(60),
  needs: z.string().max(5000).optional(),
});

router.post('/', validateBody(matchmakingSchema), controller.matchEnterprise);

module.exports = router;
