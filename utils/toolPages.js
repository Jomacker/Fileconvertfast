const TOOL_PAGES = {

  // ═══════════════════════════════════════════════════
  // IMAGE CONVERTERS
  // ═══════════════════════════════════════════════════

  'jpg-to-png': {
    key: 'jpg-to-png', slug: 'jpg-to-png', category: 'image',
    h1: 'JPG to PNG Converter',
    seoTitle: 'JPG to PNG Converter – Convert JPG to PNG Online Free',
    description: 'Convert JPG to PNG online for free. PNG is great when you need transparency or sharper edges for graphics, logos, and UI images.',
    whenToUse: 'Use JPG → PNG when you need transparency, crisp text/lines, or when editing images that need a lossless format.',
    related: ['png-to-jpg', 'jpg-to-webp', 'webp-to-png'],
    faqs: [
      { q: 'Why convert JPG to PNG?', a: 'PNG supports transparency and uses lossless compression, which helps keep edges and text crisp for graphics and logos.' },
      { q: 'Does JPG to PNG conversion reduce image quality?', a: 'The conversion won\'t add new detail, but saving as PNG avoids additional lossy recompression and preserves current quality going forward.' },
      { q: 'What is the difference between JPG and PNG?', a: 'JPG is lossy and best for photos; PNG is lossless and supports transparency, often better for graphics and screenshots.' },
      { q: 'Can I convert JPG to PNG on mobile?', a: 'Yes. FileConvertFast works in modern mobile browsers, so you can upload and convert from your phone or tablet.' },
      { q: 'Is this JPG to PNG converter free?', a: 'Yes. You can convert files online for free without installing software.' }
    ]
  },

  'png-to-jpg': {
    key: 'png-to-jpg', slug: 'png-to-jpg', category: 'image',
    h1: 'PNG to JPG Converter',
    seoTitle: 'PNG to JPG Converter – Convert PNG to JPG Online Free',
    description: 'Convert PNG to JPG online for free. JPG is often smaller and ideal for photos and sharing.',
    whenToUse: 'Use PNG → JPG when you want smaller file sizes for photos or images that don\'t need transparency.',
    related: ['jpg-to-png', 'png-to-webp', 'webp-to-jpg'],
    faqs: [
      { q: 'Why convert PNG to JPG?', a: 'JPG files are usually smaller than PNG, which helps with faster loading and easier sharing.' },
      { q: 'Will I lose transparency converting PNG to JPG?', a: 'Yes. JPG does not support transparency, so transparent areas may become a solid background.' },
      { q: 'Is PNG to JPG conversion free?', a: 'Yes—FileConvertFast lets you convert PNG to JPG online for free.' }
    ]
  },

  'png-to-webp': {
    key: 'png-to-webp', slug: 'png-to-webp', category: 'image',
    h1: 'PNG to WEBP Converter',
    seoTitle: 'PNG to WEBP Converter – Convert PNG to WEBP Online Free',
    description: 'Convert PNG to WEBP online for free. WEBP can reduce file size while keeping good visual quality.',
    whenToUse: 'Use PNG → WEBP when you want smaller images for the web with modern browser support.',
    related: ['webp-to-png', 'jpg-to-webp', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert PNG to WEBP?', a: 'WEBP can provide smaller file sizes, helping pages load faster while keeping good quality.' },
      { q: 'Do browsers support WEBP?', a: 'Most modern browsers support WEBP. If you need maximum compatibility, consider PNG or JPG.' },
      { q: 'Is PNG to WEBP conversion free?', a: 'Yes—convert PNG to WEBP online for free with FileConvertFast.' }
    ]
  },

  'webp-to-png': {
    key: 'webp-to-png', slug: 'webp-to-png', category: 'image',
    h1: 'WEBP to PNG Converter',
    seoTitle: 'WEBP to PNG Converter – Convert WEBP to PNG Online Free',
    description: 'Convert WEBP to PNG online for free. PNG is widely supported and works great for editing and transparency.',
    whenToUse: 'Use WEBP → PNG when you need a widely supported, editable format or when working with transparency.',
    related: ['png-to-webp', 'webp-to-jpg', 'jpg-to-png'],
    faqs: [
      { q: 'Why convert WEBP to PNG?', a: 'PNG is widely supported across tools and convenient for editing and workflows that don\'t accept WEBP.' },
      { q: 'Will PNG keep transparency from WEBP?', a: 'Yes—PNG supports transparency, so transparent areas are preserved when converting.' },
      { q: 'Is WEBP to PNG conversion free?', a: 'Yes—convert WEBP to PNG online for free with FileConvertFast.' }
    ]
  },

  'jpg-to-webp': {
    key: 'jpg-to-webp', slug: 'jpg-to-webp', category: 'image',
    h1: 'JPG to WEBP Converter',
    seoTitle: 'JPG to WEBP Converter – Convert JPG to WEBP Online Free',
    description: 'Convert JPG to WEBP online for free. WEBP helps reduce file size for faster websites.',
    whenToUse: 'Use JPG → WEBP to optimize images for web performance while maintaining good quality.',
    related: ['webp-to-jpg', 'jpg-to-png', 'png-to-webp'],
    faqs: [
      { q: 'Why convert JPG to WEBP?', a: 'WEBP is often smaller than JPG, which can help your site load faster.' },
      { q: 'Is JPG to WEBP conversion free?', a: 'Yes—FileConvertFast is a free online file converter.' }
    ]
  },

  'webp-to-jpg': {
    key: 'webp-to-jpg', slug: 'webp-to-jpg', category: 'image',
    h1: 'WEBP to JPG Converter',
    seoTitle: 'WEBP to JPG Converter – Convert WEBP to JPG Online Free',
    description: 'Convert WEBP to JPG online for free. JPG is widely compatible and works well for photos.',
    whenToUse: 'Use WEBP → JPG when you need compatibility with tools or platforms that don\'t support WEBP.',
    related: ['jpg-to-webp', 'webp-to-png', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert WEBP to JPG?', a: 'JPG is supported nearly everywhere, making it ideal for compatibility.' },
      { q: 'Will I lose transparency converting WEBP to JPG?', a: 'Yes—JPG does not support transparency.' },
      { q: 'Is WEBP to JPG conversion free?', a: 'Yes—convert WEBP to JPG online for free with FileConvertFast.' }
    ]
  },

  'jpg-to-pdf': {
    key: 'jpg-to-pdf', slug: 'jpg-to-pdf', category: 'image',
    h1: 'JPG to PDF Converter',
    seoTitle: 'JPG to PDF Converter – Convert JPG to PDF Online Free',
    description: 'Convert JPG images to PDF online for free. Perfect for creating a shareable or printable PDF document from your photos.',
    whenToUse: 'Use JPG → PDF when you need to send a photo as a document, print it, or archive it in PDF format.',
    related: ['image-to-pdf', 'jpg-to-png', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert JPG to PDF?', a: 'PDF is universally supported and great for sharing, printing, and archiving images as documents.' },
      { q: 'Will converting JPG to PDF reduce quality?', a: 'FileConvertFast preserves high quality when embedding the image into the PDF.' },
      { q: 'Can I convert multiple JPGs to PDF?', a: 'Currently one file per conversion. Use the Image to PDF tool for multi-image support.' },
      { q: 'Is JPG to PDF conversion free?', a: 'Yes—convert JPG to PDF online for free with FileConvertFast.' }
    ]
  },

  'png-to-svg': {
    key: 'png-to-svg', slug: 'png-to-svg', category: 'image',
    h1: 'PNG to SVG Converter',
    seoTitle: 'PNG to SVG Converter – Convert PNG to SVG Online Free',
    description: 'Convert PNG images to SVG format online for free. SVG is scalable and perfect for web graphics and icons.',
    whenToUse: 'Use PNG → SVG when you need a scalable, resolution-independent version of your graphic for web use.',
    related: ['svg-to-png', 'svg-to-jpg', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert PNG to SVG?', a: 'SVG scales perfectly at any size, making it ideal for logos, icons, and web graphics.' },
      { q: 'Is the SVG a true vector?', a: 'The output embeds the PNG as a base64 image inside an SVG wrapper, which preserves the image at web-ready sizes.' },
      { q: 'Is PNG to SVG conversion free?', a: 'Yes—convert PNG to SVG online for free with FileConvertFast.' }
    ]
  },

  'bmp-to-jpg': {
    key: 'bmp-to-jpg', slug: 'bmp-to-jpg', category: 'image',
    h1: 'BMP to JPG Converter',
    seoTitle: 'BMP to JPG Converter – Convert BMP to JPG Online Free',
    description: 'Convert BMP images to JPG online for free. JPG files are much smaller and more compatible across devices and apps.',
    whenToUse: 'Use BMP → JPG when you need a smaller, portable image that works on any device or platform.',
    related: ['bmp-to-png', 'jpg-to-png', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert BMP to JPG?', a: 'BMP files are uncompressed and very large. JPG dramatically reduces file size, making images easier to share and store.' },
      { q: 'Will JPG look different from BMP?', a: 'JPG is lossy, so there may be minor quality differences, but at 90% quality the result is visually similar.' },
      { q: 'Is BMP to JPG conversion free?', a: 'Yes—convert BMP to JPG online for free with FileConvertFast.' }
    ]
  },

  'bmp-to-png': {
    key: 'bmp-to-png', slug: 'bmp-to-png', category: 'image',
    h1: 'BMP to PNG Converter',
    seoTitle: 'BMP to PNG Converter – Convert BMP to PNG Online Free',
    description: 'Convert BMP to PNG online for free. PNG offers lossless compression while drastically reducing file size compared to BMP.',
    whenToUse: 'Use BMP → PNG when you want a smaller lossless image that retains full quality and supports transparency.',
    related: ['bmp-to-jpg', 'png-to-jpg', 'png-to-webp'],
    faqs: [
      { q: 'Why convert BMP to PNG?', a: 'PNG compresses images losslessly, resulting in much smaller files than BMP while maintaining exact quality.' },
      { q: 'Does PNG support transparency like BMP?', a: 'PNG supports full alpha transparency, which BMP does not. Converting to PNG opens up transparency support.' },
      { q: 'Is BMP to PNG conversion free?', a: 'Yes—convert BMP to PNG online for free with FileConvertFast.' }
    ]
  },

  'tiff-to-jpg': {
    key: 'tiff-to-jpg', slug: 'tiff-to-jpg', category: 'image',
    h1: 'TIFF to JPG Converter',
    seoTitle: 'TIFF to JPG Converter – Convert TIFF to JPG Online Free',
    description: 'Convert TIFF images to JPG online for free. JPG is compact, compatible, and easy to share across all devices.',
    whenToUse: 'Use TIFF → JPG when you need to share or upload a TIFF image somewhere that requires a smaller, common format.',
    related: ['tiff-to-png', 'jpg-to-png', 'bmp-to-jpg'],
    faqs: [
      { q: 'Why convert TIFF to JPG?', a: 'TIFF files are large and not widely supported online. JPG is compact and works everywhere.' },
      { q: 'Will I lose quality converting TIFF to JPG?', a: 'There may be minor quality loss as JPG is lossy, but FileConvertFast uses high quality settings to minimize this.' },
      { q: 'Is TIFF to JPG conversion free?', a: 'Yes—convert TIFF to JPG online for free with FileConvertFast.' }
    ]
  },

  'tiff-to-png': {
    key: 'tiff-to-png', slug: 'tiff-to-png', category: 'image',
    h1: 'TIFF to PNG Converter',
    seoTitle: 'TIFF to PNG Converter – Convert TIFF to PNG Online Free',
    description: 'Convert TIFF to PNG online for free. PNG offers lossless quality and is widely supported for web and editing.',
    whenToUse: 'Use TIFF → PNG when you need lossless quality in a format that works on the web and in most image editors.',
    related: ['tiff-to-jpg', 'png-to-jpg', 'bmp-to-png'],
    faqs: [
      { q: 'Why convert TIFF to PNG?', a: 'PNG offers lossless compression and broad compatibility while significantly reducing file size compared to TIFF.' },
      { q: 'Does PNG keep TIFF quality?', a: 'Yes—PNG uses lossless compression so the converted image retains full quality.' },
      { q: 'Is TIFF to PNG conversion free?', a: 'Yes—convert TIFF to PNG online for free with FileConvertFast.' }
    ]
  },

  'gif-to-png': {
    key: 'gif-to-png', slug: 'gif-to-png', category: 'image',
    h1: 'GIF to PNG Converter',
    seoTitle: 'GIF to PNG Converter – Convert GIF to PNG Online Free',
    description: 'Convert GIF images to PNG online for free. PNG supports better color depth and lossless quality.',
    whenToUse: 'Use GIF → PNG when you want a static image with better color fidelity and lossless compression.',
    related: ['gif-to-jpg', 'png-to-jpg', 'png-to-webp'],
    faqs: [
      { q: 'Why convert GIF to PNG?', a: 'PNG supports 24-bit color and lossless compression, making it higher quality than GIF for static images.' },
      { q: 'Will the animation be kept?', a: 'No—only the first frame of an animated GIF is converted to PNG.' },
      { q: 'Is GIF to PNG conversion free?', a: 'Yes—convert GIF to PNG online for free with FileConvertFast.' }
    ]
  },

  'gif-to-jpg': {
    key: 'gif-to-jpg', slug: 'gif-to-jpg', category: 'image',
    h1: 'GIF to JPG Converter',
    seoTitle: 'GIF to JPG Converter – Convert GIF to JPG Online Free',
    description: 'Convert GIF to JPG online for free. JPG is smaller and ideal for sharing static images from GIFs.',
    whenToUse: 'Use GIF → JPG when you need a compact, shareable image from a non-animated GIF.',
    related: ['gif-to-png', 'jpg-to-png', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert GIF to JPG?', a: 'JPG files are smaller and more widely accepted for photos and image sharing platforms.' },
      { q: 'Will the animation be preserved?', a: 'No—only the first frame of the GIF is converted to a static JPG image.' },
      { q: 'Is GIF to JPG conversion free?', a: 'Yes—convert GIF to JPG online for free with FileConvertFast.' }
    ]
  },

  'svg-to-png': {
    key: 'svg-to-png', slug: 'svg-to-png', category: 'image',
    h1: 'SVG to PNG Converter',
    seoTitle: 'SVG to PNG Converter – Convert SVG to PNG Online Free',
    description: 'Convert SVG vector graphics to PNG online for free. PNG is widely supported for images and easy to use anywhere.',
    whenToUse: 'Use SVG → PNG when you need a raster image from your vector graphic for use in documents, social media, or apps.',
    related: ['png-to-svg', 'svg-to-jpg', 'png-to-jpg'],
    faqs: [
      { q: 'Why convert SVG to PNG?', a: 'PNG is raster-based and works in any application, while SVG requires specific software or browser support.' },
      { q: 'Will SVG details be preserved in PNG?', a: 'Yes—the SVG is rendered to PNG at its defined dimensions, preserving details.' },
      { q: 'Is SVG to PNG conversion free?', a: 'Yes—convert SVG to PNG online for free with FileConvertFast.' }
    ]
  },

  'svg-to-jpg': {
    key: 'svg-to-jpg', slug: 'svg-to-jpg', category: 'image',
    h1: 'SVG to JPG Converter',
    seoTitle: 'SVG to JPG Converter – Convert SVG to JPG Online Free',
    description: 'Convert SVG vector graphics to JPG online for free. JPG is compact and ideal for sharing vector-based images.',
    whenToUse: 'Use SVG → JPG when you need a shareable, compact image from a vector graphic for social media or presentations.',
    related: ['svg-to-png', 'png-to-svg', 'jpg-to-png'],
    faqs: [
      { q: 'Why convert SVG to JPG?', a: 'JPG is universally supported and much smaller, making it easy to share vector art as a photo-like image.' },
      { q: 'Does SVG to JPG preserve quality?', a: 'The SVG is rendered at its defined dimensions. Transparency will be filled with a white background since JPG does not support alpha.' },
      { q: 'Is SVG to JPG conversion free?', a: 'Yes—convert SVG to JPG online for free with FileConvertFast.' }
    ]
  },

  'image-to-pdf': {
    key: 'image-to-pdf', slug: 'image-to-pdf', category: 'image',
    h1: 'Image to PDF Converter',
    seoTitle: 'Image to PDF Converter – Convert Images to PDF Online Free',
    description: 'Convert any image (JPG, PNG, WEBP, BMP, GIF) to PDF online for free. Create professional PDF documents from photos instantly.',
    whenToUse: 'Use Image → PDF when you need to create a PDF document from any image for sharing, printing, or archiving.',
    related: ['jpg-to-pdf', 'jpg-to-png', 'png-to-jpg'],
    faqs: [
      { q: 'What image formats can be converted to PDF?', a: 'FileConvertFast supports JPG, PNG, WEBP, BMP, and GIF images for conversion to PDF.' },
      { q: 'Does the PDF keep the original image dimensions?', a: 'Yes—the PDF page is sized to match the image dimensions for a perfect fit.' },
      { q: 'Is Image to PDF conversion free?', a: 'Yes—convert images to PDF online for free with FileConvertFast.' }
    ]
  },

  // ═══════════════════════════════════════════════════
  // DOCUMENT CONVERTERS
  // ═══════════════════════════════════════════════════

  'txt-to-pdf': {
    key: 'txt-to-pdf', slug: 'txt-to-pdf', category: 'document',
    h1: 'TXT to PDF Converter',
    seoTitle: 'TXT to PDF Converter – Convert TXT to PDF Online Free',
    description: 'Convert TXT to PDF online for free. PDFs are easy to share and keep formatting consistent across devices.',
    whenToUse: 'Use TXT → PDF when you want a printable, shareable document that looks consistent on any device.',
    related: ['json-to-txt', 'csv-to-json', 'md-to-pdf'],
    faqs: [
      { q: 'Why convert TXT to PDF?', a: 'PDF is great for sharing, printing, and ensuring consistent formatting across devices.' },
      { q: 'Is TXT to PDF conversion free?', a: 'Yes—convert TXT to PDF online for free with FileConvertFast.' }
    ]
  },

  'json-to-txt': {
    key: 'json-to-txt', slug: 'json-to-txt', category: 'document',
    h1: 'JSON to TXT Converter',
    seoTitle: 'JSON to TXT Converter – Convert JSON to TXT Online Free',
    description: 'Convert JSON to TXT online for free. Useful for readability, sharing, and quick inspection.',
    whenToUse: 'Use JSON → TXT when you want a human-readable text version of JSON for review or sharing.',
    related: ['csv-to-json', 'txt-to-pdf', 'json-to-csv'],
    faqs: [
      { q: 'Why convert JSON to TXT?', a: 'TXT is easy to open anywhere and useful for sharing JSON in a readable format.' },
      { q: 'Is JSON to TXT conversion free?', a: 'Yes—convert JSON to TXT online for free with FileConvertFast.' }
    ]
  },

  'csv-to-json': {
    key: 'csv-to-json', slug: 'csv-to-json', category: 'document',
    h1: 'CSV to JSON Converter',
    seoTitle: 'CSV to JSON Converter – Convert CSV to JSON Online Free',
    description: 'Convert CSV to JSON online for free. JSON is commonly used in APIs, apps, and web development.',
    whenToUse: 'Use CSV → JSON when you need structured data for apps, APIs, or JavaScript-based workflows.',
    related: ['json-to-txt', 'txt-to-pdf', 'json-to-csv'],
    faqs: [
      { q: 'Why convert CSV to JSON?', a: 'JSON is a common format for APIs and web apps, making data easier to consume programmatically.' },
      { q: 'Does the converter use the first row as headers?', a: 'Yes—CSV headers are used as JSON field names.' },
      { q: 'Is CSV to JSON conversion free?', a: 'Yes—convert CSV to JSON online for free with FileConvertFast.' }
    ]
  },

  'json-to-csv': {
    key: 'json-to-csv', slug: 'json-to-csv', category: 'document',
    h1: 'JSON to CSV Converter',
    seoTitle: 'JSON to CSV Converter – Convert JSON to CSV Online Free',
    description: 'Convert JSON to CSV online for free. CSV is perfect for spreadsheets, data analysis, and Excel workflows.',
    whenToUse: 'Use JSON → CSV when you want to open JSON data in a spreadsheet application like Excel or Google Sheets.',
    related: ['csv-to-json', 'json-to-txt', 'csv-to-txt'],
    faqs: [
      { q: 'Why convert JSON to CSV?', a: 'CSV opens directly in Excel and Google Sheets, making it easy to analyze and visualize data.' },
      { q: 'What JSON structure is supported?', a: 'The converter works best with a JSON array of flat objects where each item represents a row.' },
      { q: 'Is JSON to CSV conversion free?', a: 'Yes—convert JSON to CSV online for free with FileConvertFast.' }
    ]
  },

  'csv-to-txt': {
    key: 'csv-to-txt', slug: 'csv-to-txt', category: 'document',
    h1: 'CSV to TXT Converter',
    seoTitle: 'CSV to TXT Converter – Convert CSV to Plain Text Online Free',
    description: 'Convert CSV to plain text online for free. Useful for reading and sharing tabular data as human-readable text.',
    whenToUse: 'Use CSV → TXT when you want a readable text version of your spreadsheet data without CSV formatting.',
    related: ['csv-to-json', 'json-to-txt', 'txt-to-pdf'],
    faqs: [
      { q: 'Why convert CSV to TXT?', a: 'Plain text is easier to read, paste into emails, or share as a quick summary of tabular data.' },
      { q: 'How is CSV formatted as TXT?', a: 'Each row becomes a labeled text block with field names and values clearly listed.' },
      { q: 'Is CSV to TXT conversion free?', a: 'Yes—convert CSV to TXT online for free with FileConvertFast.' }
    ]
  },

  'md-to-txt': {
    key: 'md-to-txt', slug: 'md-to-txt', category: 'document',
    h1: 'Markdown to TXT Converter',
    seoTitle: 'Markdown to TXT Converter – Convert MD to Plain Text Online Free',
    description: 'Convert Markdown (.md) files to plain text online for free. Strip markdown syntax for clean, readable text output.',
    whenToUse: 'Use MD → TXT when you need clean readable text from a Markdown file, without any symbols or formatting.',
    related: ['md-to-pdf', 'txt-to-pdf', 'html-to-txt'],
    faqs: [
      { q: 'Why convert Markdown to TXT?', a: 'Plain text removes all markdown symbols, making the content easier to paste into applications that don\'t render markdown.' },
      { q: 'Are headers, bold, and links removed?', a: 'Yes—the converter strips headings (#), bold (**), italics (*), links, code blocks, and other markdown syntax.' },
      { q: 'Is Markdown to TXT conversion free?', a: 'Yes—convert MD to TXT online for free with FileConvertFast.' }
    ]
  },

  'md-to-pdf': {
    key: 'md-to-pdf', slug: 'md-to-pdf', category: 'document',
    h1: 'Markdown to PDF Converter',
    seoTitle: 'Markdown to PDF Converter – Convert MD to PDF Online Free',
    description: 'Convert Markdown files to PDF online for free. Create professional, printable documents from your Markdown content.',
    whenToUse: 'Use MD → PDF when you want to share or print a Markdown document in a universally readable PDF format.',
    related: ['txt-to-pdf', 'md-to-txt', 'json-to-txt'],
    faqs: [
      { q: 'Why convert Markdown to PDF?', a: 'PDF is the standard for printable and shareable documents, and works on every device without special software.' },
      { q: 'Is the Markdown rendered before PDF creation?', a: 'The content is converted to plain text and formatted into a clean PDF using standard monospace layout.' },
      { q: 'Is Markdown to PDF conversion free?', a: 'Yes—convert MD to PDF online for free with FileConvertFast.' }
    ]
  },

  'html-to-txt': {
    key: 'html-to-txt', slug: 'html-to-txt', category: 'document',
    h1: 'HTML to TXT Converter',
    seoTitle: 'HTML to TXT Converter – Convert HTML to Plain Text Online Free',
    description: 'Convert HTML files to plain text online for free. Extract readable text content from HTML by stripping all tags.',
    whenToUse: 'Use HTML → TXT when you want the readable content of an HTML page without any tags or markup.',
    related: ['md-to-txt', 'txt-to-pdf', 'xml-to-json'],
    faqs: [
      { q: 'Why convert HTML to TXT?', a: 'Stripping HTML tags gives you clean text that can be read, searched, or pasted without any markup noise.' },
      { q: 'Are scripts and styles removed?', a: 'Yes—the converter removes all <script>, <style>, and HTML tags, leaving only the text content.' },
      { q: 'Is HTML to TXT conversion free?', a: 'Yes—convert HTML to TXT online for free with FileConvertFast.' }
    ]
  },

  'xml-to-json': {
    key: 'xml-to-json', slug: 'xml-to-json', category: 'document',
    h1: 'XML to JSON Converter',
    seoTitle: 'XML to JSON Converter – Convert XML to JSON Online Free',
    description: 'Convert XML data to JSON format online for free. JSON is lighter and easier to work with in modern web applications.',
    whenToUse: 'Use XML → JSON when you need to consume XML data in a JavaScript app, API, or modern backend system.',
    related: ['yaml-to-json', 'json-to-csv', 'json-to-txt'],
    faqs: [
      { q: 'Why convert XML to JSON?', a: 'JSON is the standard data format for web APIs and JavaScript applications, and is much easier to parse than XML.' },
      { q: 'What XML structures are supported?', a: 'The converter handles nested XML tags and converts them to nested JSON objects.' },
      { q: 'Is XML to JSON conversion free?', a: 'Yes—convert XML to JSON online for free with FileConvertFast.' }
    ]
  },

  'yaml-to-json': {
    key: 'yaml-to-json', slug: 'yaml-to-json', category: 'document',
    h1: 'YAML to JSON Converter',
    seoTitle: 'YAML to JSON Converter – Convert YAML to JSON Online Free',
    description: 'Convert YAML files to JSON online for free. JSON is widely supported across programming languages and APIs.',
    whenToUse: 'Use YAML → JSON when your app or API expects JSON but your config is in YAML format.',
    related: ['json-to-yaml', 'xml-to-json', 'json-to-csv'],
    faqs: [
      { q: 'Why convert YAML to JSON?', a: 'JSON is supported universally in web APIs and programming libraries, while YAML is primarily used for config files.' },
      { q: 'What YAML features are supported?', a: 'The converter handles key-value pairs, nested objects, arrays, strings, numbers, booleans, and null values.' },
      { q: 'Is YAML to JSON conversion free?', a: 'Yes—convert YAML to JSON online for free with FileConvertFast.' }
    ]
  },

  'json-to-yaml': {
    key: 'json-to-yaml', slug: 'json-to-yaml', category: 'document',
    h1: 'JSON to YAML Converter',
    seoTitle: 'JSON to YAML Converter – Convert JSON to YAML Online Free',
    description: 'Convert JSON to YAML online for free. YAML is more human-readable and great for configuration files.',
    whenToUse: 'Use JSON → YAML when you want a more readable config format for tools like Docker Compose, Kubernetes, or CI pipelines.',
    related: ['yaml-to-json', 'json-to-txt', 'json-to-csv'],
    faqs: [
      { q: 'Why convert JSON to YAML?', a: 'YAML is cleaner and more human-readable than JSON, which makes it popular for configuration files.' },
      { q: 'Are all JSON types converted correctly?', a: 'Yes—strings, numbers, booleans, null, arrays, and nested objects are all represented in valid YAML.' },
      { q: 'Is JSON to YAML conversion free?', a: 'Yes—convert JSON to YAML online for free with FileConvertFast.' }
    ]
  },

  // ═══════════════════════════════════════════════════
  // UNIT CONVERTERS
  // ═══════════════════════════════════════════════════

  'lbs-to-kg': {
    key: 'lbs-to-kg', slug: 'lbs-to-kg', category: 'unit',
    h1: 'Pounds to Kilograms Converter',
    seoTitle: 'Pounds to Kilograms – Convert lbs to kg Online Free',
    description: 'Convert pounds to kilograms instantly online. Free lbs to kg converter for weight, fitness, and travel.',
    whenToUse: 'Use lbs → kg when you need a weight in metric units, such as for medical records, travel, or scientific work.',
    unitFrom: 'lbs', unitTo: 'kg', unitFromLabel: 'Pounds (lbs)', unitToLabel: 'Kilograms (kg)',
    factor: 0.45359237,
    related: ['kg-to-lbs', 'oz-to-grams', 'grams-to-oz'],
    faqs: [
      { q: 'How do I convert pounds to kilograms?', a: 'Multiply the weight in pounds by 0.453592. For example, 10 lbs × 0.453592 = 4.536 kg.' },
      { q: 'How many kilograms is 1 pound?', a: '1 pound is equal to approximately 0.4536 kilograms.' },
      { q: 'Why use kg instead of lbs?', a: 'The kilogram is the standard SI unit of mass used in most countries and scientific contexts worldwide.' }
    ]
  },

  'kg-to-lbs': {
    key: 'kg-to-lbs', slug: 'kg-to-lbs', category: 'unit',
    h1: 'Kilograms to Pounds Converter',
    seoTitle: 'Kilograms to Pounds – Convert kg to lbs Online Free',
    description: 'Convert kilograms to pounds instantly online. Free kg to lbs converter for fitness, travel, and everyday use.',
    whenToUse: 'Use kg → lbs when you need to express a metric weight in US or imperial units.',
    unitFrom: 'kg', unitTo: 'lbs', unitFromLabel: 'Kilograms (kg)', unitToLabel: 'Pounds (lbs)',
    factor: 2.20462262,
    related: ['lbs-to-kg', 'oz-to-grams', 'grams-to-oz'],
    faqs: [
      { q: 'How do I convert kilograms to pounds?', a: 'Multiply the weight in kg by 2.20462. For example, 5 kg × 2.20462 = 11.023 lbs.' },
      { q: 'How many pounds is 1 kilogram?', a: '1 kilogram is equal to approximately 2.2046 pounds.' },
      { q: 'Is this converter accurate?', a: 'Yes—the conversion uses the exact factor of 2.20462262 lbs per kilogram.' }
    ]
  },

  'feet-to-meters': {
    key: 'feet-to-meters', slug: 'feet-to-meters', category: 'unit',
    h1: 'Feet to Meters Converter',
    seoTitle: 'Feet to Meters – Convert ft to m Online Free',
    description: 'Convert feet to meters instantly online. Free feet-to-meters converter for height, distance, and measurements.',
    whenToUse: 'Use feet → meters when you need a metric measurement for engineering, sports, or international communication.',
    unitFrom: 'ft', unitTo: 'm', unitFromLabel: 'Feet (ft)', unitToLabel: 'Meters (m)',
    factor: 0.3048,
    related: ['meters-to-feet', 'inches-to-cm', 'cm-to-inches'],
    faqs: [
      { q: 'How do I convert feet to meters?', a: 'Multiply the value in feet by 0.3048. For example, 6 feet × 0.3048 = 1.829 meters.' },
      { q: 'How many meters is 1 foot?', a: '1 foot equals exactly 0.3048 meters.' },
      { q: 'Why convert feet to meters?', a: 'Meters are the standard unit of length in the metric system, used in most countries worldwide.' }
    ]
  },

  'meters-to-feet': {
    key: 'meters-to-feet', slug: 'meters-to-feet', category: 'unit',
    h1: 'Meters to Feet Converter',
    seoTitle: 'Meters to Feet – Convert m to ft Online Free',
    description: 'Convert meters to feet instantly online. Free meters-to-feet converter for height, distances, and dimensions.',
    whenToUse: 'Use meters → feet when you need an imperial measurement for the US, UK, or countries using feet.',
    unitFrom: 'm', unitTo: 'ft', unitFromLabel: 'Meters (m)', unitToLabel: 'Feet (ft)',
    factor: 3.28084,
    related: ['feet-to-meters', 'cm-to-inches', 'inches-to-cm'],
    faqs: [
      { q: 'How do I convert meters to feet?', a: 'Multiply the value in meters by 3.28084. For example, 2 meters × 3.28084 = 6.562 feet.' },
      { q: 'How many feet is 1 meter?', a: '1 meter equals approximately 3.281 feet.' },
      { q: 'Is this converter accurate?', a: 'Yes—the conversion uses the precise factor of 3.28084 feet per meter.' }
    ]
  },

  'miles-to-km': {
    key: 'miles-to-km', slug: 'miles-to-km', category: 'unit',
    h1: 'Miles to Kilometers Converter',
    seoTitle: 'Miles to Kilometers – Convert miles to km Online Free',
    description: 'Convert miles to kilometers instantly online. Free miles-to-km converter for travel, running, and navigation.',
    whenToUse: 'Use miles → km when you need metric distance for international travel, running apps, or navigation.',
    unitFrom: 'miles', unitTo: 'km', unitFromLabel: 'Miles', unitToLabel: 'Kilometers (km)',
    factor: 1.60934,
    related: ['km-to-miles', 'feet-to-meters', 'meters-to-feet'],
    faqs: [
      { q: 'How do I convert miles to kilometers?', a: 'Multiply the distance in miles by 1.60934. For example, 5 miles × 1.60934 = 8.047 km.' },
      { q: 'How many kilometers is 1 mile?', a: '1 mile equals approximately 1.609 kilometers.' },
      { q: 'Why convert miles to km?', a: 'Most countries use kilometers for road distances and running events, so conversion is needed for international use.' }
    ]
  },

  'km-to-miles': {
    key: 'km-to-miles', slug: 'km-to-miles', category: 'unit',
    h1: 'Kilometers to Miles Converter',
    seoTitle: 'Kilometers to Miles – Convert km to miles Online Free',
    description: 'Convert kilometers to miles instantly online. Free km-to-miles converter for travel, running, and navigation.',
    whenToUse: 'Use km → miles when you need an imperial distance for US road signs, running events, or travel planning.',
    unitFrom: 'km', unitTo: 'miles', unitFromLabel: 'Kilometers (km)', unitToLabel: 'Miles',
    factor: 0.621371,
    related: ['miles-to-km', 'meters-to-feet', 'feet-to-meters'],
    faqs: [
      { q: 'How do I convert kilometers to miles?', a: 'Multiply the value in km by 0.621371. For example, 10 km × 0.621371 = 6.214 miles.' },
      { q: 'How many miles is 1 kilometer?', a: '1 kilometer equals approximately 0.621 miles.' },
      { q: 'Is this converter accurate?', a: 'Yes—it uses the exact factor of 0.621371 miles per kilometer.' }
    ]
  },

  'c-to-f': {
    key: 'c-to-f', slug: 'c-to-f', category: 'unit',
    h1: 'Celsius to Fahrenheit Converter',
    seoTitle: 'Celsius to Fahrenheit – Convert °C to °F Online Free',
    description: 'Convert Celsius to Fahrenheit instantly online. Free °C to °F converter for weather, cooking, and science.',
    whenToUse: 'Use °C → °F when you need to understand a temperature in Fahrenheit, such as for US weather or cooking recipes.',
    unitFrom: '°C', unitTo: '°F', unitFromLabel: 'Celsius (°C)', unitToLabel: 'Fahrenheit (°F)',
    formula: 'c-to-f',
    related: ['f-to-c', 'lbs-to-kg', 'kg-to-lbs'],
    faqs: [
      { q: 'How do I convert Celsius to Fahrenheit?', a: 'Multiply °C by 9/5 then add 32. Formula: °F = (°C × 9/5) + 32. Example: 20°C = (20 × 1.8) + 32 = 68°F.' },
      { q: 'What is 0°C in Fahrenheit?', a: '0°C (freezing point) equals 32°F.' },
      { q: 'What is 100°C in Fahrenheit?', a: '100°C (boiling point) equals 212°F.' }
    ]
  },

  'f-to-c': {
    key: 'f-to-c', slug: 'f-to-c', category: 'unit',
    h1: 'Fahrenheit to Celsius Converter',
    seoTitle: 'Fahrenheit to Celsius – Convert °F to °C Online Free',
    description: 'Convert Fahrenheit to Celsius instantly online. Free °F to °C converter for weather, cooking, and science.',
    whenToUse: 'Use °F → °C when you need to understand a US temperature in the metric system.',
    unitFrom: '°F', unitTo: '°C', unitFromLabel: 'Fahrenheit (°F)', unitToLabel: 'Celsius (°C)',
    formula: 'f-to-c',
    related: ['c-to-f', 'lbs-to-kg', 'kg-to-lbs'],
    faqs: [
      { q: 'How do I convert Fahrenheit to Celsius?', a: 'Subtract 32 then multiply by 5/9. Formula: °C = (°F − 32) × 5/9. Example: 98.6°F = (98.6 − 32) × 5/9 = 37°C.' },
      { q: 'What is 32°F in Celsius?', a: '32°F (freezing point) equals 0°C.' },
      { q: 'What is 212°F in Celsius?', a: '212°F (boiling point) equals 100°C.' }
    ]
  },

  'inches-to-cm': {
    key: 'inches-to-cm', slug: 'inches-to-cm', category: 'unit',
    h1: 'Inches to Centimeters Converter',
    seoTitle: 'Inches to Centimeters – Convert in to cm Online Free',
    description: 'Convert inches to centimeters instantly online. Free inches-to-cm converter for measurements, clothing, and screens.',
    whenToUse: 'Use inches → cm when you need metric measurements for clothing sizes, screen dimensions, or international standards.',
    unitFrom: 'in', unitTo: 'cm', unitFromLabel: 'Inches (in)', unitToLabel: 'Centimeters (cm)',
    factor: 2.54,
    related: ['cm-to-inches', 'feet-to-meters', 'meters-to-feet'],
    faqs: [
      { q: 'How do I convert inches to centimeters?', a: 'Multiply inches by 2.54. For example, 6 inches × 2.54 = 15.24 cm.' },
      { q: 'How many centimeters is 1 inch?', a: '1 inch equals exactly 2.54 centimeters.' },
      { q: 'Why convert inches to cm?', a: 'Most countries use centimeters for measurements in clothing, manufacturing, and everyday life.' }
    ]
  },

  'cm-to-inches': {
    key: 'cm-to-inches', slug: 'cm-to-inches', category: 'unit',
    h1: 'Centimeters to Inches Converter',
    seoTitle: 'Centimeters to Inches – Convert cm to in Online Free',
    description: 'Convert centimeters to inches instantly online. Free cm-to-inches converter for measurements, clothing, and screens.',
    whenToUse: 'Use cm → inches when you need imperial measurements for US clothing sizes, screen specs, or construction.',
    unitFrom: 'cm', unitTo: 'in', unitFromLabel: 'Centimeters (cm)', unitToLabel: 'Inches (in)',
    factor: 0.393701,
    related: ['inches-to-cm', 'meters-to-feet', 'feet-to-meters'],
    faqs: [
      { q: 'How do I convert centimeters to inches?', a: 'Multiply cm by 0.393701. For example, 30 cm × 0.393701 = 11.811 inches.' },
      { q: 'How many inches is 1 centimeter?', a: '1 centimeter equals approximately 0.394 inches.' },
      { q: 'Is this converter accurate?', a: 'Yes—it uses the precise factor of 0.393701 inches per centimeter.' }
    ]
  },

  'oz-to-grams': {
    key: 'oz-to-grams', slug: 'oz-to-grams', category: 'unit',
    h1: 'Ounces to Grams Converter',
    seoTitle: 'Ounces to Grams – Convert oz to g Online Free',
    description: 'Convert ounces to grams instantly online. Free oz-to-grams converter for cooking, nutrition, and shipping.',
    whenToUse: 'Use oz → grams when you need metric weight for cooking recipes, nutrition labels, or postal/shipping weights.',
    unitFrom: 'oz', unitTo: 'g', unitFromLabel: 'Ounces (oz)', unitToLabel: 'Grams (g)',
    factor: 28.3495,
    related: ['grams-to-oz', 'lbs-to-kg', 'kg-to-lbs'],
    faqs: [
      { q: 'How do I convert ounces to grams?', a: 'Multiply ounces by 28.3495. For example, 4 oz × 28.3495 = 113.4 grams.' },
      { q: 'How many grams is 1 ounce?', a: '1 ounce equals approximately 28.35 grams.' },
      { q: 'Why convert oz to grams?', a: 'Grams are used in most cooking and nutrition contexts worldwide, especially for precise measurements.' }
    ]
  },

  'grams-to-oz': {
    key: 'grams-to-oz', slug: 'grams-to-oz', category: 'unit',
    h1: 'Grams to Ounces Converter',
    seoTitle: 'Grams to Ounces – Convert g to oz Online Free',
    description: 'Convert grams to ounces instantly online. Free grams-to-oz converter for cooking, nutrition, and everyday use.',
    whenToUse: 'Use grams → oz when you need a weight in US imperial ounces from a metric gram measurement.',
    unitFrom: 'g', unitTo: 'oz', unitFromLabel: 'Grams (g)', unitToLabel: 'Ounces (oz)',
    factor: 0.035274,
    related: ['oz-to-grams', 'kg-to-lbs', 'lbs-to-kg'],
    faqs: [
      { q: 'How do I convert grams to ounces?', a: 'Multiply grams by 0.035274. For example, 100 g × 0.035274 = 3.527 oz.' },
      { q: 'How many ounces is 1 gram?', a: '1 gram equals approximately 0.0353 ounces.' },
      { q: 'Is this converter accurate?', a: 'Yes—it uses the exact factor of 0.035274 oz per gram.' }
    ]
  }
};

function getToolPage(slug) {
  return TOOL_PAGES[slug] || null;
}

function getToolPagesList() {
  return Object.values(TOOL_PAGES).map(p => ({
    slug: p.slug,
    key: p.key,
    h1: p.h1,
    seoTitle: p.seoTitle,
    description: p.description,
    category: p.category || 'image'
  }));
}

function getToolPagesGrouped() {
  const all = getToolPagesList();
  return {
    image:    all.filter(t => t.category === 'image'),
    document: all.filter(t => t.category === 'document'),
    unit:     all.filter(t => t.category === 'unit')
  };
}

module.exports = { getToolPage, getToolPagesList, getToolPagesGrouped };
