/**
 * File Sanitizer Utility
 * Sanitizes filenames to prevent security issues
 */

const path = require('path');

/**
 * Sanitize a filename - remove dangerous characters, path traversals, etc.
 */
function sanitizeFilename(filename) {
  // Remove path components
  let clean = path.basename(filename);
  // Remove null bytes
  clean = clean.replace(/\0/g, '');
  // Replace spaces with underscores
  clean = clean.replace(/\s+/g, '_');
  // Remove anything that isn't alphanumeric, dash, underscore, or dot
  clean = clean.replace(/[^a-zA-Z0-9._-]/g, '');
  // Prevent hidden files
  clean = clean.replace(/^\.+/, '');
  // Limit length
  if (clean.length > 200) {
    const ext = path.extname(clean);
    clean = clean.substring(0, 200 - ext.length) + ext;
  }
  return clean || 'unnamed_file';
}

module.exports = { sanitizeFilename };
