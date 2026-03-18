/**
 * Converter Controller
 * Handles all file conversion logic
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const PDFDocument = require('pdfkit');
const { parse } = require('csv-parse/sync');
const { v4: uuidv4 } = require('uuid');
const { getConversion, getGroupedConversions } = require('../utils/conversions');
const { sanitizeFilename } = require('../utils/sanitizer');

const CONVERTED_DIR = path.join(__dirname, '..', 'converted');

/**
 * Render the converter page
 */
exports.renderHome = (req, res) => {
  const grouped = getGroupedConversions();
  res.render('index', {
    title: 'File Converter',
    grouped,
    result: null,
    error: null
  });
};

/**
 * Handle file upload and conversion
 */
exports.convertFile = async (req, res) => {
  const grouped = getGroupedConversions();
  const renderData = { title: 'File Converter', grouped, result: null, error: null };
  const toolSlug = req.body.toolSlug;

  try {
    if (!req.file) {
      renderData.error = 'Please select a file to upload.';
      return renderResultPage(req, res, toolSlug, renderData);
    }

    const conversionType = req.body.conversionType;
    if (!conversionType) {
      cleanupFile(req.file.path);
      renderData.error = 'Please select a conversion type.';
      return renderResultPage(req, res, toolSlug, renderData);
    }

    const config = getConversion(conversionType);
    if (!config) {
      cleanupFile(req.file.path);
      renderData.error = 'Invalid conversion type selected.';
      return renderResultPage(req, res, toolSlug, renderData);
    }

    // Validate extension
    const fileExt = path.extname(req.file.originalname).toLowerCase();
    if (!config.fromExt.includes(fileExt)) {
      cleanupFile(req.file.path);
      renderData.error = `File type (${fileExt}) doesn't match "${config.label}". Expected: ${config.fromExt.join(', ')}`;
      return renderResultPage(req, res, toolSlug, renderData);
    }

    // Generate output filename
    const uniqueId = uuidv4().substring(0, 8);
    const baseName = path.basename(sanitizeFilename(req.file.originalname), fileExt);
    const outputFilename = `${uniqueId}_${baseName}${config.toExt}`;
    const outputPath = path.join(CONVERTED_DIR, outputFilename);

    // ─── Route to correct converter ─────────────────────────
    await routeConversion(conversionType, config, req.file.path, outputPath);

    cleanupFile(req.file.path);

    const stats = fs.statSync(outputPath);
    const fileSizeKB = (stats.size / 1024).toFixed(1);

    renderData.result = {
      filename: outputFilename,
      originalName: req.file.originalname,
      conversionLabel: config.label,
      fileSize: fileSizeKB,
      downloadUrl: `/download/${outputFilename}`
    };
    return renderResultPage(req, res, toolSlug, renderData);

  } catch (err) {
    console.error('Conversion Error:', err.message);
    if (req.file) cleanupFile(req.file.path);
    renderData.error = `Conversion failed: ${err.message}`;
    return renderResultPage(req, res, toolSlug, renderData);
  }
};

function renderResultPage(req, res, toolSlug, renderData) {
  if (!toolSlug) return res.render('index', renderData);

  try {
    const { getToolPage } = require('../utils/toolPages');
    const tool = getToolPage(toolSlug);
    if (!tool) return res.render('index', renderData);

    const { getConversion } = require('../utils/conversions');
    const config = getConversion(tool.key);
    const acceptedExts = (config && config.fromExt) ? config.fromExt.join(', ') : '';

    const { getToolPagesList } = require('../utils/toolPages');
    const list = getToolPagesList();
    const relatedTools = (tool.related || [])
      .map(slug => list.find(p => p.slug === slug))
      .filter(Boolean);

    return res.render('tool', {
      title: tool.seoTitle,
      grouped: renderData.grouped,
      tool,
      acceptedExts,
      acceptedMimes: (config && config.fromMime) ? config.fromMime.join(',') : '',
      relatedTools,
      result: renderData.result,
      error: renderData.error
    });
  } catch (e) {
    return res.render('index', renderData);
  }
}

