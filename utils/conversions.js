/**
 * Supported Conversions Configuration
 * Categories: Image, Document & Ebook, Unit Converter
 */

const CONVERSIONS = {

  // ═══════════════════════════════════════════════════════════════
  // IMAGE CONVERTER
  // ═══════════════════════════════════════════════════════════════
  'jpg-to-pdf':   { label: 'JPG → PDF',   category: 'image', fromExt: ['.jpg','.jpeg'], toExt: '.pdf',  fromMime: ['image/jpeg'], icon: 'ti-file-type-jpg', color: 'primary' },
  'jpg-to-png':   { label: 'JPG → PNG',   category: 'image', fromExt: ['.jpg','.jpeg'], toExt: '.png',  fromMime: ['image/jpeg'], icon: 'ti-file-type-jpg', color: 'primary' },
  'jpg-to-webp':  { label: 'JPG → WEBP',  category: 'image', fromExt: ['.jpg','.jpeg'], toExt: '.webp', fromMime: ['image/jpeg'], icon: 'ti-file-type-jpg', color: 'primary' },
  'png-to-jpg':   { label: 'PNG → JPG',   category: 'image', fromExt: ['.png'],         toExt: '.jpg',  fromMime: ['image/png'],  icon: 'ti-file-type-png', color: 'secondary' },
  'png-to-webp':  { label: 'PNG → WEBP',  category: 'image', fromExt: ['.png'],         toExt: '.webp', fromMime: ['image/png'],  icon: 'ti-file-type-png', color: 'secondary' },
  'png-to-svg':   { label: 'PNG → SVG',   category: 'image', fromExt: ['.png'],         toExt: '.svg',  fromMime: ['image/png'],  icon: 'ti-file-type-png', color: 'secondary' },
  'webp-to-png':  { label: 'WEBP → PNG',  category: 'image', fromExt: ['.webp'],        toExt: '.png',  fromMime: ['image/webp'], icon: 'ti-photo', color: 'info' },
  'webp-to-jpg':  { label: 'WEBP → JPG',  category: 'image', fromExt: ['.webp'],        toExt: '.jpg',  fromMime: ['image/webp'], icon: 'ti-photo', color: 'info' },
  'bmp-to-jpg':   { label: 'BMP → JPG',   category: 'image', fromExt: ['.bmp'],         toExt: '.jpg',  fromMime: ['image/bmp','image/x-ms-bmp'], icon: 'ti-photo', color: 'warning' },
  'bmp-to-png':   { label: 'BMP → PNG',   category: 'image', fromExt: ['.bmp'],         toExt: '.png',  fromMime: ['image/bmp','image/x-ms-bmp'], icon: 'ti-photo', color: 'warning' },
  'tiff-to-jpg':  { label: 'TIFF → JPG',  category: 'image', fromExt: ['.tiff','.tif'], toExt: '.jpg',  fromMime: ['image/tiff'], icon: 'ti-photo', color: 'success' },
  'tiff-to-png':  { label: 'TIFF → PNG',  category: 'image', fromExt: ['.tiff','.tif'], toExt: '.png',  fromMime: ['image/tiff'], icon: 'ti-photo', color: 'success' },
  'gif-to-png':   { label: 'GIF → PNG',   category: 'image', fromExt: ['.gif'],         toExt: '.png',  fromMime: ['image/gif'],  icon: 'ti-gif', color: 'danger' },
  'gif-to-jpg':   { label: 'GIF → JPG',   category: 'image', fromExt: ['.gif'],         toExt: '.jpg',  fromMime: ['image/gif'],  icon: 'ti-gif', color: 'danger' },
  'svg-to-png':   { label: 'SVG → PNG',   category: 'image', fromExt: ['.svg'],         toExt: '.png',  fromMime: ['image/svg+xml'], icon: 'ti-vector', color: 'primary' },
  'svg-to-jpg':   { label: 'SVG → JPG',   category: 'image', fromExt: ['.svg'],         toExt: '.jpg',  fromMime: ['image/svg+xml'], icon: 'ti-vector', color: 'primary' },
  'image-to-pdf': { label: 'Image → PDF', category: 'image', fromExt: ['.jpg','.jpeg','.png','.webp','.bmp','.gif'], toExt: '.pdf', fromMime: ['image/jpeg','image/png','image/webp','image/bmp','image/x-ms-bmp','image/gif'], icon: 'ti-file-type-pdf', color: 'danger' },

  // ═══════════════════════════════════════════════════════════════
  // DOCUMENT & EBOOK
  // ═══════════════════════════════════════════════════════════════
  'txt-to-pdf':   { label: 'TXT → PDF',   category: 'document', fromExt: ['.txt'],          toExt: '.pdf',  fromMime: ['text/plain'], icon: 'ti-file-text', color: 'danger' },
  'csv-to-json':  { label: 'CSV → JSON',  category: 'document', fromExt: ['.csv'],          toExt: '.json', fromMime: ['text/csv','application/vnd.ms-excel'], icon: 'ti-table', color: 'success' },
  'json-to-txt':  { label: 'JSON → TXT',  category: 'document', fromExt: ['.json'],         toExt: '.txt',  fromMime: ['application/json'], icon: 'ti-file-code', color: 'primary' },
  'json-to-csv':  { label: 'JSON → CSV',  category: 'document', fromExt: ['.json'],         toExt: '.csv',  fromMime: ['application/json'], icon: 'ti-file-code', color: 'primary' },
  'csv-to-txt':   { label: 'CSV → TXT',   category: 'document', fromExt: ['.csv'],          toExt: '.txt',  fromMime: ['text/csv','application/vnd.ms-excel'], icon: 'ti-table', color: 'success' },
  'md-to-txt':    { label: 'MD → TXT',    category: 'document', fromExt: ['.md'],           toExt: '.txt',  fromMime: ['text/markdown','text/plain'], icon: 'ti-markdown', color: 'info' },
  'md-to-pdf':    { label: 'MD → PDF',    category: 'document', fromExt: ['.md'],           toExt: '.pdf',  fromMime: ['text/markdown','text/plain'], icon: 'ti-markdown', color: 'info' },
  'html-to-txt':  { label: 'HTML → TXT',  category: 'document', fromExt: ['.html','.htm'],  toExt: '.txt',  fromMime: ['text/html'], icon: 'ti-brand-html5', color: 'warning' },
  'xml-to-json':  { label: 'XML → JSON',  category: 'document', fromExt: ['.xml'],          toExt: '.json', fromMime: ['text/xml','application/xml'], icon: 'ti-code', color: 'secondary' },
  'yaml-to-json': { label: 'YAML → JSON', category: 'document', fromExt: ['.yaml','.yml'],  toExt: '.json', fromMime: ['text/yaml','text/plain','application/x-yaml'], icon: 'ti-code', color: 'secondary' },
  'json-to-yaml': { label: 'JSON → YAML', category: 'document', fromExt: ['.json'],         toExt: '.yaml', fromMime: ['application/json'], icon: 'ti-file-code', color: 'primary' },

  // ═══════════════════════════════════════════════════════════════
  // UNIT CONVERTER (no file upload — in-browser)
  // ═══════════════════════════════════════════════════════════════
  'lbs-to-kg':      { label: 'Lbs → Kg',      category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-scale', color: 'warning',   unitType: 'weight', factor: 0.45359237 },
  'kg-to-lbs':      { label: 'Kg → Lbs',      category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-scale', color: 'warning',   unitType: 'weight', factor: 2.20462262 },
  'feet-to-meters': { label: 'Feet → Meters', category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-ruler-2', color: 'info',    unitType: 'length', factor: 0.3048 },
  'meters-to-feet': { label: 'Meters → Feet', category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-ruler-2', color: 'info',    unitType: 'length', factor: 3.28084 },
  'miles-to-km':    { label: 'Miles → Km',    category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-road', color: 'success',    unitType: 'length', factor: 1.60934 },
  'km-to-miles':    { label: 'Km → Miles',    category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-road', color: 'success',    unitType: 'length', factor: 0.621371 },
  'c-to-f':         { label: '°C → °F',       category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-temperature', color: 'danger', unitType: 'temp', formula: 'c-to-f' },
  'f-to-c':         { label: '°F → °C',       category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-temperature', color: 'danger', unitType: 'temp', formula: 'f-to-c' },
  'inches-to-cm':   { label: 'Inches → Cm',   category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-ruler', color: 'primary',   unitType: 'length', factor: 2.54 },
  'cm-to-inches':   { label: 'Cm → Inches',   category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-ruler', color: 'primary',   unitType: 'length', factor: 0.393701 },
  'oz-to-grams':    { label: 'Oz → Grams',    category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-scale', color: 'secondary', unitType: 'weight', factor: 28.3495 },
  'grams-to-oz':    { label: 'Grams → Oz',    category: 'unit', fromExt: [], toExt: '', fromMime: [], icon: 'ti-scale', color: 'secondary', unitType: 'weight', factor: 0.035274 },
};

function getAllowedMimeTypes() {
  const mimes = new Set();
  Object.values(CONVERSIONS).forEach(c => {
    if (c.fromMime) c.fromMime.forEach(m => mimes.add(m));
  });
  return Array.from(mimes);
}

function getConversion(key) { return CONVERSIONS[key] || null; }

function getAllConversions() {
  return Object.entries(CONVERSIONS).map(([key, val]) => ({ key, ...val }));
}

function getGroupedConversions() {
  const all = getAllConversions();
  return {
    image:    all.filter(c => c.category === 'image'),
    document: all.filter(c => c.category === 'document'),
    unit:     all.filter(c => c.category === 'unit'),
  };
}

module.exports = { CONVERSIONS, getAllowedMimeTypes, getConversion, getAllConversions, getGroupedConversions };
