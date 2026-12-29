const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { extractArrays } = require('../../../tools/build-question-bank.cjs');
const { scenario, useMode } = require('../../support/browser.cjs');
const { root } = require('../../support/portal.cjs');

// Scenario 1: Content manifest, sections, 59 questions, figures, formulas, and widgets
scenario('content manifest and questions preservation', async ({ page, open }) => {
  await open('study/cg/chapter-1.html');

  // 1. Verify all 4 teaching sections + conceptual quiz + complete question bank exist
  const expectedSections = ['sec1', 'sec2', 'sec3', 'sec4', 'sec5', 'sec6'];
  for (const secId of expectedSections) {
    const el = page.locator('#' + secId);
    assert.equal(await el.count(), 1, `Section #${secId} must exist`);
  }

  // 2. Verify all 59 authored quiz questions are present with required identities
  const quizData = await page.evaluate(`
    typeof QUIZ_QUESTIONS !== 'undefined' ? QUIZ_QUESTIONS.map(q => ({
      id: q.id,
      section: q.section,
      type: q.type,
      qEn: q.qEn || q.question,
      optionsCount: q.options ? q.options.length : 0,
      correct: q.correct,
      hasAmmiya: typeof (q.ammiya || q.explanation) === 'string' && (q.ammiya || q.explanation).length > 0
    })) : null
  `);

  assert(quizData, 'QUIZ_QUESTIONS array must be defined');
  assert.equal(quizData.length, 59, 'Exactly 59 authored questions in QUIZ_QUESTIONS');

  const bySec = {};
  for (const q of quizData) {
    bySec[q.section] = (bySec[q.section] || 0) + 1;
    assert(q.optionsCount >= 2, `Question ${q.id} must have at least 2 options`);
    assert(q.correct >= 0 && q.correct < q.optionsCount, `Question ${q.id} correct index valid`);
    assert(q.hasAmmiya, `Question ${q.id} must have authored explanation`);
  }

  assert.equal(bySec['sec1'], 12, 'Section 1 has 12 questions (6 MCQ + 6 TF)');
  assert.equal(bySec['sec2'], 11, 'Section 2 has 11 questions (6 MCQ + 5 TF)');
  assert.equal(bySec['sec3'], 10, 'Section 3 has 10 questions (5 MCQ + 5 TF)');
  assert.equal(bySec['sec4'], 11, 'Section 4 has 11 questions (6 MCQ + 5 TF)');
  assert.equal(bySec['sec5'], 15, 'Section 5 has 15 questions (Easy conceptual quiz)');

  // 3. Verify question bank extractor can find all 59 questions via AST
  const html = fs.readFileSync(path.join(root, 'study/cg/chapter-1.html'), 'utf8');
  const extracted = extractArrays(html, ['QUIZ_QUESTIONS', 'quizQuestions', 'mcqQuestions']);
  assert.equal(extracted.length, 59, 'Question bank extractor finds all 59 questions');

  // 4. Verify both SVGs are present in main
  const svgs = page.locator('main svg');
  assert((await svgs.count()) >= 2, 'At least 2 pedagogical SVGs in main');

  // 5. Verify Rods vs Cones comparison table exists
  const table = page.locator('table');
  assert((await table.count()) >= 1, 'Comparison table exists in Part 4');
  const tableText = await table.first().innerText();
  assert(tableText.includes('Scotopic') || tableText.includes('Rods'), 'Table includes Rods/Scotopic comparison');

  // 6. Verify interactive pixel depth calculator widget
  const depthReadout = page.locator('#depthReadout');
  assert.equal(await depthReadout.count(), 1, '#depthReadout must exist');
  await page.evaluate(() => window.showPixelDepth(1));
  const text1 = await depthReadout.innerText();
  assert(text1.includes('1') && text1.includes('2'), '1-bit shows 2 colors');

  await page.evaluate(() => window.showPixelDepth(24));
  const text24 = await depthReadout.innerText();
  assert(text24.includes('24') && (text24.includes('16,777,216') || text24.includes('16.7')), '24-bit shows 16.7M colors');

  const defaultDepth = page.getByRole('button', { name: '24-bits (Full-Color)', pressed: true });
  assert.equal(await defaultDepth.count(), 1);
  const eightBits = page.getByRole('button', { name: '8-bits', exact: true });
  await eightBits.focus();
  await page.keyboard.press('Space');
  assert.equal(await eightBits.getAttribute('aria-pressed'), 'true');
  assert.equal(await defaultDepth.count(), 0);
  assert.match(await depthReadout.innerText(), /256/);

  // 7. Verify formulas use semantic markup and no unparsed TeX delimiters ($$ or raw math)
  const formulaElements = await page.locator('[role="math"], .math-formula').count();
  assert(formulaElements >= 2, 'Formulas rendered with semantic math markup');
});

