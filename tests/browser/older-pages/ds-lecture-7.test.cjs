const assert = require('node:assert/strict');
const { auditActionContrast } = require('../../support/contrast.cjs');
const { scenario, useMode } = require('../../support/browser.cjs');

scenario('landmarks drawer and keyboard navigation', async ({ page, open, errors }) => {
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1000);
  await open('study/ds/lecture-7.html');
  
  // WCAG 2.4.1: Main landmark and skip link
  const main = page.locator('main#study-main, main.reading-container');
  assert.equal(await main.count(), 1, 'Page must have a <main> landmark container');
  const skipLink = page.locator('.study-shell-skip');
  assert.equal(await skipLink.count(), 1, 'Shared study shell skip link must be present');

  // Drawer dialog and controls
  const opener = page.locator('#btn-open-toc');
  const drawer = page.locator('#sidebar-toc');
  const closeBtn = page.locator('#btn-close-toc');
  const backdrop = page.locator('#toc-backdrop');

  assert.deepEqual(await page.evaluate(auditActionContrast, '#btn-open-toc'), [], 'The table of contents button must be readable');
  assert.equal(await opener.getAttribute('aria-controls'), 'sidebar-toc');
  assert.equal(await drawer.getAttribute('role'), 'dialog');
  assert.equal(await drawer.getAttribute('aria-modal'), 'true');

  // Open drawer with Enter
  await opener.press('Enter');
  assert.equal(await opener.getAttribute('aria-expanded'), 'true');
  assert.equal(await drawer.evaluate(el => el.classList.contains('open')), true);
  assert.equal(await backdrop.evaluate(el => el.classList.contains('open')), true);

  // Focus should be on close button
  const isFocused = locator => locator.evaluate(el => el === document.activeElement);
  assert(await isFocused(closeBtn), 'Focus must land on drawer close button');

  // Shift+Tab wrap to last link
  const lastDrawerLink = drawer.locator('nav a').last();
  await page.keyboard.press('Shift+Tab');
  await page.clock.runFor(40);
  assert(await isFocused(lastDrawerLink), 'Shift+Tab should wrap to last focusable link in drawer');
  await page.clock.resume();

  // Tab back to close button
  await page.keyboard.press('Tab');
  assert(await isFocused(closeBtn), 'Tab should wrap back to close button');

  // Escape closes drawer and restores focus
  await page.keyboard.press('Escape');
  assert.equal(await opener.getAttribute('aria-expanded'), 'false');
  assert.equal(await drawer.evaluate(el => el.classList.contains('open')), false);
  assert(await isFocused(opener), 'Focus must return to drawer opener button after Escape');

  // Chapter filter pills
  const pills = page.locator('.chapter-pill');
  assert.equal(await pills.count(), 8, 'Must have 8 chapter pills (all, 6 parts, quiz)');

  const quizPill = page.locator('button[data-target="section-quiz"]');
  await quizPill.press('Space');
  assert.equal(await quizPill.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#part1').isVisible(), false, 'Part 1 should be hidden when quiz pill is active');
  assert.equal(await page.locator('#section-quiz').isVisible(), true, 'Quiz section must be visible');

  // Opening drawer and clicking a section link reveals that section
  await opener.press('Enter');
  await drawer.locator('a[href="#part6"]').press('Enter');
  await page.waitForURL('**#part6');
  const part6 = page.locator('#part6');
  assert.equal(await part6.isVisible(), true, 'Part 6 section must become visible after drawer link click');
  assert.equal(await page.locator('button[data-target="part6"]').getAttribute('aria-pressed'), 'true');

  assert.deepEqual(errors, []);
}, { viewport: { width: 390, height: 844 } });

scenario('reading controls and theme synchronization', async ({ page, open, errors }) => {
  await open('study/ds/lecture-7.html');

  // Font size controls
  const fontLabel = page.locator('#fontSizeLabel');
  const readingText = page.locator('#part2 h4, #part2 h4 + p, #part6 pre code, #quizContainer article:first-child :is(h3, .quiz-option)');
  const fontSizes = () => readingText.evaluateAll(nodes => nodes.map(el => parseFloat(getComputedStyle(el).fontSize)));
  const initialSizes = await fontSizes();
  assert(initialSizes.length > 0);
  assert.equal(await fontLabel.textContent(), '100%');
  await page.locator('#btnFontInc').press('Enter');
  assert.equal(await fontLabel.textContent(), '110%');
  assert((await fontSizes()).every((size, index) => size > initialSizes[index]), 'Lesson and quiz text must grow');
  await page.locator('#btnFontDec').press('Enter');
  assert.equal(await fontLabel.textContent(), '100%');
  assert.deepEqual(await fontSizes(), initialSizes, 'Returning to 100% must restore the original text sizes');

  // Line spacing
  const academicQuote = page.locator('.academic-quote').first();
  const initialLh = await academicQuote.evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
  const spacingBtn = page.locator('#btnLineSpacing');
  await spacingBtn.press('Enter');
  const modifiedLh = await academicQuote.evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
  assert.notEqual(initialLh, modifiedLh, 'Line spacing toggle must alter computed line height');

  // Theme controls
  for (const [mode, className] of [['reading', 'theme-sepia'], ['dark', 'theme-dark'], ['light', 'theme-white']]) {
    await useMode(page, mode);
    assert(await page.evaluate(name => document.body.classList.contains(name), className), mode);
    for (const target of ['#mainReadingHeader', '#btn-open-toc', '#btnResetQuiz']) {
      assert.deepEqual(await page.evaluate(auditActionContrast, target), [], `${target} in the ${mode} mode`);
    }
  }

  await page.setViewportSize({ width: 320, height: 800 });
  for (let i = 0; i < 4; i++) await page.locator('#btnFontInc').press('Enter');
  assert.equal(await fontLabel.textContent(), '140%');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Maximum text size must fit the narrow viewport');

  assert.deepEqual(errors, []);
});

