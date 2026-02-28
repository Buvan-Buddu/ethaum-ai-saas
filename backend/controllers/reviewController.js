const { withClient } = require('../config/db');
const { detectFakeReview } = require('../services/fakeReviewService');
const { recomputeStartupScore } = require('../services/scoringService');

exports.getReviewsByStartup = async (req, res, next) => {
    try {
        const { startupId } = req.params;
        const includeFlagged = String(req.query.includeFlagged || '').toLowerCase() === 'true';
        const isAuthed = Boolean(req.user);

        const rows = await withClient(async (client) => {
            if (includeFlagged && isAuthed) {
                const r = await client.query('select * from public.reviews where startup_id = $1 order by created_at desc', [startupId]);
                return r.rows;
            }
            const r = await client.query(
                'select * from public.reviews where startup_id = $1 and is_flagged_fake = false order by created_at desc',
                [startupId],
            );
            return r.rows;
        });

        res.json(rows);
    } catch (err) {
        next(err);
    }
};

exports.addReview = async (req, res, next) => {
    try {
        const payload = {
            rating: req.body.rating,
            reviewText: req.body.review_text,
        };
        const isFlagged = detectFakeReview(payload);

        const created = await withClient(async (client) => {
            await client.query('begin');
            try {
                const ins = await client.query(
                    `insert into public.reviews
                        (startup_id, rating, roi_score, integration_difficulty, review_text, is_flagged_fake)
                     values ($1,$2,$3,$4,$5,$6)
                     returning *`,
                    [
                        req.body.startup_id,
                        req.body.rating,
                        req.body.roi_score ?? null,
                        req.body.integration_difficulty ?? null,
                        req.body.review_text,
                        isFlagged,
                    ],
                );

                await recomputeStartupScore(client, req.body.startup_id);
                await client.query('commit');
                return ins.rows[0];
            } catch (e) {
                await client.query('rollback');
                throw e;
            }
        });

        res.status(201).json(created);
    } catch (err) {
        next(err);
    }
};

exports.updateReview = async (req, res, next) => {
    try {
        const { id } = req.params;

        const updated = await withClient(async (client) => {
            await client.query('begin');
            try {
                const existing = await client.query('select * from public.reviews where id = $1', [id]);
                if (!existing.rowCount) {
                    const e = new Error('Review not found');
                    e.status = 404;
                    e.expose = true;
                    throw e;
                }

                const prev = existing.rows[0];
                const merged = {
                    rating: req.body.rating ?? prev.rating,
                    roi_score: req.body.roi_score ?? prev.roi_score,
                    integration_difficulty: req.body.integration_difficulty ?? prev.integration_difficulty,
                    review_text: req.body.review_text ?? prev.review_text,
                };
                const isFlagged = detectFakeReview({ rating: merged.rating, reviewText: merged.review_text });

                const upd = await client.query(
                    `update public.reviews
                         set rating = $2,
                                 roi_score = $3,
                                 integration_difficulty = $4,
                                 review_text = $5,
                                 is_flagged_fake = $6
                     where id = $1
                     returning *`,
                    [id, merged.rating, merged.roi_score ?? null, merged.integration_difficulty ?? null, merged.review_text, isFlagged],
                );

                await recomputeStartupScore(client, prev.startup_id);
                await client.query('commit');
                return upd.rows[0];
            } catch (e) {
                await client.query('rollback');
                throw e;
            }
        });

        res.json(updated);
    } catch (err) {
        next(err);
    }
};

exports.deleteReview = async (req, res, next) => {
    try {
        const { id } = req.params;
        await withClient(async (client) => {
            await client.query('begin');
            try {
                const existing = await client.query('select startup_id from public.reviews where id = $1', [id]);
                if (!existing.rowCount) {
                    const e = new Error('Review not found');
                    e.status = 404;
                    e.expose = true;
                    throw e;
                }
                const startupId = existing.rows[0].startup_id;
                await client.query('delete from public.reviews where id = $1', [id]);
                await recomputeStartupScore(client, startupId);
                await client.query('commit');
            } catch (e) {
                await client.query('rollback');
                throw e;
            }
        });

        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