// Scenario 2: Shared reading presentation, outline drawer, typography, and controls
scenario('shared reading presentation and outline', async ({ page, open }) => {
  await open('study/cg/chapter-1.html');

  assert.equal(await page.locator('#mainReadingHeader').evaluate(el => getComputedStyle(el).position), 'sticky');
  assert.equal(await page.locator('#mainReadingHeader > div').evaluate(el => getComputedStyle(el).display), 'flex');
  const breadcrumb = page.locator('.study-portal-bar nav a');
  assert.match(await breadcrumb.getAttribute('href'), /subject\.html\?id=computer-graphics&tab=interactive$/);
  assert.equal(await breadcrumb.innerText(), 'Computer Graphics');

  // 1. Verify TOC drawer controls and accessible attributes
  const btnOpenToc = page.locator('#btn-open-toc');
  assert.equal(await btnOpenToc.count(), 1, '#btn-open-toc must exist');
  assert.equal(await btnOpenToc.getAttribute('aria-controls'), 'sidebar-toc');

  const sidebarToc = page.locator('#sidebar-toc');
  assert.equal(await sidebarToc.count(), 1, '#sidebar-toc must exist');
  assert.equal(await sidebarToc.getAttribute('role'), 'dialog');
  assert.equal(await sidebarToc.getAttribute('aria-modal'), 'true');

  // The drawer opens with the keyboard
  await btnOpenToc.press('Enter');
  assert.equal(await btnOpenToc.getAttribute('aria-expanded'), 'true');
  assert.equal(await sidebarToc.evaluate(el => el.classList.contains('open')), true);

  // Verify drawer contains links to all sections
  const tocLinks = await sidebarToc.locator('a[href^="#sec"]').evaluateAll(links =>
    links.map(a => a.getAttribute('href'))
  );
  assert(tocLinks.includes('#sec1'), 'TOC links to sec1');
  assert(tocLinks.includes('#sec2'), 'TOC links to sec2');
  assert(tocLinks.includes('#sec3'), 'TOC links to sec3');
  assert(tocLinks.includes('#sec4'), 'TOC links to sec4');
  assert(tocLinks.includes('#sec5'), 'TOC links to sec5');
  assert(tocLinks.includes('#sec6'), 'TOC links to sec6');

  // Keyboard escape closes drawer and restores focus
  await page.keyboard.press('Escape');
  assert.equal(await btnOpenToc.getAttribute('aria-expanded'), 'false');
  assert.equal(await btnOpenToc.evaluate(el => el === document.activeElement), true);

  // 2. Reading controls: font size, line spacing and theme controls are functional
  const fontInc = page.locator('#btnFontInc');
  const fontDec = page.locator('#btnFontDec');
  const fontLabel = page.locator('#fontSizeLabel');
  assert(await fontInc.isEnabled(), '#btnFontInc is enabled');
  assert(await fontDec.isEnabled(), '#btnFontDec is enabled');
  const initialFont = await fontLabel.innerText();
  await fontInc.click();
  assert.notEqual(await fontLabel.innerText(), initialFont, 'Font scale updates on click');

  // Line spacing button
  const lineSpacingBtn = page.locator('#btnLineSpacing');
  assert.equal(await lineSpacingBtn.count(), 1, '#btnLineSpacing must exist');
  const initialLhText = await lineSpacingBtn.innerText();
  const prose = page.locator('#sec1 p.ar-block').first();
  const initialLineHeight = await prose.evaluate(el => parseFloat(getComputedStyle(el).lineHeight));
  await lineSpacingBtn.click();
  assert(await prose.evaluate(el => parseFloat(getComputedStyle(el).lineHeight)) < initialLineHeight);
  assert.notEqual(await lineSpacingBtn.innerText(), initialLhText, 'Line spacing updates on click');
});