// ═══════════════════════════════════════════════════════════════
// CONVERSION ROUTER
// ═══════════════════════════════════════════════════════════════

async function routeConversion(type, config, inputPath, outputPath) {
  // Image conversions via Sharp
  if (config.category === 'image' && config.toExt !== '.pdf' && config.toExt !== '.svg') {
    return convertImage(inputPath, outputPath, config.toExt);
  }

  // Special image conversions
  switch (type) {
    case 'jpg-to-pdf':
    case 'image-to-pdf':
      return convertImageToPdf(inputPath, outputPath);
    case 'png-to-svg':
      return convertPngToSvg(inputPath, outputPath);

    // Document conversions
    case 'txt-to-pdf':
    case 'md-to-pdf':
      return convertTextToPdf(inputPath, outputPath);
    case 'csv-to-json':
      return convertCsvToJson(inputPath, outputPath);
    case 'json-to-txt':
      return convertJsonToTxt(inputPath, outputPath);
    case 'json-to-csv':
      return convertJsonToCsv(inputPath, outputPath);
    case 'csv-to-txt':
      return convertCsvToTxt(inputPath, outputPath);
    case 'md-to-txt':
    case 'html-to-txt':
      return convertToPlainText(inputPath, outputPath, type);
    case 'xml-to-json':
      return convertXmlToJson(inputPath, outputPath);
    case 'yaml-to-json':
      return convertYamlToJson(inputPath, outputPath);
    case 'json-to-yaml':
      return convertJsonToYaml(inputPath, outputPath);

    default:
      throw new Error(`No handler for conversion type: ${type}`);
  }
}

// ═══════════════════════════════════════════════════════════════
// IMAGE CONVERTERS
// ═══════════════════════════════════════════════════════════════

async function convertImage(inputPath, outputPath, toExt) {
  const formatMap = { '.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.webp': 'webp' };
  const format = formatMap[toExt];
  if (!format) throw new Error(`Unsupported image format: ${toExt}`);

  const options = {};
  if (format === 'jpeg') options.quality = 90;
  else if (format === 'webp') options.quality = 85;
  else if (format === 'png') options.compressionLevel = 6;

  await sharp(inputPath).toFormat(format, options).toFile(outputPath);
}

async function convertImageToPdf(inputPath, outputPath) {
  const metadata = await sharp(inputPath).metadata();
  const imgBuffer = await sharp(inputPath).jpeg({ quality: 95 }).toBuffer();

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: [metadata.width, metadata.height], margin: 0 });
    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);
    doc.image(imgBuffer, 0, 0, { width: metadata.width, height: metadata.height });
    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

