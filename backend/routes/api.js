const express = require('express');

const startupsRouter = require('./startups');
const reviewsRouter = require('./reviews');
const enterprisesRouter = require('./enterprises');
const matchmakingRouter = require('./matchmaking');
const analyticsRouter = require('./analytics');

const router = express.Router();

router.get('/health', (_req, res) => res.json({ ok: true }));

router.use('/startups', startupsRouter);
router.use('/reviews', reviewsRouter);
router.use('/enterprises', enterprisesRouter);
router.use('/matchmaking', matchmakingRouter);
router.use('/analytics', analyticsRouter);

module.exports = router;

