/**
 * Blog Featured Image Upload (admin)
 */
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const { sanitizeFilename } = require('../utils/sanitizer');

const DEST_DIR = path.join(__dirname, '..', 'public', 'uploads', 'blog');
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function ensureDir() {
  try {
    fs.mkdirSync(DEST_DIR, { recursive: true });
  } catch (_) {
    // ignore
  }
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    ensureDir();
    cb(null, DEST_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4().substring(0, 8);
    const sanitized = sanitizeFilename(file.originalname);
    const ext = path.extname(sanitized).toLowerCase();
    const name = path.basename(sanitized, ext);
    cb(null, `${uniqueId}_${name}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype || !file.mimetype.startsWith('image/')) {
    return cb(new Error('Only image uploads are allowed.'), false);
  }
  cb(null, true);
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE, files: 1 }
});