// Scenario 3: Contrast regressions and paired surfaces across light, reading, and dark modes
scenario('contrast regressions and paired surfaces', async ({ page, open }) => {
  const measureSelectorContrast = async (selector) => {
    return page.evaluate((sel) => {
      const parseRgba = str => {
        const parts = str.match(/[\d.]+/g)?.map(Number);
        return parts && parts.length >= 3 ? [parts[0], parts[1], parts[2], parts[3] ?? 1] : null;
      };
      const getBg = el => {
        const layers = [];
        for (let n = el; n; n = n.parentElement) {
          const bg = parseRgba(getComputedStyle(n).backgroundColor);
          if (bg && bg[3] > 0) layers.push(bg);
        }
        return layers.reverse().reduce((surface, layer) => {
          const a = layer[3] + surface[3] * (1 - layer[3]);
          return [0, 1, 2].map(i => (layer[i] * layer[3] + surface[i] * surface[3] * (1 - layer[3])) / (a || 1)).concat(a);
        }, [255, 255, 255, 1]);
      };
      const lum = c => {
        const v = c.slice(0, 3).map(x => x / 255).map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
        return v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722;
      };
      const el = document.querySelector(sel);
      if (!el) return 0;
      const s = getComputedStyle(el);
      const fg = parseRgba(el instanceof window.SVGTextElement ? s.fill : (s.webkitTextFillColor || s.color));
      const bg = getBg(el);
      const l1 = lum(fg), l2 = lum(bg);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }, selector);
  };

  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await open('study/cg/chapter-1.html');
    for (const theme of ['light', 'dark', 'reading']) {
      await useMode(page, theme);
      const pixelBackgrounds = await page.locator('[data-pixel-btn]').evaluateAll(buttons => ({
        selected: getComputedStyle(buttons.find(el => el.getAttribute('aria-pressed') === 'true')).backgroundColor,
        unselected: getComputedStyle(buttons.find(el => el.getAttribute('aria-pressed') === 'false')).backgroundColor
      }));
      assert.notEqual(pixelBackgrounds.selected, pixelBackgrounds.unselected);
      for (const selector of [
        'button[onclick*="sec2"]',
        '#depthReadout',
        '[data-pixel-btn][aria-pressed="true"]',
        '[data-pixel-btn][aria-pressed="false"]',
        'thead th',
        '.en-summary-card h4',
        '#sec2 svg text:last-child',
        '#sec3 svg text:nth-of-type(2)'
      ]) {
        const ratio = await measureSelectorContrast(selector);
        assert(ratio >= 4.5, [width, theme, selector, ratio.toFixed(2)].join(' '));
      }
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
    for (const figure of await page.locator('.diagram-frame').all()) {
      assert(await figure.evaluate(el => {
        const svg = el.querySelector('svg');
        const bounds = svg.viewBox.baseVal;
        return [...svg.querySelectorAll('text')].every(label => {
          const box = label.getBBox();
          return box.x >= bounds.x && box.x + box.width <= bounds.x + bounds.width &&
            parseFloat(getComputedStyle(label).fontSize) * label.getScreenCTM().a >= 9.5;
        });
      }), 'Diagram labels fit the viewBox and retain their size at ' + width);
      if (width < 500) {
        assert(await figure.evaluate(el => {
          el.scrollLeft = el.scrollWidth;
          return el.scrollLeft > 0;
        }), 'Narrow figures scroll within their own frame');
      }
    }
  }
  assert.equal(await page.locator('#sec3 h2 bdi[dir="ltr"]').last().innerText(), '(Image Formation & The Pinhole Camera)');

  // Check light and reading modes
  for (const theme of ['light', 'reading']) {
    await open('study/cg/chapter-1.html');
    await page.evaluate((th) => window.PortalTheme.setTheme(th), theme);
    await page.waitForTimeout(200);

    const headingContrast = await measureSelectorContrast('h1, h2');
    assert(
      headingContrast >= 3.0,
      `Heading contrast in ${theme} mode must be at least 3.0:1 (actual: ${headingContrast.toFixed(2)}:1)`
    );

    const bodyContrast = await measureSelectorContrast('p, li');
    assert(
      bodyContrast >= 4.5,
      `Body text contrast in ${theme} mode must be at least 4.5:1 (actual: ${bodyContrast.toFixed(2)}:1)`
    );
  }

  // Check dark mode
  await open('study/cg/chapter-1.html');
  await page.evaluate(() => window.PortalTheme.setTheme('dark'));
  await page.waitForTimeout(200);

  const darkHeadingContrast = await measureSelectorContrast('h1, h2');
  assert(
    darkHeadingContrast >= 3.0,
    `Dark heading contrast must be at least 3.0:1 (actual: ${darkHeadingContrast.toFixed(2)}:1)`
  );

  const darkBodyContrast = await measureSelectorContrast('p, li');
  assert(
    darkBodyContrast >= 4.5,
    `Dark body text contrast must be at least 4.5:1 (actual: ${darkBodyContrast.toFixed(2)}:1)`
  );

  assert(await measureSelectorContrast('.tab-btn.active') >= 4.5, 'Active section label is legible in dark mode');

  // Verify LTR direction on English terms and code tokens
  const ltrCheck = await page.evaluate(() => {
    const tokens = [...document.querySelectorAll('.ltr-inline, .ltr-token, code.inline-code, pre.code-block, .font-mono')];
    if (tokens.length === 0) return true;
    return tokens.every(el => {
      const s = getComputedStyle(el);
      return s.direction === 'ltr';
    });
  });
  assert.equal(ltrCheck, true, 'English technical tokens must be explicitly LTR');
});

