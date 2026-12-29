const assert = require('node:assert/strict');
const path = require('node:path');
const { scenario } = require('../../support/browser.cjs');
const { root } = require('../../support/portal.cjs');

// 1. Direct navigation to chapter-1.html#block-3 redirects to lesson.html?lecture=2#topic-block-3
scenario('redirect chapter1 hash', async ({ page, open }) => {
  await open('study/db/chapter-1.html#block-3');
  await page.locator('#topic-block-3').waitFor({ state: 'visible' });

  const url = new URL(page.url());
  assert.equal(url.pathname.endsWith('study/db/lesson.html'), true);
  assert.equal(url.searchParams.get('lecture'), '2');
  assert.equal(url.hash, '#topic-block-3');
  assert.equal(await page.locator('#topic-block-3').isVisible(), true);
});

scenario('redirect chapter1 section query', async ({ page, open }) => {
  // The old skip link was ordinal 1, and the additional topic followed block-6.
  for (const [ordinal, block] of [[2, 'block-1'], [7, 'block-6'], [8, 'block-add']]) {
    await open('study/db/chapter-1.html?section=' + ordinal);
    await page.waitForURL('**/study/db/lesson.html?lecture=2&section=' + ordinal);
    await page.waitForFunction(id => document.activeElement.id === id, 'topic-' + block);
    assert.equal(await page.locator('#topic-' + block).isVisible(), true);
  }
  await open('study/db/chapter-1.html?section=9');
  await page.waitForURL('**/study/db/lesson.html?lecture=2&section=9');
  await page.locator('#view-btn-practice[aria-pressed="true"]').waitFor();
});

// 3. Old quiz anchor #quiz-section redirects to practice view
scenario('redirect chapter1 quiz hash', async ({ page, open }) => {
  await open('study/db/chapter-1.html#quiz-section');
  await page.locator('#practice-hub').waitFor({ state: 'visible' });

  const url = new URL(page.url());
  assert.equal(url.pathname.endsWith('study/db/lesson.html'), true);
  assert.equal(url.searchParams.get('lecture'), '2');
  assert.equal(url.searchParams.get('view'), 'practice');
  assert.equal(await page.locator('#practice-hub').isVisible(), true);
  assert.equal(await page.locator('#view-btn-practice').getAttribute('aria-pressed'), 'true');
});

// 4. Chapter 2 redirects to lecture 3
scenario('redirect chapter2 hash', async ({ page, open }) => {
  await open('study/db/chapter-2.html#block-4');
  await page.locator('#topic-block-4').waitFor({ state: 'visible' });

  const url = new URL(page.url());
  assert.equal(url.pathname.endsWith('study/db/lesson.html'), true);
  assert.equal(url.searchParams.get('lecture'), '3');
  assert.equal(url.hash, '#topic-block-4');
  assert.equal(await page.locator('#topic-block-4').isVisible(), true);
});

// 5. Offline file:// protocol fallback does not redirect
scenario('offline file protocol fallback', async ({ page }) => {
  const filePath = require('node:url').pathToFileURL(path.join(root, 'study/db/chapter-1.html')).href;
  await page.goto(filePath);

  // Verifies it stayed on chapter-1.html under file://
  assert.equal(page.url().startsWith('file:'), true);
  assert.equal(page.url().includes('chapter-1.html'), true);
  assert.equal(page.url().includes('lesson.html'), false, 'Must not redirect under file://');
});

// 6. Bidirectional flow: Topic -> contextual slide -> zoom image -> practice -> return
scenario('bidirectional flow preservation', async ({ page, open }) => {
  await open('study/db/lesson.html?lecture=2#topic-block-2');
  await page.locator('#topic-block-2').waitFor({ state: 'visible' });

  // Click contextual slide button in block 2
  const slideBtn = page.locator('#topic-block-2 [data-jump-slide]').first();
  const slideNum = await slideBtn.getAttribute('data-jump-slide');
  await slideBtn.click();

  // Verify slide detail view is active
  await page.locator('#slide-detail-view').waitFor({ state: 'visible' });
  assert.equal(await page.locator(`#slide-card-${slideNum}`).isVisible(), true);

  // Zoom image
  const zoomBtn = page.locator(`#slide-card-${slideNum} [data-zoom-btn]`);
  if (await zoomBtn.count() > 0) {
    await zoomBtn.click();
    await page.locator('#slide-zoom-modal').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.locator('#slide-zoom-modal').waitFor({ state: 'hidden' });
  }

  // Switch to practice view
  await page.locator('#view-btn-practice').click();
  await page.locator('#practice-hub').waitFor({ state: 'visible' });

  // Return to topic view
  await page.locator('#view-btn-topics').click();
  await page.locator('#topic-reading-view').waitFor({ state: 'visible' });

  // Verify topic blocks are readable and active
  assert.equal(await page.locator('.topic-block-wrapper').first().isVisible(), true);
});

