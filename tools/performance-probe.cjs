// Controlled browser measurements; PORTAL_PROBE_URL can also target a deployed site.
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

function resolveOutFile(root) {
  const label = process.env.PORTAL_PROBE_LABEL || 'baseline';
  const outArg = parseOutArg(process.argv.slice(2));
  if (outArg) return path.resolve(outArg);
  if (process.env.PORTAL_PERF_OUT) return path.resolve(process.env.PORTAL_PERF_OUT);
  if (process.env.PORTAL_TEST_OUTPUT) {
    return path.join(path.resolve(process.env.PORTAL_TEST_OUTPUT), 'performance', `${label}.json`);
  }
  return path.join(root, 'test-results', 'performance', `${label}.json`);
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
    'taskDurationMs',
    'layoutCount',
    'cls',
    'domNodes',
    'requests',
    'wireKB',
    'decodedKB'
  ];
  const summary = {};
  for (const key of keys) {
    summary[key] = median(runs.map(r => r[key]));
  }
  return summary;
}

function mergeIntervals(intervals) {
  if (!intervals.length) return 0;
  const sorted = [...intervals].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let total = 0;
  let [curStart, curEnd] = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    if (start <= curEnd) {
      if (end > curEnd) curEnd = end;
    } else {
      total += curEnd - curStart;
      curStart = start;
      curEnd = end;
    }
  }
  total += curEnd - curStart;
  return total;
}

function summarizeJSCoverage(entries) {
  let totalBytes = 0;
  let usedBytes = 0;
  const perFile = [];
  for (const entry of entries) {
    const length = entry.source ? entry.source.length : 0;
    if (!length) continue;
    const ranges = [];
    for (const fn of entry.functions || []) {
      for (const range of fn.ranges || []) {
        const start = Math.max(0, range.startOffset);
        const end = Math.min(length, range.endOffset);
        if (end > start) {
          ranges.push({ start, end, span: end - start, count: range.count });
        }
      }
    }
    ranges.sort((a, b) => b.span - a.span || a.count - b.count);
    const mask = new Uint8Array(length);
    for (const range of ranges) {
      mask.fill(range.count > 0 ? 1 : 0, range.start, range.end);
    }
    let used = 0;
    for (let i = 0; i < length; i++) used += mask[i];
    totalBytes += length;
    usedBytes += used;
    const unusedBytes = Math.max(0, length - used);
    perFile.push({
      url: entry.url,
      totalBytes: length,
      usedBytes: used,
      unusedBytes,
      unusedPct: round2((unusedBytes / length) * 100)
    });
  }
  perFile.sort((a, b) => b.unusedBytes - a.unusedBytes);
  const unusedTotal = Math.max(0, totalBytes - usedBytes);
  return {
    totalBytes,
    usedBytes,
    unusedPct: totalBytes ? round2((unusedTotal / totalBytes) * 100) : 0,
    topUnused: perFile.slice(0, 5)
  };
}

