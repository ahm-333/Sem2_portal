// Cross-engine study performance and guard telemetry probe.
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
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

const CORE_SURFACES = [
  'index.html',
  'subject.html?id=database-systems',
  'study/db/lesson.html?lecture=2',
  'study/ds/lecture-2.html'
];

const RUNS_PER_MODE = 3;

function parseOutArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith('--out=')) return argv[i].slice('--out='.length);
  }
  return '';
}

function resolveOutFile(root, engineName) {
  const outArg = parseOutArg(process.argv.slice(2));
  if (outArg) return path.resolve(outArg);
  if (process.env.PORTAL_PERF_OUT) return path.resolve(process.env.PORTAL_PERF_OUT);
  const label = process.env.PORTAL_PROBE_LABEL || `study-performance-${engineName}`;
  if (process.env.PORTAL_TEST_OUTPUT) {
    return path.join(path.resolve(process.env.PORTAL_TEST_OUTPUT), 'performance', `${label}.json`);
  }
  return path.join(root, 'test-results', 'performance', `${label}.json`);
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

function round2(value) {
  return Math.round(value * 100) / 100;
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? round2((sorted[mid - 1] + sorted[mid]) / 2)
    : round2(sorted[mid]);
}

function summarizeRuns(runs) {
  const keys = [
    'domContentLoadedMs',
    'loadEventMs',
    'domNodes',
    'requests',
    'transferKB',
    'decodedKB'
  ];
  const summary = {};
  for (const key of keys) {
    summary[key] = median(runs.map(r => r[key]));
  }
  return summary;
}

function startStaticServer(root, requestedPort) {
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
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.end(req.method === 'HEAD' ? undefined : bytes);
    });
  });
  return new Promise(resolve => {
    server.listen(requestedPort, '127.0.0.1', () => resolve(server));
  });
}

async function prepareContext(browser, viewport, baseUrl, externalBlocked, options = {}) {
  const { blockExternal = true } = options;
  const context = await browser.newContext({ viewport });
  if (blockExternal) {
    await context.route(/^https:\/\//, route => {
      const reqUrl = route.request().url();
      if (baseUrl.protocol === 'https:' && new URL(reqUrl).origin === baseUrl.origin) {
        return route.continue();
      }
      externalBlocked.push(reqUrl);
      return route.abort();
    });
  }
  await context.addInitScript(() => {
    try {
      localStorage.setItem('sem2_first_visit_configured', 'true');
      window.sessionStorage.setItem('sem2-studio-rift-intro-v3', 'seen');
    } catch {}
  });
  return context;
}

async function measureSurfaceRun(context, base, route) {
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));

  try {
    await page.goto(new URL(route, base).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const raw = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const resources = performance.getEntriesByType('resource');
      const transferBytes = (nav ? nav.transferSize || 0 : 0) +
        resources.reduce((sum, item) => sum + (item.transferSize || 0), 0);
      const decodedBytes = (nav ? nav.decodedBodySize || 0 : 0) +
        resources.reduce((sum, item) => sum + (item.decodedBodySize || 0), 0);
      return {
        domContentLoadedMs: nav ? nav.domContentLoadedEventEnd : 0,
        loadEventMs: nav ? nav.loadEventEnd : 0,
        domNodes: document.querySelectorAll('*').length,
        requests: (nav ? 1 : 0) + resources.length,
        transferBytes,
        decodedBytes,
        lazyLibraryInitialRows: document.querySelectorAll('#library-results .studio-library-row').length,
        lazyExplanationsLoaded: Boolean(window.LECTURE_EXPLANATIONS)
      };
    });

    const stats = {
      domContentLoadedMs: round2(raw.domContentLoadedMs),
      loadEventMs: round2(raw.loadEventMs),
      domNodes: raw.domNodes,
      requests: raw.requests,
      transferKB: round2(raw.transferBytes / 1024),
      decodedKB: round2(raw.decodedBytes / 1024),
      lazyLibraryInitialRows: raw.lazyLibraryInitialRows,
      lazyExplanationsLoaded: raw.lazyExplanationsLoaded
    };

    return { stats, consoleErrors, pageErrors };
  } finally {
    await page.close().catch(() => {});
  }
}

