const assert = require('node:assert/strict');
const { auditActionContrast } = require('../support/contrast.cjs');
const { scenario } = require('../support/browser.cjs');

// The filters by lecture, source and type are folded under one line.
const openFilters = page => page.locator('.bank-filter-box > summary').press('Enter');

// Scenario 1: Every question of the bank is shown
scenario('content and manifest preservation', async ({ page, open, errors }) => {
  await open('study/ds/question-bank.html');
  assert.equal(errors.length, 0, 'No console/runtime errors on initial load: ' + errors.join('; '));

  const dataCheck = await page.evaluate(() => {
    const data = window.DS_QUESTION_BANK_DATA;
    if (!Array.isArray(data)) return { valid: false, reason: 'DS_QUESTION_BANK_DATA missing or not array' };

    const ids = new Set();
    const types = new Set();
    const sources = new Set();
    const lectures = new Set();

    for (const q of data) {
      if (!q.id || ids.has(q.id)) return { valid: false, reason: 'Duplicate or empty ID: ' + q.id };
      ids.add(q.id);
      types.add(q.type);
      sources.add(q.source);
      lectures.add(q.lecture);
      if (!q.questionEn || !q.correctAnswerEn || !q.title || !q.explanationAr) {
        return { valid: false, reason: 'Missing prompt/answer/title/explanation in ' + q.id };
      }
    }

    const cards = document.querySelectorAll('.question-card');
    const totalCount = document.getElementById('statTotal')?.textContent?.trim();
    const displayedCount = document.getElementById('displayedCount')?.textContent?.trim();

    return {
      valid: true,
      count: data.length,
      types: [...types],
      sources: [...sources],
      lectures: [...lectures],
      cardCount: cards.length,
      totalCount,
      displayedCount
    };
  });

  assert.equal(dataCheck.valid, true, dataCheck.reason || 'Data check failed');
  assert.ok(dataCheck.count >= 103, 'No question may disappear from the bank');
  assert.equal(dataCheck.cardCount, dataCheck.count, 'Every question has a card');
  assert.equal(dataCheck.totalCount, String(dataCheck.count));
  assert.equal(dataCheck.displayedCount, String(dataCheck.count));

  const templateCard = page.locator('#card-L1-FIN25-Q1-2');
  assert.match(await templateCard.locator('.question-body-en').textContent(), /template <typename T>/);
  assert.match(await templateCard.locator('.solution-en-content').textContent(), /Box<double>/);

  const expectedTypes = ['fill', 'compare', 'coding', 'mcq', 'math'];
  for (const t of expectedTypes) {
    assert.ok(dataCheck.types.includes(t), `Type '${t}' preserved in bank`);
  }
});

// Scenario 2: Theme and portal shell integration
scenario('theme and shell synchronization', async ({ page, open }) => {
  await open('study/ds/question-bank.html');

  const shellCheck = await page.evaluate(() => {
    const hasShellAttr = document.documentElement.hasAttribute('data-study-shell');
    const portalBar = document.querySelector('.study-portal-bar');
    const skipLink = document.querySelector('.study-shell-skip');
    return {
      hasShellAttr,
      hasPortalBar: !!portalBar,
      hasSkipLink: !!skipLink,
      hasModeButton: !!portalBar?.querySelector('[data-next-mode]')
    };
  });

  assert.equal(shellCheck.hasShellAttr, true, 'Document root has data-study-shell');
  assert.equal(shellCheck.hasPortalBar, true, 'Shared study portal bar present');
  assert.equal(shellCheck.hasSkipLink, true, 'Skip link present for accessibility');
  assert.equal(shellCheck.hasModeButton, true, 'The bar has the button of the display modes');

  // Test theme change to dark
  await page.evaluate(() => {
    if (window.PortalTheme && window.PortalTheme.setTheme) {
      window.PortalTheme.setTheme('dark');
    }
  });

  let themeState = await page.evaluate(() => {
    return {
      rootTheme: document.documentElement.getAttribute('data-theme'),
      bodyClass: document.body.className,
      bgMain: getComputedStyle(document.body).backgroundColor
    };
  });
  assert.equal(themeState.rootTheme, 'dark', 'Root data-theme is dark');

  // Test theme change to reading (sepia)
  await page.evaluate(() => {
    if (window.PortalTheme && window.PortalTheme.setTheme) {
      window.PortalTheme.setTheme('reading');
    }
  });

  themeState = await page.evaluate(() => {
    return {
      rootTheme: document.documentElement.getAttribute('data-theme'),
      bodyClass: document.body.className
    };
  });
  assert.equal(themeState.rootTheme, 'reading', 'Root data-theme is reading');

  // Switch back to light
  await page.evaluate(() => {
    if (window.PortalTheme && window.PortalTheme.setTheme) {
      window.PortalTheme.setTheme('light');
    }
  });
});