// 7. The lecture's card in its course leads back to the saved topic
scenario('saved state resume roundtrip', async ({ page, open, context }) => {
  const contentKey = JSON.stringify(['database-systems', 'lecture', '2']);
  const ts = new Date().toISOString();

  await page.addInitScript(({ k, t }) => {
    localStorage.setItem('sem2_study_v1:meta', JSON.stringify({
      schemaVersion: 1,
      lastUsed: { key: k, actionId: 'standalone-study', updatedAt: t }
    }));
    localStorage.setItem('sem2_study_v1:item:' + encodeURIComponent(k) + ':reader', JSON.stringify({
      slideId: 3,
      tab: 'explanation',
      updatedAt: t
    }));
    localStorage.setItem('sem2_standalone_v1:' + encodeURIComponent(k), JSON.stringify({
      version: 1,
      anchor: 'topic-block-3',
      updatedAt: t,
      checks: []
    }));
  }, { k: contentKey, t: ts });

  await open('subject.html?id=database-systems');
  await page.locator('.kn-entry[data-content-key=\'["database-systems","lecture","2"]\'] .entry-fold').click();
  const [lesson] = await Promise.all([context.waitForEvent('page'), page.locator('.kn-linked:visible .kn-lesson').click()]);
  await lesson.waitForURL('**/study/db/lesson.html?lecture=2');
  await lesson.waitForFunction(() => document.activeElement?.id === 'topic-block-3');
  assert.equal(await lesson.locator('#topic-block-3').isVisible(), true);
}, { everyTab: true });

// 8. Corrupt legacy state recovery: loads gracefully without throwing or mutating raw bytes
scenario('corrupt state recovery and isolation', async ({ page, open }) => {
  const contentKey = JSON.stringify(['database-systems', 'lecture', '2']);
  const badBridgeBytes = '{"version":99,"anchor":"invalid:anchor:with:colons","corrupt":true}';

  await page.addInitScript(({ k, bytes }) => {
    localStorage.setItem('sem2_standalone_v1:' + encodeURIComponent(k), bytes);
  }, { k: contentKey, bytes: badBridgeBytes });

  await open('study/db/lesson.html?lecture=2');
  await page.locator('.topic-block-wrapper').first().waitFor({ state: 'visible' });

  // Verify workspace loaded cleanly
  assert.equal(await page.locator('#topic-block-1').isVisible(), true);

  // Verify bad bytes were not silently overwritten or corrupted
  const stored = await page.evaluate(k => localStorage.getItem('sem2_standalone_v1:' + encodeURIComponent(k)), contentKey);
  assert.equal(stored, badBridgeBytes, 'Raw corrupted bytes must be preserved untouched');
});

for (const [chapter, bytes] of [
  [1, '{"version":1,'],
  [2, '{"version":2,"anchor":"block-4","updatedAt":"","checks":["kept"],"future":true}']
]) {
  scenario('legacy redirect preserves bridge ' + chapter, async ({ page, open }) => {
    const key = JSON.stringify(['database-systems', 'lecture', String(chapter + 1)]);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);
    await page.addInitScript(({ bridgeKey, bytes }) => {
      if (location.pathname.endsWith('/chapter-1.html') || location.pathname.endsWith('/chapter-2.html')) {
        localStorage.setItem(bridgeKey, bytes);
      }
    }, { bridgeKey, bytes });

    await open('study/db/chapter-' + chapter + '.html#block-3');
    await page.waitForFunction(() => document.activeElement.id === 'topic-block-3');
    assert.equal(await page.evaluate(key => localStorage.getItem(key), bridgeKey), bytes);
  });
}

