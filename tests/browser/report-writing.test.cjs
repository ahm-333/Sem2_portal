const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const LECTURES = ['1', '2', '3', '4', '5', '6'];
const lesson = (lecture, tab) => `study/rw/lesson.html?lecture=${lecture}${tab ? `&tab=${tab}` : ''}`;
const dataOf = (page, lecture) => page.evaluate(id => window.RW_LESSONS[id], lecture);
const isFocused = locator => locator.evaluate(element => element === document.activeElement);
const question = (page, id) => page.locator(`[data-card="${id}"]`);

scenario('every lecture shows all its parts, rules, cards and questions', async ({page, open}) => {
  for (const lecture of LECTURES) {
    await open(lesson(lecture));
    const {title, parts, trueFalse, facts, rules, words, cards, questions} = await dataOf(page, lecture);
    assert.equal(await page.locator('h1').innerText(), title);
    assert.deepEqual(await page.locator('.rw-part h2').allInnerTexts(), parts.map(part => part.title), lecture);
    assert.equal(await page.locator('.rw-statements > li').count(), trueFalse.length, lecture);
    assert.equal(await page.locator('.rw-table tbody tr').count(), facts.length, lecture);
    await assertSoundPage(page, `lecture ${lecture}`);

    await page.locator('#rw-tabs [data-tab="rules"]').click();
    assert.equal(await page.locator('.rw-rule').count(), rules.length, lecture);
    assert.equal(await page.locator('.rw-words dt').count(), words.length, lecture);
    await page.locator('#rw-tabs [data-tab="cards"]').click();
    assert.match(await page.locator('.rw-deck-head').innerText(), new RegExp(`${cards.length}`), lecture);
    await page.locator('#rw-tabs [data-tab="questions"]').click();
    assert.equal(await page.locator('.rw-question').count(), questions.length, lecture);
    await assertSoundPage(page, `questions of lecture ${lecture}`);
  }
});

scenario('an answer is marked at once with its reason, and is still there after closing the page', async ({page, open, savedValue}) => {
  await open(lesson('5', 'questions'));
  const {questions: [first, second]} = await dataOf(page, '5');
  const wrong = (second.answer + 1) % second.options.length;
  await question(page, first.id).locator(`[data-option="${first.answer}"]`).click();
  await question(page, second.id).locator(`[data-option="${wrong}"]`).press('Enter');

  assert.match(await question(page, first.id).locator('.rw-explanation').innerText(), /^إجابة صحيحة/);
  assert.match(await question(page, second.id).locator('.rw-explanation').innerText(), /^إجابة غلط/);
  assert.equal(await question(page, second.id).locator('.rw-option.is-right').getAttribute('data-option'), String(second.answer));
  assert.equal(await question(page, second.id).locator('.rw-option.is-wrong').getAttribute('data-option'), String(wrong));
  assert.equal(await isFocused(question(page, second.id)), true, 'the keyboard stays at the answered question');
  assert.match(await page.locator('#rw-score').innerText(), /^1 \/ 40/);
  assert.deepEqual((await savedValue('sem2_rw_lesson_v1_5')).questions, {[first.id]: first.answer, [second.id]: wrong});

  await page.reload();
  assert.match(await page.locator('#rw-score').innerText(), /^1 \/ 40/);
  await page.locator('[data-filter="open"]').click();
  assert.equal(await question(page, first.id).count(), 0);
  await page.locator('[data-reset]').click();
  assert.match(await page.locator('#rw-score').innerText(), /^0 \/ 40/);
});

scenario('the statements and the examples of the rules are marked too', async ({page, open, savedValue}) => {
  await open(lesson('1'));
  const {trueFalse: [statement], rules: [rule]} = await dataOf(page, '1');
  const row = page.locator('[data-statement="0"]');
  await row.locator(`[data-value="${!statement.isTrue}"]`).click();
  assert.equal(await row.locator('.rw-explanation').innerText(), statement.why);
  assert.equal(await row.locator('.is-right').getAttribute('data-value'), String(statement.isTrue));

  await page.locator('#rw-tabs [data-tab="rules"]').click();
  await question(page, rule.id).locator(`[data-option="${rule.answer}"]`).click();
  assert.match(await question(page, rule.id).locator('.rw-explanation').innerText(), /^إجابة صحيحة/);
  assert.deepEqual(await savedValue('sem2_rw_lesson_v1_1'), {
    trueFalse: {0: !statement.isTrue}, rules: {[rule.id]: rule.answer}, questions: {}
  });
});

