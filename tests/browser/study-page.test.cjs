const assert = require('node:assert/strict');
const {scenario} = require('../support/browser.cjs');

const chosen = page => page.locator('[data-focus-course][aria-pressed="true"]').getAttribute('data-focus-course');
const shown = page => page.locator('[data-active-id]').getAttribute('data-active-id');

scenario('one course is shown at a time, with a link to each of its tabs', async ({page, open}) => {
  await open('index.html#study');
  const courses = await page.locator('[data-focus-course]').evaluateAll(list => list.map(button => button.dataset.focusCourse));
  assert.equal(courses.length, 6);
  for (const id of courses) {
    await page.locator(`[data-focus-course="${id}"]`).click();
    assert.equal(await shown(page), id);
    assert.equal(await page.locator('[data-focus-course][aria-pressed="true"]').count(), 1);
    const tabs = await page.locator('[data-open-tab]').evaluateAll(list => list.map(link => [link.dataset.openTab, link.getAttribute('href')]));
    assert.ok(tabs.length > 0);
    for (const [tab, href] of tabs) assert.equal(href, `subject.html?id=${id}&tab=${tab}`);
  }
  await page.locator('[data-focus-course="computer-graphics"]').click();
  await page.locator('[data-open-tab="videos"]').click();
  assert.equal(await page.locator('[data-kn-tab][aria-current="page"]').getAttribute('data-kn-tab'), 'videos');
});

scenario('the arrow keys and the pager go around the courses, and the choice is still there after a visit', async ({page, open}) => {
  await open('index.html#study');
  const courses = await page.locator('[data-focus-course]').evaluateAll(list => list.map(button => button.dataset.focusCourse));
  await page.locator(`[data-focus-course="${courses[0]}"]`).click();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await chosen(page), courses[1]);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  assert.equal(await chosen(page), courses.at(-1), 'the row is a circle');
  await page.locator('[data-cycle="1"]').click();
  assert.equal(await chosen(page), courses[0]);
  await page.keyboard.press('Enter');
  assert.equal(await chosen(page), courses[1], 'the pager keeps the keyboard');

  await page.locator('.enter-subject').click();
  assert.equal(await page.locator('h1').count(), 1);
  await page.goBack();
  assert.equal(await chosen(page), courses[1]);
});

scenario('a course that was started shows its progress', async ({page, open}) => {
  await open('subject.html?id=operating-system');
  await page.locator('.entry-fold').first().click();
  await page.locator('[data-complete]:visible').click();
  await open('index.html#study');
  await page.locator('[data-focus-course="operating-system"]').click();
  assert.match(await page.locator('.mini-progress').innerText(), /^\d+%$/);
  await page.locator('[data-focus-course="report-writing"]').click();
  assert.equal(await page.locator('.mini-progress').count(), 0);
});
