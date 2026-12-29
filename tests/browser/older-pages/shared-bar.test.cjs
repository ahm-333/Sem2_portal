const assert = require('node:assert/strict');
const {assertSoundPage, scenario, useMode} = require('../../support/browser.cjs');

// The bar that js/study/study-shell.js adds to the pages with a design of their own.
const PAGES = [
  'study/ds/lecture-1.html', 'study/ds/lecture-2.html', 'study/ds/lecture-3.html', 'study/ds/lecture-4.html', 'study/ds/lecture-7.html',
  'study/ds/question-bank.html', 'study/cg/chapter-1.html', 'study/cg/chapter-2.html', 'study/cg/chapter-3.html',
  'study/arch/chapter-7.html', 'study/arch/index.html', 'study/db/index.html', 'study/ds/index.html', 'study/cg/index.html',
  'study/db/lesson.html?lecture=2', 'study/db/lesson.html?lecture=3', 'education-preview/os/index.html'
];
const LECTURES = PAGES.slice(0, 3);

const isInContents = page => page.evaluate(() => Boolean(document.activeElement.closest('#sidebar-toc')));

// The contrast between a text and what is painted behind it, for every text inside the elements.
const lowestContrast = locator => locator.evaluateAll(elements => {
  const parse = value => value.match(/[\d.]+/g).map(Number);
  const luminance = color => color.slice(0, 3).map(part => part / 255)
    .map(part => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4))
    .reduce((sum, part, index) => sum + part * [0.2126, 0.7152, 0.0722][index], 0);
  const paint = (below, [red, green, blue, alpha = 1]) => below.map((part, index) => part * (1 - alpha) + [red, green, blue][index] * alpha);
  const hasText = element => [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  const contrast = element => {
    const layers = [];
    for (let node = element; node; node = node.parentElement) layers.unshift(parse(getComputedStyle(node).backgroundColor));
    const surface = luminance(layers.reduce(paint, [255, 255, 255]));
    const text = luminance(parse(getComputedStyle(element).color));
    return (Math.max(surface, text) + 0.05) / (Math.min(surface, text) + 0.05);
  };
  return Math.min(...elements.flatMap(element => [element, ...element.querySelectorAll('*')]).filter(hasText).map(contrast));
});

scenario('every page carries the way home, the way back to its course and the three modes, on a phone', async ({page, open}) => {
  for (const address of PAGES) {
    await open(address);
    assert.equal(await page.locator('.study-shell-brand').getAttribute('aria-label'), 'Kernal — الصفحة الرئيسية', address);
    const course = page.locator('.study-portal-bar nav a');
    assert.match(await course.getAttribute('href'), /subject\.html\?id=[\w-]+&tab=(?:interactive|quizzes)$/, address);
    assert.match(await course.innerText(), /^(?:Data Structures|Computer Graphics|Computer Architecture|Database Systems|Operating Systems)$/, address);
    assert.match(await page.locator('body').evaluate(body => getComputedStyle(body).fontFamily), /Alexandria/, address);
    for (const theme of ['light', 'reading', 'dark']) await useMode(page, theme);
    await assertSoundPage(page, address);
  }
  await page.locator('.study-shell-brand').click();
  await page.waitForURL('**/index.html');
}, {phone: true});

scenario('the mode chosen on one page is the mode of the next', async ({page, open}) => {
  await open('study/ds/lecture-1.html');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await useMode(page, 'reading');
  await open('study/cg/chapter-1.html');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'reading');
  assert.match(await page.locator('[data-next-mode]').getAttribute('aria-label'), /القراءة/);
  await useMode(page, 'light');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
}, {theme: 'dark'});

scenario('the reading tools stay inside the screen of a phone', async ({page, open}) => {
  for (const address of LECTURES) {
    await open(address);
    const outside = await page.locator('#mainReadingHeader').evaluate(header => [...header.querySelectorAll('a, button')]
      .filter(control => control.getClientRects().length)
      .filter(control => control.getBoundingClientRect().left < -1 || control.getBoundingClientRect().right > window.innerWidth + 1)
      .map(control => control.id || control.textContent.trim()));
    assert.deepEqual(outside, [], address);
  }
}, {phone: true});