for (const [anchor, tab, expectedAnchor = anchor] of [
  ['topic-block-4', 'explanation'],
  ['practice', 'quiz'],
  ['topic-block-add', 'explanation'],
  ['topic-add', 'explanation', 'topic-block-add']
]) {
  scenario('bare workspace resumes ' + anchor, async ({ page, open }) => {
    const key = JSON.stringify(['database-systems', 'lecture', '2']);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);
    await page.addInitScript(({ bridgeKey, key, anchor, tab }) => {
      const updatedAt = new Date().toISOString();
      localStorage.setItem(bridgeKey, JSON.stringify({ version: 1, anchor, updatedAt, checks: ['kept'] }));
      localStorage.setItem('sem2_study_v1:meta', JSON.stringify({
        schemaVersion: 1, lastUsed: { key, actionId: 'standalone-study', updatedAt }
      }));
      localStorage.setItem('sem2_study_v1:item:' + encodeURIComponent(key) + ':reader', JSON.stringify({
        slideId: 6, tab, updatedAt
      }));
    }, { bridgeKey, key, anchor, tab });

    await open('study/db/lesson.html?lecture=2');
    await page.locator('.topic-block-wrapper').first().waitFor({ state: 'attached' });
    if (tab === 'quiz') {
      await page.locator('#view-btn-practice[aria-pressed="true"]').waitFor();
    } else {
      assert.equal(await page.evaluate(() => document.activeElement.id), expectedAnchor);
    }
    const saved = await page.evaluate(({ bridgeKey, key }) => ({
      bridge: JSON.parse(localStorage.getItem(bridgeKey)),
      reader: window.PortalStudyState.getItem(key).reader
    }), { bridgeKey, key });
    assert.equal(saved.bridge.anchor, expectedAnchor);
    assert.deepEqual(saved.bridge.checks, ['kept']);
    assert.equal(saved.reader.tab, tab);
    assert.equal(saved.reader.slideId, 6);
  });
}

scenario('redirect additional topic', async ({ page, open }) => {
  await open('study/db/chapter-1.html#block-add');
  await page.waitForURL('**/study/db/lesson.html?lecture=2#topic-block-add');
  await page.waitForFunction(() => document.activeElement.id === 'topic-block-add');
});

scenario('bare workspace resumes legacy section ordinal', async ({ page, open }) => {
  const key = JSON.stringify(['database-systems', 'lecture', '2']);
  const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);
  await page.addInitScript(key => {
    const updatedAt = '2026-11-01T10:00:00.000Z';
    localStorage.setItem('sem2_study_v1:meta', JSON.stringify({
      schemaVersion: 1, lastUsed: { key, actionId: 'standalone-study', updatedAt }
    }));
    localStorage.setItem('sem2_study_v1:item:' + encodeURIComponent(key) + ':reader', JSON.stringify({
      slideId: 8, tab: 'explanation', updatedAt
    }));
  }, key);

  await open('study/db/lesson.html?lecture=2');
  await page.waitForFunction(() => document.activeElement.id === 'topic-block-add');
  const saved = await page.evaluate(({ bridgeKey, key }) => ({
    anchor: JSON.parse(localStorage.getItem(bridgeKey)).anchor,
    slideId: window.PortalStudyState.getItem(key).reader.slideId
  }), { bridgeKey, key });
  assert.deepEqual(saved, { anchor: 'topic-block-add', slideId: 0 });
});

scenario('bare workspace keeps slide with protected bridge', async ({ page, open }) => {
  const key = JSON.stringify(['database-systems', 'lecture', '2']);
  const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);
  const bytes = '{"version":2,"anchor":"future-slide","checks":["keep"]}';
  await page.addInitScript(({ key, bridgeKey, bytes }) => {
    if (localStorage.getItem(bridgeKey) !== null) return;
    const updatedAt = '2026-11-01T10:00:00.000Z';
    localStorage.setItem(bridgeKey, bytes);
    localStorage.setItem('sem2_study_v1:meta', JSON.stringify({
      schemaVersion: 1, lastUsed: { key, actionId: 'internal-study', updatedAt }
    }));
    localStorage.setItem('sem2_study_v1:item:' + encodeURIComponent(key) + ':reader', JSON.stringify({
      slideId: 4, tab: 'explanation', updatedAt
    }));
  }, { key, bridgeKey, bytes });

  await open('study/db/lesson.html?lecture=2');
  await page.locator('#slide-card-4').waitFor();
  await page.reload();
  await page.locator('#slide-card-4').waitFor();
  assert.equal(await page.evaluate(key => localStorage.getItem(key), bridgeKey), bytes);
});