// Scenario 3: Filters (lecture, source, type, empty state)
scenario('filters and empty state', async ({ page, open }) => {
  await open('study/ds/question-bank.html');
  await openFilters(page);

  // Filter by Lecture 1
  await page.click('[data-lec="lec1"]');
  let count = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  const lec1Count = await page.evaluate(() => window.DS_QUESTION_BANK_DATA.filter(q => q.lecture === 'lec1').length);
  assert.equal(count, lec1Count, 'Cards count matches lecture 1 questions count');

  // Filter by Type: fill
  await page.click('[data-type="fill"]');
  count = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  const lec1FillCount = await page.evaluate(() => window.DS_QUESTION_BANK_DATA.filter(q => q.lecture === 'lec1' && q.type === 'fill').length);
  assert.equal(count, lec1FillCount, 'Cards count matches lecture 1 + fill type');

  // Filter by Source: mid2024
  await page.click('[data-source="mid2024"]');
  count = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  const combinedCount = await page.evaluate(() => window.DS_QUESTION_BANK_DATA.filter(q => q.lecture === 'lec1' && q.type === 'fill' && q.source === 'mid2024').length);
  assert.equal(count, combinedCount, 'Cards count matches combined lecture1 + fill + mid2024');

  // Reset filters
  await page.click('[data-lec="all"]');
  await page.click('[data-type="all"]');
  await page.click('[data-source="all"]');
  count = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  assert.equal(count, await page.evaluate(() => window.DS_QUESTION_BANK_DATA.length), 'Resetting the filters shows every card again');

  // Trigger empty state with an impossible combination
  await page.click('[data-source="slides"]');
  await page.click('[data-type="mcq"]');
  await page.click('[data-lec="lec3"]');
  const emptyCheck = await page.evaluate(() => {
    const cards = document.querySelectorAll('.question-card');
    const emptyEl = document.querySelector('.empty-state');
    return {
      cardCount: cards.length,
      hasEmptyState: !!emptyEl && emptyEl.offsetParent !== null
    };
  });
  assert.equal(emptyCheck.cardCount, 0, 'No cards match the selected filters');
  assert.equal(emptyCheck.hasEmptyState, true, 'Empty state rendered when no cards match');
});

// Scenario 4: Live search across questions and explanations
scenario('search query', async ({ page, open }) => {
  await open('study/ds/question-bank.html');

  // Type "Circular Queue"
  await page.fill('#searchInput', 'Circular Queue');
  await page.waitForTimeout(300);

  const searchResult = await page.evaluate(() => {
    const cards = document.querySelectorAll('.question-card');
    const displayed = document.getElementById('displayedCount')?.textContent?.trim();
    return {
      cardCount: cards.length,
      displayed
    };
  });

  assert.ok(searchResult.cardCount > 0, 'Found questions matching "Circular Queue"');
  assert.equal(String(searchResult.cardCount), searchResult.displayed, 'Displayed count matches visible cards count');

  // Clear search
  await page.fill('#searchInput', '');
  await page.waitForTimeout(300);
  const resetCount = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  assert.equal(resetCount, await page.evaluate(() => window.DS_QUESTION_BANK_DATA.length), 'Clearing the search shows every card again');
});

