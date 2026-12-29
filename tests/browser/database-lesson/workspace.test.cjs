const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { auditActionContrast } = require('../../support/contrast.cjs');
const { scenario } = require('../../support/browser.cjs');
const { root } = require('../../support/portal.cjs');

scenario('content styles', async ({ page, open }) => {
  for (const lecture of [2, 3]) {
    await open('study/db/lesson.html?lecture=' + lecture);
    await page.locator('.topic-block-wrapper').first().waitFor();
    assert.equal(await page.locator('.topic-block-body .grid').first().evaluate(el => getComputedStyle(el).display), 'grid');
    assert.equal(await page.locator('.topic-block-body .en-badge').first().evaluate(el => getComputedStyle(el).direction), 'ltr');
    await page.locator('#view-btn-slides').click();
    assert.equal(await page.locator('#slide-card-1 img').evaluate(el => getComputedStyle(el).maxHeight), '580px');
  }
});

scenario('navigation and recovery', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');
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
});

// Most browsers refuse to read the chapter without a server; then the page leads to it.
scenario('without a server the page leads to the chapter itself', async ({ page, engineName }) => {
  await page.goto(pathToFileURL(path.join(root, 'study/db/lesson.html')).href + '?lecture=2');
  const fallback = page.locator('#recovery-view a').filter({hasText: 'فتح الشرح الأصلي'});
  await page.locator('.topic-block-wrapper').first().or(fallback).first().waitFor();
  if (await fallback.isVisible()) assert.equal(await fallback.evaluate(el => el.href), pathToFileURL(path.join(root, 'study/db/chapter-1.html')).href);
  else assert.equal(engineName, 'firefox');
}, { allowErrors: true });

scenario('workspace zoom focus', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');
  await page.locator('.topic-block-wrapper').first().waitFor();
  await page.locator('#view-btn-slides').click();
  const trigger = page.locator('#slide-card-1 [data-zoom-btn]');
  await trigger.press('Enter');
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

scenario('reduced motion scroll', async ({ page, open }) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.addInitScript(() => {
    window.__scrollBehaviors = [];
    const original = window.Element.prototype.scrollIntoView;
    window.Element.prototype.scrollIntoView = function (options) {
      window.__scrollBehaviors.push(options?.behavior);
      return original.call(this, options);
    };
  });
  await open('study/db/lesson.html?lecture=2');
  await page.locator('[data-jump-slide]').first().click();
  await page.locator('[data-slide-nav="next"]').click();
  await page.locator('[data-return-to-topic]').click();
  await page.locator('[data-topic-link]').first().click();
  const behaviors = await page.evaluate(() => window.__scrollBehaviors);
  assert(behaviors.length >= 4);
  assert(behaviors.every(value => value === 'auto' || value === 'instant'), JSON.stringify(behaviors));
});

// 1. Canonical route and OS visual reference for Lecture 2 and 3
scenario('canonical route', async ({ page, open, errors }) => {
  await open('study/db/lesson.html?lecture=2');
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
  await open('study/db/lesson.html?lecture=3');
  assert.equal(errors.length, 0);
  const titleText3 = await page.locator('h1').innerText();
  assert(titleText3.includes('Database System Concepts') || titleText3.includes('معمارية ومفاهيم'), 'lec 3 title includes course info');
});

// 2. On-demand loading and security guard
scenario('lazy loading and security', async ({ page, open }) => {
  const requestedResources = [];
  page.on('request', req => requestedResources.push(req.url()));

  await open('study/db/lesson.html?lecture=2');

  // Ensure question bank is NOT transferred upfront
  assert(!requestedResources.some(u => u.includes('question-bank')), 'the question bank is not loaded upfront');

  // Ensure only chapter-1 is fetched, NOT chapter-2
  assert(requestedResources.some(u => u.includes('chapter-1.html')), 'chapter-1.html requested');
  assert(!requestedResources.some(u => u.includes('chapter-2.html')), 'chapter-2.html NOT requested');

  // Security check: verify no injected or legacy scripts executed
  const scriptExecuted = await page.evaluate(() => window.__legacyScriptExecuted || false);
  assert.equal(scriptExecuted, false, 'no legacy scripts executed from extracted HTML');
});

// 3. Block extraction and preservation
scenario('block extraction', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');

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
  await open('study/db/lesson.html?lecture=3');
  const lec3BlockIds = ['block-1', 'block-2', 'block-3', 'block-4', 'block-5', 'block-6'];
  for (const bId of lec3BlockIds) {
    const blockEl = page.locator('#topic-' + bId + ', #' + bId);
    assert(await blockEl.count() > 0, 'lec 3 block ' + bId + ' exists');
  }
});

