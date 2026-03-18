/**
 * Converter Routes
 */

const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const converterController = require('../controllers/converterController');
const { getGroupedConversions, getConversion } = require('../utils/conversions');
const { getToolPage, getToolPagesList, getToolPagesGrouped } = require('../utils/toolPages');

// Landing page
router.get('/', (req, res) => {
  res.render('landing', {
    title: 'Free Online File Converter',
    toolsGrouped: getToolPagesGrouped()
  });
});

// Converter tool page
router.get('/converter', converterController.renderHome);

// ─── SEO tool pages ──────────────────────────────────────────
function renderToolPage(slug, req, res) {
  const tool = getToolPage(slug);
  if (!tool) {
    return res.status(404).render('error', {
      title: 'Page Not Found',
      message: 'This converter page does not exist.',
      code: 404
    });
  }

  // Unit converters get their own template (no file upload)
  if (tool.category === 'unit') {
    const list = getToolPagesList();
    const relatedTools = (tool.related || [])
      .map(s => list.find(p => p.slug === s))
      .filter(Boolean);
    return res.render('tool-unit', {
      title: tool.seoTitle,
      tool,
      relatedTools
    });
  }

  // File-based converters
  const grouped = getGroupedConversions();
  const config  = getConversion(tool.key);
  const acceptedExts  = (config && config.fromExt)  ? config.fromExt.join(', ')  : '';
  const acceptedMimes = (config && config.fromMime) ? config.fromMime.join(',')  : '';

  const list = getToolPagesList();
  const relatedTools = (tool.related || [])
    .map(s => list.find(p => p.slug === s))
    .filter(Boolean);

  return res.render('tool', {
    title: tool.seoTitle,
    grouped,
    tool,
    acceptedExts,
    acceptedMimes,
    relatedTools,
    result: null,
    error: null
  });
}

// All tool slugs (image + document + unit)
[
  // Image
  'jpg-to-png', 'png-to-jpg', 'png-to-webp', 'webp-to-png',
  'jpg-to-webp', 'webp-to-jpg', 'jpg-to-pdf',  'png-to-svg',
  'bmp-to-jpg', 'bmp-to-png',  'tiff-to-jpg',  'tiff-to-png',
  'gif-to-png', 'gif-to-jpg',  'svg-to-png',   'svg-to-jpg',
  'image-to-pdf',
  // Document
  'txt-to-pdf',  'csv-to-json', 'json-to-txt', 'json-to-csv',
  'csv-to-txt',  'md-to-txt',   'md-to-pdf',   'html-to-txt',
  'xml-to-json', 'yaml-to-json','json-to-yaml',
  // Unit
  'lbs-to-kg',      'kg-to-lbs',      'feet-to-meters', 'meters-to-feet',
  'miles-to-km',    'km-to-miles',    'c-to-f',         'f-to-c',
  'inches-to-cm',   'cm-to-inches',   'oz-to-grams',    'grams-to-oz'
].forEach(slug => {
  router.get(`/${slug}`, (req, res) => renderToolPage(slug, req, res));
});

// ─── Handle file upload & conversion ────────────────────────
router.post('/convert', (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      const grouped = getGroupedConversions();
      let message = err.message;
      if (err.code === 'LIMIT_FILE_SIZE') {
        const maxMB = parseInt(process.env.MAX_UPLOAD_SIZE_MB) || 10;
        message = `File is too large. Maximum allowed size is ${maxMB}MB.`;
      }
      const toolSlug = req.body.toolSlug;
      if (toolSlug && getToolPage(toolSlug)) {
        const tool    = getToolPage(toolSlug);
        const config  = getConversion(tool.key);
        const acceptedExts  = (config && config.fromExt)  ? config.fromExt.join(', ')  : '';
        const acceptedMimes = (config && config.fromMime) ? config.fromMime.join(',')  : '';
        const list = getToolPagesList();
        const relatedTools = (tool.related || []).map(s => list.find(p => p.slug === s)).filter(Boolean);
        return res.render('tool', {
          title: tool.seoTitle,
          grouped,
          tool,
          acceptedExts,
          acceptedMimes,
          relatedTools,
          result: null,
          error: message
        });
      }
      return res.render('index', { title: 'File Converter', grouped, result: null, error: message });
    }
    converterController.convertFile(req, res);
  });
});

module.exports = router;
