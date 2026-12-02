// Controlled probe for study indexes and interactive study pages.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const browserOptions = require('../education-preview/os/browser-options.cjs');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

const STUDY_ROUTES = [
  'study/arch/index.html',
  'study/db/index.html',
  'study/ds/index.html',
  'study/cg/index.html',
  'study/db/lesson.html?lecture=2',
  'study/ds/lecture-2.html',
  'study/cg/chapter-1.html',
  'study/arch/chapter-7.html'
];

function parseOutArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith('--out=')) return argv[i].slice('--out='.length);
  }
  return '';
}

function resolveOutFile(root) {
  const label = process.env.PORTAL_STUDY_LABEL || 'study-probe';
  const outArg = parseOutArg(process.argv.slice(2));
  if (outArg) return path.resolve(outArg);
  if (process.env.PORTAL_STUDY_OUT) return path.resolve(process.env.PORTAL_STUDY_OUT);
  if (process.env.PORTAL_TEST_OUTPUT) {
    return path.join(path.resolve(process.env.PORTAL_TEST_OUTPUT), 'performance', 'study', `${label}.json`);
  }
  return path.join(root, 'test-results', 'performance', 'study', `${label}.json`);
}

function startStaticServer(root) {
  const server = http.createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400);
      res.end();
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      res.end();
      return;
    }
    const relative = pathname.replace(/^\/Sem2_portal\//, '/');
    const target = path.resolve(root, '.' + relative + (relative.endsWith('/') ? 'index.html' : ''));
    if (!target.startsWith(root + path.sep)) {
      res.writeHead(403);
      res.end();
      return;
    }
    fs.readFile(target, (err, bytes) => {
      if (err) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.setHeader('Content-Type', MIME_TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.end(req.method === 'HEAD' ? undefined : bytes);
    });
  });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function main() {
  const root = path.resolve(__dirname, '..');
  const outFile = resolveOutFile(root);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  const server = process.env.PORTAL_STUDY_URL ? null : await startStaticServer(root);
  const base = process.env.PORTAL_STUDY_URL || `http://127.0.0.1:${server.address().port}/Sem2_portal/`;
  const baseOrigin = new URL(base).origin;
  const browser = await chromium.launch({
    ...browserOptions,
    args: process.env.CI ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : (browserOptions.args || [])
  });

  const records = [];
  let hasErrors = false;

  try {
    for (const route of STUDY_ROUTES) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
      await context.route(/^https:\/\//, r => (new URL(r.request().url()).origin === baseOrigin ? r.continue() : r.abort()));
      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', err => pageErrors.push(err.message));

      try {
        const response = await page.goto(new URL(route, base).href, { waitUntil: 'load' });
        const httpStatus = response ? response.status() : 0;
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);

        const desktopStats = await page.evaluate(() => ({
          title: document.title,
          domNodes: document.querySelectorAll('*').length,
          overflowPx1440: Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth))
        }));

        await page.setViewportSize({ width: 320, height: 720 });
        await page.waitForTimeout(150);
        const overflowPx320 = await page.evaluate(() => Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)));

        const record = {
          route,
          httpStatus,
          title: desktopStats.title,
          domNodes: desktopStats.domNodes,
          overflowPx1440: desktopStats.overflowPx1440,
          overflowPx320,
          consoleErrors,
          pageErrors
        };
        records.push(record);

        const routeFailed = httpStatus >= 400 || httpStatus === 0 || consoleErrors.length > 0 || pageErrors.length > 0;
        if (routeFailed) hasErrors = true;

        console.log(
          route,
          routeFailed ? `ERROR status=${httpStatus} console=${consoleErrors.length} page=${pageErrors.length}` : 'OK',
          `overflow320=${overflowPx320}px`
        );
      } finally {
        await page.close().catch(() => {});
        await context.close().catch(() => {});
      }
    }

    const report = {
      generatedAt: new Date().toISOString(),
      baseUrl: base,
      routes: records,
      summary: {
        total: records.length,
        passed: records.filter(r => r.httpStatus < 400 && r.httpStatus > 0 && !r.consoleErrors.length && !r.pageErrors.length).length,
        runtimeErrors: records.reduce((sum, r) => sum + r.consoleErrors.length + r.pageErrors.length, 0),
        maxOverflowPx320: records.reduce((max, r) => Math.max(max, r.overflowPx320), 0)
      }
    };
    fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
    console.log(outFile);

    if (hasErrors) process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
    if (server) await new Promise(resolve => server.close(resolve));
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
