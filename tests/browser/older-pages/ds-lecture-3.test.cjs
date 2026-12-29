const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildQuestionBank, extractArrays } = require('../../../tools/build-question-bank.cjs');
const { scenario, useMode } = require('../../support/browser.cjs');
const { root } = require('../../support/portal.cjs');

// 1. Content Manifest, Source Preservation & Question Bank Source Identities
scenario('content and bank preservation', async ({ page, open }) => {
  const ds3Path = path.join(root, 'study/ds/lecture-3.html');
  const html = fs.readFileSync(ds3Path, 'utf8');

  // Verify all 12 authored questions are preserved in quizQuestions
  const questions = extractArrays(html, ['quizQuestions']);
  assert.equal(questions.length, 12, 'All 12 authored questions preserved in quizQuestions');

  // Verify bank build creates exact source identities
  const bank = buildQuestionBank(root);
  const dsQuestions = bank['data-structure']?.filter(q => q.sourceUrl === 'study/ds/lecture-3.html') || [];
  assert.equal(dsQuestions.length, 12, '12 questions extracted from study/ds/lecture-3.html');
  for (let i = 1; i <= 12; i++) {
    const q = dsQuestions.find(item => item.id === `study/ds/lecture-3.html:${i}`);
    assert(q, `Question ID study/ds/lecture-3.html:${i} exists in question bank`);
    assert(q.question && q.options.length >= 3, `Question ${i} has valid prompt and options`);
    assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, `Question ${i} has valid correct answer`);
    assert(q.explanation && q.explanation.length > 10, `Question ${i} has detailed explanation`);
  }

  // Verify key algorithm code snippets are present in HTML
  assert(html.includes('int fact(int num)'), 'factorial function definition preserved');
  assert(html.includes('int rFibNum(int a, int b, int n)'), 'rFibNum function definition preserved');
  assert(html.includes('int largest(const int list[], int lowerIndex, int upperIndex)'), 'largest function definition preserved');
  assert(html.includes('void reversePrint(Node* current)'), 'reversePrint function definition preserved');

  // Verify execution call values and trace order preserved
  assert(html.includes('fact(4)') && html.includes('4 * fact(3)'), 'fact(4) winding trace preserved');
  assert(html.includes('rFibNum(2, 3, 4)') && html.includes('Result: 5 + 3 = 8'), 'rFibNum(2, 3, 4) trace preserved');
  assert(html.includes('largest(list, 0, 3)') && html.includes('{23, 43, 35, 20}'), 'largest array trace preserved');
  assert(html.includes('reversePrint(first)') && html.includes('Screen Output:  20   15   10   5'), 'reversePrint screen output trace preserved');
});

// 2. Shared Outline, Settings, and Reading Hierarchy
scenario('outline settings and hierarchy', async ({ page, open }) => {
  await open('study/ds/lecture-3.html');

  // Check TOC button and drawer
  const openTocBtn = page.locator('#btn-open-toc');
  await openTocBtn.waitFor({ state: 'visible' });
  const tocDrawer = page.locator('#sidebar-toc');
  assert.equal(await tocDrawer.count(), 1, '#sidebar-toc drawer exists');

  // Click to open TOC drawer
  await openTocBtn.click();
  await page.waitForTimeout(100);
  const isOpen = await page.evaluate(() => {
    const el = document.getElementById('sidebar-toc');
    return el.classList.contains('open') || el.getAttribute('aria-hidden') === 'false';
  });
  assert(isOpen, 'TOC drawer opens when #btn-open-toc is clicked');

  // Check outline links exist in drawer
  const tocLinks = await page.evaluate(() => {
    return [...document.querySelectorAll('#sidebar-toc a[href]')].map(a => a.getAttribute('href'));
  });
  assert(tocLinks.includes('#section-part1'), 'Outline links to #section-part1');
  assert(tocLinks.includes('#section-part2'), 'Outline links to #section-part2');
  assert(tocLinks.includes('#section-part3'), 'Outline links to #section-part3');
  assert(tocLinks.includes('#section-summary'), 'Outline links to #section-summary');
  assert(tocLinks.includes('#section-quiz'), 'Outline links to #section-quiz');

  // Close TOC drawer
  const closeTocBtn = page.locator('#btn-close-toc');
  if (await closeTocBtn.count()) {
    await closeTocBtn.click();
    await page.waitForTimeout(100);
  }

  // Verify navigation links
  const subjectLink = page.locator('a[href="../../subject.html?id=data-structure&tab=interactive"]');
  assert(await subjectLink.count() > 0, 'Back to subject link exists');

  const indexLink = page.locator('a[href="index.html"]');
  assert(await indexLink.count() > 0, 'Index link exists');

  const prevLectureLink = page.locator('a[href="lecture-2.html"]');
  assert(await prevLectureLink.count() > 0, 'Previous lecture link exists');

  // Verify authored section order
  const sectionIds = await page.evaluate(() => {
    return [...document.querySelectorAll('main > section.chapter-section')].map(s => s.id);
  });
  assert.deepEqual(sectionIds, [
    'section-part1',
    'section-part2',
    'section-part3',
    'section-summary',
    'section-quiz'
  ], 'Authored section order is strictly preserved');
});