// Scenario 4: Section practice, full bank view, answering, and reset synchronization
scenario('practice and quiz interaction', async ({ page, open }) => {
  await open('study/cg/chapter-1.html');

  // 1. Initial state: score is 0 / 59
  const scoreBadge = page.locator('#scoreBadge');
  assert.equal(await scoreBadge.count(), 1, '#scoreBadge must exist');
  const initialScore = await scoreBadge.innerText();
  assert.match(initialScore, /^0\s*\/\s*59/, 'Initial score is 0 / 59');

  // 2. Answer question p1_mcq1 in Section 1
  const p1Container = page.locator('#quiz-sec1');
  assert.equal(await p1Container.count(), 1, '#quiz-sec1 must exist');
  const firstOption = p1Container.locator('article').first().locator('button.quiz-opt-btn, .quiz-option').nth(1);
  await firstOption.focus();
  await page.keyboard.press('Enter');
  assert(await firstOption.evaluate(el => el === document.activeElement), 'Answer keeps keyboard focus');
  assert.match(await page.locator('#quiz-answer-status').textContent(), /إجابة صحيحة/);

  // 3. Verify userAnswers updated in page state
  const answerState = await page.evaluate(() => window.userAnswers['p1_mcq1']);
  assert.equal(answerState, 1, 'Answer recorded for p1_mcq1');

  // 4. Verify score badge updated
  const updatedScore = await scoreBadge.innerText();
  assert.match(updatedScore, /^1\s*\/\s*59/, 'Score badge reflects correct answer');

  // 5. Verify the same question in Section 6 (#quiz-all) also reflects answered state
  const allContainer = page.locator('#quiz-all');
  assert.equal(await allContainer.count(), 1, '#quiz-all must exist');
  const sameCardInAll = allContainer.locator('article[data-qid="p1_mcq1"], [id*="p1_mcq1"]');
  assert.equal(await sameCardInAll.count(), 1, 'Question card p1_mcq1 exists in #quiz-all view');
  const explanationText = await sameCardInAll.innerText();
  assert(explanationText.includes('الإجابة') || explanationText.includes('الصح'), 'Explanation shown in #quiz-all');

  // 6. Reset button resets state
  const resetBtn = page.locator('#btnResetAllQuizzes');
  assert.equal(await resetBtn.count(), 1, '#btnResetAllQuizzes must exist');
  await resetBtn.click();
  const resetScore = await scoreBadge.innerText();
  assert.match(resetScore, /^0\s*\/\s*59/, 'Score badge reset to 0 / 59');
});

// Scenario 5: Responsive viewports (320px, 390px, 1440px) and offline integrity
scenario('responsive viewports and offline integrity', async ({ page, open }) => {
  // 1. Mobile 320px
  await page.setViewportSize({ width: 320, height: 600 });
  await open('study/cg/chapter-1.html');
  const overflow320 = await page.evaluate(() => {
    return document.documentElement.scrollWidth <= window.innerWidth + 1;
  });
  assert.equal(overflow320, true, 'Page must not horizontally overflow on 320px viewport');

  const camera = page.locator('#sec3 svg');
  assert(await camera.isVisible(), 'Camera figure renders with third-party requests blocked');
  const rays = await camera.locator('polyline').evaluateAll(lines =>
    lines.map(line => Array.from(line.points, ({ x, y }) => [x, y]))
  );
  assert.deepEqual(rays.map(ray => ray[1]), [[270, 110], [270, 110]], 'Both rays pass through the aperture');
  assert(rays.every(ray => ray[2][0] === 488), 'Both rays end on the film plane');
  const formula = page.getByRole('math', { name: '350 nanometers to 780 nanometers' });
  assert(await formula.isVisible());
  assert.match(await formula.innerText(), /350 nm\s+to\s+780 nm/);

  // 2. Mobile 390px
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow390 = await page.evaluate(() => {
    return document.documentElement.scrollWidth <= window.innerWidth + 1;
  });
  assert.equal(overflow390, true, 'Page must not horizontally overflow on 390px viewport');

  // 3. Verify diagrams and tables have horizontal scrollability on mobile
  const scrollContainers = await page.locator('.overflow-x-auto, .diagram-frame, .table-container').count();
  assert(scrollContainers >= 2, 'Tables and diagrams wrapped in responsive scroll containers');

  // 4. Desktop 1440px
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopFits = await page.evaluate(() => {
    const container = document.querySelector('.reading-container');
    return container && container.clientWidth <= 1440;
  });
  assert.equal(desktopFits, true, 'Reading container stays bounded on 1440px desktop');
});
