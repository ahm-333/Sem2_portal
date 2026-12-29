const assert = require('node:assert/strict');
const {scenario} = require('../support/browser.cjs');

// Work that a student leaves behind on every kind of page.
const VISITS = [
  ['study/cg/lesson.html?lecture=3', async page => {
    await page.keyboard.press('ArrowLeft');
    await page.locator('#cg-font-inc').click();
    await page.locator('[data-toggle-dim-slide]').first().click();
  }],
  ['study/ds/lesson.html?lecture=4', page => page.keyboard.press('ArrowLeft')],
  ['study/cg/quiz.html?chapter=2', page => page.locator('[data-qz-opt]').first().click()],
  ['study/ds/quiz.html?exam=final-2025', page => page.locator('[data-qz-reveal]').first().click()],
  ['study/cg/quiz.html?exam=final-2026', page => page.locator('[data-qz-opt]').first().click()],
  ['study/cg/summary.html?lecture=1', page => page.locator('[data-sum-paper]').click()],
  ['study/cg/circle-mastery.html', page => page.locator('.cg-calm-footer .is-primary').click()],
  ['study/ds/codes.html?lecture=2', page => page.locator('#cg-font-inc').click()],
  ['study/ds/question-bank.html', page => page.locator('.bookmark-btn').first().click()],
  ['study/db/lesson.html?lecture=2', page => page.locator('#view-btn-slides').click()],
  ['study/arch/chapter-7.html', page => page.waitForTimeout(300)],
  ['education-preview/os/index.html?unit=os-03', page => page.waitForTimeout(300)],
  ['study/rw/lesson.html?lecture=1&tab=questions', async page => {
    await page.locator('[data-answer="questions"]').first().click();
    await page.locator('#cg-font-inc').click();
  }],
  ['study/rw/lesson.html?lecture=exam', page => page.locator('[data-answer="questions"]').first().click()],
  ['study/rw/lesson.html?lecture=doctor', page => page.locator('[data-answer="questions"]').first().click()],
  ['subject.html?id=computer-graphics&tab=quizzes', async page => {
    await page.locator('[data-action="switch-course"]').click();
    await page.locator('#modal [data-action="course-tools"]').click();
    await page.locator('#modal [data-action="midterm"]').click();
    await page.locator('#start-midterm-btn').click();
  }],
  ['index.html', async page => {
    await page.locator('#credit [data-action="notifications"]').click();
    await page.locator('#mark-all-notifs-read').click();
    await page.keyboard.press('Escape');
    await page.locator('#credit [data-action="timer"]').click();
    await page.locator('#study-timer-toggle-btn').click();
    await page.keyboard.press('Escape');
    await page.locator('#topbar [data-action="profile"]').click();
    await page.locator('#modal button[type="submit"]').click();
    await page.locator('#topbar [data-next-mode]').click();
  }]
];

scenario('everything the pages remember is in the backup file, or listed as left out', async ({page, open}) => {
  for (const [address, work] of VISITS) {
    await open(address);
    await page.waitForTimeout(150);
    await work(page);
  }
  await open('index.html');
  const {keys, manifest, exported} = await page.evaluate(() => {
    const {getCoverageManifest, exportBackup} = window.PortalStudyBackup;
    return {keys: Object.keys(localStorage), manifest: getCoverageManifest(), exported: exportBackup()};
  });
  const covers = list => {
    const patterns = list.flatMap(group => group.keys).map(key => new RegExp(`^${key.split('*').map(part => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`));
    return key => patterns.some(pattern => pattern.test(key));
  };
  const isIncluded = covers(manifest.included);
  const isLeftOut = covers(manifest.excluded);
  assert.ok(keys.length > 20);
  assert.deepEqual(keys.filter(key => !isIncluded(key) && !isLeftOut(key)), [], 'the backup window has to name every kind of saved data');

  const {practice, studyState} = exported.envelope.payload;
  const saved = keys.filter(key => isIncluded(key) && !/^sem2_(?:study|standalone)/.test(key));
  assert.deepEqual(Object.keys(practice).sort(), saved.sort());
  for (const lecture of [
    '["computer-graphics","lecture","3"]', '["data-structure","lecture","4"]', '["database-systems","lecture","2"]', '["report-writing","lecture","1"]'
  ]) {
    assert.ok(studyState.items[lecture]?.startedAt, lecture);
  }
});