// 3. Reading Settings: Font scaling, Line Spacing, and Theme Synchronization
scenario('reading settings and theme sync', async ({ page, open }) => {
  await open('study/ds/lecture-3.html');

  // Test font scaling
  const initialSize = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--reading-size').trim());
  await page.locator('#btnFontInc').click();
  const zoomedSize = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--reading-size').trim());
  assert.notEqual(initialSize, zoomedSize, 'Font scaling changes --reading-size');

  const fontLabel = await page.locator('#fontSizeLabel').innerText();
  assert.equal(fontLabel.trim(), '110%', 'Font scale label updated to 110%');

  // Test line spacing toggle
  const initialLh = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--reading-lh').trim());
  await page.locator('#btnLineSpacing').click();
  const newLh = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--reading-lh').trim());
  assert.notEqual(initialLh, newLh, 'Line spacing button updates --reading-lh');

  // Test theme switching
  for (const [mode, expectedThemeClass] of [['reading', 'theme-sepia'], ['light', 'theme-light'], ['dark', 'theme-dark']]) {
    await useMode(page, mode);
    const hasClass = await page.evaluate(cls => document.body.classList.contains(cls), expectedThemeClass);
    assert(hasClass, `The ${mode} mode applies ${expectedThemeClass}`);
  }
});

// 4. RTL token order, LTR code isolation, and local scrolling
scenario('rtl tokens and local scroll', async ({ page, open }) => {
  await open('study/ds/lecture-3.html');

  // Ensure all pre code blocks have direction: ltr and local overflow-x auto
  const preBlocksCheck = await page.evaluate(() => {
    const blocks = document.querySelectorAll('pre.code-block');
    return Array.from(blocks).map(b => {
      const style = getComputedStyle(b);
      return {
        dir: style.direction,
        overflowX: style.overflowX
      };
    });
  });
  assert(preBlocksCheck.length >= 3, 'At least 3 code blocks present');
  for (const b of preBlocksCheck) {
    assert.equal(b.dir, 'ltr', 'Code block direction is LTR');
    assert(['auto', 'scroll'].includes(b.overflowX), 'Code block has locally scrollable overflow');
  }

  // Ensure diagram frames have local scroll capability
  const diagramFramesCheck = await page.evaluate(() => {
    const frames = document.querySelectorAll('.diagram-frame');
    return Array.from(frames).map(f => {
      const style = getComputedStyle(f);
      return style.overflowX;
    });
  });
  assert(diagramFramesCheck.length >= 4, 'Diagram frames present for all SVG diagrams');
  for (const overflow of diagramFramesCheck) {
    assert(['auto', 'scroll'].includes(overflow), 'Diagram frame has locally scrollable overflow');
  }

  // Ensure inline code and tokens are isolated
  const tokensIsolated = await page.evaluate(() => {
    const tokens = document.querySelectorAll('.ltr-token, code.inline-code');
    return Array.from(tokens).slice(0, 20).every(t => {
      const style = getComputedStyle(t);
      return style.direction === 'ltr' && (style.unicodeBidi === 'isolate' || style.unicodeBidi === 'embed');
    });
  });
  assert(tokensIsolated, 'LTR tokens and inline code are bidirectional isolated');
});

