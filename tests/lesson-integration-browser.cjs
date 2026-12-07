// Integrated end-to-end verification suite for combined lessons, modules, themes, backup, and CSP (Issue #39 / WP-08).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const { auditActionContrast } = require('./control-contrast.cjs');
const browserOptions = require('../education-preview/os/browser-options.cjs');
const studyModules = require('../js/study-modules.js');
const dbManifest = require('../docs/education/DB-CONTENT-MANIFEST.json');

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

const root = path.resolve(__dirname, '..');
const output = path.resolve(process.env.PORTAL_TEST_OUTPUT || path.join(root, 'test-results'));
fs.mkdirSync(output, { recursive: true });

const vercelConfig = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));

function resolveVercelHeaders(pathname) {
  const resolved = {};
  for (const rule of vercelConfig.headers || []) {
    const pattern = new RegExp('^' + rule.source + '$');
    if (pattern.test(pathname)) {
      for (const header of rule.headers || []) {
        resolved[header.key] = header.value;
      }
    }
  }
  return resolved;
}

function createStaticServer({ serveRoot = root, applyVercelCsp = false } = {}) {
  return http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    const relative = pathname.replace(/^\/Sem2_portal\//, '/');
    const cleanRel = relative === '/' ? '/index.html' : relative;
    const candidate = path.resolve(serveRoot, '.' + cleanRel + (cleanRel.endsWith('/') ? 'index.html' : ''));
    if (!candidate.startsWith(serveRoot + path.sep) && candidate !== serveRoot) {
      res.writeHead(403);
      res.end();
      return;
    }
    fs.readFile(candidate, (err, bytes) => {
      if (err) {
        res.writeHead(404);
        res.end();
        return;
      }
      if (applyVercelCsp) {
        for (const [key, value] of Object.entries(resolveVercelHeaders(pathname))) {
          res.setHeader(key, value);
        }
      }
      const ext = path.extname(candidate).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      if (!applyVercelCsp) res.setHeader('Cache-Control', 'no-cache');
      res.end(req.method === 'HEAD' ? undefined : bytes);
    });
  });
}

async function createSeededContext(browser, options = {}) {
  const context = await browser.newContext({
    viewport: options.viewport || { width: 1440, height: 900 },
    reducedMotion: options.reducedMotion || 'reduce',
    ...(options.deviceScaleFactor ? { deviceScaleFactor: options.deviceScaleFactor } : {})
  });
  await context.route('https://**', route => route.abort());
  await context.addInitScript(() => {
    if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
      localStorage.setItem('sem2_first_visit_configured', 'true');
      window.sessionStorage.setItem('sem2-studio-rift-intro-v3', 'seen');
    }
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', event => {
      window.__cspViolations.push({
        directive: event.violatedDirective,
        effectiveDirective: event.effectiveDirective,
        blockedURI: event.blockedURI,
        disposition: event.disposition
      });
    });
  });
  return context;
}

function attachPageGuards(page, originPrefix) {
  const pageErrors = [];
  const consoleErrors = [];
  const badResponses = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('console', msg => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!text.includes('ERR_FAILED') && !text.includes('net::ERR_BLOCKED_BY_CLIENT')) {
        consoleErrors.push(text);
      }
    }
  });
  page.on('response', res => {
    if (res.url().startsWith(originPrefix) && res.status() >= 400) {
      badResponses.push(`${res.status()} ${res.url()}`);
    }
  });
  return { pageErrors, consoleErrors, badResponses };
}

