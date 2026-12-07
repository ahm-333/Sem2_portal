const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const { auditActionContrast } = require('./control-contrast.cjs');

const root = path.resolve(__dirname, '..');
const output = path.resolve(process.env.PORTAL_TEST_OUTPUT || path.join(root, 'test-results'));
fs.mkdirSync(output, { recursive: true });

const results = [];
let browser, server, base;
const filter = new RegExp(process.env.PORTAL_TEST_FILTER || '.*');

async function scenario(name, fn, options = {}) {
  if (!filter.test(name)) return;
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
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', res => {
    if (res.status() >= 400) {
      console.log('404/ERR RESPONSE:', res.status(), res.url());
    }
  });
  const go = async route => {
    await page.goto(base + route, { waitUntil: 'load' });
  };

  try {
    await fn({ page, context, go, errors });
    results.push({ name, passed: true });
    console.log('PASS', name);
  } catch (e) {
    results.push({ name, passed: false, error: e.stack, errors });
    await page.screenshot({ path: path.join(output, 'lesson-ws-' + name + '.png') }).catch(() => {});
    console.log('FAIL', name, e.message.slice(0, 180));
  } finally {
    await context.close();
  }
}

async function register({ scenario: testScenario }) {
  await testScenario('regression-content-styles', async ({ page, go }) => {
    for (const lecture of [2, 3]) {
      await go('study/db/lesson.html?lecture=' + lecture);
      await page.locator('.topic-block-wrapper').first().waitFor();
      assert.equal(await page.locator('.topic-block-body .grid').first().evaluate(el => getComputedStyle(el).display), 'grid');
      assert.equal(await page.locator('.topic-block-body .en-badge').first().evaluate(el => getComputedStyle(el).direction), 'ltr');
      await page.locator('#view-btn-slides').click();
      assert.equal(await page.locator('#slide-card-1 img').evaluate(el => getComputedStyle(el).maxHeight), '580px');
    }
  });

  await testScenario('regression-navigation-and-recovery', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');
    for (const prefix of ['', '/Sem2_portal']) {
      const origin = new URL(page.url()).origin;
      const lesson = origin + prefix + '/study/db/lesson.html?lecture=2';
      await page.goto(lesson);
      await page.locator('.topic-block-wrapper').first().waitFor();
      await page.locator('.workspace-actions a').click();
      assert.equal(page.url(), lesson + '#topic-reading-view');
      assert.equal(await page.locator('.study-shell-brand').evaluate(el => el.pathname), prefix + '/index.html');
      assert.equal(await page.locator('.study-portal-bar nav a').evaluate(el => el.pathname), prefix + '/subject.html');
      await page.goto(origin + prefix + '/study/db/lesson.html?lecture=99');
      await page.locator('#recovery-view a[href="lesson.html?lecture=2"]').click();
      await page.locator('.topic-block-wrapper').first().waitFor();
      assert.equal(page.url(), lesson);
    }
    await page.goto(require('node:url').pathToFileURL(path.join(root, 'study/db/lesson.html')).href + '?lecture=2');
    const fallback = page.locator('#recovery-view a').filter({hasText: 'فتح الشرح الأصلي'});
    await fallback.waitFor();
    assert.equal(await fallback.evaluate(el => el.href), require('node:url').pathToFileURL(path.join(root, 'study/db/chapter-1.html')).href);
  });

  await testScenario('regression-workspace-zoom-focus', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');
    await page.locator('.topic-block-wrapper').first().waitFor();
    await page.locator('#view-btn-slides').click();
    const trigger = page.locator('#slide-card-1 [data-zoom-btn]');
    await trigger.click();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('#slide-zoom-modal').evaluate(el => el.contains(document.activeElement)), true, 'Tab stays inside zoom');
    assert.equal(await page.locator('#main').evaluate(el => el.inert), true, 'background is inert');
    await page.keyboard.press('Escape');
    assert.equal(await trigger.evaluate(el => el === document.activeElement), true, 'focus restored');
    assert.equal(await page.locator('#main').evaluate(el => el.inert), false);
    await trigger.click();
    await page.locator('#slide-zoom-close').click();
    assert.equal(await page.locator('#slide-zoom-modal').isVisible(), false);
  });

  await testScenario('regression-reduced-motion-scroll', async ({ page, go }) => {
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.addInitScript(() => {
      window.__scrollBehaviors = [];
      const original = window.Element.prototype.scrollIntoView;
      window.Element.prototype.scrollIntoView = function (options) {
        window.__scrollBehaviors.push(options?.behavior);
        return original.call(this, options);
      };
    });
    await go('study/db/lesson.html?lecture=2');
    await page.locator('[data-jump-slide]').first().click();
    await page.locator('[data-slide-nav="next"]').click();
    await page.locator('[data-return-to-topic]').click();
    await page.locator('[data-topic-link]').first().click();
    const behaviors = await page.evaluate(() => window.__scrollBehaviors);
    assert(behaviors.length >= 4);
    assert(behaviors.every(value => value === 'auto' || value === 'instant'), JSON.stringify(behaviors));
  });

  await testScenario('regression-existing-reader-zoom', async ({ page, go }) => {
    const key = encodeURIComponent(JSON.stringify(['database-systems', 'lecture', '2']));
    await go('subject.html?id=database-systems&item=' + key + '&action=internal-study&tab=original&slide=1');
    const trigger = page.locator('#study-slides-feed #slide-card-1 [data-zoom-btn]');
    await trigger.click();
    const zoom = page.locator('[role="dialog"][aria-modal="true"]').filter({has: page.locator('[data-reader-zoom-close]')});
    await zoom.waitFor();
    assert.equal(await zoom.locator('img').evaluate(el => el.src.includes('slide_1.png')), true);
    await page.keyboard.press('Escape');
    assert.equal(await zoom.isVisible(), false);
    assert.equal(await trigger.evaluate(el => el === document.activeElement), true);
    assert.equal(await page.locator('#lecture-study-modal').isVisible(), true, 'parent reader stays open');
  });

  // 1. Canonical route and OS visual reference for Lecture 2 and 3
  await testScenario('lesson-workspace-canonical-route', async ({ page, go, errors }) => {
    await go('study/db/lesson.html?lecture=2');
    assert.equal(errors.length, 0, 'no uncaught page errors: ' + errors.join('; '));

    // Verify OS visual reference shell and structure
    assert.equal(await page.locator('html').getAttribute('data-study-shell'), '');
    assert.equal(await page.locator('html').getAttribute('data-study-course'), 'database-systems');
    assert.equal(await page.locator('.study-portal-bar').isVisible(), true, 'study portal bar is visible');
    assert.equal(await page.locator('#workspace-outline').isVisible(), true, 'unified outline is visible');
    assert.equal(await page.locator('#workspace-paper').isVisible(), true, 'main reading surface is visible');

    // Title reflects lecture metadata
    const titleText = await page.locator('h1').innerText();
    assert(titleText.includes('Databases and Database Users') || titleText.includes('قواعد البيانات'), 'title includes course info');

    // Check lecture 3 as well
    await go('study/db/lesson.html?lecture=3');
    assert.equal(errors.length, 0);
    const titleText3 = await page.locator('h1').innerText();
    assert(titleText3.includes('Database System Concepts') || titleText3.includes('معمارية ومفاهيم'), 'lec 3 title includes course info');
  });

  // 2. On-demand loading and security guard
  await testScenario('lesson-workspace-lazy-loading-and-security', async ({ page, go }) => {
    const requestedResources = [];
    page.on('request', req => requestedResources.push(req.url()));

    await go('study/db/lesson.html?lecture=2');

    // Ensure question bank is NOT transferred upfront
    assert(!requestedResources.some(u => u.includes('course-question-bank')), 'course-question-bank is not loaded upfront');

    // Ensure only chapter-1 is fetched, NOT chapter-2
    assert(requestedResources.some(u => u.includes('chapter-1.html')), 'chapter-1.html requested');
    assert(!requestedResources.some(u => u.includes('chapter-2.html')), 'chapter-2.html NOT requested');

    // Security check: verify no injected or legacy scripts executed
    const scriptExecuted = await page.evaluate(() => window.__legacyScriptExecuted || false);
    assert.equal(scriptExecuted, false, 'no legacy scripts executed from extracted HTML');
  });

  // 3. Block extraction and preservation
  await testScenario('lesson-workspace-block-extraction', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');

    // Lecture 2 has 7 blocks: block-1 through block-6 + block-add
    const blockIds = ['block-1', 'block-2', 'block-3', 'block-4', 'block-5', 'block-6', 'block-add'];
    for (const bId of blockIds) {
      const blockEl = page.locator('#topic-' + bId + ', #' + bId);
      assert(await blockEl.count() > 0, 'block ' + bId + ' exists in topic reading surface');
    }

    // Verify SVGs and formulas are preserved
    const svgs = await page.locator('#workspace-paper svg').count();
    assert(svgs > 0, 'SVGs preserved inside extracted blocks');

    // Check lecture 3 blocks
    await go('study/db/lesson.html?lecture=3');
    const lec3BlockIds = ['block-1', 'block-2', 'block-3', 'block-4', 'block-5', 'block-6'];
    for (const bId of lec3BlockIds) {
      const blockEl = page.locator('#topic-' + bId + ', #' + bId);
      assert(await blockEl.count() > 0, 'lec 3 block ' + bId + ' exists');
    }
  });

  // 4. Slide view reuse, rendering delegation, and quiz interaction
  await testScenario('lesson-workspace-slide-view-reuse', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');

    // Switch to slides view
    await page.locator('#view-btn-slides').click();
    await page.locator('#slide-detail-view').waitFor({ state: 'visible' });

    // Slide view is rendered using PortalSlideView
    const slideCards = page.locator('.slide-study-card');
    assert(await slideCards.count() > 0, 'slide study cards rendered');

    // In Lec 2, slide 5 has a quiz
    await page.evaluate(() => window.LessonWorkspace.showSlide(5));
    const quizCard = page.locator('#slide-card-5 .quiz-card');
    if (await quizCard.count() > 0) {
      const optionButtons = quizCard.locator('.quiz-opt-btn');
      assert(await optionButtons.count() >= 2, 'quiz options present');
      
      // Click an option and verify feedback appears
      await optionButtons.first().click();
      const feedback = quizCard.locator('.quiz-feedback');
      assert.equal(await feedback.isVisible(), true, 'feedback shown after answer');
      assert.equal(await optionButtons.first().isDisabled(), true, 'buttons disabled after answer');
    }
  });

  // 5. Contextual slide navigation and exact return position
  await testScenario('lesson-workspace-contextual-navigation', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');

    // Find a contextual slide trigger inside topic block 1
    const slideTrigger = page.locator('[data-jump-slide]').first();
    assert(await slideTrigger.count() > 0, 'contextual slide triggers exist in topic blocks');

    const targetSlide = await slideTrigger.getAttribute('data-jump-slide');
    await slideTrigger.click();

    // Verify slide detail is presented
    const activeSlide = page.locator('#slide-card-' + targetSlide + ', [data-active-slide="' + targetSlide + '"]');
    assert(await activeSlide.isVisible(), 'target slide ' + targetSlide + ' is visible');

    // Original image is present with lazy loading
    const slideImg = activeSlide.locator('img');
    assert.equal(await slideImg.getAttribute('loading'), 'lazy', 'image has lazy loading');

    // Click Return to Topic button
    const returnBtn = page.locator('[data-return-to-topic]').first();
    assert(await returnBtn.isVisible(), 'return to topic button visible');
    await returnBtn.click();

    // Verify scrolled back to topic position
    const topicBlock = page.locator('#topic-block-1');
    assert.equal(await topicBlock.isVisible(), true, 'topic block is visible after return');
  });

  // 6. Access to all slides (covers, supplementary examples, summaries)
  await testScenario('lesson-workspace-all-slides-access', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=3');

    // Lecture 3 has 32 slides including COMPANY and UML examples
    const outlineSlideLinks = page.locator('#workspace-outline [data-slide-link]');
    assert(await outlineSlideLinks.count() >= 32, 'outline provides access to all 32 slides');

    // Check specific supplementary examples: slide 7 (COMPANY ER) and slide 10 (UML)
    const companySlide = page.locator('#workspace-outline [data-slide-link="7"]');
    assert(await companySlide.count() > 0, 'COMPANY ER slide link exists');
  });

  // 7. Font sizing, image zoom, and reduced motion
  await testScenario('lesson-workspace-font-sizing-and-reduced-motion', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');

    const zoomIn = page.locator('#workspace-font-zoom-in, [data-zoom-in]');
    const zoomOut = page.locator('#workspace-font-zoom-out, [data-zoom-out]');
    const readingArea = page.locator('#workspace-paper');

    if (await zoomIn.count() > 0) {
      await zoomIn.click();
      assert(await readingArea.evaluate(el => el.classList.contains('study-font-lg') || el.classList.contains('study-font-xl')), 'font zoom applied');
      await zoomOut.click();
    }

    // Switch to slides view for image zoom
    await page.locator('#view-btn-slides').click();
    await page.locator('#slide-detail-view').waitFor({ state: 'visible' });

    const imgZoomTrigger = page.locator('#slide-viewer-feed [data-zoom-btn], #slide-viewer-feed [data-zoom-image]').first();
    if (await imgZoomTrigger.count() > 0) {
      await imgZoomTrigger.click();
      const zoomModal = page.locator('#slide-zoom-modal');
      assert.equal(await zoomModal.isVisible(), true, 'zoom modal opens on click');
      await page.keyboard.press('Escape');
      assert.equal(await zoomModal.isVisible(), false, 'Escape closes zoom modal');
    }
  });

  // 8. Honest recovery for unsupported lecture requests
  await testScenario('lesson-workspace-honest-recovery', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=99');

    // Must show recovery view with clear explanation and links to available lectures
    const recoveryNotice = page.locator('#recovery-view');
    assert.equal(await recoveryNotice.isVisible(), true, 'recovery card visible for unsupported lecture');

    const recoveryText = await recoveryNotice.innerText();
    assert(recoveryText.includes('2') && recoveryText.includes('3'), 'mentions available lectures 2 and 3');
  });

  // 9. WCAG 2.2 AA Contrast in dark, light, and reading themes
  await testScenario('lesson-workspace-wcag-contrast', async ({ page, go }) => {
    await go('study/db/lesson.html?lecture=2');

    for (const theme of ['light', 'dark', 'reading']) {
      await page.evaluate(t => window.PortalTheme.setTheme(t), theme);
      await page.waitForTimeout(100);
      const issues = await page.evaluate(auditActionContrast, '#workspace-container');
      const blocking = issues.filter(i => i.contrast + 0.05 < i.required);
      assert.equal(blocking.length, 0, `contrast issues in ${theme} theme: ` + JSON.stringify(blocking));
    }
  });

  // 10. Home payload isolation
  await testScenario('lesson-workspace-home-payload-isolation', async ({ page, go }) => {
    const homeRequests = [];
    page.on('request', req => homeRequests.push(req.url()));

    await go('index.html');

    assert(!homeRequests.some(u => u.includes('lecture-explanations-data')), 'home does not load lecture-explanations-data');
    assert(!homeRequests.some(u => u.includes('lesson-workspace')), 'home does not load lesson-workspace');
    assert(!homeRequests.some(u => u.includes('lesson-slide-view')), 'home does not load lesson-slide-view');
  });

  // 11. Packaged asset paths at root and /Sem2_portal/
  await testScenario('lesson-workspace-packaged-routes', async () => {
    const distPath = path.join(root, 'dist');
    if (!fs.existsSync(distPath)) return;

    const distServer = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://localhost');
      const relative = decodeURIComponent(url.pathname).replace(/^\/Sem2_portal\//, '/');
      const target = path.resolve(distPath, '.' + relative + (relative.endsWith('/') ? 'index.html' : ''));
      if (!target.startsWith(distPath + path.sep)) {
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
        res.setHeader('Content-Type', ({
          '.html': 'text/html; charset=utf-8',
          '.js': 'text/javascript; charset=utf-8',
          '.css': 'text/css',
          '.png': 'image/png'
        })[path.extname(target)] || 'application/octet-stream');
        res.end(bytes);
      });
    });

    await new Promise(resolve => distServer.listen(0, '127.0.0.1', resolve));
    const distPort = distServer.address().port;
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(() => {
      if (location.hostname === '127.0.0.1') {
        localStorage.setItem('sem2_first_visit_configured', 'true');
        window.sessionStorage.setItem('sem2-studio-rift-intro-v3', 'seen');
      }
    });
    const p = await ctx.newPage();

    try {
      // Test with /Sem2_portal/ prefix
      await p.goto(`http://127.0.0.1:${distPort}/Sem2_portal/study/db/lesson.html?lecture=2`, { waitUntil: 'load' });
      assert.equal(await p.locator('#workspace-outline').isVisible(), true, 'outline loads under /Sem2_portal/');
      assert(await p.locator('.topic-block-wrapper').count() > 0, 'topics load under /Sem2_portal/');
      await p.locator('.workspace-actions a').click();
      assert.equal(new URL(p.url()).pathname, '/Sem2_portal/study/db/lesson.html');
      assert.equal(await p.locator('.study-shell-brand').evaluate(el => el.pathname), '/Sem2_portal/index.html');
      await p.locator('#view-btn-slides').click();
      const slideImage = p.locator('#slide-card-1 img');
      await slideImage.scrollIntoViewIfNeeded();
      await p.waitForFunction(() => document.querySelector('#slide-card-1 img').naturalWidth > 0);
      assert.equal(await slideImage.evaluate(el => getComputedStyle(el).maxHeight), '580px');

      // Test at root / prefix
      await p.goto(`http://127.0.0.1:${distPort}/study/db/lesson.html?lecture=2`, { waitUntil: 'load' });
      assert.equal(await p.locator('#workspace-outline').isVisible(), true, 'outline loads under root /');
      assert(await p.locator('.topic-block-wrapper').count() > 0, 'topics load under root /');

      // The data loader must also resolve relative to the packaged subject bundle.
      const key = encodeURIComponent(JSON.stringify(['database-systems', 'lecture', '2']));
      await p.goto(`http://127.0.0.1:${distPort}/Sem2_portal/subject.html?id=database-systems&item=${key}&action=internal-study&tab=original&slide=1`);
      const zoomTrigger = p.locator('#slide-card-1 [data-zoom-btn]');
      await zoomTrigger.click();
      await p.locator('[data-reader-zoom-close]').waitFor();
      await p.keyboard.press('Escape');
      assert.equal(await zoomTrigger.evaluate(el => el === document.activeElement), true);
    } finally {
      await ctx.close();
      distServer.close();
    }
  });

  // 12. WP-03: switchView async race, early post-init clicks, no inline script/onclick, returnToTopic wrapper, save failure notice, sanitizeNode & P1 fixes
  await testScenario('wp03-switchview-race-and-failed-mount-location', async ({ page, context, go, errors }) => {
    let releaseBank;
    const bankPaused = new Promise(resolve => { releaseBank = resolve; });
    await context.route('**/js/course-question-bank.js', async route => {
      await bankPaused;
      await route.continue();
    });

    await go('study/db/lesson.html?lecture=2');
    await page.locator('.topic-block-wrapper').first().waitFor();

    // Start async switch to practice, then immediately switch back to topics BEFORE mount completes
    const practiceSwitch = page.evaluate(() => window.LessonWorkspace.switchView('practice'));
    await page.locator('#practice-hub').waitFor({ state: 'visible' });
    await page.locator('#view-btn-topics').click();
    await page.locator('#topic-reading-view').waitFor({ state: 'visible' });

    releaseBank();
    await practiceSwitch;
    await page.waitForTimeout(100);

    // Delayed practice mount resolution must NOT overwrite URL or saved state back to practice
    const afterRace = await page.evaluate(() => {
      const key = window.PortalCatalog.key('database-systems', 'lecture', '2');
      return {
        url: location.href,
        topicsVisible: !document.getElementById('topic-reading-view').hidden,
        practiceHidden: document.getElementById('practice-hub').hidden,
        readerTab: window.PortalStudyState.getItem(key)?.reader?.tab,
        bridgeAnchor: window.PortalStudyState.getStandaloneBridge(key)?.anchor
      };
    });
    assert.equal(afterRace.topicsVisible, true, 'topics stays active after stale practice mount resolves');
    assert.equal(afterRace.practiceHidden, true, 'practice stays hidden');
    assert.equal(afterRace.url.includes('view=practice'), false, 'URL must not revert to view=practice');
    assert.notEqual(afterRace.readerTab, 'quiz', 'saved reader tab must not be overwritten with quiz');
    assert.notEqual(afterRace.bridgeAnchor, 'practice', 'saved bridge anchor must not be overwritten with practice');
    assert.deepEqual(errors, []);
  });

  await testScenario('wp03-failed-practice-mount-does-not-persist-location', async ({ page, context, go, errors }) => {
    await context.route('**/js/course-question-bank.js', route => route.abort());
    await go('study/db/lesson.html?lecture=2#topic-block-2');
    await page.locator('#topic-block-2').waitFor({ state: 'visible' });
    await page.locator('#view-btn-practice').click();
    await page.locator('#practice-hub [role="alert"]').waitFor({ state: 'visible' });
    const state = await page.evaluate(() => {
      const key = window.PortalCatalog.key('database-systems', 'lecture', '2');
      return {
        url: location.href,
        readerTab: window.PortalStudyState.getItem(key)?.reader?.tab,
        bridgeAnchor: window.PortalStudyState.getStandaloneBridge(key)?.anchor
      };
    });
    assert.equal(state.url.includes('view=practice'), false, 'failed practice mount must not rewrite URL to view=practice');
    assert.notEqual(state.readerTab, 'quiz', 'failed practice mount must not overwrite saved reader tab');
    assert.notEqual(state.bridgeAnchor, 'practice', 'failed practice mount must not overwrite saved bridge anchor');
    assert.deepEqual(errors, []);
  });

  await testScenario('wp03-early-click-csp-decoding-return-wrapper-and-save-status', async ({ page, go, errors }) => {
    await go('study/db/lesson.html?lecture=2');
    await page.locator('.topic-block-wrapper').first().waitFor();

    // Immediately click slides view (within <250ms post-init window) and verify persistence is NOT dropped
    await page.locator('#view-btn-slides').click();
    await page.waitForURL('**/study/db/lesson.html?lecture=2&slide=1');

    // Verify CSP hygiene, script order, zoom img src, decoding="async"
    const domAudit = await page.evaluate(() => {
      const inlineScripts = [...document.querySelectorAll('script:not([src])')]
        .filter(s => (s.type || '').toLowerCase() !== 'application/json');
      const scripts = [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src'));
      const zoomImg = document.getElementById('slide-zoom-img');
      const slideImg = document.querySelector('#slide-card-1 img');
      return {
        inlineCount: inlineScripts.length,
        catalogBeforeContent: scripts.indexOf('../../js/study-catalog.js') < scripts.indexOf('../../js/shared/content-catalog.js'),
        modulesBeforeContent: scripts.indexOf('../../js/study-modules.js') < scripts.indexOf('../../js/shared/content-catalog.js'),
        hasDeclarativeLocation: scripts.includes('../../js/shared/lesson-location.js'),
        hasDeclarativeMedia: scripts.includes('../../js/shared/media.js'),
        hasSaveStatusScript: scripts.includes('../../js/study-save-status.js'),
        hasSaveStatusHost: Boolean(document.getElementById('study-save-status')),
        zoomHasSrcAttr: zoomImg ? zoomImg.hasAttribute('src') : null,
        slideDecoding: slideImg ? slideImg.getAttribute('decoding') : null
      };
    });
    assert.equal(domAudit.inlineCount, 0, 'study/db/lesson.html must have zero inline executable scripts');
    assert.equal(domAudit.catalogBeforeContent, true, 'study-catalog.js loads before content-catalog.js');
    assert.equal(domAudit.modulesBeforeContent, true, 'study-modules.js loads before content-catalog.js');
    assert.equal(domAudit.hasDeclarativeLocation, true, 'lesson-location.js loaded declaratively');
    assert.equal(domAudit.hasDeclarativeMedia, true, 'media.js loaded declaratively');
    assert.equal(domAudit.hasSaveStatusScript, true, 'study-save-status.js loaded declaratively');
    assert.equal(domAudit.hasSaveStatusHost, true, '#study-save-status host exists');
    assert.equal(domAudit.zoomHasSrcAttr, false, '#slide-zoom-img must not have initial empty src=""');
    assert.equal(domAudit.slideDecoding, 'async', 'slide images include decoding="async"');

    // Verify returnToTopic focuses #topic-block-2 wrapper before #block-2
    await page.locator('#view-btn-topics').click();
    await page.locator('#topic-block-2 [data-jump-slide]').first().click();
    await page.locator('[data-return-to-topic]').click();
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'topic-block-2', 'returnToTopic must target .topic-block-wrapper');

    // Verify PortalLessonSource.sanitizeNode strips SVG script, foreignObject, template script, style, srcdoc, vbscript, data, control-char js
    const sanitized = await page.evaluate(() => {
      const host = document.createElement('div');
      host.innerHTML = [
        '<a id="a1" href="java\tscript:alert(1)">x</a>',
        '<a id="a2" href="vbscript:msgbox(1)">y</a>',
        '<a id="a3" href="data:text/html,<script>1</script>">z</a>',
        '<iframe srcdoc="<p>x</p>"></iframe>',
        '<svg><script>window.__xss=1</script><foreignObject><div>bad</div></foreignObject></svg>',
        '<template><script>window.__xss=2</script><a href="javascript:alert(2)">t</a></template>',
        '<style>body{display:none}</style><base href="https://evil.test/"><meta http-equiv="refresh"><link rel="stylesheet" href="x">'
      ].join('');
      window.PortalLessonSource.sanitizeNode(host);
      const tpl = host.querySelector('template');
      return {
        a1Href: host.querySelector('#a1')?.hasAttribute('href'),
        a2Href: host.querySelector('#a2')?.hasAttribute('href'),
        a3Href: host.querySelector('#a3')?.hasAttribute('href'),
        blockedTags: host.querySelectorAll('script,iframe,style,base,meta,link,foreignObject').length,
        tplScripts: tpl ? tpl.content.querySelectorAll('script').length : -1,
        tplBadHref: tpl ? tpl.content.querySelector('a')?.hasAttribute('href') : true
      };
    });
    assert.deepEqual(sanitized, {
      a1Href: false,
      a2Href: false,
      a3Href: false,
      blockedTags: 0,
      tplScripts: 0,
      tplBadHref: false
    });

    // Verify save failure surfaces #study-save-status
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
    assert.equal(await page.locator('#study-save-status').isVisible(), true, '#study-save-status surfaces save failure');
    assert.deepEqual(errors, []);
  });

  await testScenario('wp03-p1-cg-shell-session-scroll-quiz-and-bresenham-bounds', async ({ page, go, errors }) => {
    // 1. CG index & chapter-3: study-shell maps /cg/ to computer-graphics, sets data-study-index="cg", visible .skip link, Bresenham bounds
    await go('study/cg/index.html');
    assert.equal(await page.locator('html').getAttribute('data-study-course'), 'computer-graphics');
    assert.equal(await page.locator('html').getAttribute('data-study-index'), 'cg');
    assert.match(await page.locator('.study-portal-bar nav').innerText(), /الرسم بالحاسوب/);

    await go('study/cg/chapter-3.html');
    assert.equal(await page.locator('html').getAttribute('data-study-course'), 'computer-graphics');
    const skipDisplay = await page.locator('.study-shell-skip').evaluate(el => getComputedStyle(el).display);
    assert.notEqual(skipDisplay, 'none', 'CG skip link must not be hidden by OS display:none rule');

    // Bresenham DoS bound check: extreme inputs complete fast without freezing tab
    const bresenham = await page.evaluate(() => {
      const start = performance.now();
      window.solveCustomBresenham(0, 0, 100000, 100000);
      return {
        elapsed: performance.now() - start,
        rects: document.querySelectorAll('#customSolverSvg rect').length,
        rows: document.querySelectorAll('#customSolverTableBody tr').length,
        summary: document.getElementById('solverSummaryCards')?.innerText || '',
        bodyText: document.getElementById('customSolverTableBody')?.innerText || ''
      };
    });
    assert(bresenham.elapsed < 1000, 'bounded Bresenham solver completes quickly: ' + bresenham.elapsed + 'ms');
    assert(bresenham.rects <= 1200, 'bounded SVG grid rect count: ' + bresenham.rects);
    assert(bresenham.rows <= 35, 'bounded step rows: ' + bresenham.rows);
    assert.equal(bresenham.rows, 1, 'oversized span renders a single bounded validation row');
    assert.match(bresenham.summary + ' ' + bresenham.bodyText, /±30|30/, 'oversized span shows ±30 validation notice');

    // Short span beyond 200 (201,0)->(202,0) must solve accurately as a 2-pixel line, NOT collapse to Single Point
    const highCoordSpan = await page.evaluate(() => {
      window.solveCustomBresenham(201, 0, 202, 0);
      const rows = [...document.querySelectorAll('#customSolverTableBody tr')].map(tr =>
        [...tr.querySelectorAll('td')].map(td => td.innerText.trim())
      );
      const labels = [...document.querySelectorAll('#customSolverSvg text')].map(t => t.textContent.trim());
      return {
        summary: document.getElementById('solverSummaryCards')?.innerText || '',
        rows,
        circles: document.querySelectorAll('#customSolverSvg circle').length,
        labels
      };
    });
    assert.match(highCoordSpan.summary, /Δx=1,\s*Δy=0/, '(201,0)->(202,0) computes Δx=1, Δy=0');
    assert.equal(highCoordSpan.summary.includes('Single Point'), false, '(201,0)->(202,0) must not collapse to Single Point');
    assert.equal(highCoordSpan.rows.length, 1, '(201,0)->(202,0) has 1 step row');
    assert.equal(highCoordSpan.rows[0][3], '(202, 0)', '(201,0)->(202,0) plots (202, 0)');
    assert.equal(highCoordSpan.circles, 2, '(201,0)->(202,0) plots 2 pixels');
    assert(highCoordSpan.labels.includes('201') && highCoordSpan.labels.includes('202'), 'SVG axis labels preserve 201 and 202');

    // 2. DB standalone study-session scroll does not flood op-log on repeated scrolls at same block
    await go('study/db/chapter-1.html?raw=1#block-2');
    await page.waitForTimeout(300);
    const opsBefore = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('sem2_study_v1:op:')).length);
    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => window.dispatchEvent(new window.Event('scroll')));
      await page.waitForTimeout(200);
    }
    const opsAfter = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('sem2_study_v1:op:')).length);
    assert.equal(opsAfter, opsBefore, 'repeated scroll on same DB block must not flood study op-log');

    // 3. PortalStudyReader.current.close() and PortalStudyQuiz string IDs + HTML escaping
    const key = encodeURIComponent(JSON.stringify(['database-systems', 'lecture', '2']));
    await go('subject.html?id=database-systems&item=' + key + '&action=internal-study&slide=1');
    await page.locator('#lecture-study-modal').waitFor({ state: 'visible' });
    const readerCheck = await page.evaluate(() => {
      const hasClose = typeof window.PortalStudyReader?.current?.close === 'function';
      if (hasClose) window.PortalStudyReader.current.close();
      return {
        hasClose,
        modalHidden: document.getElementById('lecture-study-modal').classList.contains('hidden')
      };
    });
    assert.equal(readerCheck.hasClose, true, 'PortalStudyReader.current.close is exposed');
    assert.equal(readerCheck.modalHidden, true, 'PortalStudyReader.current.close closes modal');

    // Verify PortalStudyQuiz handles non-numeric string Question.id and escapes HTML
    const quizResult = await page.evaluate(() => {
      const host = document.createElement('div');
      document.body.append(host);
      const qApi = window.PortalStudyQuiz.create(host);
      qApi.render({
        fullQuiz: [{
          id: 'str-q1',
          topic: '<b>Topic</b>',
          question: 'What is <img src=x onerror=alert(1)>?',
          options: ['<em>Safe A</em>', 'Safe B'],
          correct: 0,
          explanation: '<script>bad</script>Explanation'
        }]
      }, {});
      const card = host.querySelector('[data-qid="str-q1"]');
      const visibleBefore = card && !card.hidden;
      const opt = host.querySelector('.full-quiz-opt-btn');
      opt.click();
      const score = host.querySelector('#full-quiz-score-val')?.textContent?.trim();
      const rawImgs = host.querySelectorAll('img, script').length;
      host.remove();
      return { visibleBefore, score, rawImgs };
    });
    assert.equal(quizResult.visibleBefore, true, 'non-numeric string question id renders visible');
    assert.equal(quizResult.rawImgs, 0, 'HTML tags in quiz question/options/explanation are escaped');
    assert.match(quizResult.score, /\/ 1$/);
    assert.deepEqual(errors, []);
  });

  await testScenario('wp03-corrupt-and-v2-standalone-bridge-save-status-persists-across-navigation', async ({ page, go, errors }) => {
    const key = JSON.stringify(['database-systems', 'lecture', '2']);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);

    for (const [label, rawBytes, expectedStatus] of [
      ['unsupported-v2', '{"version":2,"anchor":"future-anchor","updatedAt":"","checks":["kept"]}', 'unsupported-version'],
      ['corrupt-json', '{corrupt-bridge-json', 'corrupt']
    ]) {
      await page.addInitScript(({ k, v }) => {
        localStorage.setItem(k, v);
      }, { k: bridgeKey, v: rawBytes });

      // Boot on ?slide=4 so init() also executes journal updateItem/setLastUsed
      await go('study/db/lesson.html?lecture=2&slide=4');
      await page.locator('#slide-card-4').waitFor({ state: 'visible' });

      const notice = page.locator('#study-save-status');
      assert.equal(await notice.isVisible(), true, label + ': #study-save-status stays visible after ?slide=4 boot');
      assert.equal(await notice.getAttribute('data-save-status'), expectedStatus, label + ': boot status matches ' + expectedStatus);

      // Navigate across topics, slides, and outline topic links -> notice must NOT be clobbered by notify()
      await page.locator('#view-btn-topics').click();
      await page.locator('#topic-reading-view').waitFor({ state: 'visible' });
      assert.equal(await notice.isVisible(), true, label + ': #study-save-status stays visible after switching to topics');
      assert.equal(await notice.getAttribute('data-save-status'), expectedStatus);

      await page.locator('#workspace-outline [data-topic-link="block-2"]').click();
      assert.equal(await notice.isVisible(), true, label + ': #study-save-status stays visible after topic navigation');
      assert.equal(await notice.getAttribute('data-save-status'), expectedStatus);

      await page.locator('#view-btn-slides').click();
      assert.equal(await notice.isVisible(), true, label + ': #study-save-status stays visible after switching back to slides');
      assert.equal(await notice.getAttribute('data-save-status'), expectedStatus);

      // Raw protected bridge bytes must remain completely untouched
      const preserved = await page.evaluate(k => localStorage.getItem(k), bridgeKey);
      assert.equal(preserved, rawBytes, label + ': raw protected bridge bytes preserved');
    }
    assert.deepEqual(errors, []);
  });

  await testScenario('lesson-workspace-slides-button-restores-active-slide-after-practice', async ({ page, go, errors }) => {
    await go('study/db/lesson.html?lecture=2&slide=12');
    await page.locator('#slide-card-12').waitFor({ state: 'visible' });

    await page.locator('#view-btn-practice').click();
    await page.locator('#practice-hub').waitFor({ state: 'visible' });

    await page.locator('#view-btn-slides').click();
    await page.locator('#slide-card-12').waitFor({ state: 'visible' });

    const state = await page.evaluate(() => {
      const key = window.PortalCatalog.key('database-systems', 'lecture', '2');
      return {
        url: location.href,
        slide12Visible: !document.getElementById('slide-card-12')?.hidden,
        slide1Hidden: Boolean(document.getElementById('slide-card-1')?.hidden),
        persistedSlideId: window.PortalStudyState.getItem(key)?.reader?.slideId
      };
    });
    assert.equal(state.slide12Visible, true, 'slide 12 stays active after returning from practice');
    assert.equal(state.slide1Hidden, true, 'slide 1 must not replace active slide 12');
    assert.equal(state.persistedSlideId, 12, 'persisted slideId remains 12');
    assert.ok(state.url.includes('slide=12'), 'URL preserves slide=12');
    assert.deepEqual(errors, []);
  });
}

async function runStandalone() {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const relative = decodeURIComponent(url.pathname).replace(/^\/Sem2_portal\//, '/');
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
      res.setHeader('Content-Type', ({
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css',
        '.png': 'image/png',
        '.pdf': 'application/pdf',
        '.svg': 'image/svg+xml'
      })[path.extname(target)] || 'application/octet-stream');
      res.end(bytes);
    });
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/Sem2_portal/`;
  browser = await chromium.launch({
    headless: true,
    ...(process.env.PORTAL_BROWSER_CHANNEL ? { channel: process.env.PORTAL_BROWSER_CHANNEL } : {})
  });

  try {
    await register({ scenario });
  } finally {
    await browser.close();
    server.close();
  }

  const failed = results.filter(r => !r.passed);
  console.log(`\n${results.length - failed.length}/${results.length} lesson workspace scenarios passed`);
  if (failed.length > 0) {
    process.exit(1);
  }
}

if (require.main === module) {
  runStandalone().catch(err => {
    console.error(err);
    if (browser) browser.close().catch(() => {});
    if (server) server.close();
    process.exit(1);
  });
}

module.exports = { register };
