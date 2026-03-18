/**
 * Cleanup Utility
 * Automatically removes old uploaded and converted files
 */

const fs = require('fs');
const path = require('path');

const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');
const CONVERTED_DIR = path.join(__dirname, '..', 'converted');

// Max age in milliseconds (default 10 minutes)
const MAX_AGE_MS = (parseInt(process.env.MAX_FILE_AGE_MINUTES) || 10) * 60 * 1000;
// Cleanup interval (default 5 minutes)
const INTERVAL_MS = (parseInt(process.env.CLEANUP_INTERVAL_MINUTES) || 5) * 60 * 1000;

/**
 * Remove files older than MAX_AGE_MS from a directory
 */
function cleanDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) return;

  const files = fs.readdirSync(dirPath);
  const now = Date.now();

  files.forEach(file => {
    // Skip .gitkeep
    if (file === '.gitkeep') return;

    const filePath = path.join(dirPath, file);
    try {
      const stat = fs.statSync(filePath);
      if (now - stat.mtimeMs > MAX_AGE_MS) {
        fs.unlinkSync(filePath);
        console.log(`🗑️  Cleaned up: ${file}`);
      }
    } catch (err) {
      console.error(`Cleanup error for ${file}:`, err.message);
    }
  });
}

/**
 * Run cleanup on both directories
 */
function runCleanup() {
  cleanDirectory(UPLOADS_DIR);
  cleanDirectory(CONVERTED_DIR);
}

/**
 * Schedule periodic cleanup
 */
function scheduleCleanup() {
  // Ensure directories exist
  [UPLOADS_DIR, CONVERTED_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Run cleanup on interval
  setInterval(runCleanup, INTERVAL_MS);
  console.log(`🧹 File cleanup scheduled every ${INTERVAL_MS / 60000} minutes`);
}

module.exports = { scheduleCleanup, runCleanup };