// Scenario 5: Bookmarks with scoped PortalStorage and legacy compatibility
scenario('bookmarks storage', async ({ page, open }) => {
  // Seed legacy bookmark to verify compatibility
  await page.addInitScript(() => {
    try {
      localStorage.setItem('ds_bookmarks', JSON.stringify(['L1-MID24-Q1-1']));
    } catch (_) {}
  });

  await open('study/ds/question-bank.html');
  await openFilters(page);

  const bookmarkState = await page.evaluate(() => {
    const q1Card = document.getElementById('card-L1-MID24-Q1-1');
    const btn = q1Card?.querySelector('.bookmark-btn');
    const isBookmarked = btn?.classList.contains('bookmarked');
    const statBookmarks = document.getElementById('statBookmarks')?.textContent?.trim();
    return {
      isBookmarked,
      statBookmarks
    };
  });

  assert.equal(bookmarkState.isBookmarked, true, 'Legacy bookmark L1-MID24-Q1-1 loaded successfully');
  assert.equal(bookmarkState.statBookmarks, '1', 'Stats pill reflects 1 bookmarked item');

  // Add a second bookmark
  await page.evaluate(() => {
    const q2Card = document.getElementById('card-L1-MID24-Q1-2');
    const btn = q2Card?.querySelector('.bookmark-btn');
    if (btn) btn.click();
  });

  const updatedStat = await page.evaluate(() => {
    return document.getElementById('statBookmarks')?.textContent?.trim();
  });
  assert.equal(updatedStat, '2', 'Stats pill updated to 2 bookmarks');

  // Filter by bookmarked
  await page.click('#bookmarkFilterBtn');
  const bookmarkedCardsCount = await page.evaluate(() => document.querySelectorAll('.question-card').length);
  assert.equal(bookmarkedCardsCount, 2, 'Bookmark filter shows exactly 2 cards');
  await page.click('[data-type="mcq"]');
  assert.equal(await page.locator('#bookmarkFilterBtn').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.question-card').count(), 0, 'Neither bookmarked question is an MCQ');
  await page.click('#bookmarkFilterBtn');
  await page.click('#card-L1-FIN25-Q1-2 .bookmark-btn');
  await page.click('#bookmarkFilterBtn');
  assert.equal(await page.locator('.question-card').count(), 1, 'Only the bookmarked MCQ matches');
  assert.equal(await page.locator('.question-card').getAttribute('id'), 'card-L1-FIN25-Q1-2');
});

// Scenario 6: Solution reveal, toggle all, and keyboard accessibility
scenario('solution reveal and keyboard', async ({ page, open }) => {
  await open('study/ds/question-bank.html');
  await openFilters(page);

  // Verify first card's solution is hidden by default
  const firstSolHidden = await page.evaluate(() => {
    const sol = document.querySelector('.solution-wrapper');
    return sol && !sol.classList.contains('show');
  });
  assert.equal(firstSolHidden, true, 'Solution is collapsed by default');

  // Click single toggle solution
  const firstToggleBtn = await page.locator('.solution-toggle-btn').first();
  await firstToggleBtn.click();

  const firstSolVisible = await page.evaluate(() => {
    const sol = document.querySelector('.solution-wrapper');
    return sol && sol.classList.contains('show');
  });
  assert.equal(firstSolVisible, true, 'Solution opened after clicking toggle');

  // Toggle All Solutions
  const toggleAllBtn = page.locator('#toggleAllSolBtn');
  await toggleAllBtn.click();

  const allVisible = await page.evaluate(() => {
    const wrappers = document.querySelectorAll('.solution-wrapper');
    return [...wrappers].every(w => w.classList.contains('show'));
  });
  assert.equal(allVisible, true, 'All solutions opened after clicking toggle all');

  await page.click('[data-type="mcq"]');
  const correctChoices = page.locator('.correct-option');
  assert.ok(await correctChoices.count() > 0, 'Revealed MCQs mark the correct choices');

  // Collapse All
  await toggleAllBtn.click();
  assert.equal(await correctChoices.count(), 0, 'Hidden MCQs do not reveal correct choices');
  await page.click('[data-type="all"]');
  const allCollapsed = await page.evaluate(() => {
    const wrappers = document.querySelectorAll('.solution-wrapper');
    return [...wrappers].every(w => !w.classList.contains('show'));
  });
  assert.equal(allCollapsed, true, 'All solutions collapsed after clicking toggle all again');

  // Keyboard accessibility: press Enter on first toggle button
  await firstToggleBtn.focus();
  await page.keyboard.press('Enter');
  const openedViaKeyboard = await page.evaluate(() => {
    const sol = document.querySelector('.solution-wrapper');
    return sol && sol.classList.contains('show');
  });
  assert.equal(openedViaKeyboard, true, 'Solution opened via keyboard Enter');
});

// Scenario 7: WCAG contrast, responsive viewports (320px, 390px, 1440px), LTR code blocks
scenario('wcag and responsiveness', async ({ page, open }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open('study/ds/question-bank.html');
  await openFilters(page);

  // 1. Mobile 320px: verify no horizontal page scroll
  await page.setViewportSize({ width: 320, height: 600 });
  const overflowCheck = await page.evaluate(() => {
    const root = document.documentElement;
    return {
      scrollWidth: root.scrollWidth,
      clientWidth: root.clientWidth,
      hasHorizontalOverflow: root.scrollWidth > root.clientWidth
    };
  });
  assert.equal(overflowCheck.hasHorizontalOverflow, false, 'No horizontal page overflow at 320px');

  // 2. Mobile 390px
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileFits = await page.evaluate(() => {
    return document.body.clientWidth <= 390;
  });
  assert.equal(mobileFits, true, 'Mobile viewport fits at 390px');

  // 3. Desktop 1440px
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopFits = await page.evaluate(() => {
    const container = document.querySelector('.questions-container');
    return container && container.clientWidth <= 1440;
  });
  assert.equal(desktopFits, true, 'Questions container bounded on desktop');

  // 4. LTR code & formulas directionality check
  const codeDirCheck = await page.evaluate(() => {
    const codeBlocks = document.querySelectorAll('pre, code, .solution-en-box');
    if (codeBlocks.length === 0) return false;
    return [...codeBlocks].every(el => {
      const dir = getComputedStyle(el).direction;
      return dir === 'ltr';
    });
  });
  assert.equal(codeDirCheck, true, 'Code and English solution boxes have direction: ltr');

  // 5. Visible focus indicators
  const focusCheck = await page.evaluate(() => {
    const btn = document.querySelector('.tab-btn');
    btn.focus();
    const style = getComputedStyle(btn);
    return style.outlineStyle !== 'none' || style.boxShadow !== 'none';
  });
  assert.ok(focusCheck, 'Focus indicator active on interactive control');

  // 6. The lecture filters stay readable in every mode
  const modes = ['light', 'dark', 'reading'];
  for (const mode of modes) {
    await page.evaluate((m) => {
      if (window.PortalTheme && window.PortalTheme.setTheme) {
        window.PortalTheme.setTheme(m);
      }
    }, mode);

    assert.deepEqual(await page.evaluate(auditActionContrast, '#lectureTabs'), [],
      `Lecture labels and counts meet WCAG AA in ${mode} mode`);
  }
});

scenario('mobile table and math', async ({ page, open }) => {
  await open('study/ds/question-bank.html');
  await openFilters(page);
  await page.locator('[data-lec="adv"]').tap();
  const card = page.locator('#card-ADV-FIN25-Q4-II');
  await card.locator('.solution-toggle-btn').tap();
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 640 });
    const table = card.locator('.solution-table');
    const layout = await table.evaluate(el => {
      const box = el.parentElement;
      box.scrollLeft = 100;
      return {
        scrollLeft: box.scrollLeft,
        fits: box.getBoundingClientRect().right <= window.innerWidth && document.documentElement.scrollWidth === window.innerWidth,
        overflow: getComputedStyle(box).overflowX,
        lines: Math.round(el.rows[0].getBoundingClientRect().height / parseFloat(getComputedStyle(el.rows[0]).lineHeight))
      };
    });
    assert.equal(layout.fits, true);
    assert.equal(layout.overflow, 'auto');
    assert.ok(layout.lines < 5, 'Headers stay readable');
    if (width < 500) {
      assert.ok(layout.scrollLeft > 0, 'Table scrolls inside its container');
      assert.equal(await page.locator('#backToTopBtn').evaluate(e => getComputedStyle(e).position), 'static');
    }
  }
  const math = card.locator('.explanation-ar-content code').getByText('2 + 1 = 3', { exact: true });
  assert.equal(await math.evaluate(element => getComputedStyle(element).direction), 'ltr');
  assert.match(await card.locator('.explanation-ar-content').textContent(), /A → C → D → E/);
  assert.match(await card.locator('table').textContent(), /∞/);
}, { hasTouch: true, reducedMotion: 'reduce' });

