const http = require('http');
const fs = require('fs');
const path = require('path');
const { createServer } = require('http-server');

// URL mapping for clean URLs
const urlMap = {
  '/privacy-policy': '/pages/privacy_policy_page.html',
  '/terms-of-service': '/pages/terms_of_service_page.html',
  '/cookies-policy': '/pages/cookie_policy_page.html',
  '/cookie-policy': '/pages/cookie_policy_page.html',
  '/partner-resources': '/pages/partner_resources_page.html',
  '/media-kit': '/pages/media_kit_page.html',
};

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  
  // Handle clean URLs
  if (urlMap[req.url]) {
    filePath = '.' + urlMap[req.url];
  }
  
  // Default to index.html for root
  if (filePath === './') {
    filePath = './index.html';
  }
  
  // Remove query string
  filePath = filePath.split('?')[0];
  
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // Try 404 page
        fs.readFile('./pages/404_error_page.html', (error404, content404) => {
          if (error404) {
            res.writeHead(404);
            res.end('File not found!', 'utf-8');
          } else {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(content404, 'utf-8');
          }
        });
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log('Clean URLs enabled:');
  console.log('  /privacy-policy');
  console.log('  /terms-of-service');
  console.log('  /cookies-policy');
  console.log('  /partner-resources');
  console.log('  /media-kit');
});