for (const tab of ['original', 'quiz']) {
  scenario('subject standalone action preserves ' + tab, async ({ page, open }) => {
    const key = JSON.stringify(['database-systems', 'lecture', '2']);
    const params = new URLSearchParams({ id: 'database-systems', item: key, action: 'standalone-study', slide: '4', tab });
    await open('subject.html?' + params);
    if (tab === 'quiz') {
      await page.waitForURL('**/study/db/lesson.html?lecture=2&view=practice');
      await page.locator('#view-btn-practice[aria-pressed="true"]').waitFor();
    } else {
      await page.waitForURL('**/study/db/lesson.html?lecture=2&slide=4&tab=original');
      await page.locator('#slide-card-4 img').waitFor({ state: 'visible' });
      const reader = await page.evaluate(key => window.PortalStudyState.getItem(key).reader, key);
      assert.equal(reader.slideId, 4);
      assert.equal(reader.tab, 'original');

      // Let the workspace finish its initial scroll before recording user navigation.
      await page.clock.fastForward(300);
      await page.locator('#view-btn-topics').click();
      await page.waitForURL('**/study/db/lesson.html?lecture=2#topic-block-1');
      await page.reload();
      await page.waitForFunction(() => document.activeElement.id === 'topic-block-1');
    }
  }, { everyTab: true });
}

for (const useFile of [false, true]) {
  scenario('fresh standalone saves topic ' + (useFile ? 'file' : 'raw'), async ({ page, open }) => {
    const key = JSON.stringify(['database-systems', 'lecture', '2']);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(key);
    if (useFile) {
      const url = require('node:url').pathToFileURL(path.join(root, 'study/db/chapter-1.html'));
      url.hash = 'block-add';
      await page.goto(url.href);
    } else {
      await open('study/db/chapter-1.html?raw=1#block-add');
    }
    await page.waitForFunction(({ bridgeKey }) =>
      JSON.parse(localStorage.getItem(bridgeKey))?.anchor?.endsWith('block-add'), { bridgeKey });
    assert.match(page.url(), /chapter-1\.html/);
    assert.equal(await page.locator('#study-session-warning').count(), 0);
    const saved = await page.evaluate(key => ({
      item: window.PortalStudyState.getItem(key),
      lastUsed: window.PortalStudyState.getSnapshot().lastUsed
    }), key);
    assert.equal(saved.item.reader.slideId, 0);
    assert.equal(saved.lastUsed.actionId, 'standalone-study');
  });
}

scenario('explicit view topics anchor query and tab original preservation', async ({ page, open, errors }) => {
  const key = JSON.stringify(['database-systems', 'lecture', '2']);
  const ts = new Date().toISOString();
  await page.addInitScript(({ k, t }) => {
    if (sessionStorage.getItem('__wp03_seeded')) return;
    sessionStorage.setItem('__wp03_seeded', '1');
    localStorage.setItem('sem2_study_v1:meta', JSON.stringify({
      schemaVersion: 1, lastUsed: { key: k, actionId: 'internal-study', updatedAt: t }
    }));
    localStorage.setItem('sem2_study_v1:item:' + encodeURIComponent(k) + ':reader', JSON.stringify({
      slideId: 6, tab: 'explanation', updatedAt: t
    }));
    localStorage.setItem('sem2_standalone_v1:' + encodeURIComponent(k), JSON.stringify({
      version: 1, anchor: 'practice', updatedAt: t, checks: []
    }));
  }, { k: key, t: ts });

  // Explicit ?view=topics must override saved slide/practice state
  await open('study/db/lesson.html?lecture=2&view=topics');
  await page.locator('#topic-block-1').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#topic-reading-view').isVisible(), true);
  assert.equal(await page.locator('#practice-hub').isVisible(), false);

  // Legacy ?anchor=block-3 opens topic-block-3
  await open('study/db/lesson.html?lecture=2&anchor=block-3');
  await page.waitForFunction(() => document.activeElement?.id === 'topic-block-3');
  assert.equal(await page.locator('#topic-block-3').isVisible(), true);

  // Direct ?slide=4&tab=original preserves tab=original in state and URL on boot
  await open('study/db/lesson.html?lecture=2&slide=4&tab=original');
  await page.locator('#slide-card-4').waitFor({ state: 'visible' });
  const origState = await page.evaluate(k => ({
    url: location.href,
    reader: window.PortalStudyState.getItem(k)?.reader
  }), key);
  assert.equal(origState.reader?.slideId, 4);
  assert.equal(origState.reader?.tab, 'original');
  assert.ok(origState.url.includes('tab=original'), 'tab=original must not be clobbered on boot');
  assert.deepEqual(errors, []);
});
