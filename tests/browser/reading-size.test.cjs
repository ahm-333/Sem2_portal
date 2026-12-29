const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

// Each kind of study page, and a text that the student reads in it.
const PAGES = {
  'study/cg/lesson.html?lecture=1': '.cg-exp-main',
  'study/ds/lesson.html?lecture=3': '.cg-exp-main',
  'study/cg/lesson.html?lecture=1&mode=notebook': '.cg-nb-en-text',
  'study/cg/lesson.html?lecture=10&mode=problems': '#cg-problems-mount p',
  'study/cg/quiz.html?chapter=1': '.cg-qz-prompt',
  'study/ds/quiz.html?chapter=1': '.ds-qz-prompt-lead',
  'study/cg/summary.html?lecture=1': '.cg-hw-topic-title',
  'study/cg/line-mastery.html': '.cg-calm-title',
  'study/ds/codes.html?lecture=2': '#ds-codes-mount p'
};

// The height of the first line, as the student sees it.
const lineHeight = (page, selector) => page.locator(selector).first().evaluate(element => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getClientRects()[0].height;
});

scenario('A+ and A− resize the text of every study page, and the size is remembered', async ({page, open}) => {
  for (const [address, selector] of Object.entries(PAGES)) {
    await open(address);
    await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes('font_scale')).forEach(key => localStorage.removeItem(key)));
    await page.reload();
    const normal = await lineHeight(page, selector);
    for (let press = 0; press < 6; press++) await page.locator('#cg-font-inc').click();
    const large = await lineHeight(page, selector);
    assert.ok(large > normal * 1.15, `${address}: ${normal} -> ${large}`);
    await assertSoundPage(page, address);

    await page.reload();
    assert.ok(Math.abs(await lineHeight(page, selector) - large) < 0.6, address);
    for (let press = 0; press < 12; press++) await page.locator('#cg-font-dec').click();
    assert.ok(await lineHeight(page, selector) < normal, address);
  }
}, {viewport: {width: 900, height: 900}});