scenario('keyboard filters and bookmark focus', async ({ page, open }) => {
  await open('study/ds/question-bank.html');
  await openFilters(page);
  const all = page.locator('[data-lec="all"]');
  const firstLecture = page.locator('[data-lec="lec1"]');
  await all.focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await firstLecture.evaluate(e => e === document.activeElement), true);
  await page.keyboard.press('Enter');
  assert.equal(await firstLecture.getAttribute('aria-selected'), 'true');
  assert.equal(await all.getAttribute('tabindex'), '-1');

  const bookmark = page.locator('#card-L1-MID24-Q1-1 .bookmark-btn');
  const filter = page.locator('#bookmarkFilterBtn');
  await bookmark.press('Enter');
  await filter.press('Enter');
  await bookmark.press('Enter');
  assert.equal(await filter.evaluate(e => e === document.activeElement), true);
  assert.equal(await page.locator('.empty-state').isVisible(), true);
});

scenario('reduced motion back to top', async ({ page, open }) => {
  await open('study/ds/question-bank.html');
  const button = page.locator('#backToTopBtn');
  for (const [preference, expected] of [['reduce', 'instant'], ['no-preference', 'smooth']]) {
    await page.emulateMedia({ reducedMotion: preference });
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
    await button.waitFor({ state: 'visible' });
    const behavior = await button.evaluate(el => {
      const originalScrollTo = window.scrollTo;
      let requested;
      window.scrollTo = options => { requested = options.behavior; };
      try {
        el.click();
        return requested;
      } finally {
        window.scrollTo = originalScrollTo;
      }
    });
    assert.equal(behavior, expected);
  }
});

