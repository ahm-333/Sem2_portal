const assert = require('node:assert/strict');
const fs = require('node:fs');
const {scenario} = require('../support/browser.cjs');

const REPORT_ANSWERS = {trueFalse: {0: true}, rules: {'L1-Z1': 2}, questions: {'L1-F1': 0}};
const openBackup = page => page.locator('#credit [data-action="backup"]').click();

scenario('the backup file carries lessons, quizzes and progress to another device', async ({page, open, savedValue}) => {
  const progress = page.locator('[data-index-subject="report-writing"] .pass-info');
  await open('subject.html?id=report-writing');
  await page.locator('.entry-fold').first().click();
  await page.locator('[data-complete]:visible').click();
  await open('index.html');
  const marked = await progress.innerText();
  assert.match(marked, /^\d+% مكتمل$/);
  await openBackup(page);
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#backup-export-btn').click()]);
  assert.match(download.suggestedFilename(), /^sem2-study-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const file = fs.readFileSync(await download.path());
  assert.deepEqual(JSON.parse(file).payload.practice, {
    sem2_cg_chapter_quiz_v2_1: {0: 3, 2: 1},
    sem2_ds_slide_lesson_v1_4: 7,
    sem2_rw_lesson_v1_1: REPORT_ANSWERS
  });

  // The other device starts empty.
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  assert.match(await progress.innerText(), /محاضر/);
  await openBackup(page);
  await page.locator('#backup-file-input').setInputFiles({name: 'backup.json', mimeType: 'application/json', buffer: file});
  await page.locator('#backup-preview-panel').waitFor({state: 'visible'});
  assert.equal(await savedValue('sem2_cg_chapter_quiz_v2_1'), null, 'nothing may change before the student agrees');
  await page.locator('#backup-confirm-restore-btn').click();
  await page.waitForFunction(() => localStorage.getItem('sem2_cg_chapter_quiz_v2_1'));
  assert.deepEqual(await savedValue('sem2_cg_chapter_quiz_v2_1'), {0: 3, 2: 1});
  assert.equal(await savedValue('sem2_ds_slide_lesson_v1_4'), 7);
  assert.deepEqual(await savedValue('sem2_rw_lesson_v1_1'), REPORT_ANSWERS);
  await page.locator('#backup-close').click();
  assert.equal(await progress.innerText(), marked);
}, {saved: {sem2_cg_chapter_quiz_v2_1: {0: 3, 2: 1}, sem2_ds_slide_lesson_v1_4: '7', sem2_rw_lesson_v1_1: REPORT_ANSWERS}});

scenario('a damaged backup file is refused with a reason', async ({page, open}) => {
  await open('index.html');
  await openBackup(page);
  await page.locator('#backup-file-input').setInputFiles({name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"project":"other"}')});
  const banner = page.locator('#backup-status-banner');
  await banner.waitFor({state: 'visible'});
  assert.match(await banner.innerText(), /غير صالحة|غير معروفة/);
  assert.equal(await page.locator('#backup-preview-panel').isVisible(), false);
});

scenario('a cancelled restore changes nothing', async ({page, open, savedValue}) => {
  await open('index.html');
  await openBackup(page);
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#backup-export-btn').click()]);
  const file = fs.readFileSync(await download.path());
  await page.evaluate(() => localStorage.setItem('sem2_cg_chapter_quiz_v2_1', '{"5":1}'));
  await page.locator('#backup-file-input').setInputFiles({name: 'backup.json', mimeType: 'application/json', buffer: file});
  await page.locator('#backup-cancel-restore-btn').click();
  assert.equal(await page.locator('#backup-preview-panel').isVisible(), false);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#backup-window').isVisible(), false);
  assert.deepEqual(await savedValue('sem2_cg_chapter_quiz_v2_1'), {5: 1});
}, {saved: {sem2_cg_chapter_quiz_v2_1: {0: 3}}});
