const express = require('express');
const controller = require('../controllers/analyticsController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', requireAuth, controller.getSummary);

module.exports = router;
