const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {assertSoundPage, scenario} = require('../support/browser.cjs');
const {root} = require('../support/portal.cjs');

// Someone who downloaded the folder opens the pages with a double click, without a server.
scenario('every kind of page opens straight from the folder', async ({page}) => {
  for (const [address, content] of [
    ['index.html', '.study-pass'],
    ['subject.html?id=computer-graphics&tab=interactive', '.kn-entry'],
    ['study/cg/lesson.html?lecture=3', '#cg-single-mount img'],
    ['study/ds/lesson.html?lecture=5', '#cg-single-mount img'],
    // The lesson page reads its text from this file, which a browser only allows on a server.
    ['study/db/chapter-1.html', '.reader-card'],
    ['study/cg/quiz.html?chapter=1', '[data-qz-opt]'],
    ['study/ds/quiz.html?exam=final-2025', '[data-qz-opt], [data-qz-reveal]'],
    ['study/cg/summary.html?lecture=1', '#sum-mount, main'],
    ['study/ds/codes.html?lecture=2', 'main pre'],
    ['study/cg/line-mastery.html', 'main button'],
    ['study/ds/question-bank.html', '.question-card'],
    ['study/arch/chapter-7.html', '#section-lesson1'],
    ['study/rw/lesson.html?lecture=3', '.rw-part'],
    ['study/rw/lesson.html?lecture=exam', '[data-answer="questions"]'],
    ['study/rw/lesson.html?lecture=doctor', '[data-answer="questions"]'],
    ['education-preview/os/index.html?unit=os-04', '#lesson-content .lesson-section']
  ]) {
    const [file, query] = address.split('?');
    await page.goto(`${pathToFileURL(path.join(root, file)).href}${query ? `?${query}` : ''}`);
    await page.locator(content).first().waitFor();
    assert.ok((await page.locator('h1').first().innerText()).trim(), address);
    await assertSoundPage(page, address);
  }
});
