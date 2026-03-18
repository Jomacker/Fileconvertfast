const pool = require('./mysql');

/**
 * Get a single admin by email.
 * SELECT * FROM admins WHERE email = ?
 */
async function findAdminByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, email, password_hash, created_at FROM admins WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

/**
 * Insert a new admin.
 * INSERT INTO admins (email, password_hash) VALUES (?, ?)
 */
async function insertAdmin(email, passwordHash) {
  const [result] = await pool.execute(
    'INSERT INTO admins (email, password_hash) VALUES (?, ?)',
    [email, passwordHash]
  );
  return result.insertId;
}

module.exports = { findAdminByEmail, insertAdmin };