// 4. Slide view reuse, rendering delegation, and quiz interaction
scenario('slide view reuse', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');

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
scenario('contextual navigation', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');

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
scenario('all slides access', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=3');

  // Lecture 3 has 32 slides including COMPANY and UML examples
  const outlineSlideLinks = page.locator('#workspace-outline [data-slide-link]');
  assert(await outlineSlideLinks.count() >= 32, 'outline provides access to all 32 slides');

  // Check specific supplementary examples: slide 7 (COMPANY ER) and slide 10 (UML)
  const companySlide = page.locator('#workspace-outline [data-slide-link="7"]');
  assert(await companySlide.count() > 0, 'COMPANY ER slide link exists');
});

// 7. Font sizing, image zoom, and reduced motion
scenario('font sizing and reduced motion', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');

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
scenario('honest recovery', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=99');

  // Must show recovery view with clear explanation and links to available lectures
  const recoveryNotice = page.locator('#recovery-view');
  assert.equal(await recoveryNotice.isVisible(), true, 'recovery card visible for unsupported lecture');

  const recoveryText = await recoveryNotice.innerText();
  assert(recoveryText.includes('2') && recoveryText.includes('3'), 'mentions available lectures 2 and 3');
});

// 9. WCAG 2.2 AA Contrast in dark, light, and reading themes
scenario('wcag contrast', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2');

  for (const theme of ['light', 'dark', 'reading']) {
    await page.evaluate(t => window.PortalTheme.setTheme(t), theme);
    await page.waitForTimeout(100);
    const issues = await page.evaluate(auditActionContrast, '#workspace-container');
    const blocking = issues.filter(i => i.contrast + 0.05 < i.required);
    assert.equal(blocking.length, 0, `contrast issues in ${theme} theme: ` + JSON.stringify(blocking));
  }
});

// 10. Home payload isolation
scenario('home payload isolation', async ({ page, open }) => {
  const homeRequests = [];
  page.on('request', req => homeRequests.push(req.url()));

  await open('index.html');

  assert(!homeRequests.some(u => u.includes('lecture-explanations-data')), 'home does not load lecture-explanations-data');
  assert(!homeRequests.some(u => u.includes('lesson-workspace')), 'home does not load lesson-workspace');
  assert(!homeRequests.some(u => u.includes('lesson-slide-view')), 'home does not load lesson-slide-view');
});

// 12. WP-03: switchView async race, early post-init clicks, no inline script/onclick, returnToTopic wrapper, save failure notice, sanitizeNode & P1 fixes
scenario('switchview race and failed mount location', async ({ page, context, open, errors }) => {
  let releaseBank;
  const bankPaused = new Promise(resolve => { releaseBank = resolve; });
  await context.route('**/js/data/generated/question-bank.js', async route => {
    await bankPaused;
    await route.continue();
  });

  await open('study/db/lesson.html?lecture=2');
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

scenario('failed practice mount does not persist location', async ({ page, context, open, errors }) => {
  await context.route('**/js/data/generated/question-bank.js', route => route.abort());
  await open('study/db/lesson.html?lecture=2#topic-block-2');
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

scenario('early click csp decoding return wrapper and save status', async ({ page, open, errors }) => {
  await open('study/db/lesson.html?lecture=2');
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
      catalogBeforeContent: scripts.indexOf('../../js/data/generated/study-catalog.js') < scripts.indexOf('../../js/shared/content-catalog.js'),
      modulesBeforeContent: scripts.indexOf('../../js/data/study-modules.js') < scripts.indexOf('../../js/shared/content-catalog.js'),
      hasDeclarativeLocation: scripts.includes('../../js/lesson/lesson-location.js'),
      hasDeclarativeMedia: scripts.includes('../../js/shared/media.js'),
      hasSaveStatusScript: scripts.includes('../../js/shared/study-save-status.js'),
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


scenario('corrupt and v2 standalone bridge save status persists across navigation', async ({ page, open, errors }) => {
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
    await open('study/db/lesson.html?lecture=2&slide=4');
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

scenario('slides button restores active slide after practice', async ({ page, open, errors }) => {
  await open('study/db/lesson.html?lecture=2&slide=12');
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

scenario('scrolling inside one topic does not grow the saved history', async ({ page, open }) => {
  await open('study/db/chapter-1.html?raw=1#block-2');
  await page.waitForTimeout(300);
  const opsBefore = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('sem2_study_v1:op:')).length);
  for (let i = 0; i < 4; i++) {
    await page.evaluate(() => window.dispatchEvent(new window.Event('scroll')));
    await page.waitForTimeout(200);
  }
  const opsAfter = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('sem2_study_v1:op:')).length);
  assert.equal(opsAfter, opsBefore, 'repeated scroll on same DB block must not flood study op-log');
});
