const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

async function readDownloadText(download) {
  const target = await download.path();
  assert.ok(target, 'Export download must produce a local file');
  return fs.readFileSync(target, 'utf8');
}

exports.register = async ({ scenario }) => {
  await scenario('integration-cold-start-search-lesson-answer-reload-complete-backup-profile', async ({ page, go, errors }) => {
    page.setDefaultTimeout(15000);
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sem2-study-int-'));
    try {
      const db2Key = '["database-systems","lecture","2"]';
      const db4Key = '["database-systems","lecture","4"]';

      // 1. Cold start: resume banner hidden, library lazy with 0 initial rows
      await go('index.html');
      await page.locator('#courses-grid [data-course-id="database-systems"] .studio-course-summary').waitFor({ state: 'visible' });
      const initialResumeHidden = await page.evaluate(() => {
        const el = document.getElementById('studio-resume');
        return !el || el.hidden;
      });
      assert.equal(initialResumeHidden, true, 'Cold start must keep #studio-resume hidden');
      assert.equal(await page.locator('#library-results .studio-library-row').count(), 0, 'Library must remain lazy on cold start');

      // 2. Navigate to #library and run ranked item search for IS211
      await page.locator('.studio-rail nav a[href="#library"]').click();
      await page.locator('#studio-library').waitFor({ state: 'visible' });
      await page.locator('#library-query').fill('IS211');
      await page.waitForFunction(() => {
        const first = document.querySelector('#library-results .studio-library-row');
        return Boolean(first && /Database Systems|نظم قواعد البيانات/i.test(first.textContent || ''));
      });

      // 3. Open subject page, launch reader for Lecture 2, answer Q1 in quiz, reload and resume
      await go(`subject.html?id=database-systems&item=${encodeURIComponent(db2Key)}&action=internal-study`);
      await page.locator('#lecture-study-modal').waitFor({ state: 'visible' });
      await page.locator('#study-tab-btn-quiz').click();
      await page.locator('#full-q-1 .full-quiz-opt-btn').first().waitFor({ state: 'visible' });

      await page.locator('#full-q-1').getByRole('button', { name: /Traditional applications/ }).click();
      await page.waitForFunction(() => document.getElementById('full-quiz-score-val')?.textContent?.trim() === '1 / 20');

      await page.reload({ waitUntil: 'load' });
      await page.locator('#lecture-study-modal').waitFor({ state: 'visible' });
      await page.locator('#study-tab-btn-quiz.active').waitFor({ state: 'visible' });
      assert.equal((await page.locator('#full-quiz-score-val').innerText()).trim(), '1 / 20');

      await page.keyboard.press('Escape');
      await page.locator('#lecture-study-modal').waitFor({ state: 'hidden' });

      // 4. Mark Lecture 4 complete and verify progress survives profile switch
      const row4 = page.locator(`[data-content-key='${db4Key}']`);
      await row4.waitFor({ state: 'visible' });
      const manualBtn = row4.locator('[data-progress-manual]');
      await manualBtn.click();
      await page.waitForFunction(k => {
        const btn = document.querySelector(`[data-content-key='${k}'] [data-progress-manual]`);
        return btn?.getAttribute('aria-pressed') === 'true';
      }, db4Key);

      await page.evaluate(() => window.StudentProfile.set('B2', 6));
      await page.waitForFunction(k => {
        const badge = document.querySelector(`[data-content-key='${k}'] .atlas-progress-badge`);
        const chip = document.getElementById('atlas-progress-percent-chip');
        return Boolean(badge && /مكتمل/.test(badge.textContent || '') && chip && chip.textContent.trim() !== '0%');
      }, db4Key);

      // 5. Export backup, wipe study keys, restore with confirmation, reload and verify
      const footerBackupBtn = page.locator('footer [data-open-backup-modal]');
      await footerBackupBtn.scrollIntoViewIfNeeded();
      await footerBackupBtn.click();
      await page.locator('#study-backup-modal').waitFor({ state: 'visible' });

      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#backup-export-btn').click()
      ]);
      const exportPath = path.join(tmpDir, download.suggestedFilename());
      fs.writeFileSync(exportPath, await readDownloadText(download), 'utf8');

      await page.keyboard.press('Escape');
      await page.locator('#study-backup-modal').waitFor({ state: 'hidden' });

      await page.evaluate(() => {
        for (const k of Object.keys(localStorage)) {
          if (k.startsWith('sem2_study_v1:') || k.startsWith('sem2_standalone_')) {
            localStorage.removeItem(k);
          }
        }
      });
      await go('subject.html?id=database-systems');
      assert.equal(await page.evaluate(k => window.PortalStudyState.getItem(k), db4Key), null);

      await footerBackupBtn.scrollIntoViewIfNeeded();
      await footerBackupBtn.click();
      await page.locator('#study-backup-modal').waitFor({ state: 'visible' });
      await page.locator('#backup-file-input').setInputFiles(exportPath);
      await page.locator('#backup-preview-panel').waitFor({ state: 'visible' });
      await page.locator('#backup-confirm-restore-btn').click();
      await page.locator('#backup-status-banner.backup-status-success').waitFor({ state: 'visible' });

      await page.reload({ waitUntil: 'load' });
      const restored = await page.evaluate(({ k2, k4 }) => ({
        item2: window.PortalStudyState.getItem(k2),
        item4: window.PortalStudyState.getItem(k4)
      }), { k2: db2Key, k4: db4Key });

      assert.equal(restored.item2?.quiz?.answers?.['1'], 0, 'Quiz answer must survive backup roundtrip');
      assert.equal(restored.item4?.manualComplete, true, 'Manual completion must survive backup roundtrip');
      assert.deepEqual(errors, []);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  await scenario('integration-bfcache-and-back-navigation-progress-resume', async ({ page, context, go, errors }) => {
    page.setDefaultTimeout(15000);
    const db4Key = '["database-systems","lecture","4"]';
    const db5Key = '["database-systems","lecture","5"]';

    // 1. Open home dashboard and verify initial 0 completed lectures
    await go('index.html');
    const dbCard = page.locator('#courses-grid [data-course-id="database-systems"]');
    await dbCard.locator('.studio-course-summary').waitFor({ state: 'visible' });
    assert.equal((await dbCard.locator('.metric-lectures .count-done').innerText()).trim(), '0');

    // 2. Navigate via real course link to subject page, complete Lecture 4, and open Lecture 2
    await dbCard.locator('a.a1-course-link').click();
    await page.waitForURL(/subject\.html\?id=database-systems/);
    const row4 = page.locator(`[data-content-key='${db4Key}']`);
    await row4.waitFor({ state: 'visible' });
    await row4.locator('[data-progress-manual]').click();
    await page.waitForFunction(k => {
      const btn = document.querySelector(`[data-content-key='${k}'] [data-progress-manual]`);
      return btn?.getAttribute('aria-pressed') === 'true';
    }, db4Key);

    await page.evaluate(() => window.PortalStudyReader.current.open('database-systems', 2));
    await page.locator('#lecture-study-modal').waitFor({ state: 'visible' });
    await page.locator('#study-slides-feed .slide-study-card').first().waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.locator('#lecture-study-modal').waitFor({ state: 'hidden' });

    // 3. Browser Back navigation to index.html must reflect updated resume and course progress
    await page.goBack({ waitUntil: 'load' });
    await page.waitForURL(/index\.html/);
    await page.waitForFunction(() => {
      const done = document.querySelector('#courses-grid [data-course-id="database-systems"] .metric-lectures .count-done');
      const resumeLink = document.querySelector('#studio-resume a.studio-resume-link');
      return done?.textContent?.trim() === '1' && Boolean(resumeLink);
    });
    const resumeHref = await page.locator('#studio-resume a.studio-resume-link').getAttribute('href');
    assert.match(resumeHref, /study\/db\/lesson\.html\?lecture=2/);

    // 4. Verify BFCache pagehide -> cross-tab update -> persisted pageshow sync on index.html
    const bgTab = await context.newPage();
    await bgTab.goto(page.url(), { waitUntil: 'load' });
    await page.evaluate(() => {
      window.dispatchEvent(new window.PageTransitionEvent('pagehide', { persisted: true }));
    });
    await bgTab.evaluate(k5 => {
      window.PortalStudyProgress.setManualComplete(k5, true);
    }, db5Key);
    await page.waitForFunction(k5 => window.PortalStudyState.getItem(k5)?.manualComplete === true, db5Key);
    await page.evaluate(() => {
      window.dispatchEvent(new window.PageTransitionEvent('pageshow', { persisted: true }));
    });
    await page.waitForFunction(() => {
      const done = document.querySelector('#courses-grid [data-course-id="database-systems"] .metric-lectures .count-done');
      return done?.textContent?.trim() === '2';
    });
    await bgTab.close();
    assert.deepEqual(errors, []);
  });

  await scenario('integration-db-workspace-and-narrow-reflow-no-overflow', async ({ page, go, errors }) => {
    page.setDefaultTimeout(15000);
    await go('study/db/lesson.html?lecture=2');
    await page.locator('#topic-block-1').waitFor({ state: 'visible' });

    // Check 200% zoom equivalent narrow viewport (640px) and mobile 360px have zero horizontal overflow
    for (const width of [640, 360]) {
      await page.setViewportSize({ width, height: 800 });
      await page.waitForFunction(() => document.documentElement.clientWidth > 0);
      const overflow = await page.evaluate(() => Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)));
      assert.equal(overflow, 0, `study/db/lesson.html?lecture=2 must not overflow horizontally at ${width}px`);
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await go('index.html');
    await page.locator('#courses-grid [data-course-id="database-systems"]').waitFor({ state: 'visible' });
    for (const width of [640, 360]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => Math.max(0, Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)));
      assert.equal(overflow, 0, `index.html must not overflow horizontally at ${width}px`);
    }
    assert.deepEqual(errors, []);
  });
};
