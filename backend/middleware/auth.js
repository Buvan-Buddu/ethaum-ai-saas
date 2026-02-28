const jwt = require('jsonwebtoken');
const env = require('../config/env');

function getBearerToken(req) {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');
  if (type?.toLowerCase() !== 'bearer' || !token) return null;
  return token;
}

function optionalAuth(req, _res, next) {
  const token = getBearerToken(req);
  if (!token || !env.JWT_SECRET) return next();

  try {
    req.user = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    // ignore invalid token for optional auth
  }
  return next();
}

function requireAuth(req, res, next) {
  const token = getBearerToken(req);
  if (!token) return res.status(401).json({ error: 'Missing bearer token' });
  if (!env.JWT_SECRET) return res.status(500).json({ error: 'JWT_SECRET not configured on server' });

  try {
    req.user = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

module.exports = { optionalAuth, requireAuth };
