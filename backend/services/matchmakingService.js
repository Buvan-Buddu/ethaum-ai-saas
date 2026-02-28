const { tokenize, jaccardSimilarity } = require('./textAnalysisService');
const { arrToWeight } = require('./scoringService');

function budgetToTier(budgetRange) {
  const normalized = String(budgetRange || '').toLowerCase();
  if (normalized.includes('1m')) return 90;
  if (normalized.includes('250k')) return 60;
  if (normalized.includes('50k')) return 35;
  if (normalized.includes('10k')) return 20;
  return 35;
}

function computeMatchPercentage({ enterpriseIndustry, enterpriseBudgetRange, enterpriseNeeds, startup }) {
  const industryA = tokenize(enterpriseIndustry);
  const industryB = tokenize(startup.category);
  const industrySim = jaccardSimilarity(industryA, industryB);

  const budgetTier = budgetToTier(enterpriseBudgetRange);
  const arrTier = arrToWeight(startup.arr_range);
  const arrCompat = 1 - Math.min(Math.abs(budgetTier - arrTier) / 100, 1);

  const needsTokens = tokenize(enterpriseNeeds);
  const haystackTokens = tokenize(`${startup.category} ${startup.description}`);
  const needsSim = jaccardSimilarity(needsTokens, haystackTokens);

  // Spec priorities: industry similarity, ARR compatibility, category match
  const weighted = industrySim * 0.45 + arrCompat * 0.35 + needsSim * 0.20;
  const pct = Math.round(weighted * 100);
  return Math.max(1, Math.min(pct, 99));
}

module.exports = { computeMatchPercentage };