scenario('the contents keep the keyboard inside while open, and give it back', async ({page, open}) => {
  await open('study/ds/lecture-2.html');
  const opener = page.locator('#btn-open-toc');
  await page.keyboard.press('Tab');
  assert.equal(await isInContents(page), false);

  await opener.press('Enter');
  assert.equal(await opener.getAttribute('aria-expanded'), 'true');
  await page.waitForFunction(() => Boolean(document.activeElement.closest('#sidebar-toc')));
  await page.locator('#sidebar-toc a[href]').last().focus();
  await page.keyboard.press('Tab');
  assert.equal(await isInContents(page), true);

  await page.keyboard.press('Escape');
  assert.equal(await opener.getAttribute('aria-expanded'), 'false');
  assert.equal(await opener.evaluate(button => button === document.activeElement), true);
}, {phone: true});

scenario('finished sections are remembered, and shared between two tabs', async ({page, open, newPage}) => {
  await open('study/ds/lecture-2.html');
  const other = await newPage();
  await open('study/ds/lecture-2.html', other);
  const check = (section, tab = page) => tab.locator(`[data-check="${section}"]`);
  const isChecked = async section => (await check(section).getAttribute('aria-pressed')) === 'true';

  await check('sec-1').click();
  await check('sec-2', other).click();
  await page.reload();
  assert.deepEqual([await isChecked('sec-1'), await isChecked('sec-2')], [true, true]);
  await page.locator('#btn-open-toc').click();
  assert.equal(await page.locator('#completed-count-badge').innerText(), '2/11');

  await check('sec-1', other).click();
  await page.waitForFunction(() => document.querySelector('[data-check="sec-1"]').getAttribute('aria-pressed') === 'false');
  await page.reload();
  assert.deepEqual([await isChecked('sec-1'), await isChecked('sec-2')], [false, true]);
});

scenario('a full browser storage is reported, and nothing pretends to be saved', async ({page, open}) => {
  await page.addInitScript(() => {
    const {setItem} = Storage.prototype;
    Storage.prototype.setItem = function (key, value) {
      if (/^sem2_(?:study|standalone)_/.test(key)) throw new DOMException('Full', 'QuotaExceededError');
      return setItem.call(this, key, value);
    };
  });
  await open('study/ds/lecture-2.html');
  const warning = page.locator('#study-session-warning');
  const check = page.locator('[data-check="sec-1"]');
  assert.match(await warning.innerText(), /للجلسة دي فقط/);
  await check.click();
  assert.equal(await check.getAttribute('aria-pressed'), 'true');
  await page.reload();
  assert.equal(await check.getAttribute('aria-pressed'), 'false');
  assert.match(await warning.innerText(), /الحفظ الدائم مش متاح/);
});

scenario('texts on coloured cards are readable in the dark mode', async ({page, open}) => {
  await open('study/arch/chapter-7.html');
  const cards = page.locator('main [class~="bg-white/90"], main [class~="bg-white/80"]');
  assert.equal(await cards.count(), 5);
  assert.ok(await lowestContrast(cards) >= 4.5, 'the syllabus of chapter 7');

  await open('education-preview/os/index.html');
  const question = page.locator('.question').first();
  await question.locator('input').first().check();
  await question.locator('button').click();
  assert.ok(await lowestContrast(question.locator('.feedback')) >= 4.5, 'the explanation of an answer');
}, {theme: 'dark'});

for (const theme of ['light', 'reading']) {
  scenario(`headings and questions of the earlier database page are readable in the ${theme} mode`, async ({page, open}) => {
    await open('study/db/chapter-2.html?raw=1');
    const headings = page.locator('.reader-card :is(h2, h3, h4).text-white');
    assert.ok(await headings.count() > 20);
    assert.ok(await lowestContrast(headings) >= 4.5);
  }, {theme});
}
