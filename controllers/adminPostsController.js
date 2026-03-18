const path = require('path');
const fs = require('fs');
const {
  ensureSchema,
  ensureDefaultCategories,
  listCategories,
  createPost,
  getPostById,
  updatePost,
  deletePost,
  setPostCategories,
  upsertTags,
  setPostTags,
  listPosts
} = require('../utils/blogDb');

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

function normalizeTags(csv) {
  return String(csv || '')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .map(t => t.slice(0, 32))
    .filter((t, i, arr) => arr.indexOf(t) === i);
}

exports.renderNew = async (req, res, next) => {
  try {
    await ensureSchema();
    await ensureDefaultCategories();
    const categories = await listCategories();
    res.render('admin/post-new', {
      title: 'Add New Post',
      adminEmail: req.admin.email,
      isAdmin: true,
      categories
    });
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    await ensureSchema();
    const { title, content, excerpt, slug, metaDescription, keywords, status, scheduleAt } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).render('error', {
        title: 'Validation Error',
        message: 'Post title is required.',
        code: 400
      });
    }

    const desiredSlug = String(slug || '').trim() ? slugify(slug) : slugify(title);
    const finalSlug = desiredSlug || `post-${Date.now()}`;

    const file = req.file;
    let featuredUrl = null;
    if (file && file.filename) {
      featuredUrl = `/uploads/blog/${file.filename}`;
    }

    let normalizedStatus = 'draft';
    let scheduledAtVal = null;
    let publishedAtVal = null;
    if (status === 'publish') {
      normalizedStatus = 'published';
      publishedAtVal = new Date();
    } else if (status === 'schedule') {
      normalizedStatus = 'scheduled';
      if (scheduleAt) scheduledAtVal = new Date(scheduleAt);
    }

    const postId = await createPost({
      title: String(title).trim(),
      slug: finalSlug,
      content: content || '',
      excerpt: excerpt || '',
      featured_image_url: featuredUrl,
      status: normalizedStatus,
      scheduled_at: scheduledAtVal,
      published_at: publishedAtVal,
      meta_description: metaDescription || '',
      meta_keywords: keywords || ''
    });

    // Categories (ids from multi-select)
    const categoryIds = []
      .concat(req.body.categories || [])
      .map(v => parseInt(v, 10))
      .filter(n => !isNaN(n));
    await setPostCategories(postId, categoryIds);

    // Tags (comma-separated)
    const tags = normalizeTags(req.body.tags);
    const tagIds = await upsertTags(tags);
    await setPostTags(postId, tagIds);

    return res.redirect('/admin/posts');
  } catch (err) {
    // Common: duplicate slug
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(400).render('error', {
        title: 'Slug already exists',
        message: 'A post with that slug already exists. Please change the slug and try again.',
        code: 400
      });
    }
    next(err);
  }
};

exports.renderEdit = async (req, res, next) => {
  try {
    await ensureSchema();
    await ensureDefaultCategories();
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).render('error', { title: 'Not Found', message: 'Post not found.', code: 404 });
    const categories = await listCategories();
    res.render('admin/post-edit', {
      title: 'Edit Post',
      adminEmail: req.admin.email,
      isAdmin: true,
      post,
      categories
    });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    await ensureSchema();
    const id = req.params.id;
    const existing = await getPostById(id);
    if (!existing) return res.status(404).render('error', { title: 'Not Found', message: 'Post not found.', code: 404 });

    const { title, content, excerpt, slug, metaDescription, keywords, status, scheduleAt } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).render('error', { title: 'Validation Error', message: 'Post title is required.', code: 400 });
    }

    const desiredSlug = String(slug || '').trim() ? slugify(slug) : slugify(title);
    const finalSlug = desiredSlug || `post-${Date.now()}`;

    // Handle featured image: use new upload if provided, otherwise keep existing
    let featuredUrl = existing.featured_image_url;
    const file = req.file;
    if (file && file.filename) {
      // Remove old image if it exists
      if (existing.featured_image_url) {
        const oldPath = path.join(__dirname, '..', 'public', existing.featured_image_url);
        fs.unlink(oldPath, () => {});
      }
      featuredUrl = `/uploads/blog/${file.filename}`;
    }
    // If remove_featured flag is set, clear it
    if (req.body.remove_featured === '1') {
      if (existing.featured_image_url) {
        const oldPath = path.join(__dirname, '..', 'public', existing.featured_image_url);
        fs.unlink(oldPath, () => {});
      }
      featuredUrl = null;
    }

    let normalizedStatus = 'draft';
    let scheduledAtVal = null;
    let publishedAtVal = existing.published_at || null;
    if (status === 'publish') {
      normalizedStatus = 'published';
      publishedAtVal = publishedAtVal || new Date();
    } else if (status === 'schedule') {
      normalizedStatus = 'scheduled';
      if (scheduleAt) scheduledAtVal = new Date(scheduleAt);
    }

    await updatePost(id, {
      title: String(title).trim(),
      slug: finalSlug,
      content: content || '',
      excerpt: excerpt || '',
      featured_image_url: featuredUrl,
      status: normalizedStatus,
      scheduled_at: scheduledAtVal,
      published_at: publishedAtVal,
      meta_description: metaDescription || '',
      meta_keywords: keywords || ''
    });

    const categoryIds = []
      .concat(req.body.categories || [])
      .map(v => parseInt(v, 10))
      .filter(n => !isNaN(n));
    await setPostCategories(id, categoryIds);

    const tags = normalizeTags(req.body.tags);
    const tagIds = await upsertTags(tags);
    await setPostTags(id, tagIds);

    return res.redirect('/admin/posts');
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(400).render('error', {
        title: 'Slug already exists',
        message: 'A post with that slug already exists. Please change the slug and try again.',
        code: 400
      });
    }
    next(err);
  }
};

exports.destroy = async (req, res, next) => {
  try {
    await ensureSchema();
    const id = req.params.id;
    const post = await getPostById(id);
    if (post && post.featured_image_url) {
      const imgPath = path.join(__dirname, '..', 'public', post.featured_image_url);
      fs.unlink(imgPath, () => {});
    }
    await deletePost(id);
    return res.redirect('/admin/posts');
  } catch (err) {
    next(err);
  }
};

exports.listAll = async (req, res, next) => {
  try {
    await ensureSchema();
    const posts = await listPosts(null);
    res.render('admin/posts-list', {
      title: 'All Posts',
      adminEmail: req.admin.email,
      isAdmin: true,
      active: 'all',
      posts
    });
  } catch (err) {
    next(err);
  }
};

exports.listDrafts = async (req, res, next) => {
  try {
    await ensureSchema();
    const posts = await listPosts('draft');
    res.render('admin/posts-list', {
      title: 'Drafts',
      adminEmail: req.admin.email,
      isAdmin: true,
      active: 'drafts',
      posts
    });
  } catch (err) {
    next(err);
  }
};

exports.listPublished = async (req, res, next) => {
  try {
    await ensureSchema();
    const posts = await listPosts('published');
    res.render('admin/posts-list', {
      title: 'Published',
      adminEmail: req.admin.email,
      isAdmin: true,
      active: 'published',
      posts
    });
  } catch (err) {
    next(err);
  }
};