async function convertPngToSvg(inputPath, outputPath) {
  // Embed the PNG as a base64 image inside an SVG
  const metadata = await sharp(inputPath).metadata();
  const buffer = fs.readFileSync(inputPath);
  const base64 = buffer.toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${metadata.width}" height="${metadata.height}">
  <image width="${metadata.width}" height="${metadata.height}" xlink:href="data:image/png;base64,${base64}"/>
</svg>`;
  fs.writeFileSync(outputPath, svg, 'utf-8');
}

// ═══════════════════════════════════════════════════════════════
// DOCUMENT CONVERTERS
// ═══════════════════════════════════════════════════════════════

async function convertTextToPdf(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    try {
      const text = fs.readFileSync(inputPath, 'utf-8');
      const doc = new PDFDocument({ size: 'A4', margins: { top: 50, bottom: 50, left: 60, right: 60 } });
      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);
      doc.fontSize(10).font('Courier').text(text, { align: 'left', lineGap: 4 });
      doc.end();
      stream.on('finish', resolve);
      stream.on('error', reject);
    } catch (err) { reject(err); }
  });
}

async function convertCsvToJson(inputPath, outputPath) {
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const records = parse(raw, { columns: true, skip_empty_lines: true, trim: true });
  fs.writeFileSync(outputPath, JSON.stringify(records, null, 2), 'utf-8');
}

async function convertJsonToTxt(inputPath, outputPath) {
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const parsed = JSON.parse(raw);
  fs.writeFileSync(outputPath, JSON.stringify(parsed, null, 2), 'utf-8');
}

async function convertJsonToCsv(inputPath, outputPath) {
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const data = JSON.parse(raw);
  const arr = Array.isArray(data) ? data : [data];
  if (arr.length === 0) throw new Error('JSON array is empty');

  const headers = Object.keys(arr[0]);
  const csvRows = [headers.join(',')];
  arr.forEach(row => {
    csvRows.push(headers.map(h => {
      let val = row[h] != null ? String(row[h]) : '';
      if (val.includes(',') || val.includes('"') || val.includes('\n')) {
        val = '"' + val.replace(/"/g, '""') + '"';
      }
      return val;
    }).join(','));
  });
  fs.writeFileSync(outputPath, csvRows.join('\n'), 'utf-8');
}

async function convertCsvToTxt(inputPath, outputPath) {
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const records = parse(raw, { columns: true, skip_empty_lines: true, trim: true });
  let output = '';
  records.forEach((row, i) => {
    output += `--- Record ${i + 1} ---\n`;
    Object.entries(row).forEach(([k, v]) => { output += `${k}: ${v}\n`; });
    output += '\n';
  });
  fs.writeFileSync(outputPath, output, 'utf-8');
}

async function convertToPlainText(inputPath, outputPath, type) {
  let text = fs.readFileSync(inputPath, 'utf-8');
  if (type === 'html-to-txt') {
    // Strip HTML tags
    text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
    text = text.replace(/<[^>]+>/g, ' ');
    text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
    text = text.replace(/\s+/g, ' ').trim();
  } else if (type === 'md-to-txt') {
    // Strip markdown syntax
    text = text.replace(/#{1,6}\s?/g, '');
    text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
    text = text.replace(/\*([^*]+)\*/g, '$1');
    text = text.replace(/__([^_]+)__/g, '$1');
    text = text.replace(/_([^_]+)_/g, '$1');
    text = text.replace(/~~([^~]+)~~/g, '$1');
    text = text.replace(/`([^`]+)`/g, '$1');
    text = text.replace(/```[\s\S]*?```/g, '');
    text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    text = text.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1');
    text = text.replace(/^[-*+]\s/gm, '');
    text = text.replace(/^\d+\.\s/gm, '');
    text = text.replace(/^>\s?/gm, '');
    text = text.replace(/^---+$/gm, '');
  }
  fs.writeFileSync(outputPath, text, 'utf-8');
}

async function convertXmlToJson(inputPath, outputPath) {
  const xml = fs.readFileSync(inputPath, 'utf-8');
  // Lightweight XML to JSON — parse tags and text content
  const result = parseXmlSimple(xml);
  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), 'utf-8');
}

/**
 * Simple recursive XML parser (no dependencies)
 */
function parseXmlSimple(xml) {
  xml = xml.replace(/<\?.*?\?>/g, '').replace(/<!--[\s\S]*?-->/g, '').trim();
  return parseNode(xml);
}

