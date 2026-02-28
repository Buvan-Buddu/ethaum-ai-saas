const { tokenize, maxWordFrequency } = require('./textAnalysisService');

function detectFakeReview({ rating, reviewText }) {
  const text = String(reviewText || '');

  // Rule 1: rating=5 and too short
  if (Number(rating) === 5 && text.trim().length < 30) return true;

  // Rule 2: repeated words above threshold
  const tokens = tokenize(text);
  const maxFreq = maxWordFrequency(tokens);
  const repeatedThreshold = 6;

  if (maxFreq >= repeatedThreshold) return true;

  // Additional safeguard: high repetition ratio
  if (tokens.length >= 8 && maxFreq / tokens.length > 0.45) return true;

  return false;
}

module.exports = { detectFakeReview };
