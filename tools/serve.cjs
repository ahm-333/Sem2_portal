/* npm start: shows the site on this computer only, at the same addresses as GitHub Pages.
 *
 *   node tools/serve.cjs          the sources
 *   node tools/serve.cjs dist     the packaged site (after npm run build && npm run package)
 */
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.cpp': 'text/plain; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
};
const PRIVATE_FOLDERS = ['automation', 'docs', 'node_modules', 'test-results', 'tests', 'tools'];

// The file behind an address, or null when the site would not serve it.
function fileFor(root, address) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(address, 'http://localhost').pathname).replace(/^\/Sem2_portal\//, '/');
  } catch {
    return null;
  }
  const parts = pathname.split('/').slice(1);
  const file = path.join(root, ...parts, pathname.endsWith('/') ? 'index.html' : '');
  const isHidden = parts.some(part => part.startsWith('.')) || PRIVATE_FOLDERS.includes(parts[0]);
  return !isHidden && file.startsWith(root + path.sep) ? file : null;
}

function createSiteServer(root) {
  return http.createServer((request, response) => {
    const file = fileFor(root, request.url);
    const fail = (status, message) => {
      response.writeHead(status, {'Content-Type': 'text/plain; charset=utf-8'});
      response.end(message);
    };
    if (!['GET', 'HEAD'].includes(request.method)) return fail(405, 'Method not allowed');
    if (!file) return fail(404, 'Not found');
    fs.readFile(file, (error, bytes) => {
      if (error) return fail(404, 'Not found');
      response.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Content-Length': bytes.length,
        'Cache-Control': 'no-cache'
      });
      response.end(request.method === 'HEAD' ? undefined : bytes);
    });
  });
}

if (require.main === module) {
  const root = path.resolve(__dirname, '..', process.argv[2] || '.');
  const port = Number(process.env.PORT || 8765);
  createSiteServer(root).listen(port, '127.0.0.1', () => console.log(`Portal: http://127.0.0.1:${port}/`));
}

module.exports = {createSiteServer};
