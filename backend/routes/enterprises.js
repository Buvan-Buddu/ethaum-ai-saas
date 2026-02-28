const express = require('express');
const controller = require('../controllers/enterpriseController');
const { validateBody } = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { z } = require('zod');

const router = express.Router();

const enterpriseCreateSchema = z.object({
  name: z.string().max(160).optional(),
  industry: z.string().min(2).max(120),
  budget_range: z.string().min(2).max(60),
  needs: z.string().max(5000).optional(),
});

router.get('/', requireAuth, controller.listEnterprises);
router.get('/:id', requireAuth, controller.getEnterpriseById);
router.post('/', validateBody(enterpriseCreateSchema), controller.createEnterprise);
router.delete('/:id', requireAuth, controller.deleteEnterprise);

module.exports = router;
