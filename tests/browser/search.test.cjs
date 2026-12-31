const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const results = page => page.locator('#finder-results a');
const isFocused = locator => locator.evaluate(element => element === document.activeElement);

scenario('search finds a course by its name or code, and an entry by the words of its title', async ({page, open}) => {
  await open('index.html#study');
  const field = page.locator('#global-query');
  await page.keyboard.press('/');
  assert.equal(await isFocused(field), true);
  assert.equal(await results(page).count(), 6, 'before anything is written it lists the courses');

  for (const [words, first] of [
    ['CS213', /^Data Structures/],
    ['قواعد البيانات', /^Database Systems/],
    ['bresenham', /Bresenham/i],
    ['  أشجار   ', /أشجار|شجر/]
  ]) {
    await field.fill(words);
    assert.match(await results(page).first().innerText(), first, words);
    assert.equal(await page.locator('#match-count').innerText(), `عدد النتائج: ${await results(page).count()}`);
  }
  await field.fill('مفيش كده');
  assert.equal(await results(page).count(), 0);
  assert.match(await page.locator('#finder-results').innerText(), /مفيش نتائج/);
  await page.locator('#clear-global').click();
  assert.equal(await results(page).count(), 6);
  assert.equal(await isFocused(field), true);
});

scenario('a kind narrows the results, and the arrow and Enter open the first one', async ({page, open, context}) => {
  await open('subject.html?id=computer-graphics');
  await page.keyboard.press('Control+k');
  await page.locator('#global-query').fill('bresenham');
  const all = await results(page).count();
  await page.locator('[data-find-kind="quizzes"]').click();
  const quizzes = await results(page).count();
  assert.ok(quizzes > 0 && quizzes < all);
  for (const text of await results(page).locator('small').allInnerTexts()) assert.match(text, /الكويزات/);
  await assertSoundPage(page);

  await page.locator('#global-query').focus();
  await page.keyboard.press('ArrowDown');
  assert.equal(await isFocused(results(page).first()), true);
  const [opened] = await Promise.all([context.waitForEvent('page'), page.keyboard.press('Enter')]);
  await opened.waitForLoadState();
  assert.match(opened.url(), /\/study\/cg\/quiz\.html\?chapter=3$/);
  assert.equal(await page.locator('#modal').isVisible(), false);
});

scenario('the search only knows what the courses show', async ({page, open}) => {
  await open('index.html#study');
  await page.keyboard.press('/');
  const kinds = await page.locator('[data-find-kind]').evaluateAll(list => list.map(button => button.dataset.findKind));
  assert.deepEqual(kinds, ['all', 'files', 'interactive', 'quizzes', 'videos', 'summaries']);
  await page.locator('[data-find-kind="interactive"]').click();
  const found = await results(page).evaluateAll(list => [...new Set(list.map(link => link.dataset.match))]);
  assert.deepEqual(found.sort(), ['computer-architecture', 'computer-graphics', 'data-structure', 'report-writing']);
});

scenario('a course from the search opens in the same tab', async ({page, open}) => {
  await open('index.html#study');
  await page.keyboard.press('/');
  await page.locator('#global-query').fill('CS214');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/subject.html?id=operating-system&tab=files');
  assert.equal(await page.locator('h1').innerText(), 'Operating Systems');
});

scenario('the shortcut stays out of the way while the student writes', async ({page, open}) => {
  await open('subject.html?id=computer-graphics');
  await page.locator('#library-query').press('/');
  assert.equal(await page.locator('#modal').isVisible(), false);
  assert.equal(await page.locator('#library-query').inputValue(), '/');
});

for (const theme of ['light', 'dark', 'reading']) {
  scenario(`the search window fits a phone in the ${theme} mode`, async ({page, open}) => {
    await open('index.html#study');
    // On a phone the search is among the tools of the student's own window.
    await page.locator('#topbar [data-action="profile"]').click();
    await page.locator('#modal [data-action="finder"]').click();
    await page.locator('#global-query').fill('trees');
    await assertSoundPage(page);
    const {x, width} = await page.locator('#modal').boundingBox();
    assert.ok(x >= 0 && x + width <= 360);
  }, {theme, phone: true, viewport: {width: 360, height: 760}});
}
