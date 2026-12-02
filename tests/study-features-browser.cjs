const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const playwright = require('playwright');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

const VALID_ENGINES = new Set(['chromium', 'msedge', 'firefox', 'webkit']);

const root = path.resolve(__dirname, '..');
const output = path.resolve(process.env.PORTAL_TEST_OUTPUT || path.join(root, 'test-results'));
fs.mkdirSync(output, { recursive: true });

for (const entry of fs.readdirSync(output)) {
  if (/^study-.*\.png$/i.test(entry)) {
    fs.rmSync(path.join(output, entry), { force: true });
  }
}

const filterPattern = process.env.PORTAL_STUDY_FILTER || process.env.PORTAL_TEST_FILTER || '.*';
const filter = new RegExp(filterPattern);
const engineName = (process.env.PORTAL_STUDY_ENGINE || 'chromium').trim().toLowerCase();

if (!VALID_ENGINES.has(engineName)) {
  console.error(`Error: invalid PORTAL_STUDY_ENGINE "${process.env.PORTAL_STUDY_ENGINE}". Expected one of: ${[...VALID_ENGINES].join(', ')}`);
  process.exit(1);
}

function resolveLaunchConfig(targetEngine) {
  if (targetEngine === 'firefox' || targetEngine === 'webkit') {
    return {
      browserType: playwright[targetEngine],
      channelUsed: null,
      launchOptions: { headless: true }
    };
  }

  const rawChannel = String(process.env.PORTAL_BROWSER_CHANNEL || '').trim();
  const normalizedChannel = rawChannel.toLowerCase();
  let channel = null;
  if (targetEngine === 'msedge') {
    channel = 'msedge';
  } else if (rawChannel && normalizedChannel !== 'chromium' && normalizedChannel !== 'default') {
    channel = rawChannel;
  }

  return {
    browserType: playwright.chromium,
    channelUsed: channel,
    launchOptions: {
      headless: true,
      ...(channel ? { channel } : {}),
      ...(process.env.CI ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {})
    }
  };
}

const results = [];
let browser, server, base;

async function scenario(name, fn, options = {}) {
  if (!filter.test(name)) return;
  const failurePng = path.join(output, 'study-' + name + '.png');
  fs.rmSync(failurePng, { force: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ...options
  });
  await context.route('https://**', route => route.abort());
  await context.addInitScript(() => {
    if (location.hostname === '127.0.0.1') {
      localStorage.setItem('sem2_first_visit_configured', 'true');
      window.sessionStorage.setItem('sem2-studio-rift-intro-v3', 'seen');
    }
  });

  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const go = async route => {
    await page.goto(base + route, { waitUntil: 'load' });
  };

  try {
    await fn({ page, context, go, errors });
    results.push({ name, passed: true });
    console.log('PASS', name);
  } catch (e) {
    results.push({ name, passed: false, error: e.stack, errors });
    await page.screenshot({ path: failurePng }).catch(() => {});
    console.log('FAIL', name, e.message.slice(0, 180));
  } finally {
    await page.evaluate(() => {
      document.querySelectorAll('iframe').forEach(frame => {
        try { frame.src = 'about:blank'; } catch {}
      });
    }).catch(() => {});
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}

async function main() {
  server = http.createServer((req, res) => {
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

  const requestedPort = Number(process.env.PORTAL_TEST_PORT) || 0;
  await new Promise(resolve => server.listen(requestedPort, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/Sem2_portal/`;

  const { browserType, channelUsed, launchOptions } = resolveLaunchConfig(engineName);
  browser = await browserType.launch(launchOptions);
  const browserVersion = browser.version();

  const featuresDir = path.join(__dirname, 'study-features');
  if (fs.existsSync(featuresDir)) {
    const files = fs.readdirSync(featuresDir).filter(f => f.endsWith('.cjs')).sort();
    for (const file of files) {
      const featureModule = require(path.join(featuresDir, file));
      if (typeof featureModule.register === 'function') {
        await featureModule.register({ scenario });
      }
    }
  }

  const failed = results.filter(r => !r.passed);
  const passedCount = results.length - failed.length;
  const report = {
    generatedAt: new Date().toISOString(),
    engine: engineName,
    channel: channelUsed,
    browserVersion,
    filter: filterPattern,
    total: results.length,
    passed: passedCount,
    failed: failed.length,
    results
  };
  fs.writeFileSync(path.join(output, 'study-features-results.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(output, `study-features-${engineName}-results.json`), JSON.stringify(report, null, 2));

  console.log(`[${engineName} ${browserVersion}] ${passedCount}/${results.length} study feature scenarios passed`);
  if (results.length === 0) {
    console.error(`Error: study feature filter (${filterPattern}) matched 0 scenarios`);
    process.exitCode = 1;
  }
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
}).finally(async () => {
  if (browser) await browser.close().catch(() => {});
  if (server) await new Promise(resolve => server.close(resolve));
});
