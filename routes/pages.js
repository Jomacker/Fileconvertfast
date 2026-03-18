/**
 * Pages Routes
 * Static pages: About, Privacy, Terms, Security, Contact
 */

const express = require('express');
const router = express.Router();
const { ensureSchema, listPublishedPosts, getPublishedPostBySlug } = require('../utils/blogDb');

router.get('/about', (req, res) => {
  res.render('pages/about', { title: 'About Us' });
});

router.get('/privacy', (req, res) => {
  res.render('pages/privacy', { title: 'Privacy Policy' });
});

router.get('/terms', (req, res) => {
  res.render('pages/terms', { title: 'Terms and Conditions' });
});

router.get('/security', (req, res) => {
  res.render('pages/security', { title: 'Security & Compliance' });
});

router.get('/contact', (req, res) => {
  res.render('pages/contact', { title: 'Contact Us' });
});

router.get('/blog', (req, res) => {
  (async () => {
    await ensureSchema();
    const posts = await listPublishedPosts(60);
    res.render('pages/blog', { title: 'Blog', posts });
  })().catch(err => {
    console.error('Blog page error:', err);
    res.status(500).render('error', { title: 'Server Error', message: 'Unable to load blog posts.', code: 500 });
  });
});

router.get('/blog/:slug', (req, res) => {
  (async () => {
    await ensureSchema();
    const post = await getPublishedPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).render('error', { title: 'Not Found', message: 'Blog post not found.', code: 404 });
    }
    return res.render('pages/blog-post', {
      title: post.title,
      post
    });
  })().catch(err => {
    console.error('Blog post error:', err);
    res.status(500).render('error', { title: 'Server Error', message: 'Unable to load this blog post.', code: 500 });
  });
});

module.exports = router;
