/**
 * File Converter System - Main Entry Point
 * A modern file converter web app built with Node.js & Express
 */
require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST,      // 127.0.0.1
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection error:', err.message);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

module.exports = db;


const express = require('express');
const path = require('path');
const { scheduleCleanup } = require('./utils/cleanup');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = process.env.PORT || 3000;

// ─── View Engine Setup ───────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── Static Files ────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));
app.use('/converted', express.static(path.join(__dirname, 'converted')));

// ─── Body Parsers ────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// ─── Routes ──────────────────────────────────────────────────
const converterRoutes = require('./routes/converter');
const downloadRoutes = require('./routes/download');
const pagesRoutes = require('./routes/pages');
const adminRoutes = require('./routes/admin');

app.use('/', converterRoutes);
app.use('/download', downloadRoutes);
app.use('/', pagesRoutes);
app.use('/admin', adminRoutes);
// ─── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.',
    code: 404
  });
});

// ─── Global Error Handler ────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  res.status(500).render('error', {
    title: 'Server Error',
    message: err.message || 'Something went wrong on the server.',
    code: 500
  });
});

// ─── Start Server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ File Converter System running on http://localhost:${PORT}`);
});

// ─── Schedule automatic cleanup of old files ─────────────────
scheduleCleanup();