// 5. Accessible WCAG Contrast for Teal/Amber Headings and Rose Inline Tokens
scenario('contrast and typography all modes', async ({ page, open }) => {
  await open('study/ds/lecture-3.html');

  const themes = [
    { name: 'light', expectedClass: 'theme-light' },
    { name: 'reading', expectedClass: 'theme-sepia' },
    { name: 'dark', expectedClass: 'theme-dark' }
  ];

  for (const t of themes) {
    await useMode(page, t.name);
    const contrastResults = await page.evaluate(() => {
      const parse = str => {
        const m = str.match(/[\d.]+/g);
        return m ? m.map(Number) : [0, 0, 0];
      };
      const lum = rgb => {
        const v = rgb.slice(0, 3).map(c => {
          const s = c / 255;
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722;
      };
      const ratio = (fgStr, bgStr) => {
        const l1 = lum(parse(fgStr));
        const l2 = lum(parse(bgStr));
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      };

      const check = (selector, isLarge = false) => {
        const elements = document.querySelectorAll(selector);
        return Array.from(elements).map(el => {
          const style = getComputedStyle(el);
          const fg = style.color;
          let parent = el.parentElement;
          let bg = 'rgb(255, 255, 255)';
          while (parent) {
            const pBg = getComputedStyle(parent).backgroundColor;
            if (pBg && pBg !== 'rgba(0, 0, 0, 0)' && !pBg.includes('transparent')) {
              bg = pBg;
              break;
            }
            parent = parent.parentElement;
          }
          const cr = ratio(fg, bg);
          return {
            text: el.innerText?.slice(0, 30),
            fg,
            bg,
            cr,
            required: isLarge ? 3.0 : 4.5,
            pass: cr >= (isLarge ? 3.0 : 4.5)
          };
        });
      };

      return {
        tealHeadings: check('h4.text-teal-600, h3.text-teal-600, .walkthrough-teal-title', true),
        amberNotes: check('.word-chip span.text-amber-600, .exam-note-amber', false),
        roseTokens: check('code.inline-code, .ltr-token', false)
      };
    });

    for (const item of contrastResults.tealHeadings) {
      assert(item.cr >= item.required, `Teal heading "${item.text}" contrast in ${t.name} is ${item.cr.toFixed(2)}, expected >= ${item.required}`);
    }
    for (const item of contrastResults.amberNotes) {
      assert(item.cr >= item.required, `Amber note "${item.text}" contrast in ${t.name} is ${item.cr.toFixed(2)}, expected >= ${item.required}`);
    }
    for (const item of contrastResults.roseTokens) {
      assert(item.cr >= item.required, `Rose token "${item.text}" contrast in ${t.name} is ${item.cr.toFixed(2)}, expected >= ${item.required}`);
    }
  }
});

// 6. Interactive Quiz States: Filter, Answer, Score, and Reset
scenario('quiz filter answer and reset', async ({ page, open }) => {
  await open('study/ds/lecture-3.html');

  // Default renders all 12 questions
  const qCountDefault = await page.locator('#quizQuestionsContainer article.reading-card').count();
  assert.equal(qCountDefault, 12, 'Default quiz renders all 12 questions');

  // Filter by Part 1 (p1)
  await page.locator('button[data-quiz-filter="p1"]').click();
  const qCountP1 = await page.locator('#quizQuestionsContainer article.reading-card').count();
  assert.equal(qCountP1, 4, 'Filtering by p1 renders 4 questions');

  // Filter by Part 2 (p2)
  await page.locator('button[data-quiz-filter="p2"]').click();
  const qCountP2 = await page.locator('#quizQuestionsContainer article.reading-card').count();
  assert.equal(qCountP2, 4, 'Filtering by p2 renders 4 questions');

  // Filter by Part 3 (p3)
  await page.locator('button[data-quiz-filter="p3"]').click();
  const qCountP3 = await page.locator('#quizQuestionsContainer article.reading-card').count();
  assert.equal(qCountP3, 4, 'Filtering by p3 renders 4 questions');

  // Return to all
  await page.locator('button[data-quiz-filter="all"]').click();
  const qCountAll = await page.locator('#quizQuestionsContainer article.reading-card').count();
  assert.equal(qCountAll, 12, 'Filtering by all restores 12 questions');

  // Answering Question 1: option 1 is correct (index 1: "B) To provide a direct solution and terminate the recursion.")
  const q1OptCorrect = page.locator('#quizQuestionsContainer button[data-qid="1"][data-opt="1"]');
  await q1OptCorrect.click();

  // Verify option marked correct
  const optClass = await q1OptCorrect.getAttribute('class');
  assert(optClass.includes('correct'), 'Option 1 marked correct');

  // Verify other options in Question 1 are disabled
  const q1OptOther = page.locator('#quizQuestionsContainer button[data-qid="1"][data-opt="0"]');
  assert(await q1OptOther.isDisabled(), 'Other options for answered question disabled');

  // Score display should show 1 / 12
  const scoreText = await page.locator('#quizScoreDisplay').innerText();
  assert.equal(scoreText.trim(), '1 / 12', 'Score display updated to 1 / 12');

  // Test Reset Quiz button
  await page.locator('#btnResetQuiz').click();
  const scoreAfterReset = await page.locator('#quizScoreDisplay').innerText();
  assert.equal(scoreAfterReset.trim(), '0 / 12', 'Score reset to 0 / 12');

  const q1OptReset = page.locator('#quizQuestionsContainer button[data-qid="1"][data-opt="1"]');
  assert.equal(await q1OptReset.isDisabled(), false, 'Options re-enabled after reset');
});

// 7. Responsive Viewports: Mobile (390px) and Desktop (1440px)
scenario('responsive viewports and sections', async ({ page, open }) => {
  // Test 1440px desktop
  await page.setViewportSize({ width: 1440, height: 900 });
  await open('study/ds/lecture-3.html');

  assert.equal(await page.locator('#section-part1').isVisible(), true, 'Part 1 visible on desktop');
  assert.equal(await page.locator('#section-part2').isVisible(), true, 'Part 2 visible on desktop');
  assert.equal(await page.locator('#section-quiz').isVisible(), true, 'Quiz visible on desktop');

  // Test 390px mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(50);

  assert.equal(await page.locator('#section-part1').isVisible(), true, 'Part 1 visible on mobile');
  assert.equal(await page.locator('#section-part2').isVisible(), true, 'Part 2 visible on mobile');
  assert.equal(await page.locator('#section-quiz').isVisible(), true, 'Quiz visible on mobile');

  // Check no window-level horizontal overflow on mobile
  const horizontalScroll = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth + 5;
  });
  assert.equal(horizontalScroll, false, 'No page-level horizontal overflow on mobile viewport');
});