scenario('zero control bytes and latex rendering integrity', async ({ page, open, errors }) => {
  await open('study/ds/question-bank.html');
  const check = await page.evaluate(() => {
    const bad = [];
    for (const q of window.DS_QUESTION_BANK_DATA || []) {
      for (const [k, v] of Object.entries(q)) {
        const vals = Array.isArray(v) ? v : [v];
        for (const s of vals) {
          if (typeof s === 'string' && /[\x00-\x09\x0b-\x1f]/.test(s)) {
            bad.push(q.id + '.' + k);
          }
        }
      }
    }
    return {
      bad,
      hasPortalUI: typeof window.PortalUI?.escapeHtml === 'function'
    };
  });
  assert.deepEqual(check.bad, [], 'zero ASCII control bytes in DS_QUESTION_BANK_DATA');
  assert.equal(check.hasPortalUI, true, 'question-bank.html loads shared PortalUI.escapeHtml');

  // Verify previously corrupted math cards render clean × and → symbols
  for (const [id, pattern] of [
    ['L1-PRAC-2D-ROWMJR', /4\s*×\s*20\s*=\s*80/],
    ['L1-PRAC-2D-COLMJR', /6\s*×\s*10\s*=\s*60/],
    ['L3-PRAC-ARRAY-SUM', /2 \+ 0 = 2\s*→\s*4 \+ 2 = 6/],
    ['ADV-FIN25-Q3-II', /Root\s*→\s*Left\s*→\s*Right/],
    ['ADV-FIN25-Q4-I', /الشمال أولاً\s*→\s*بعدين الأب\s*→\s*بعدين اليمين/]
  ]) {
    const card = page.locator('#card-' + id);
    await card.locator('.solution-toggle-btn').click();
    const text = await card.locator('.explanation-ar-content').textContent();
    assert.match(text, pattern, id + ' renders clean math symbol');
    assert.doesNotMatch(text, /ightarrow|\bimes\b/, id + ' has no corrupted LaTeX tail');
  }
  assert.deepEqual(errors, []);
});
