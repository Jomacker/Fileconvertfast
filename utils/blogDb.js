const pool = require('./mysql');

async function ensureSchema() {
  await pool.execute(
    `CREATE TABLE IF NOT EXISTS posts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(120) NOT NULL UNIQUE,
      content_html MEDIUMTEXT NULL,
      excerpt VARCHAR(280) NULL,
      featured_image_url VARCHAR(255) NULL,
      status ENUM('draft','published','scheduled') NOT NULL DEFAULT 'draft',
      scheduled_at DATETIME NULL,
      published_at DATETIME NULL,
      meta_description VARCHAR(160) NULL,
      meta_keywords VARCHAR(255) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(80) NOT NULL UNIQUE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS tags (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(80) NOT NULL UNIQUE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS post_categories (
      post_id INT NOT NULL,
      category_id INT NOT NULL,
      PRIMARY KEY (post_id, category_id),
      CONSTRAINT fk_pc_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
      CONSTRAINT fk_pc_cat FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS post_tags (
      post_id INT NOT NULL,
      tag_id INT NOT NULL,
      PRIMARY KEY (post_id, tag_id),
      CONSTRAINT fk_pt_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
      CONSTRAINT fk_pt_tag FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
  );

  // Lightweight migrations for existing tables (local dev / upgraded schema)
  const [cols] = await pool.execute(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'posts'`
  );
  const colSet = new Set((cols || []).map(r => r.COLUMN_NAME));

  async function addCol(sql) {
    try {
      await pool.execute(sql);
    } catch (_) {
      // ignore (already exists / incompatible)
    }
  }

  if (!colSet.has('content_html')) {
    // If an older schema used `content`, try to rename it.
    if (colSet.has('content')) {
      await addCol('ALTER TABLE posts CHANGE COLUMN content content_html MEDIUMTEXT NULL');
    } else {
      await addCol('ALTER TABLE posts ADD COLUMN content_html MEDIUMTEXT NULL');
    }
  }
  if (!colSet.has('excerpt')) await addCol('ALTER TABLE posts ADD COLUMN excerpt VARCHAR(280) NULL');
  if (!colSet.has('featured_image_url')) await addCol('ALTER TABLE posts ADD COLUMN featured_image_url VARCHAR(255) NULL');
  if (!colSet.has('status')) await addCol("ALTER TABLE posts ADD COLUMN status ENUM('draft','published','scheduled') NOT NULL DEFAULT 'draft'");
  if (!colSet.has('scheduled_at')) await addCol('ALTER TABLE posts ADD COLUMN scheduled_at DATETIME NULL');
  if (!colSet.has('published_at')) await addCol('ALTER TABLE posts ADD COLUMN published_at DATETIME NULL');
  if (!colSet.has('meta_description')) await addCol('ALTER TABLE posts ADD COLUMN meta_description VARCHAR(160) NULL');
  if (!colSet.has('meta_keywords')) await addCol('ALTER TABLE posts ADD COLUMN meta_keywords VARCHAR(255) NULL');
}

async function ensureDefaultCategories() {
  const defaults = ['News', 'Tutorials', 'Reviews', 'Announcements', 'Guides'];
  for (const name of defaults) {
    // Ignore duplicates
    await pool.execute('INSERT IGNORE INTO categories (name) VALUES (?)', [name]);
  }
}

async function listCategories() {
  const [rows] = await pool.execute('SELECT id, name FROM categories ORDER BY name');
  return rows;
}

