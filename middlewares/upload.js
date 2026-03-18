/**
 * Upload Middleware
 * Configures Multer for secure file uploads
 */

const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { sanitizeFilename } = require('../utils/sanitizer');
const { getAllowedMimeTypes } = require('../utils/conversions');

const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');
const MAX_SIZE = (parseInt(process.env.MAX_UPLOAD_SIZE_MB) || 10) * 1024 * 1024;

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    // Generate unique filename to prevent collisions
    const uniqueId = uuidv4().substring(0, 8);
    const sanitized = sanitizeFilename(file.originalname);
    const ext = path.extname(sanitized);
    const name = path.basename(sanitized, ext);
    cb(null, `${uniqueId}_${name}${ext}`);
  }
});

// File filter - server-side validation
const fileFilter = (req, file, cb) => {
  const allowed = getAllowedMimeTypes();

  // Check MIME type
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error(`File type "${file.mimetype}" is not supported. Allowed types: ${allowed.join(', ')}`), false);
  }

  // Block executable extensions
  const ext = path.extname(file.originalname).toLowerCase();
  const blocked = ['.exe', '.bat', '.cmd', '.sh', '.php', '.pl', '.py', '.rb', '.js', '.mjs', '.cjs'];
  if (blocked.includes(ext)) {
    return cb(new Error('Executable files are not allowed.'), false);
  }

  cb(null, true);
};

// Create multer instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_SIZE,
    files: 1
  }
});

module.exports = upload;
