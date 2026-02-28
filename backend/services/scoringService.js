function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function arrToWeight(arrRange) {
  const normalized = String(arrRange || '').trim();
  const map = {
    '<$100k': 5,
    '$100k-$500k': 15,
    '$500k-$1M': 25,
    '$1M-$5M': 35,
    '$5M-$10M': 55,
    '$10M-$20M': 75,
    '$20M-$50M': 90,
    '$50M+': 100,
  };

  // tolerate minor formatting differences
  const compact = normalized.replace(/\s/g, '');
  for (const [k, v] of Object.entries(map)) {
    if (compact === k.replace(/\s/g, '')) return v;
  }
  return 10;
}

function computeScore({ upvotes, averageRating, arrRange, engagementScore }) {
  const upvoteVal = Number(upvotes || 0);
  const avgRating = Number(averageRating || 0);
  const engagement = clamp(Number(engagementScore || 0), 0, 100);
  const arrWeight = arrToWeight(arrRange);

  const score =
    upvoteVal * 0.05 +
    avgRating * 20 * 0.35 +
    arrWeight * 0.2 +
    engagement * 0.2;

  return clamp(Math.round(score), 0, 100);
}

function badgeForScore(score) {
  if (score > 85) return 'Leader';
  if (score > 70) return 'Visionary';
  if (score > 55) return 'Challenger';
  return 'Emerging';
}

async function recomputeStartupScore(client, startupId) {
  const startupRes = await client.query(
    'select id, upvotes, arr_range, engagement_score from public.startups where id = $1',
    [startupId],
  );
  if (!startupRes.rowCount) {
    const err = new Error('Startup not found');
    err.status = 404;
    err.expose = true;
    throw err;
  }

  const avgRes = await client.query(
    'select coalesce(avg(rating) filter (where is_flagged_fake = false), 0) as avg_rating from public.reviews where startup_id = $1',
    [startupId],
  );

  const startup = startupRes.rows[0];
  const avgRating = Number(avgRes.rows[0]?.avg_rating || 0);
  const score = computeScore({
    upvotes: startup.upvotes,
    averageRating: avgRating,
    arrRange: startup.arr_range,
    engagementScore: startup.engagement_score,
  });
  const badge = badgeForScore(score);

  await client.query('update public.startups set score = $2, badge = $3 where id = $1', [startupId, score, badge]);
  return { score, badge, avgRating };
}

module.exports = { computeScore, badgeForScore, recomputeStartupScore, arrToWeight };