scenario('the student searches the explanation, and tests memory by hiding what matters', async ({page, open}) => {
  await open(lesson('2'));
  const parts = page.locator('.rw-part:visible');
  const total = await parts.count();
  await page.locator('#rw-search').fill('title');
  const found = await parts.count();
  assert.ok(found > 0 && found < total);
  await page.locator('#rw-search').fill('zzzz');
  assert.equal(await parts.count(), 0);
  assert.equal(await page.locator('#rw-no-part').isVisible(), true);
  await page.locator('#rw-search').fill('');
  assert.equal(await parts.count(), total);

  const mark = page.locator('.rw-part mark').first();
  const isReadable = () => mark.evaluate(element => getComputedStyle(element).filter === 'none');
  await page.locator('#rw-hide-marks').click();
  assert.equal(await page.locator('#rw-hide-marks').getAttribute('aria-pressed'), 'true');
  assert.equal(await isReadable(), false);
  await mark.click();
  assert.equal(await isReadable(), true);
});

scenario('the flash cards turn and move with the keyboard and the buttons', async ({page, open}) => {
  await open(lesson('3', 'cards'));
  const {cards} = await dataOf(page, '3');
  const face = () => page.locator('.rw-flashcard > span').innerText();
  assert.equal(await face(), cards[0].front);
  await page.keyboard.press('Space');
  assert.equal(await face(), cards[0].back);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await face(), cards[1].front, 'the next card starts on its front');
  await page.keyboard.press('ArrowRight');
  assert.equal(await face(), cards[0].front);
  await page.locator('[data-deck="next"]').click();
  assert.equal(await face(), cards[1].front);
  await page.locator('[data-deck="shuffle"]').click();
  assert.ok(cards.some(card => card.front === cards[0].front));
  assert.match(await page.locator('.rw-deck-head bdi').innerText(), /^1$/);
});

scenario('answering every question of a lecture completes it in its course', async ({page, open}) => {
  await open(lesson('6', 'questions'));
  for (const {id, answer} of (await dataOf(page, '6')).questions) await question(page, id).locator(`[data-option="${answer}"]`).click();
  assert.match(await page.locator('#rw-score').innerText(), /^40 \/ 40/);
  await open('subject.html?id=report-writing');
  assert.deepEqual(await page.locator('.kn-entry.complete').evaluateAll(list => list.map(card => card.dataset.contentKey)), ['["report-writing","lecture","7"]']);
});

scenario('the test over all lectures filters by lecture, and draws a random one', async ({page, open, savedValue}) => {
  await open(lesson('exam'));
  const questions = page.locator('.rw-question');
  const total = await questions.count();
  assert.ok(total >= 90);
  let ofLectures = 0;
  for (const lecture of LECTURES) {
    await page.locator(`[data-filter="${lecture}"]`).click();
    ofLectures += await questions.count();
  }
  assert.equal(ofLectures, total, 'every question belongs to one lecture');

  await page.locator('[data-filter="all"]').click();
  const ids = await questions.evaluateAll(list => list.map(card => card.dataset.card));
  assert.equal(new Set(ids).size, total);
  await questions.first().locator('[data-option="0"]').click();
  await page.locator('[data-random]').click();
  assert.equal(await questions.count(), 30);
  assert.equal(await page.locator('.rw-explanation').count(), 0, 'a random test starts without answers');
  await questions.nth(4).locator('[data-option="1"]').click();
  assert.equal(await page.locator('.rw-explanation').count(), 1);
  assert.ok(Object.keys((await savedValue('sem2_rw_exam_v1')).questions).length >= 1);
});

scenario("the doctor's file has a place of its own above the quizzes, with its questions and the file itself", async ({page, open, savedValue}) => {
  await open('subject.html?id=report-writing&tab=quizzes');
  const card = page.locator('.kn-apart .kn-entry');
  const quizzes = page.locator('#resources .kn-entry');
  assert.equal(await card.locator('.source-name').innerText(), 'ملف الدكتور الأخير');
  assert.equal(await quizzes.count(), 7);
  assert.ok((await card.boundingBox()).y < (await quizzes.first().boundingBox()).y);
  assert.match(await card.locator('.kn-primary').getAttribute('href'), /study\/rw\/lesson\.html\?lecture=doctor$/);

  for (const arrangement of ['list', 'grid']) {
    await page.locator(`[data-arrange="${arrangement}"]`).click();
    await card.locator('[data-reveal]').click();
    const download = page.locator('.kn-apart a[download]');
    assert.equal(await download.isVisible(), true, arrangement);
    const file = await page.request.get(await download.getAttribute('href'));
    assert.equal((await file.body()).subarray(0, 5).toString(), '%PDF-');
    await quizzes.nth(1).locator('[data-reveal]').click();
    assert.equal(await page.locator('#materials .expanded').count(), 1, 'one card is open at a time');
    await quizzes.nth(1).locator('[data-reveal]').click();
  }
  await page.locator('#library-query').fill('الدكتور');
  assert.equal(await card.isVisible(), true);
  assert.equal(await page.locator('#resources').isVisible(), false);
  await page.locator('#library-query').fill('الشامل');
  assert.equal(await page.locator('.kn-apart').isVisible(), false);

  await open(lesson('doctor'));
  const {questions} = await dataOf(page, 'doctor');
  assert.equal(await page.locator('.rw-question').count(), questions.length);
  assert.match(await page.locator('.cg-back-btn').getAttribute('href'), /tab=quizzes$/);
  assert.match(await page.locator('.rw-filters a').getAttribute('href'), /materials\/rw\/RW_AI_30_Solved_MCQs\.pdf$/);
  for (const {id, answer} of questions) await question(page, id).locator(`[data-option="${answer}"]`).click();
  assert.match(await page.locator('#rw-score').innerText(), new RegExp(`^${questions.length} / ${questions.length}`));
  assert.equal(Object.keys((await savedValue('sem2_rw_doctor_v1')).questions).length, questions.length);
  await page.locator('[data-filter="open"]').click();
  assert.equal(await page.locator('.rw-question').count(), 0);
});

