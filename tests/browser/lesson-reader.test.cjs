const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

// The reader belongs to the lessons of the database course, whose tab js/data/course-settings.js leaves out for now.
const everyTab = true;
const DB_LECTURE_2 = '["database-systems","lecture","2"]';
const reader = page => page.locator('#lecture-study-modal');
const position = page => reader(page).locator('[data-reader-position]').innerText();
const mode = (page, name) => reader(page).locator(`[data-reader-mode="${name}"]`);

async function openReader(page, open) {
  await open('subject.html?id=database-systems');
  await page.locator(`.kn-entry[data-content-key='${DB_LECTURE_2}'] .entry-fold`).click();
  await page.locator('.more-info:visible').click();
  await page.locator('[data-inner-reader]').click();
  await reader(page).locator('.slide-study-card:visible').waitFor();
}

scenario('a database lecture is read inside the portal, slide by slide', async ({page, open}) => {
  await openReader(page, open);
  const total = await reader(page).locator('[data-reader-slide]').count();
  assert.ok(total > 10);
  assert.equal(await position(page), `سلايد 1 من ${total}`);
  assert.equal(await reader(page).locator('[data-reader-step="-1"]').isDisabled(), true);
  await reader(page).locator('[data-reader-step="1"]').click();
  assert.equal(await position(page), `سلايد 2 من ${total}`);
  await reader(page).locator('[data-reader-slide]').last().click();
  assert.equal(await position(page), `سلايد ${total} من ${total}`);
  assert.equal(await reader(page).locator('[data-reader-step="1"]').isDisabled(), true);
  assert.equal(await reader(page).locator('.slide-study-card:visible').count(), 1);

  await mode(page, 'original').click();
  await reader(page).locator('.slide-study-card:visible img').waitFor();
  await mode(page, 'quiz').click();
  assert.ok(await reader(page).locator('#study-full-quiz-view button').count() > 3);
  await assertSoundPage(page);
}, {everyTab});

scenario('the reader and the lesson page continue from the same place', async ({page, open}) => {
  await openReader(page, open);
  await reader(page).locator('[data-reader-slide]').nth(6).click();
  const place = await page.evaluate(key => window.PortalStudyState.getItem(key).reader, DB_LECTURE_2);
  await page.keyboard.press('Escape');
  await reader(page).waitFor({state: 'hidden'});
  assert.equal(await reader(page).locator('*').count(), 0, 'a closed reader keeps nothing');

  await openReader(page, open);
  assert.match(await position(page), /^سلايد 7 من/);
  await page.keyboard.press('Escape');
  const shared = `subject.html?${new URLSearchParams({id: 'database-systems', item: DB_LECTURE_2, action: 'internal-study', slide: '3', tab: 'original'})}`;
  await open(shared);
  await reader(page).locator('.slide-study-card:visible').waitFor();
  assert.equal(await mode(page, 'original').getAttribute('aria-pressed'), 'true');
  assert.notEqual(place.slideId, 3);
  assert.equal(await page.evaluate(key => window.PortalStudyState.getItem(key).reader.slideId, DB_LECTURE_2), 3);
}, {everyTab});

scenario('text size, the full screen and the large slide work, and Escape closes one thing at a time', async ({page, open}) => {
  await openReader(page, open);
  const text = reader(page).locator('.slide-study-card:visible p').first();
  const size = () => text.evaluate(element => Number.parseFloat(getComputedStyle(element).fontSize));
  const normal = await size();
  await reader(page).locator('[data-reader="larger"]').click();
  assert.ok(await size() > normal);
  await reader(page).locator('[data-reader="fullscreen"]').click();
  const {width} = await reader(page).boundingBox();
  assert.ok(width >= page.viewportSize().width - 2);

  await mode(page, 'original').click();
  await reader(page).locator('.slide-study-card:visible [data-zoom-btn], .slide-study-card:visible img').first().click();
  await page.locator('.slide-zoom').waitFor({state: 'visible'});
  await page.keyboard.press('Escape');
  await page.locator('.slide-zoom').waitFor({state: 'detached'});
  assert.equal(await reader(page).isVisible(), true);
}, {everyTab});

scenario('an explanation that did not load can be asked for again', async ({page, open, context}) => {
  const lessons = '**/js/data/lecture-explanations-data.js*';
  await context.route(lessons, route => route.abort());
  await open('subject.html?id=database-systems');
  await page.locator(`.kn-entry[data-content-key='${DB_LECTURE_2}'] .entry-fold`).click();
  await page.locator('.more-info:visible').click();
  await page.locator('[data-inner-reader]').click();
  const retry = reader(page).locator('[data-reader="retry"]');
  await retry.waitFor();
  await context.unroute(lessons);
  await retry.click();
  await reader(page).locator('.slide-study-card:visible').waitFor();
}, {everyTab, allowErrors: true});

for (const theme of ['light', 'dark', 'reading']) {
  scenario(`the reader fits a phone in the ${theme} mode`, async ({page, open}) => {
    await openReader(page, open);
    for (const name of ['original', 'quiz', 'explanation']) {
      await mode(page, name).click();
      await assertSoundPage(page, name);
      const fits = await reader(page).evaluate(element => element.scrollWidth <= element.clientWidth + 1 && element.getBoundingClientRect().right <= window.innerWidth + 1);
      assert.equal(fits, true, name);
    }
  }, {everyTab, theme, phone: true});
}