async function createPost(post) {
  const {
    title,
    slug,
    content,
    excerpt,
    featured_image_url,
    status,
    scheduled_at,
    published_at,
    meta_description,
    meta_keywords
  } = post;

  const [res] = await pool.execute(
    `INSERT INTO posts
      (title, slug, content_html, excerpt, featured_image_url, status, scheduled_at, published_at, meta_description, meta_keywords)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      slug,
      content,
      excerpt || null,
      featured_image_url || null,
      status,
      scheduled_at || null,
      published_at || null,
      meta_description || null,
      meta_keywords || null
    ]
  );
  return res.insertId;
}

async function setPostCategories(postId, categoryIds) {
  await pool.execute('DELETE FROM post_categories WHERE post_id = ?', [postId]);
  for (const cid of categoryIds) {
    await pool.execute('INSERT INTO post_categories (post_id, category_id) VALUES (?, ?)', [postId, cid]);
  }
}

async function upsertTags(tagNames) {
  const ids = [];
  for (const name of tagNames) {
    await pool.execute('INSERT IGNORE INTO tags (name) VALUES (?)', [name]);
    const [rows] = await pool.execute('SELECT id FROM tags WHERE name = ? LIMIT 1', [name]);
    if (rows[0]) ids.push(rows[0].id);
  }
  return ids;
}

async function setPostTags(postId, tagIds) {
  await pool.execute('DELETE FROM post_tags WHERE post_id = ?', [postId]);
  for (const tid of tagIds) {
    await pool.execute('INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)', [postId, tid]);
  }
}

async function listPosts(status) {
  const where = status ? 'WHERE p.status = ?' : '';
  const params = status ? [status] : [];
  const [rows] = await pool.execute(
    `SELECT p.id, p.title, p.slug, p.status, p.created_at, p.published_at, p.scheduled_at
     FROM posts p
     ${where}
     ORDER BY p.created_at DESC`,
    params
  );
  return rows;
}

async function listPublishedPosts(limit = 30) {
  const [rows] = await pool.execute(
    `SELECT p.id, p.title, p.slug, p.excerpt, p.featured_image_url, p.published_at
     FROM posts p
     WHERE p.status = 'published'
     ORDER BY p.published_at DESC, p.id DESC
     LIMIT ?`,
    [Number(limit) || 30]
  );
  return rows;
}

async function getPublishedPostBySlug(slug) {
  const [rows] = await pool.execute(
    `SELECT p.id, p.title, p.slug, p.content_html, p.excerpt, p.featured_image_url,
            p.published_at, p.meta_description, p.meta_keywords
     FROM posts p
     WHERE p.status = 'published' AND p.slug = ?
     LIMIT 1`,
    [slug]
  );
  const post = rows[0] || null;
  if (!post) return null;

  const [catRows] = await pool.execute(
    `SELECT c.id, c.name
     FROM post_categories pc
     JOIN categories c ON c.id = pc.category_id
     WHERE pc.post_id = ?
     ORDER BY c.name`,
    [post.id]
  );
  const [tagRows] = await pool.execute(
    `SELECT t.id, t.name
     FROM post_tags pt
     JOIN tags t ON t.id = pt.tag_id
     WHERE pt.post_id = ?
     ORDER BY t.name`,
    [post.id]
  );

  post.categories = catRows;
  post.tags = tagRows;
  return post;
}

async function getPostById(id) {
  const [rows] = await pool.execute(
    `SELECT p.id, p.title, p.slug, p.content_html, p.excerpt, p.featured_image_url,
            p.status, p.scheduled_at, p.published_at,
            p.meta_description, p.meta_keywords, p.created_at
     FROM posts p
     WHERE p.id = ?
     LIMIT 1`,
    [id]
  );
  const post = rows[0] || null;
  if (!post) return null;

  const [catRows] = await pool.execute(
    `SELECT c.id, c.name
     FROM post_categories pc
     JOIN categories c ON c.id = pc.category_id
     WHERE pc.post_id = ?`,
    [post.id]
  );
  const [tagRows] = await pool.execute(
    `SELECT t.id, t.name
     FROM post_tags pt
     JOIN tags t ON t.id = pt.tag_id
     WHERE pt.post_id = ?`,
    [post.id]
  );

  post.categories = catRows;
  post.tags = tagRows;
  return post;
}

async function updatePost(id, post) {
  const {
    title, slug, content, excerpt, featured_image_url,
    status, scheduled_at, published_at,
    meta_description, meta_keywords
  } = post;

  await pool.execute(
    `UPDATE posts SET
      title = ?, slug = ?, content_html = ?, excerpt = ?,
      featured_image_url = ?, status = ?, scheduled_at = ?,
      published_at = ?, meta_description = ?, meta_keywords = ?
     WHERE id = ?`,
    [
      title, slug, content, excerpt || null,
      featured_image_url || null, status, scheduled_at || null,
      published_at || null, meta_description || null,
      meta_keywords || null, id
    ]
  );
}

async function deletePost(id) {
  await pool.execute('DELETE FROM posts WHERE id = ?', [id]);
}

module.exports = {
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
  listPosts,
  listPublishedPosts,
  getPublishedPostBySlug
};