function parseNode(xml) {
  const tagMatch = xml.match(/^<(\w[\w-]*)([^>]*)>([\s\S]*)<\/\1>$/);
  if (!tagMatch) return xml.trim();

  const tagName = tagMatch[1];
  const content = tagMatch[3].trim();

  // Check if content has child tags
  const childTagRegex = /<(\w[\w-]*)([^>]*)>([\s\S]*?)<\/\1>/g;
  const children = [];
  let match;
  while ((match = childTagRegex.exec(content)) !== null) {
    children.push({ tag: match[1], full: match[0] });
  }

  if (children.length === 0) {
    return { [tagName]: content };
  }

  const obj = {};
  children.forEach(child => {
    const parsed = parseNode(child.full);
    const key = Object.keys(parsed)[0];
    const val = parsed[key];
    if (obj[key]) {
      if (!Array.isArray(obj[key])) obj[key] = [obj[key]];
      obj[key].push(val);
    } else {
      obj[key] = val;
    }
  });

  return { [tagName]: obj };
}

async function convertYamlToJson(inputPath, outputPath) {
  const yaml = fs.readFileSync(inputPath, 'utf-8');
  const result = parseYamlSimple(yaml);
  fs.writeFileSync(outputPath, JSON.stringify(result, null, 2), 'utf-8');
}

/**
 * Simple YAML parser (handles basic key: value, nested objects, arrays)
 */
function parseYamlSimple(yaml) {
  const lines = yaml.split('\n');
  const result = {};
  let currentKey = null;
  let currentIndent = 0;

  for (const line of lines) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;

    const indent = line.search(/\S/);
    const trimmed = line.trim();

    // Array item
    if (trimmed.startsWith('- ')) {
      const val = trimmed.substring(2).trim();
      if (currentKey && !Array.isArray(result[currentKey])) {
        result[currentKey] = [];
      }
      if (currentKey) {
        result[currentKey].push(parseYamlValue(val));
      }
      continue;
    }

    // Key: value
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx > 0) {
      const key = trimmed.substring(0, colonIdx).trim();
      const val = trimmed.substring(colonIdx + 1).trim();
      currentKey = key;
      currentIndent = indent;
      if (val) {
        result[key] = parseYamlValue(val);
      } else {
        result[key] = {};
      }
    }
  }

  return result;
}

function parseYamlValue(val) {
  if (val === 'true') return true;
  if (val === 'false') return false;
  if (val === 'null' || val === '~') return null;
  if (/^-?\d+$/.test(val)) return parseInt(val, 10);
  if (/^-?\d+\.\d+$/.test(val)) return parseFloat(val);
  // Remove quotes
  if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
    return val.slice(1, -1);
  }
  return val;
}

async function convertJsonToYaml(inputPath, outputPath) {
  const raw = fs.readFileSync(inputPath, 'utf-8');
  const data = JSON.parse(raw);
  const yaml = jsonToYaml(data, 0);
  fs.writeFileSync(outputPath, yaml, 'utf-8');
}

function jsonToYaml(data, indent) {
  const prefix = '  '.repeat(indent);
  let out = '';

  if (Array.isArray(data)) {
    data.forEach(item => {
      if (typeof item === 'object' && item !== null) {
        out += `${prefix}- \n${jsonToYaml(item, indent + 1)}`;
      } else {
        out += `${prefix}- ${yamlValue(item)}\n`;
      }
    });
  } else if (typeof data === 'object' && data !== null) {
    Object.entries(data).forEach(([key, val]) => {
      if (typeof val === 'object' && val !== null) {
        out += `${prefix}${key}:\n${jsonToYaml(val, indent + 1)}`;
      } else {
        out += `${prefix}${key}: ${yamlValue(val)}\n`;
      }
    });
  }

  return out;
}

function yamlValue(val) {
  if (val === null) return 'null';
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'string') {
    if (val.includes(':') || val.includes('#') || val.includes("'") || val.includes('"')) {
      return `"${val.replace(/"/g, '\\"')}"`;
    }
    return val;
  }
  return String(val);
}

// ═══════════════════════════════════════════════════════════════
// UTILITY
// ═══════════════════════════════════════════════════════════════

function cleanupFile(filePath) {
  try { if (fs.existsSync(filePath)) fs.unlinkSync(filePath); }
  catch (err) { console.error('Cleanup error:', err.message); }
}
