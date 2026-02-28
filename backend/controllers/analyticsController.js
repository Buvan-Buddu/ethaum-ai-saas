const { withClient } = require('../config/db');

exports.getSummary = async (_req, res, next) => {
  try {
    const summary = await withClient(async (client) => {
      const totalStartupsRes = await client.query('select count(*)::int as total from public.startups');
      const totalReviewsRes = await client.query(
        'select count(*)::int as total, count(*) filter (where is_flagged_fake = true)::int as flagged from public.reviews',
      );
      const avgRatingRes = await client.query(
        'select coalesce(avg(rating) filter (where is_flagged_fake = false), 0)::numeric(4,2) as avg_rating from public.reviews',
      );
      const top5Res = await client.query(
        'select * from public.startups_with_metrics order by score desc, created_at desc limit 5',
      );
      const categoryRes = await client.query(
        'select category, count(*)::int as count from public.startups group by category order by count desc',
      );

      const growthRes = await client.query(
        `select
           to_char(date_trunc('month', created_at), 'Mon YYYY') as period,
           date_trunc('month', created_at) as period_date,
           count(*)::int as startups
         from public.startups
         where created_at >= now() - interval '6 months'
         group by 1,2
         order by period_date asc`,
      );

      return {
        total_startups: totalStartupsRes.rows[0].total,
        total_reviews: totalReviewsRes.rows[0].total,
        flagged_reviews: totalReviewsRes.rows[0].flagged,
        avg_rating: avgRatingRes.rows[0].avg_rating,
        top_startups: top5Res.rows,
        category_distribution: categoryRes.rows,
        growth: growthRes.rows.map((r) => ({ period: r.period, startups: r.startups })),
      };
    });

    res.json(summary);
  } catch (err) {
    next(err);
  }
};