function summarizeCSSCoverage(entries) {
  let totalBytes = 0;
  let usedBytes = 0;
  const perFile = [];
  for (const entry of entries) {
    const length = entry.text ? entry.text.length : 0;
    if (!length) continue;
    const intervals = (entry.ranges || [])
      .filter(r => r.end > r.start)
      .map(r => [r.start, Math.min(r.end, length)]);
    const used = Math.min(length, mergeIntervals(intervals));
    totalBytes += length;
    usedBytes += used;
    const unusedBytes = Math.max(0, length - used);
    perFile.push({
      url: entry.url,
      totalBytes: length,
      usedBytes: used,
      unusedBytes,
      unusedPct: round2((unusedBytes / length) * 100)
    });
  }
  perFile.sort((a, b) => b.unusedBytes - a.unusedBytes);
  const unusedTotal = Math.max(0, totalBytes - usedBytes);
  return {
    totalBytes,
    usedBytes,
    unusedPct: totalBytes ? round2((unusedTotal / totalBytes) * 100) : 0,
    topUnused: perFile.slice(0, 5)
  };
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
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.end(req.method === 'HEAD' ? undefined : bytes);
    });
  });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function prepareContext(browser, viewport, baseUrl) {
  const context = await browser.newContext({ viewport });
  if (baseUrl.protocol === 'https:') {
    await context.route(/^https:\/\//, r => (new URL(r.request().url()).origin === baseUrl.origin ? r.continue() : r.abort()));
  }
  await context.addInitScript(() => {
    try {
      localStorage.setItem('sem2_first_visit_configured', 'true');
      window.sessionStorage.setItem('sem2-studio-rift-intro-v3', 'seen');
    } catch {}
    window.__probeShifts = [];
    try {
      new window.PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__probeShifts.push(entry.value);
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {}
  });
  return context;
}

function metricValue(metrics, name) {
  return metrics.find(item => item.name === name)?.value || 0;
}

async function measureSingleRun(context, base, baseUrl, route) {
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));

  const cdp = await context.newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Network.enable');
  if (baseUrl.protocol !== 'https:') {
    await cdp.send('Network.setBlockedURLs', { urls: ['https://*'] });
  }

  let cdpEncodedBytes = 0;
  let cdpRequests = 0;
  let hasLoadingFinished = false;
  cdp.on('Network.requestWillBeSent', () => { cdpRequests++; });
  cdp.on('Network.loadingFinished', evt => {
    hasLoadingFinished = true;
    if (typeof evt.encodedDataLength === 'number') cdpEncodedBytes += evt.encodedDataLength;
  });

  try {
    const before = (await cdp.send('Performance.getMetrics')).metrics;
    await page.goto(new URL(route, base).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const after = (await cdp.send('Performance.getMetrics')).metrics;

    const timing = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const resources = performance.getEntriesByType('resource');
      const perfTransfer = (nav ? nav.transferSize || 0 : 0) +
        resources.reduce((sum, item) => sum + (item.transferSize || 0), 0);
      const perfDecoded = (nav ? nav.decodedBodySize || 0 : 0) +
        resources.reduce((sum, item) => sum + (item.decodedBodySize || 0), 0);
      return {
        domContentLoadedMs: nav ? nav.domContentLoadedEventEnd : 0,
        loadEventMs: nav ? nav.loadEventEnd : 0,
        cls: (window.__probeShifts || []).reduce((sum, val) => sum + val, 0),
        domNodes: document.querySelectorAll('*').length,
        resourceCount: (nav ? 1 : 0) + resources.length,
        perfTransferBytes: perfTransfer,
        perfDecodedBytes: perfDecoded
      };
    });

    const wireBytes = hasLoadingFinished ? cdpEncodedBytes : timing.perfTransferBytes;
    const run = {
      domContentLoadedMs: round2(timing.domContentLoadedMs),
      loadEventMs: round2(timing.loadEventMs),
      taskDurationMs: Math.max(0, round2((metricValue(after, 'TaskDuration') - metricValue(before, 'TaskDuration')) * 1000)),
      layoutCount: Math.max(0, Math.round(metricValue(after, 'LayoutCount') - metricValue(before, 'LayoutCount'))),
      cls: round2(timing.cls),
      domNodes: timing.domNodes,
      requests: Math.max(timing.resourceCount, cdpRequests),
      wireKB: round2(wireBytes / 1024),
      decodedKB: round2(timing.perfDecodedBytes / 1024)
    };

    return { run, consoleErrors, pageErrors };
  } finally {
    await cdp.detach().catch(() => {});
    await page.close().catch(() => {});
  }
}