async function measureViewportOverflows(browser, base, baseUrl, route, externalBlocked) {
  const context = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl, externalBlocked);
  const page = await context.newPage();
  try {
    await page.goto(new URL(route, base).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const widths = [1440, 640, 390, 320];
    const overflows = {};
    for (const width of widths) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForFunction(w => Math.abs(document.documentElement.clientWidth - w) <= 2, width);
      overflows[`overflowPx${width}`] = await page.evaluate(() =>
        Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth))
      );
    }
    return overflows;
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}

async function measureStudyInteractions(browser, base, baseUrl, externalBlocked) {
  const context = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl, externalBlocked);
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', err => pageErrors.push(err.message));

  try {
    await page.goto(new URL('index.html', base).href, { waitUntil: 'load' });
    await page.locator('#courses-grid [data-course-id="database-systems"]').waitFor({ state: 'visible' });

    const libStart = performance.now();
    await page.locator('.studio-rail nav a[href="#library"]').click();
    await page.locator('#library-results .studio-library-row').first().waitFor({ state: 'visible' });
    const libraryOpenMs = round2(performance.now() - libStart);

    const searchStart = performance.now();
    await page.locator('#library-query').fill('IS211');
    await page.waitForFunction(() => {
      const first = document.querySelector('#library-results .studio-library-row');
      return Boolean(first && /Database Systems|نظم قواعد البيانات/i.test(first.textContent || ''));
    });
    const librarySearchMs = round2(performance.now() - searchStart);

    const backupStart = performance.now();
    const footerBackupBtn = page.locator('footer [data-open-backup-modal]');
    await footerBackupBtn.scrollIntoViewIfNeeded();
    await footerBackupBtn.click();
    await page.locator('#backup-manifest-grid').waitFor({ state: 'visible' });
    const backupModalOpenMs = round2(performance.now() - backupStart);
    await page.keyboard.press('Escape');

    await page.goto(new URL('subject.html?id=database-systems', base).href, { waitUntil: 'load' });
    await page.locator('#lectures-list .a1-source-row').first().waitFor({ state: 'visible' });
    const lazyExplanationsBeforeOpen = await page.evaluate(() => Boolean(window.LECTURE_EXPLANATIONS));

    const readerStart = performance.now();
    await page.evaluate(() => window.PortalStudyReader.current.open('database-systems', 2));
    await page.locator('#study-slides-feed .slide-study-card').first().waitFor({ state: 'visible' });
    const readerOpenMs = round2(performance.now() - readerStart);

    const quizStart = performance.now();
    await page.locator('#study-tab-btn-quiz').click();
    await page.locator('#full-q-1 .full-quiz-opt-btn').first().waitFor({ state: 'visible' });
    const quizTabOpenMs = round2(performance.now() - quizStart);

    return {
      libraryOpenMs,
      librarySearchMs,
      backupModalOpenMs,
      readerOpenMs,
      quizTabOpenMs,
      lazyExplanationsBeforeOpen,
      pageErrors
    };
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}