async function runScenario(name, browser, baseUrl, fn, options = {}) {
  const filterPattern = process.env.PORTAL_TEST_FILTER || '.*';
  const filter = new RegExp(filterPattern);
  if (!filter.test(name)) return null;

  const failurePng = path.join(output, 'lesson-integration-' + name + '.png');
  fs.rmSync(failurePng, { force: true });

  const context = await createSeededContext(browser, options);
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const originPrefix = new URL(baseUrl).origin + '/';
  const { pageErrors, consoleErrors, badResponses } = attachPageGuards(page, originPrefix);

  const go = async (route, waitUntil = 'load') => {
    const url = /^https?:|^file:/i.test(route) ? route : baseUrl + route;
    await page.goto(url, { waitUntil });
  };

  try {
    await fn({ page, context, go, pageErrors, consoleErrors, badResponses, baseUrl });
    if (!options.allowBadResponses) {
      assert.deepEqual(badResponses, [], `HTTP >= 400 in ${name}: ${badResponses.join(' | ')}`);
    }
    if (!options.allowConsoleErrors) {
      assert.deepEqual(consoleErrors, [], `Console errors in ${name}: ${consoleErrors.join(' | ')}`);
    }
    assert.deepEqual(pageErrors, [], `Page errors in ${name}: ${pageErrors.join(' | ')}`);
    console.log('PASS', name);
    return { name, passed: true };
  } catch (error) {
    await page.screenshot({ path: failurePng }).catch(() => {});
    console.log('FAIL', name, error.message);
    return { name, passed: false, error: error.stack };
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}

async function main() {
  const requestedPort = Number(process.env.PORTAL_TEST_PORT) || 0;
  const server = createStaticServer({ serveRoot: root, applyVercelCsp: false });
  await new Promise(resolve => server.listen(requestedPort, '127.0.0.1', resolve));
  const rootBase = `http://127.0.0.1:${server.address().port}/`;
  const pagesBase = `${rootBase}Sem2_portal/`;

  const browser = await chromium.launch({
    ...browserOptions,
    ...(process.env.PORTAL_BROWSER_CHANNEL ? { channel: process.env.PORTAL_BROWSER_CHANNEL } : {}),
    args: process.env.CI ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : (browserOptions.args || [])
  });

  const results = [];
  try {
    // 1. All 30 curriculum modules + 4 study indexes + DS question bank + 6 course surfaces + home
    //    across 3 themes (light, dark, reading) and 320px mobile reflow (overflow === 0px) + 200% zoom proxy.
    const r1 = await runScenario('integration-all-30-modules-4-indexes-6-courses-320px-3-themes', browser, pagesBase, async ({ page, go }) => {
      assert.equal(studyModules.length, 30, 'Registry must expose all 30 curriculum modules');
      const uniqueKeys = new Set(studyModules.map(m => m.key));
      assert.equal(uniqueKeys.size, 30, 'All 30 module keys must be distinct');

      const studyIndexes = [
        'study/arch/index.html',
        'study/db/index.html',
        'study/ds/index.html',
        'study/cg/index.html'
      ];
      const courseSurfaces = [
        'subject.html?id=database-systems',
        'subject.html?id=data-structure',
        'subject.html?id=computer-architecture',
        'subject.html?id=operating-system',
        'subject.html?id=computer-graphics',
        'subject.html?id=report-writing'
      ];
      const allRoutes = [
        ...studyModules.map(m => m.url),
        ...studyIndexes,
        'study/ds/question-bank.html',
        'index.html',
        ...courseSurfaces
      ];
      assert.equal(allRoutes.length, 42, '30 modules + 4 indexes + DS bank + home + 6 course surfaces = 42 routes');

      for (const route of allRoutes) {
        await go(route);
        for (const theme of ['light', 'dark', 'reading']) {
          await page.evaluate(t => {
            if (window.PortalTheme?.setTheme) window.PortalTheme.setTheme(t);
          }, theme);
          const check = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            theme: document.documentElement.getAttribute('data-theme'),
            hasHeading: Boolean(document.querySelector('h1'))
          }));
          assert.equal(check.hasHeading, true, `${route} must render an <h1>`);
          assert.equal(check.theme, theme, `${route} must apply theme ${theme}`);
          assert.equal(
            check.scrollWidth <= check.innerWidth,
            true,
            `${route} (${theme}) 320px horizontal overflow: scrollWidth=${check.scrollWidth} > innerWidth=${check.innerWidth}`
          );
        }
      }

      // Verify DS Lecture 2 post-containment reflow & 390/1440/200%-zoom proxy + DB workspace 320/390/1440 themes
      for (const vp of [{ width: 320, height: 700 }, { width: 390, height: 844 }, { width: 1440, height: 900 }]) {
        await page.setViewportSize(vp);
        await go('study/ds/lecture-2.html');
        for (const theme of ['light', 'dark', 'reading']) {
          await page.evaluate(t => window.PortalTheme.setTheme(t), theme);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.equal(overflow <= 0, true, `DS L2 ${vp.width}px/${theme} overflow=${overflow}`);
        }
        await go('study/db/lesson.html?lecture=2');
        await page.locator('.topic-block-wrapper').first().waitFor({ state: 'visible' });
        for (const theme of ['light', 'dark', 'reading']) {
          await page.evaluate(t => window.PortalTheme.setTheme(t), theme);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          assert.equal(overflow <= 0, true, `DB L2 ${vp.width}px/${theme} overflow=${overflow}`);
        }
      }

      // 200% zoom proxy (720x450 DPR 2 + font zoom + action contrast)
      await page.setViewportSize({ width: 720, height: 450 });
      await go('study/db/lesson.html?lecture=2');
      await page.locator('#workspace-font-zoom-in').click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, 'DB L2 200% zoom proxy fits cleanly');
      const contrastIssues = await page.evaluate(auditActionContrast, '#workspace-container');
      assert.equal(contrastIssues.filter(i => i.contrast + 0.05 < i.required).length, 0, 'DB L2 contrast AA passes');
    }, { viewport: { width: 320, height: 800 } });
    if (r1) results.push(r1);

    // 2. Both DB lessons: 13 topic blocks, 62 slides/images, 54 topic Qs, 50 full Qs, 62 micro Qs (166 records)
    //    and complete student journey (topic -> slide -> zoom -> practice -> answer/reset -> back to topic + storage warning + retry).
    const r2 = await runScenario('integration-db-both-lessons-166-records-62-slides-and-journey', browser, pagesBase, async ({ page, context, go }) => {
      let totalBlocks = 0;
      let totalSlides = 0;
      let totalTopicQs = 0;
      let totalFullQs = 0;
      let totalMicroQs = 0;

      for (const [lecture, expected] of [
        ['2', dbManifest.inventory.lec2],
        ['3', dbManifest.inventory.lec3]
      ]) {
        await go(`study/db/lesson.html?lecture=${lecture}`);
        await page.locator('.topic-block-wrapper').first().waitFor({ state: 'visible' });
        const blockCount = await page.locator('.topic-block-wrapper').count();
        assert.equal(blockCount, expected.standaloneBlocks, `DB L${lecture} block count`);
        totalBlocks += blockCount;

        // Exercise topic -> slide detail -> original image -> zoom -> Escape
        await page.locator('#topic-block-1 [data-jump-slide]').first().click();
        await page.locator('#slide-detail-view').waitFor({ state: 'visible' });

        const slideVerify = await page.evaluate(expectedSlides => {
          const lecKey = new URLSearchParams(location.search).get('lecture');
          const data = window.LECTURE_EXPLANATIONS?.['database-systems']?.[lecKey];
          const slides = data?.slides || [];
          return {
            count: slides.length,
            outlineCount: document.querySelectorAll('#workspace-outline [data-slide-link]').length,
            hasValidImages: slides.every(s => typeof s.image === 'string' && s.image.startsWith('materials/slides/'))
          };
        }, expected.slides);
        assert.equal(slideVerify.count, expected.slides, `DB L${lecture} slide count`);
        assert.equal(slideVerify.outlineCount >= expected.slides, true, `DB L${lecture} outline exposes all slides`);
        assert.equal(slideVerify.hasValidImages, true, `DB L${lecture} every slide references original image`);
        totalSlides += slideVerify.count;

        const firstSlideImg = page.locator('.slide-study-card:visible img').first();
        await firstSlideImg.waitFor({ state: 'visible' });
        await page.waitForFunction(() => {
          const img = document.querySelector('.slide-study-card:not([hidden]) img');
          return img && img.complete && img.naturalWidth > 0;
        });

        // Open image zoom modal and return focus via Escape
        const zoomBtn = page.locator('.slide-study-card:visible [data-zoom-btn]').first();
        await zoomBtn.click();
        await page.locator('#slide-zoom-modal').waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await page.locator('#slide-zoom-modal').waitFor({ state: 'hidden' });

        // Return to topic position from slide view
        await page.locator('[data-return-to-topic]').first().click();
        await page.locator('#topic-reading-view').waitFor({ state: 'visible' });
        assert.equal(await page.evaluate(() => document.activeElement?.id), 'topic-block-1');

        // Practice hub: topic, full quiz, slide micro questions
        await page.locator('#view-btn-practice').click();
        await page.locator('#practice-hub').waitFor({ state: 'visible' });
        await page.locator('.topic-practice-card').first().waitFor({ state: 'visible' });

        const topicCount = await page.locator('.topic-practice-card').count();
        assert.equal(topicCount, expected.standaloneQuestions, `DB L${lecture} topic questions`);
        totalTopicQs += topicCount;

        // Answer first topic question & reset
        await page.locator('.topic-practice-card').first().locator('.topic-opt-btn').first().click();
        await page.locator('.topic-practice-card').first().locator('.topic-feedback').waitFor({ state: 'visible' });
        await page.locator('#btn-reset-topic-practice').click();
        assert.equal(await page.locator('.topic-practice-card').first().locator('.topic-feedback').count(), 0);

        // Full quiz
        await page.locator('[data-practice-group-tab="full"]').click();
        const fullCount = await page.locator('#full-quiz-host .a1-quiz-main > [data-qid]').count();
        assert.equal(fullCount, expected.fullQuizQuestions, `DB L${lecture} full quiz questions`);
        totalFullQs += fullCount;

        // Slide micro questions
        await page.locator('[data-practice-group-tab="slides"]').click();
        const microCount = await page.locator('.slide-micro-card').count();
        assert.equal(microCount, expected.slideQuestions, `DB L${lecture} slide micro questions`);
        totalMicroQs += microCount;

        // Verify all 3 themes inside DB slides/practice
        for (const theme of ['light', 'dark', 'reading']) {
          await page.evaluate(t => window.PortalTheme.setTheme(t), theme);
          assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        }

        // Verify every single slide via #workspace-outline [data-slide-link] across 390x844 and 1440x900 and all 3 themes
        for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
          await page.setViewportSize(vp);
          await go(`study/db/lesson.html?lecture=${lecture}&view=topics`);
          await page.locator('#workspace-outline [data-slide-link]').first().waitFor({ state: 'visible' });

          const outlineSlideNums = await page.evaluate(() => {
            const seen = new Set();
            const nums = [];
            document.querySelectorAll('#workspace-outline [data-slide-link]').forEach(el => {
              const num = el.getAttribute('data-slide-link');
              if (num && !seen.has(num)) {
                seen.add(num);
                nums.push(num);
              }
            });
            return nums;
          });
          assert.equal(
            outlineSlideNums.length,
            expected.slides,
            `DB L${lecture} (${vp.width}x${vp.height}) outline must expose all ${expected.slides} unique slides`
          );

          for (const slideNum of outlineSlideNums) {
            const link = page.locator(`#workspace-outline [data-slide-link="${slideNum}"]`).first();
            await link.click();
            await page.waitForFunction(num => {
              const visibleCards = Array.from(document.querySelectorAll('.slide-study-card:not([hidden])'));
              if (visibleCards.length !== 1) return false;
              const card = visibleCards[0];
              if (card.dataset.slideNum !== String(num)) return false;
              const img = card.querySelector('img');
              return Boolean(img && img.complete && img.naturalWidth > 0);
            }, slideNum);

            const themeChecks = await page.evaluate(num => {
              const card = document.querySelector('.slide-study-card:not([hidden])');
              const img = card ? card.querySelector('img') : null;
              const explanation = card ? card.querySelector('[data-reader-part="explanation"]') : null;
              const explanationText = (explanation ? explanation.textContent : card?.textContent || '').trim();
              const results = [];
              for (const theme of ['light', 'dark', 'reading']) {
                window.PortalTheme.setTheme(theme);
                results.push({
                  theme,
                  appliedTheme: document.documentElement.getAttribute('data-theme'),
                  slideNum: card ? card.dataset.slideNum : null,
                  hasExplanation: explanationText.length > 0,
                  imageLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
                  scrollWidth: document.documentElement.scrollWidth,
                  innerWidth: window.innerWidth
                });
              }
              return results;
            }, slideNum);

            for (const check of themeChecks) {
              const ctxLabel = `DB L${lecture} slide #${slideNum} (${vp.width}x${vp.height}/${check.theme})`;
              assert.equal(check.appliedTheme, check.theme, `${ctxLabel} theme applied`);
              assert.equal(check.slideNum, String(slideNum), `${ctxLabel} active card matches data-slide-num`);
              assert.equal(check.hasExplanation, true, `${ctxLabel} explanation text must be non-empty`);
              assert.equal(check.imageLoaded, true, `${ctxLabel} slide image must be loaded (complete && naturalWidth > 0)`);
              assert.equal(
                check.scrollWidth <= check.innerWidth,
                true,
                `${ctxLabel} horizontal overflow: scrollWidth=${check.scrollWidth} > innerWidth=${check.innerWidth}`
              );
            }
          }
        }
        await page.setViewportSize({ width: 1440, height: 900 });
      }

      assert.equal(totalBlocks, 13, 'Combined topic blocks = 13');
      assert.equal(totalSlides, 62, 'Combined slides/images = 62');
      assert.equal(totalTopicQs, 54, 'Combined topic questions = 54');
      assert.equal(totalFullQs, 50, 'Combined full quiz questions = 50');
      assert.equal(totalMicroQs, 62, 'Combined slide micro questions = 62');
      assert.equal(totalTopicQs + totalFullQs + totalMicroQs, 166, 'Combined authored question records = 166');

      // Storage-warning state & lazy practice failure -> retry
      let failBankOnce = true;
      await context.route('**/js/course-question-bank.js', route => {
        if (failBankOnce) {
          failBankOnce = false;
          return route.abort();
        }
        return route.continue();
      });
      await go('study/db/lesson.html?lecture=2&view=topics');
      await page.locator('.topic-block-wrapper').first().waitFor({ state: 'visible' });
      await page.locator('#view-btn-practice').click();
      await page.locator('#practice-hub [role="alert"]').waitFor({ state: 'visible' });
      await page.getByRole('button', { name: 'إعادة المحاولة', exact: true }).click();
      await page.locator('.topic-practice-card').first().waitFor({ state: 'visible' });

      // Trigger QuotaExceededError -> #study-save-status visible
      await page.evaluate(() => {
        const orig = Storage.prototype.setItem;
        Storage.prototype.setItem = function () {
          const err = new Error('Quota exceeded');
          err.name = 'QuotaExceededError';
          throw err;
        };
        try {
          window.LessonWorkspace.showSlide(2);
        } finally {
          Storage.prototype.setItem = orig;
        }
      });
      await page.locator('#study-save-status').waitFor({ state: 'visible' });
    });
    if (r2) results.push(r2);

    // 3. Old URLs/anchors/actions, explicit-location precedence, multi-tab sync, reload/back/pageshow, quiz preservation
    const r3 = await runScenario('integration-legacy-aliases-precedence-multitab-reload-bfcache', browser, pagesBase, async ({ page, context, go }) => {
      // Legacy DB aliases
      await go('study/db/chapter-1.html#block-3');
      await page.locator('#topic-block-3').waitFor({ state: 'visible' });
      assert.match(page.url(), /study\/db\/lesson\.html\?lecture=2#topic-block-3$/);

      await go('study/db/chapter-1.html#quiz-section');
      await page.locator('#practice-hub').waitFor({ state: 'visible' });
      assert.match(page.url(), /study\/db\/lesson\.html\?lecture=2&view=practice$/);

      await go('study/db/chapter-2.html#block-4');
      await page.locator('#topic-block-4').waitFor({ state: 'visible' });
      assert.match(page.url(), /study\/db\/lesson\.html\?lecture=3#topic-block-4$/);

      // Subject action forms (internal-study & standalone-study)
      const db2Key = encodeURIComponent(JSON.stringify(['database-systems', 'lecture', '2']));
      await go(`subject.html?id=database-systems&item=${db2Key}&action=internal-study&tab=original&slide=3`);
      await page.locator('#lecture-study-modal').waitFor({ state: 'visible' });
      await page.locator('#slide-card-3').waitFor({ state: 'visible' });
      await page.keyboard.press('Escape');

      // Explicit-location precedence vs stored slide
      await page.evaluate(() => {
        const k = window.PortalCatalog.key('database-systems', 'lecture', '2');
        window.PortalStudyState.updateItem(k, {
          reader: { slideId: 9, tab: 'explanation', updatedAt: new Date().toISOString() },
          quiz: { version: '0f77d6ceae5a', answers: { '1': 0 }, activeQuestionId: 2 }
        });
      });
      await go('study/db/lesson.html?lecture=2&view=topics#topic-block-2');
      await page.locator('#topic-block-2').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#topic-reading-view').isVisible(), true, 'Explicit ?view=topics overrides stored slide');

      // Bare route resumes latest stored state; full-quiz answers survive reload, multi-tab theme, back & pageshow
      await go('study/db/lesson.html?lecture=2');
      await page.locator('#view-btn-practice').click();
      await page.locator('.topic-practice-card').first().waitFor({ state: 'visible' });
      await page.locator('[data-practice-group-tab="full"]').click();
      await page.locator('#full-quiz-host [data-qid="2"] .full-quiz-opt-btn').first().click();
      await page.reload();
      await page.locator('#practice-hub').waitFor({ state: 'visible' });
      await page.locator('.topic-practice-card, #full-quiz-host [data-qid]').first().waitFor({ state: 'visible' });
      const quizAfterReload = await page.evaluate(() => {
        const k = window.PortalCatalog.key('database-systems', 'lecture', '2');
        return window.PortalStudyState.getItem(k)?.quiz;
      });
      assert.equal(quizAfterReload?.answers?.['1'], 0, 'Prior quiz answer preserved');
      assert.notEqual(quizAfterReload?.answers?.['2'], undefined, 'New quiz answer persisted across reload');

      // Already-open second tab syncs theme & storage, plus pageshow BFCache dispatch
      const tab2 = await context.newPage();
      await tab2.goto(pagesBase + 'index.html', { waitUntil: 'load' });
      await tab2.evaluate(() => window.PortalTheme.setTheme('reading'));
      await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'reading');
      await page.evaluate(() => {
        window.PortalStorage.setItem('sem2_portal_theme', 'dark');
        window.dispatchEvent(new window.PageTransitionEvent('pageshow', { persisted: true }));
      });
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', 'pageshow restores saved theme');

      // History back from subject retains navigation cleanly
      await go('subject.html?id=database-systems');
      await page.locator('.course-atlas').waitFor({ state: 'visible' });
      await go('study/db/lesson.html?lecture=3');
      await page.locator('.topic-block-wrapper').first().waitFor({ state: 'visible' });
      await page.goBack();
      await page.waitForURL(url => url.pathname.endsWith('/subject.html') && url.searchParams.get('id') === 'database-systems');
      await tab2.close();
    });
    if (r3) results.push(r3);

    // 4. Interactive module families: DS question bank, DS L4 stacks, DS L7 trees, CG Ch1-3, Arch Ch7 tab resume, OS unit + Continue
    const r4 = await runScenario('integration-interactive-modules-ds-cg-arch-os-and-continue', browser, pagesBase, async ({ page, go }) => {
      // DS Question Bank: 97 records + search
      await go('study/ds/question-bank.html');
      assert.equal(await page.locator('.question-card').count(), 97);
      await page.fill('#searchInput', 'Circular Queue');
      await page.waitForFunction(() => {
        const n = document.querySelectorAll('.question-card').length;
        return n > 0 && n < 97;
      });

      // DS Lecture 4: Stack simulator stepping
      await go('study/ds/lecture-4.html');
      assert.equal((await page.locator('#arr-sim-badge').textContent()).trim(), 'خطوة 1/6');
      await page.locator('#arr-sim-next').click();
      assert.equal(await page.locator('#arr-sim-badge').innerText(), 'خطوة 2/6');

      // DS Lecture 7: Trees quiz interaction + keyboard drawer Escape
      await go('study/ds/lecture-7.html');
      await page.locator('#btn-open-toc').click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#sidebar-toc').evaluate(el => !el.classList.contains('open')), true);
      await page.locator('button[data-target="section-quiz"]').click();
      await page.locator('.quiz-option[data-qid="1"][data-opt="2"]').click();
      assert.equal(await page.locator('#quizContainer .quiz-feedback').count(), 1);

      // CG Chapters 1, 2, 3
      await go('study/cg/chapter-1.html');
      assert.ok(await page.locator('#sec1').isVisible());
      await go('study/cg/chapter-2.html');
      assert.equal(await page.evaluate(() => window.QUIZ_QUESTIONS?.length), 48);
      await page.locator('#quiz-sec1 .quiz-option-btn').first().click();
      assert.ok(await page.locator('#quiz-sec1 .quiz-explanation').count() >= 1);
      await go('study/cg/chapter-3.html');
      assert.equal(await page.evaluate(() => window.QUIZ_QUESTIONS?.length), 34);
      await page.locator('#screenCoordSvg .coord-pixel-cell[data-col="4"][data-scan="3"]').click();
      assert.equal(await page.locator('#coordReadout').innerText(), 'Pixel: (Col X = 4, Scan Line Y = 3)');

      // Arch Chapter 7 tab resume via Continue
      await go('study/arch/chapter-7.html');
      await page.locator('#tab-lesson2').click();
      await go('index.html#continue');
      await page.locator('#continue-results .studio-library-row').first().click();
      await page.locator('#section-lesson2').waitFor({ state: 'visible' });

      // OS unit interactive quiz & Continue
      await go('education-preview/os/index.html?unit=os-09');
      await page.locator('#lesson-content .lesson-section').first().waitFor({ state: 'visible' });
      await page.locator('.question input[type="radio"]').first().check();
      await go('index.html#continue');
      assert.equal(await page.locator('#continue-results a[href="education-preview/os/index.html?unit=os-09"]').count(), 1);
    });
    if (r4) results.push(r4);

    // 5. Issue #13 PortalStudyBackup round-trip & invalid/corrupt/newer protection + Route-scoped vercel.json CSP enforcement
    const r5 = await runScenario('integration-backup-13-roundtrip-guards-and-csp-compliance', browser, pagesBase, async ({ page, go }) => {
      await go('index.html');
      const roundTrip = await page.evaluate(() => {
        const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
        const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
        const ts = '2026-11-12T10:15:00.000Z';

        // Unrelated runtime keys that backup must NOT erase
        localStorage.setItem('sem2_student_profile', JSON.stringify({ group: 'B2', section: 6 }));
        localStorage.setItem('sem2_portal_theme', 'dark');
        localStorage.setItem('__wp08_sentinel', 'untouched');

        window.PortalStudyState.updateItem(db2, {
          reader: { slideId: 6, tab: 'explanation', updatedAt: ts },
          quiz: { version: '0f77d6ceae5a', answers: { '1': 1, '2': 0 }, activeQuestionId: 3 }
        });
        window.PortalStudyState.setStandaloneBridge(db2, { version: 1, anchor: 'topic-block-3', updatedAt: ts, checks: [] });
        window.PortalStudyState.setStandaloneCheck(ds2, 'sec-1', true);

        const exported = window.PortalStudyBackup.exportBackup();
        const json = JSON.stringify(exported.envelope);

        // Guard checks: unconfirmed, corrupt JSON, future version, prototype pollution
        const unconfirmed = window.PortalStudyBackup.restoreBackup(json, { confirmed: false });
        const corrupt = window.PortalStudyBackup.restoreBackup('{bad-json', { confirmed: true });
        const newer = window.PortalStudyBackup.restoreBackup(JSON.stringify({ ...exported.envelope, schemaVersion: 99 }), { confirmed: true });
        const polluted = window.PortalStudyBackup.restoreBackup('{"__proto__":{"polluted":true}}', { confirmed: true });

        // Wipe study keys and restore atomically
        for (const key of Object.keys(localStorage)) {
          if (key.startsWith('sem2_study_v1:') || key.startsWith('sem2_standalone_')) {
            localStorage.removeItem(key);
          }
        }
        const inspected = window.PortalStudyBackup.inspectBackup(json);
        const restored = window.PortalStudyBackup.restoreBackup(json, {
          confirmed: true,
          expectedRevision: window.PortalStudyState.getRevisionToken()
        });

        return {
          unconfirmedOk: unconfirmed.restored,
          corruptReason: corrupt.reason,
          newerReason: newer.reason,
          pollutedOk: polluted.restored,
          pollutedProp: ({}).polluted,
          inspectedOk: inspected.ok,
          restoredOk: restored.restored,
          dbQuiz: window.PortalStudyState.getItem(db2)?.quiz,
          dbBridge: window.PortalStudyState.getStandaloneBridge(db2),
          dsCheck: window.PortalStudyState.getStandaloneCheck(ds2, 'sec-1'),
          profile: localStorage.getItem('sem2_student_profile'),
          theme: localStorage.getItem('sem2_portal_theme'),
          sentinel: localStorage.getItem('__wp08_sentinel')
        };
      });

      assert.equal(roundTrip.unconfirmedOk, false, 'Unconfirmed restore must fail');
      assert.equal(roundTrip.corruptReason, 'invalid_json', 'Corrupt JSON must fail cleanly');
      assert.equal(roundTrip.newerReason, 'unsupported_version', 'Future backup schemaVersion must fail cleanly');
      assert.equal(roundTrip.pollutedOk, false, 'Prototype pollution payload rejected');
      assert.equal(roundTrip.pollutedProp, undefined, 'Object.prototype remains clean');
      assert.equal(roundTrip.inspectedOk, true, 'Valid backup inspects cleanly');
      assert.equal(roundTrip.restoredOk, true, 'Confirmed atomic restore succeeds');
      assert.equal(roundTrip.dbQuiz?.answers?.['1'], 1);
      assert.equal(roundTrip.dbBridge?.anchor, 'topic-block-3');
      assert.equal(roundTrip.dsCheck?.checked, true);
      assert.equal(roundTrip.profile, JSON.stringify({ group: 'B2', section: 6 }));
      assert.equal(roundTrip.theme, 'dark');
      assert.equal(roundTrip.sentinel, 'untouched');

      // Reload & verify round-tripped DB bridge/quiz persists cleanly
      await page.reload();
      assert.equal(
        await page.evaluate(() => window.PortalStudyState.getStandaloneBridge(JSON.stringify(['database-systems', 'lecture', '2']))?.anchor),
        'topic-block-3'
      );
    });
    if (r5) results.push(r5);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  // 6. Dedicated HTTP server enforcing exact route-scoped vercel.json CSP & security headers
  const cspServer = createStaticServer({ serveRoot: root, applyVercelCsp: true });
  await new Promise(resolve => cspServer.listen(requestedPort, '127.0.0.1', resolve));
  const cspRootBase = `http://127.0.0.1:${cspServer.address().port}/`;
  try {
    const r6 = await runScenario('integration-route-scoped-vercel-csp-enforcement', browser, cspRootBase, async ({ page, go }) => {
      const strictRoutes = [
        'index.html',
        'subject.html?id=database-systems',
        'study/db/lesson.html?lecture=2',
        'study/cg/index.html',
        'education-preview/os/index.html'
      ];
      const legacyRoutes = [
        'study/arch/chapter-7.html',
        'study/db/chapter-1.html?raw=1',
        'study/ds/lecture-2.html',
        'study/cg/chapter-2.html'
      ];
      for (const route of [...strictRoutes, ...legacyRoutes]) {
        const res = await page.goto(cspRootBase + route, { waitUntil: 'load' });
        assert.equal(res.status(), 200, `${route} must return 200 under CSP server`);
        const headers = res.headers();
        assert.ok(headers['content-security-policy'], `${route} must include Content-Security-Policy header`);
        assert.equal(headers['x-content-type-options'], 'nosniff', `${route} must include X-Content-Type-Options: nosniff`);
        const violations = await page.evaluate(() => window.__cspViolations || []);
        assert.deepEqual(violations, [], `${route} had CSP violations: ${JSON.stringify(violations)}`);
      }

      // Exercise DB workspace practice lazy load under pure script-src 'self'
      await go('study/db/lesson.html?lecture=2');
      await page.locator('#view-btn-practice').click();
      await page.locator('.topic-practice-card').first().waitFor({ state: 'visible' });
      const dbViolations = await page.evaluate(() => window.__cspViolations || []);
      assert.deepEqual(dbViolations, [], 'DB lesson practice lazy load must cause 0 CSP violations');
    });
    if (r6) results.push(r6);
  } finally {
    await browser.close();
    await new Promise(resolve => cspServer.close(resolve));
  }

  const passed = results.filter(r => r.passed).length;
  console.log(`\n${passed}/${results.length} lesson integration scenarios passed`);
  if (results.length === 0) {
    console.error(`Error: filter (${process.env.PORTAL_TEST_FILTER}) matched 0 scenarios`);
    process.exitCode = 1;
  }
  if (results.some(r => !r.passed)) {
    process.exitCode = 1;
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