scenario("the doctor's quiz explains the chosen option and the answer, then lets the student compare the rest", async ({page, open}) => {
  await open(lesson('doctor'));
  const chart = question(page, 'DR1-6');
  const research = question(page, 'DR1-30');
  const feedback = chart.getByRole('status');
  const otherReasons = chart.locator('details li');
  assert.equal(await page.locator('.rw-explanation, .rw-question details').count(), 0);

  await chart.scrollIntoViewIfNeeded();
  await chart.locator('[data-option="0"]').press('Enter');
  assert.equal(await isFocused(chart), true);
  assert.match(await feedback.innerText(), /إجابة غلط.*\(A\).*توزيع/);
  assert.match(await feedback.innerText(), /الصح \(C\).*مخطط الانسياب/);
  const bounds = await feedback.boundingBox();
  assert.ok(bounds.y + bounds.height <= page.viewportSize().height, 'both reasons are in view after answering');
  assert.equal(await otherReasons.first().isVisible(), false);
  await chart.locator('summary').press('Enter');
  const reasons = await otherReasons.allInnerTexts();
  assert.equal(reasons.length, 2);
  assert.match(reasons[0], /\(B\).*نسب/);
  assert.match(reasons[1], /\(D\).*متغيرين/);
  await assertSoundPage(page, 'comparing all four chart types');

  await research.locator('[data-option="3"]').click();
  assert.match(await research.getByRole('status').innerText(), /إجابة صحيحة \(D\).*بحث أولي/);
  await research.locator('summary').click();
  assert.equal(await research.locator('details li:visible').count(), 3);
  await page.reload();
  assert.match(await feedback.innerText(), /\(A\).*توزيع/);
  assert.match(await page.locator('#rw-score').innerText(), /^1 \/ 30/);
  await page.locator('[data-reset]').click();
  assert.equal(await page.locator('.rw-explanation, .rw-question details').count(), 0);
}, {phone: true});

scenario('the menu changes the lecture, and an unknown one opens the first', async ({page, open}) => {
  await open(lesson('1', 'cards'));
  await page.locator('[data-menu="lecture"]').selectOption('4');
  await page.waitForURL('**/study/rw/lesson.html?lecture=4');
  await page.locator('[data-menu="lecture"]').selectOption('exam');
  await page.waitForURL('**/study/rw/lesson.html?lecture=exam');
  await page.locator('[data-menu="lecture"]').selectOption('doctor');
  await page.waitForURL('**/study/rw/lesson.html?lecture=doctor');
  await open(lesson('99'));
  assert.equal(await page.locator('[data-menu="lecture"]').inputValue(), '1');
});

scenario('an explanation prints with everything that is hidden on the screen', async ({page, open}) => {
  await open(lesson('5'));
  await page.locator('#rw-hide-marks').click();
  await page.emulateMedia({media: 'print'});
  for (const selector of ['.cg-topbar', '.rw-tools', '.rw-next']) assert.equal(await page.locator(selector).first().isVisible(), false, selector);
  assert.equal(await page.locator('.rw-part:visible').count(), (await dataOf(page, '5')).parts.length);
});

for (const theme of ['light', 'dark', 'reading']) {
  scenario(`Report Writing fits a phone in the ${theme} mode`, async ({page, open}) => {
    for (const address of [lesson('4'), lesson('5', 'rules'), lesson('6', 'cards'), lesson('2', 'questions'), lesson('exam'), lesson('doctor')]) {
      await open(address);
      await assertSoundPage(page, address);
    }
  }, {theme, phone: true});
}
