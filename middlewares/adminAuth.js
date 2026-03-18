const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'change-me-in-env';
const COOKIE_NAME = 'admin_token';

function issueAdminToken(res, admin) {
  const payload = { id: admin.id, email: admin.email };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function clearAdminToken(res) {
  res.clearCookie(COOKIE_NAME);
}

function requireAdmin(req, res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token) {
    return res.redirect('/admin/login');
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    clearAdminToken(res);
    return res.redirect('/admin/login');
  }
}

module.exports = { issueAdminToken, clearAdminToken, requireAdmin };