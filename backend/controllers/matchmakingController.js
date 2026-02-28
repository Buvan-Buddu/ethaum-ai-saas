const { withClient } = require('../config/db');
const { computeMatchPercentage } = require('../services/matchmakingService');

exports.matchEnterprise = async (req, res, next) => {
    try {
        const { industry, budget_range, needs, name } = req.body;

        const out = await withClient(async (client) => {
            await client.query('begin');
            try {
                const entRes = await client.query(
                    'insert into public.enterprises (name, industry, budget_range, needs) values ($1,$2,$3,$4) returning *',
                    [name || null, industry, budget_range, needs || null],
                );
                const enterprise = entRes.rows[0];

                const startupsRes = await client.query(
                    'select * from public.startups_with_metrics order by score desc, created_at desc',
                );

                const matches = startupsRes.rows
                    .map((s) => ({
                        ...s,
                        match_percentage: computeMatchPercentage({
                            enterpriseIndustry: industry,
                            enterpriseBudgetRange: budget_range,
                            enterpriseNeeds: needs || '',
                            startup: s,
                        }),
                    }))
                    .sort((a, b) => b.match_percentage - a.match_percentage)
                    .slice(0, 3);

                await client.query('commit');
                return { enterprise, matches };
            } catch (e) {
                await client.query('rollback');
                throw e;
            }
        });

        res.json(out);
    } catch (err) {
        next(err);
    }
};

