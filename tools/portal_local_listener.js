/**
 * tools/portal_local_listener.js
 *
 * Hardened loopback-only webhook listener that receives approved materials from n8n
 * and invokes tools/add_material_from_webhook.js without shell interpolation.
 */

const crypto = require('node:crypto');
const http = require('node:http');
const {execFileSync} = require('node:child_process');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');

const BIND_HOST = '127.0.0.1';
const DEFAULT_PORT = 7070;
const MAX_BODY_BYTES = 64 * 1024;

function digestToken(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function extractRequestToken(headers) {
  const direct = headers['x-portal-listener-token'] || headers['x-portal-token'];
  if (typeof direct === 'string' && direct.trim()) {
    return direct.trim();
  }
  const auth = headers.authorization;
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  return '';
}

function verifyToken(expectedToken, providedToken) {
  if (typeof expectedToken !== 'string' || !expectedToken.trim()) {
    return false;
  }
  if (typeof providedToken !== 'string' || !providedToken.trim()) {
    return false;
  }
  return crypto.timingSafeEqual(digestToken(expectedToken.trim()), digestToken(providedToken.trim()));
}

function createListenerServer(options = {}) {
  const tokenProvider = () => (options.token !== undefined ? options.token : process.env.PORTAL_LISTENER_TOKEN || '');
  const updaterScript = options.updaterScript || path.resolve(__dirname, 'add_material_from_webhook.js');
  const maxBodyBytes = options.maxBodyBytes || MAX_BODY_BYTES;
  const runUpdater = options.runUpdater || ((payloadPath) => execFileSync(
    process.execPath,
    [updaterScript, payloadPath],
    {encoding: 'utf-8'}
  ));

  return http.createServer((req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method !== 'POST' || req.url !== '/update-portal') {
      res.writeHead(404, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({status: 'error', error: 'Not found'}));
      return;
    }

    const expectedToken = tokenProvider();
    if (!expectedToken || !expectedToken.trim()) {
      res.writeHead(503, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({status: 'error', error: 'PORTAL_LISTENER_TOKEN is not configured'}));
      return;
    }

    const providedToken = extractRequestToken(req.headers);
    if (!verifyToken(expectedToken, providedToken)) {
      res.writeHead(401, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({status: 'error', error: 'Unauthorized'}));
      return;
    }

    const chunks = [];
    let totalBytes = 0;
    let aborted = false;

    req.on('data', chunk => {
      if (aborted) return;
      totalBytes += chunk.length;
      if (totalBytes > maxBodyBytes) {
        aborted = true;
        res.writeHead(413, {'Content-Type': 'application/json', Connection: 'close'});
        res.end(JSON.stringify({status: 'error', error: 'Payload too large'}), () => {
          req.destroy();
        });
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      const body = Buffer.concat(chunks).toString('utf-8');
      const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-listener-'));
      const tempPayloadPath = path.join(tempDir, 'webhook_payload.json');

      try {
        fs.writeFileSync(tempPayloadPath, body, 'utf-8');
        const output = runUpdater(tempPayloadPath);
        if (output) console.log(output);

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({status: 'success', message: 'Portal updated successfully!'}));
      } catch (err) {
        console.error('Error updating portal:', err.message);
        res.writeHead(500, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({status: 'error', error: err.message}));
      } finally {
        fs.rmSync(tempDir, {recursive: true, force: true});
      }
    });
  });
}

if (require.main === module) {
  if (!process.env.PORTAL_LISTENER_TOKEN || !process.env.PORTAL_LISTENER_TOKEN.trim()) {
    console.error('Refusing to start: PORTAL_LISTENER_TOKEN environment variable must be set.');
    process.exit(1);
  }
  const port = Number(process.env.PORTAL_LISTENER_PORT || DEFAULT_PORT);
  const server = createListenerServer();
  server.listen(port, BIND_HOST, () => {
    console.log(`Portal Local Listener running at http://${BIND_HOST}:${port}/update-portal`);
  });
}

module.exports = {
  BIND_HOST,
  DEFAULT_PORT,
  MAX_BODY_BYTES,
  verifyToken,
  extractRequestToken,
  createListenerServer
};