async function measureCoverageAndOverflow(browser, base, baseUrl, route) {
  const context = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl);
  if (baseUrl.protocol !== 'https:') {
    await context.route(/^https:\/\//, r => (new URL(r.request().url()).origin === baseUrl.origin ? r.continue() : r.abort()));
  }
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));

  let jsCoverage = [];
  let cssCoverage = [];
  let overflowPx320 = 0;

  try {
    await page.coverage.startJSCoverage({ resetOnNavigation: false });
    await page.coverage.startCSSCoverage({ resetOnNavigation: false });
    await page.goto(new URL(route, base).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    jsCoverage = await page.coverage.stopJSCoverage();
    cssCoverage = await page.coverage.stopCSSCoverage();

    await page.setViewportSize({ width: 320, height: 720 });
    await page.waitForTimeout(150);
    overflowPx320 = await page.evaluate(() => Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)));
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }

  return {
    js: summarizeJSCoverage(jsCoverage),
    css: summarizeCSSCoverage(cssCoverage),
    overflowPx320,
    consoleErrors,
    pageErrors
  };
}

async function main() {
  const root = path.resolve(__dirname, '..');
  const outFile = resolveOutFile(root);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  const server = process.env.PORTAL_PROBE_URL ? null : await startStaticServer(root);
  const base = process.env.PORTAL_PROBE_URL || `http://127.0.0.1:${server.address().port}/Sem2_portal/`;
  const baseUrl = new URL(base);
  const browser = await chromium.launch({
    ...browserOptions,
    args: process.env.CI ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : (browserOptions.args || [])
  });

  const surfaces = {};
  let hasErrors = false;

  try {
    for (const route of CORE_SURFACES) {
      const coldRuns = [];
      const warmRuns = [];
      const allConsoleErrors = [];
      const allPageErrors = [];

      for (let i = 0; i < RUNS_PER_MODE; i++) {
        const coldCtx = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl);
        try {
          const { run, consoleErrors, pageErrors } = await measureSingleRun(coldCtx, base, baseUrl, route);
          coldRuns.push(run);
          allConsoleErrors.push(...consoleErrors);
          allPageErrors.push(...pageErrors);
        } finally {
          await coldCtx.close().catch(() => {});
        }
      }

      const warmCtx = await prepareContext(browser, { width: 1440, height: 900 }, baseUrl);
      try {
        // Prime same-origin HTTP cache before the 3 warm measurements.
        await measureSingleRun(warmCtx, base, baseUrl, route);
        for (let i = 0; i < RUNS_PER_MODE; i++) {
          const { run, consoleErrors, pageErrors } = await measureSingleRun(warmCtx, base, baseUrl, route);
          warmRuns.push(run);
          allConsoleErrors.push(...consoleErrors);
          allPageErrors.push(...pageErrors);
        }
      } finally {
        await warmCtx.close().catch(() => {});
      }

      const extra = await measureCoverageAndOverflow(browser, base, baseUrl, route);
      allConsoleErrors.push(...extra.consoleErrors);
      allPageErrors.push(...extra.pageErrors);

      const uniqueConsoleErrors = [...new Set(allConsoleErrors)];
      const uniquePageErrors = [...new Set(allPageErrors)];
      if (uniqueConsoleErrors.length || uniquePageErrors.length) hasErrors = true;

      surfaces[route] = {
        route,
        cold: { runs: coldRuns, median: summarizeRuns(coldRuns) },
        warm: { runs: warmRuns, median: summarizeRuns(warmRuns) },
        coverage: { js: extra.js, css: extra.css },
        overflowPx320: extra.overflowPx320,
        consoleErrors: uniqueConsoleErrors,
        pageErrors: uniquePageErrors
      };
    }

    const report = {
      generatedAt: new Date().toISOString(),
      baseUrl: base,
      runsPerMode: RUNS_PER_MODE,
      surfaces
    };
    fs.writeFileSync(outFile, JSON.stringify(report, null, 2));

    const compact = Object.values(surfaces).map(s => ({
      route: s.route,
      coldMedian: s.cold.median,
      warmMedian: s.warm.median,
      jsUnusedPct: s.coverage.js.unusedPct,
      cssUnusedPct: s.coverage.css.unusedPct,
      overflowPx320: s.overflowPx320,
      errors: s.consoleErrors.length + s.pageErrors.length
    }));
    console.log(JSON.stringify(compact, null, 2));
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
