/**
 * Download Routes
 * Handles converted file downloads — forces download on all devices
 */

const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

const CONVERTED_DIR = path.join(__dirname, '..', 'converted');

// MIME type map to set correct content type
const MIME_MAP = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.gif': 'image/gif', '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml', '.tiff': 'image/tiff', '.tif': 'image/tiff',
  '.pdf': 'application/pdf', '.txt': 'text/plain', '.json': 'application/json',
  '.csv': 'text/csv', '.yaml': 'text/yaml', '.yml': 'text/yaml',
};

// Download a converted file
router.get('/:filename', (req, res) => {
  const filename = path.basename(req.params.filename); // Prevent path traversal
  const filePath = path.join(CONVERTED_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).render('error', {
      title: 'File Not Found',
      message: 'The converted file was not found. It may have been automatically cleaned up. Please try converting again.',
      code: 404
    });
  }

  // Force download on all devices including mobile
  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_MAP[ext] || 'application/octet-stream';

  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  const fileStream = fs.createReadStream(filePath);
  fileStream.pipe(res);

  fileStream.on('error', (err) => {
    console.error('Download error:', err.message);
    if (!res.headersSent) {
      res.status(500).send('Download failed.');
    }
  });
});

module.exports = router;
