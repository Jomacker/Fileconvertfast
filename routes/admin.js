const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminPostsController = require('../controllers/adminPostsController');
const { requireAdmin } = require('../middlewares/adminAuth');
const blogUpload = require('../middlewares/blogUpload');

router.get('/login', adminController.renderLogin);
router.post('/login', adminController.handleLogin);

router.post('/logout', requireAdmin, adminController.logout);

router.get('/dashboard', requireAdmin, adminController.renderDashboard);

// Blog posts
router.get('/posts', requireAdmin, adminPostsController.listAll);
router.get('/posts/drafts', requireAdmin, adminPostsController.listDrafts);
router.get('/posts/published', requireAdmin, adminPostsController.listPublished);

router.get('/posts/new', requireAdmin, adminPostsController.renderNew);
router.post('/posts', requireAdmin, blogUpload.single('featured_image'), adminPostsController.create);

router.get('/posts/:id/edit', requireAdmin, adminPostsController.renderEdit);
router.post('/posts/:id', requireAdmin, blogUpload.single('featured_image'), adminPostsController.update);
router.post('/posts/:id/delete', requireAdmin, adminPostsController.destroy);

module.exports = router;