async function main() {
  const engineName = (process.env.PORTAL_STUDY_ENGINE || 'chromium').trim().toLowerCase();
  if (!VALID_ENGINES.has(engineName)) {
    console.error(`Error: invalid PORTAL_STUDY_ENGINE "${process.env.PORTAL_STUDY_ENGINE}". Expected one of: ${[...VALID_ENGINES].join(', ')}`);
    process.exit(1);
  }

  const root = path.resolve(__dirname, '..');
  const outFile = resolveOutFile(root, engineName);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  const requestedPort = Number(process.env.PORTAL_TEST_PORT) || 0;
  const server = process.env.PORTAL_PROBE_URL ? null : await startStaticServer(root, requestedPort);
  const base = process.env.PORTAL_PROBE_URL || `http://127.0.0.1:${server.address().port}/Sem2_portal/`;
  const baseUrl = new URL(base);

  const { browserType, channelUsed, launchOptions } = resolveLaunchConfig(engineName);
  const browser = await browserType.launch(launchOptions);
  const browserVersion = browser.version();
  const externalBlocked = [];
  const surfaces = {};
  let hasErrors = false;

  try {
    for (const route of CORE_SURFACES) {
      const coldRuns = [];
      const warmRuns = [];
      const allConsoleErrors = [];
      const allPageErrors = [];
      let lazyLibraryInitialRows = null;
      let lazyExplanationsOnBoot = null;

      for (let i = 0; i < RUNS_PER_MODE; i++) {
        const coldCtx = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl, externalBlocked);
        try {
          const { stats, consoleErrors, pageErrors } = await measureSurfaceRun(coldCtx, base, route);
          coldRuns.push(stats);
          if (route === 'index.html') lazyLibraryInitialRows = stats.lazyLibraryInitialRows;
          if (route === 'subject.html?id=database-systems') lazyExplanationsOnBoot = stats.lazyExplanationsLoaded;
          allConsoleErrors.push(...consoleErrors);
          allPageErrors.push(...pageErrors);
        } finally {
          await coldCtx.close().catch(() => {});
        }
      }

      const warmCtx = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl, externalBlocked, { blockExternal: false });
      try {
        await measureSurfaceRun(warmCtx, base, route);
        for (let i = 0; i < RUNS_PER_MODE; i++) {
          const { stats, consoleErrors, pageErrors } = await measureSurfaceRun(warmCtx, base, route);
          warmRuns.push(stats);
          allConsoleErrors.push(...consoleErrors);
          allPageErrors.push(...pageErrors);
        }
      } finally {
        await warmCtx.close().catch(() => {});
      }

      const overflows = await measureViewportOverflows(browser, base, baseUrl, route, externalBlocked);
      const uniqueConsoleErrors = [...new Set(allConsoleErrors)];
      const uniquePageErrors = [...new Set(allPageErrors)];
      if (uniqueConsoleErrors.length || uniquePageErrors.length) hasErrors = true;

      surfaces[route] = {
        route,
        cold: { runs: coldRuns, median: summarizeRuns(coldRuns) },
        warm: { runs: warmRuns, median: summarizeRuns(warmRuns) },
        ...overflows,
        ...(lazyLibraryInitialRows !== null ? { lazyLibraryInitialRows } : {}),
        ...(lazyExplanationsOnBoot !== null ? { lazyExplanationsOnBoot } : {}),
        consoleErrors: uniqueConsoleErrors,
        pageErrors: uniquePageErrors
      };
    }

    const interactions = await measureStudyInteractions(browser, base, baseUrl, externalBlocked);
    if (interactions.pageErrors.length) hasErrors = true;

    const warmCacheVerified = CORE_SURFACES.every(route => {
      const surface = surfaces[route];
      return Boolean(surface && surface.warm.median.transferKB < surface.cold.median.transferKB);
    });
    if (!warmCacheVerified) {
      hasErrors = true;
      console.error('Warm cache verification failed: expected warm.median.transferKB < cold.median.transferKB on all core surfaces.');
    }

    const report = {
      generatedAt: new Date().toISOString(),
      engine: engineName,
      channel: channelUsed,
      browserVersion,
      baseUrl: base,
      runsPerMode: RUNS_PER_MODE,
      guards: {
        lazyLibraryInitialRows: surfaces['index.html']?.lazyLibraryInitialRows ?? null,
        lazyExplanationsOnSubjectBoot: surfaces['subject.html?id=database-systems']?.lazyExplanationsOnBoot ?? null,
        lazyExplanationsBeforeOpen: interactions.lazyExplanationsBeforeOpen,
        externalRequestsBlocked: externalBlocked.length,
        warmCacheVerified
      },
      interactions,
      surfaces
    };

    fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
    console.log(JSON.stringify({
      engine: engineName,
      browserVersion,
      guards: report.guards,
      interactions,
      surfaces: Object.fromEntries(Object.entries(surfaces).map(([k, v]) => [k, {
        coldMedian: v.cold.median,
        warmMedian: v.warm.median,
        overflowPx1440: v.overflowPx1440,
        overflowPx640: v.overflowPx640,
        overflowPx390: v.overflowPx390,
        overflowPx320: v.overflowPx320
      }]))
    }, null, 2));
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