scenario('quiz interactions and screen reader announcements', async ({ page, open, errors }) => {
  await open('study/ds/lecture-7.html');

  // Navigate to quiz
  const quizPill = page.locator('button[data-target="section-quiz"]');
  await quizPill.press('Enter');

  // Verify 16 questions
  const questionCards = page.locator('#quizContainer article');
  assert.equal(await questionCards.count(), 16, 'All 16 questions must be present');

  const expression = page.locator('.quiz-option[data-qid="13"][data-opt="1"] > :first-child');
  assert(await expression.evaluate(el => {
    const node = el.firstChild;
    const range = document.createRange();
    range.setStart(node, 0);
    range.setEnd(node, 1);
    const first = range.getBoundingClientRect();
    range.setStart(node, node.length - 1);
    range.setEnd(node, node.length);
    const last = range.getBoundingClientRect();
    return first.top === last.top && first.left < last.left;
  }), 'The leading number in the English formula must render before the function calls');

  // First question (id 1, correct option is index 2)
  const q1Correct = page.locator('.quiz-option[data-qid="1"][data-opt="2"]');
  await q1Correct.press('Enter');
  assert.equal(await q1Correct.getAttribute('aria-disabled'), 'true');
  assert.equal(await page.locator('#quizContainer .quiz-feedback').count(), 1);

  const statusText = await page.locator('#quizStatus').textContent();
  assert.match(statusText, /إجابة صحيحة/);
  assert.match(statusText, /1 من 16/);

  const scoreDisplay = await page.locator('#quizScoreDisplay').textContent();
  assert.match(scoreDisplay, /1 \/ 16/);

  // Category filtering
  const categoryBtns = page.locator('.quiz-filter-btn');
  assert.equal(await categoryBtns.count(), 4, 'Must have 4 quiz filter buttons (all, basic, traversal, operations)');
  const traversalFilter = page.locator('button[data-quiz-filter="traversal"]');
  await traversalFilter.press('Enter');
  assert.equal(await traversalFilter.getAttribute('aria-pressed'), 'true');

  // Reset quiz
  const resetBtn = page.locator('#btnResetQuiz');
  await resetBtn.press('Enter');
  assert.equal(await page.locator('#quizContainer .quiz-feedback').count(), 0);
  assert.match(await page.locator('#quizStatus').textContent(), /0 من 16/);
  assert.match(await page.locator('#quizScoreDisplay').textContent(), /0 \/ 16/);

  assert.deepEqual(errors, []);
});

scenario('content diagrams traversals and cpp parity', async ({ page, open, errors }) => {
  await open('study/ds/lecture-7.html');

  // Verify all 4 traversals exist with LTR bdi markers
  const text = await page.locator('main').textContent();
  assert.match(text, /Pre-order/i);
  assert.match(text, /In-order/i);
  assert.match(text, /Post-order/i);
  assert.match(text, /Level-order/i);

  // Verify C++ sample code block
  const cppCode = await page.locator('#part6 pre code').textContent();
  assert.match(cppCode, /struct\s+Node/);
  assert.match(cppCode, /void\s+printPreorder/);
  assert.match(cppCode, /void\s+printInorder/);
  assert.match(cppCode, /void\s+printPostorder/);
  assert.match(cppCode, /void\s+printLevelOrder/);
  assert.match(cppCode, /void\s+deleteTree/);
  assert.match(cppCode, /deleteTree\(root\);/);

  // Verify memory representation diagram
  const ramDiagram = page.locator('.ram-tree');
  assert.equal(await ramDiagram.count(), 1, 'RAM disassembly diagram must exist');
  assert.match(await ramDiagram.textContent(), /0x1000/);

  // Verify terminology tree diagram
  const termDiagram = page.locator('.diagram-frame.lesson-diagram');
  assert(await termDiagram.count() >= 2, 'Lesson diagrams must be present');

  assert.deepEqual(errors, []);
});

scenario('subpath and static packaging', async ({ page, open, errors }) => {
  // Check loading under /Sem2_portal/
  await open('Sem2_portal/study/ds/lecture-7.html');
  assert.equal((await page.locator('h1').textContent()).trim(), 'هيكل بيانات الشجرة (Tree Data Structure)');
  assert.deepEqual(errors, []);
});
