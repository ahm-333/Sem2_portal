const assert = require('node:assert/strict');
const {scenario} = require('../../support/browser.cjs');

// The quizzes of the pages with a design of their own, with the right option of their first question.
const QUIZZES = [
  ['study/ds/lecture-1.html', '#quizQuestionsContainer article', 'WHAT operations'],
  ['study/ds/lecture-3.html', '#quizQuestionsContainer article', 'To provide a direct solution and terminate the recursion.'],
  ['study/db/chapter-1.html?raw=1', '#quizContainer > div', 'Data'],
  ['study/db/chapter-2.html?raw=1', '#quizContainer > div', 'Data Abstraction']
];

const fixChance = page => page.addInitScript(() => {
  Math.random = () => 0.314159;
});
const texts = async (cards, selector) => (await cards.locator(selector).allTextContents()).map(text => text.trim());
// An option without the letter in front of it and the mark behind it.
const plain = text => text.replace(/^\s*(?:\([A-D]\)|[A-D][).]?)\s*/, '').replace(/[✓✗]\s*$/, '').trim();

for (const [address, selector, right] of QUIZZES) {
  scenario(`mixing the options of ${address} keeps its answers right`, async ({page, open}) => {
    await fixChance(page);
    await open(address);
    const cards = page.locator(selector);
    const card = cards.first();
    const score = page.locator('#quizScoreDisplay');
    const orderOfAll = () => cards.evaluateAll(list => list.slice(0, 4).map(item => [...item.querySelectorAll('button')].map(button => button.textContent.trim())));
    const chooseRight = async () => {
      const options = await card.locator('button').allTextContents();
      const index = options.findIndex(text => plain(text) === right || (right.includes(' ') && text.includes(right)));
      assert.ok(index >= 0, options.join(' | '));
      await card.locator('button').nth(index).click();
    };
    const before = await orderOfAll();
    await chooseRight();
    assert.match(await score.innerText(), /^1\s*\//);
    await page.locator('#btnResetQuiz').click();
    assert.match(await score.innerText(), /^0\s*\//);
    assert.notDeepEqual(await orderOfAll(), before, 'a new attempt mixes the options again');
    await chooseRight();
    assert.match(await score.innerText(), /^1\s*\//);
  });
}

scenario('an explanation names the letter that its option has now', async ({page, open}) => {
  await fixChance(page);
  await open('study/ds/lecture-1.html');
  const card = page.locator('#quizQuestionsContainer article').filter({has: page.locator('.quiz-option', {hasText: 'Runtime heap compression'})});
  await card.getByRole('button', {name: /Runtime heap compression/}).click();
  const [letter] = (await card.locator('.quiz-option.correct').innerText()).trim();
  assert.ok((await card.innerText()).includes(`خيار ${letter} لا علاقة له بالقوالب.`));
});

scenario('the architecture quiz mixes its options, and a reload keeps them', async ({page, open}) => {
  await fixChance(page);
  await open('study/arch/chapter-7.html');
  await page.locator('#tab-quiz').click();
  const card = page.locator('#q-card-1');
  const before = await texts(card, 'button');
  assert.notEqual(before.findIndex(text => text.includes('Video Display Terminal')), 1, 'its place in the source');
  await card.getByRole('button', {name: /Video Display Terminal/}).click();
  assert.equal(await page.locator('#quiz-score').innerText(), '1');
  assert.match(await card.innerText(), /Human-Readable/);
  await page.reload();
  await page.locator('#tab-quiz').click();
  assert.deepEqual(await texts(card, 'button'), before);
});

scenario('the operating-systems questions are mixed again by a new attempt', async ({page, open}) => {
  await fixChance(page);
  await open('education-preview/os/index.html?unit=os-01');
  const card = page.locator('[data-question="roles-report"]');
  await card.waitFor();
  const order = () => page.locator('.question').evaluateAll(cards => cards.slice(0, 4).map(item => [...item.querySelectorAll('fieldset label')].map(label => label.textContent)));
  const answerRight = async () => {
    await card.getByLabel('Application program', {exact: true}).check();
    await card.getByRole('button', {name: 'راجع الإجابة'}).click();
    assert.match(await card.locator('.feedback').innerText(), /إجابة صحيحة/);
  };
  const before = await order();
  await answerRight();
  assert.deepEqual(await order(), before);
  await page.getByRole('button', {name: 'ابدأ المحاولة من جديد'}).click();
  assert.notDeepEqual(await order(), before);
  await answerRight();
});
