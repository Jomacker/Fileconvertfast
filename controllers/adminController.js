const bcrypt = require('bcrypt');
const { findAdminByEmail } = require('../utils/adminDb');
const { issueAdminToken, clearAdminToken } = require('../middlewares/adminAuth');

exports.renderLogin = (req, res) => {
  res.render('admin/login', { title: 'Admin Login', error: null, isAdmin: false });
};

exports.handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.render('admin/login', { title: 'Admin Login', error: 'Email and password are required.' });
    }

    const admin = await findAdminByEmail(email);
    if (!admin) {
      return res.render('admin/login', { title: 'Admin Login', error: 'Invalid credentials.' });
    }

    const ok = await bcrypt.compare(password, admin.password_hash);
    if (!ok) {
      return res.render('admin/login', { title: 'Admin Login', error: 'Invalid credentials.' });
    }

    issueAdminToken(res, admin);
    return res.redirect('/admin/dashboard');
  } catch (err) {
    console.error('Admin login error:', err);
    return res.status(500).render('admin/login', {
      title: 'Admin Login',
      error: 'Login is temporarily unavailable. Please try again in a moment.'
    });
  }
};

exports.logout = (req, res) => {
  clearAdminToken(res);
  res.redirect('/admin/login');
};

exports.renderDashboard = (req, res) => {
  // For now, a simple dashboard shell; later plug in blog tools.
  res.render('admin/dashboard', {
    title: 'Admin Dashboard',
    adminEmail: req.admin.email,
    isAdmin: true
  });
};

exports.renderNewPost = (req, res) => {
  res.render('admin/post-new', {
    title: 'Add New Post',
    adminEmail: req.admin.email,
    categories: ['News', 'Tutorials', 'Reviews', 'Announcements', 'Guides'],
    isAdmin: true
  });
};