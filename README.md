# File Converter System

A modern, production-ready file converter web application built with Node.js and Express. Features a beautiful dashboard-style UI inspired by the Flexy Bootstrap Lite admin template.

## Features

- **Image Conversions:** JPG↔PNG, PNG↔WEBP, JPG↔WEBP
- **Document Conversions:** TXT→PDF, JSON→TXT, CSV→JSON
- **Drag & Drop** file upload with preview
- **File validation** (type, size, security)
- **Auto-cleanup** of temporary files
- **Responsive** design for mobile and desktop
- **Secure** - filename sanitization, MIME validation, upload limits

## Supported Conversions

| From    | To     | Category |
| ------- | ------ | -------- |
| JPG     | PNG    | Image    |
| PNG     | JPG    | Image    |
| PNG     | WEBP   | Image    |
| WEBP    | PNG    | Image    |
| JPG     | WEBP   | Image    |
| WEBP    | JPG    | Image    |
| TXT     | PDF    | Document |
| JSON    | TXT    | Document |
| CSV     | JSON   | Document |

## How to Install

```bash
npm install
```

## How to Run on Localhost

```bash
npm start
```

Then open your browser to: **http://localhost:3000**

## How to Deploy on Hostinger

### Step 1: Prepare the ZIP

1. Open the project folder
2. Select **ALL files and folders** inside the project root (NOT the parent folder itself)
3. Compress/ZIP them
4. The ZIP should open directly to files like:
   ```
   app.js
   package.json
   views/
   public/
   routes/
   ...
   ```
   **NOT** like:
   ```
   file-converter/app.js
   ```

### Step 2: Upload to Hostinger

1. Log in to your Hostinger account
2. Go to **Hosting** → Select your plan
3. Go to **Advanced** → **Node.js** section
4. Set the **Application Root** to `public_html` (or your preferred directory)
5. Set the **Application Startup File** to `app.js`
6. Set **Node.js version** to 16+ (18 recommended)
7. Upload your ZIP file via **File Manager** to the application root
8. Extract the ZIP in the application root
9. Open the **Terminal** or use SSH and run:
   ```bash
   cd ~/public_html
   npm install --production
   ```
10. Restart the Node.js application from the control panel

### Step 3: Environment Variables

Copy `.env.example` to `.env` and adjust if needed:
```bash
cp .env.example .env
```

## Project Structure

```
├── app.js                  # Main entry point
├── package.json            # Dependencies & scripts
├── .env.example            # Environment config template
├── .gitignore              # Git ignore rules
├── README.md               # This file
├── controllers/
│   └── converterController.js  # Conversion logic
├── routes/
│   ├── converter.js        # Upload & convert routes
│   └── download.js         # Download routes
├── middlewares/
│   └── upload.js           # Multer upload config
├── utils/
│   ├── cleanup.js          # Auto file cleanup
│   ├── conversions.js      # Supported formats config
│   └── sanitizer.js        # Filename sanitizer
├── views/
│   ├── index.ejs           # Main converter page
│   ├── error.ejs           # Error page
│   └── partials/
│       ├── header.ejs      # Layout header + sidebar
│       └── footer.ejs      # Layout footer
├── public/
│   ├── css/
│   │   └── styles.css      # Custom styles
│   ├── js/
│   │   └── app.js          # Client-side JS
│   └── images/
│       └── favicon.svg     # Favicon
├── uploads/                # Temporary upload storage
└── converted/              # Temporary converted files
```

## Limitations

- Maximum upload size: **10MB** (configurable in `.env`)
- Files are auto-deleted after **10 minutes** (configurable)
- Only one file conversion at a time
- Image conversions use **Sharp** (requires Node.js 16+)
- PDF generation uses **PDFKit** (basic text formatting only)

## Troubleshooting

### "Cannot find module 'sharp'"
Run `npm install` again. Sharp requires native binaries — make sure your Node.js version is 16+.

### Files not uploading
- Check that the `uploads/` and `converted/` directories exist and are writable
- Check upload size limits in `.env`

### Hostinger shows 502 or application not starting
- Make sure the startup file is set to `app.js`
- Check that `npm install` completed without errors
- Verify Node.js version is 16 or higher
- Check the error logs in Hostinger control panel

### Port issues on Hostinger
The app uses `process.env.PORT || 3000`. Hostinger will assign the correct port automatically.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **View Engine:** EJS
- **Image Processing:** Sharp
- **PDF Generation:** PDFKit
- **CSV Parsing:** csv-parse
- **File Upload:** Multer
- **UI:** Bootstrap 5.3 + Custom CSS (Flexy-inspired)
- **Icons:** Tabler Icons
- **Font:** DM Sans
