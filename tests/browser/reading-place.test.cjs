const assert = require('node:assert/strict');
const {scenario} = require('../support/browser.cjs');

const DS_LECTURE_2 = '["data-structure","lecture","2"]';
const DB_LECTURE_2 = '["database-systems","lecture","2"]';
const DB_LECTURE_3 = '["database-systems","lecture","3"]';
const recordKey = (kind, key) => `sem2_study_v1:item:${encodeURIComponent(key)}:${kind}`;

// What an earlier version of the site saved about the last lecture.
const earlierVisit = (key, actionId, reader) => {
  const updatedAt = new Date().toISOString();
  return {
    'sem2_study_v1:meta': {schemaVersion: 1, lastUsed: {key, actionId, updatedAt}},
    [recordKey('reader', key)]: {...reader, updatedAt}
  };
};

scenario('a database lecture opens again at the slide where it was left', async ({page, open}) => {
  await open('study/db/lesson.html?lecture=2');
  await page.locator('#view-btn-slides').click();
  for (const slide of ['2', '3', '4', '5']) {
    await page.locator('[data-slide-nav="next"]').first().click();
    await page.waitForFunction(number => new URLSearchParams(location.search).get('slide') === number, slide);
  }
  await open('study/db/lesson.html?lecture=2');
  await page.locator('#slide-card-5').waitFor();
  assert.equal(await page.locator('.slide-study-card:visible').count(), 1);
});

scenario('a visit to the earlier database reader continues in the lesson page', async ({page, open}) => {
  await open('study/db/lesson.html?lecture=3');
  await page.locator('#view-btn-practice[aria-pressed="true"]').waitFor();
}, {saved: earlierVisit(DB_LECTURE_3, 'internal-study', {slideId: 4, tab: 'quiz'})});

scenario('a section saved by the earlier database pages opens the same topic', async ({page, open}) => {
  await open('study/db/lesson.html?lecture=2&section=4');
  await page.waitForFunction(() => document.activeElement?.id === 'topic-block-3');
  const {anchor, reader} = await page.evaluate(key => ({
    anchor: window.PortalStudyState.getStandaloneBridge(key).anchor,
    reader: window.PortalStudyState.getItem(key).reader
  }), DB_LECTURE_2);
  assert.equal(anchor, 'topic-block-3');
  assert.equal(reader.tab, 'explanation');
}, {saved: earlierVisit(DB_LECTURE_2, 'standalone-study', {slideId: 4, tab: 'explanation'})});

scenario('an older page opens again at the section chosen from its contents', async ({page, open}) => {
  await open('study/ds/lecture-2.html');
  await page.locator('#btn-open-toc').click();
  await page.locator('#sidebar-toc a[href="#sec-4"]').click();
  assert.equal(await page.evaluate(key => window.PortalStudyState.getStandaloneBridge(key).anchor, DS_LECTURE_2), 'sec-4');
  await open('study/ds/lecture-2.html');
  await page.waitForFunction(() => Math.abs(document.getElementById('sec-4').getBoundingClientRect().top) < 200);
});

scenario('an architecture lesson opens on the tab that was being read', async ({page, open}) => {
  await open('study/arch/chapter-7.html');
  await page.locator('#tab-lesson2').click();
  await open('study/arch/chapter-7.html');
  await page.locator('#section-lesson2').waitFor();
  assert.equal(await page.locator('#section-lesson1').isVisible(), false);
});

scenario('the operating-systems course opens at the unit that was read last', async ({page, open}) => {
  const unit = page.locator('.lesson-label bdi');
  const read = async id => {
    await open(`education-preview/os/?unit=${id}`);
    await page.locator('#lesson-content .lesson-section').first().waitFor();
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForFunction(key => window.PortalStudyState.getStandaloneBridge(key)?.anchor, `["operating-system","theory-resource","${id}"]`);
  };
  await open('education-preview/os/index.html');
  assert.equal(await unit.innerText(), 'OS-01');
  await read('os-12');
  await read('os-09');
  await open('education-preview/os/index.html');
  await page.waitForURL('**/education-preview/os/index.html?unit=os-09');
  assert.equal(await unit.innerText(), 'OS-09');
  await open('education-preview/os/index.html?unit=os-02');
  assert.equal(await unit.innerText(), 'OS-02', 'a unit in the address is always the one that opens');
});
