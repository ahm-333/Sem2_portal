const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const QUIZZES = {
  cg: {
    chapters: ['1', '2', '3', '4', '6', '7'],
    exams: [
      'mid-2026-ai', 'mid-2025-general', 'mid-2025-ai', 'mid-2024', 'mid-2022-a', 'mid-2022-b', 'mid-2021-ai',
      'final-2026', 'final-2024', 'final-2023', 'final-2021-june', 'final-2021-march', 'final-2020'
    ]
  },
  ds: {
    chapters: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
    exams: ['mid-2026-ai', 'mid-2026-gen', 'mid-2026-ahlya', 'mid-2025', 'mid-2024', 'final-2025', 'final-2023', 'final-2022', 'expected-2026']
  }
};
const packOf = (page, folder, kind, id) => page.evaluate(([name, key]) => {
  const {questions, title} = window[name][key];
  return {title, questions: questions.map(({options, correct}) => ({options, correct}))};
}, [`${folder.toUpperCase()}_${kind === 'chapter' ? 'CHAPTER_QUIZZES' : 'PAST_EXAMS'}`, id]);
const openQuestion = page => page.locator('.cg-qz-card');
const showOnly = (page, filter) => page.locator('[data-menu="filter"]').selectOption(filter);
const isFocused = locator => locator.evaluate(element => element === document.activeElement);

for (const [folder, sets] of Object.entries(QUIZZES)) {
  for (const [kind, ids] of [['chapter', sets.chapters], ['exam', sets.exams]]) {
    scenario(`every ${folder.toUpperCase()} ${kind} quiz shows all its questions on one page, with their answers`, async ({page, open}) => {
      for (const id of ids) {
        await open(`study/${folder}/quiz.html?${kind}=${id}`);
        const pack = await packOf(page, folder, kind, id);
        assert.equal(await page.locator('.cg-qz-dash-title').innerText(), pack.title);
        assert.equal(await page.locator('.cg-qz-dot').count(), pack.questions.length, id);
        await page.locator('#cg-qz-toggle-sheet').click();
        await page.locator('#cg-qz-toggle-answers').click();
        assert.equal(await openQuestion(page).count(), pack.questions.length, id);
        const choices = pack.questions.filter(question => question.options);
        assert.equal(await page.locator('.cg-qz-opt.is-correct').count(), choices.length, id);
        assert.equal(await page.locator('.cg-qz-essay-solution').count(), pack.questions.length - choices.length, id);
        await assertSoundPage(page, id);
      }
    });
  }
}

scenario('answers are given with a click, a number or a letter, and marked at once', async ({page, open, savedValue}) => {
  await open('study/cg/quiz.html?chapter=1');
  const {questions} = await packOf(page, 'cg', 'chapter', '1');
  await page.locator(`[data-qz-opt="${questions[0].correct}"]`).click();
  assert.match(await page.locator('.cg-qz-feedback-head').innerText(), /إجابة صحيحة/);
  await page.keyboard.press('Enter');

  const wrongAt = await page.locator('[data-qz-opt]').evaluateAll((options, right) => options.findIndex(option => Number(option.dataset.qzOpt) !== right), questions[1].correct);
  await page.keyboard.press(String(wrongAt + 1));
  assert.match(await page.locator('.cg-qz-feedback-head').innerText(), /غير دقيقة/);
  assert.equal(await page.locator('.cg-qz-opt.is-wrong').count(), 1);
  assert.equal(await page.locator('.cg-qz-opt.is-correct').getAttribute('data-qz-opt'), String(questions[1].correct));
  await page.keyboard.press('ArrowLeft');

  const rightAt = await page.locator('[data-qz-opt]').evaluateAll((options, right) => options.findIndex(option => Number(option.dataset.qzOpt) === right), questions[2].correct);
  await page.keyboard.press('abcd'[rightAt]);
  assert.deepEqual(Object.keys(await savedValue('sem2_cg_chapter_quiz_v2_1')), ['0', '1', '2']);
  assert.match(await page.locator('.cg-qz-side-stats').innerText(), /3\/31[\s\S]*2 \(67%\)/);

  await page.reload();
  assert.equal(await page.locator('.cg-qz-dot.is-wrong').count(), 1, 'answers stay after closing the page');
  await showOnly(page, 'wrong');
  assert.equal(await page.locator('.cg-qz-dot').count(), 1);
});

scenario('copying a question never answers it', async ({page, open, savedValue}) => {
  await open('study/ds/quiz.html?chapter=3');
  while (!await page.locator('[data-qz-opt]').count()) await page.keyboard.press('ArrowLeft');
  for (const keys of ['Control+c', 'Control+a', 'Meta+c', 'Alt+1']) await page.keyboard.press(keys);
  assert.equal(await savedValue('sem2_ds_chapter_quiz_v1_3'), null);
  assert.equal(await page.locator('.cg-qz-feedback').count(), 0);
});

scenario('finishing a chapter quiz gives the result and completes the lecture', async ({page, open}) => {
  await open('study/cg/quiz.html?chapter=4');
  const {questions} = await packOf(page, 'cg', 'chapter', '4');
  for (const {options, correct} of questions) {
    if (options) {
      await page.locator(`[data-qz-opt="${correct}"]`).click();
    } else {
      await page.locator('[data-qz-reveal]').click();
      await page.locator('[data-essay-grade="correct"]').click();
    }
    await page.keyboard.press('ArrowLeft');
  }
  assert.match(await page.locator('.cg-qz-result-card').innerText(), new RegExp(`${questions.length} من ${questions.length} \\(100%\\)`));

  await open('subject.html?id=computer-graphics');
  assert.equal(await page.locator('.kn-entry.complete').count(), 1);
  assert.match(await page.locator('.kn-done-text').innerText(), /^1 من \d+ مكتمل$/);
});

scenario('starting again clears the answers and moves the options', async ({page, open, savedValue}) => {
  await open('study/cg/quiz.html?exam=final-2026');
  await page.locator('#cg-qz-toggle-sheet').click();
  const orders = () => page.locator('.cg-qz-opts').evaluateAll(lists => lists.map(list => [...list.children].map(option => option.dataset.qzOpt).join('')).join());
  const before = await orders();
  await page.locator('[data-qz-opt]').first().click();
  assert.equal(await orders(), before, 'answering must not move anything');
  await page.locator('.cg-qz-reset-mini').click();
  assert.deepEqual(await savedValue('sem2_cg_past_exam_v1_final-2026'), {});
  assert.equal(await page.locator('.cg-qz-feedback').count(), 0);
  assert.notEqual(await orders(), before);
});

scenario('a written question keeps the draft, shows the model answer and lets the student mark it', async ({page, open, savedValue}) => {
  await open('study/ds/quiz.html?exam=final-2025');
  await showOnly(page, 'essay');
  await page.locator('textarea').fill('my own solution');
  await page.locator('textarea').press('1');
  await page.locator('[data-qz-reveal]').click();
  assert.equal(await page.locator('textarea').inputValue(), 'my own solution1');
  assert.ok((await page.locator('.cg-qz-essay-solution').innerText()).length > 80);
  await page.locator('[data-essay-grade="wrong"]').click();
  assert.deepEqual(Object.values(await savedValue('sem2_ds_past_exam_v1_final-2025')), ['wrong']);
  await showOnly(page, 'wrong');
  assert.equal(await page.locator('.cg-qz-dot').count(), 1);
});

scenario('the student moves between quizzes without leaving the page', async ({page, open}) => {
  await open('study/ds/quiz.html?chapter=2');
  const packs = page.locator('[data-menu="pack"]');
  await packs.focus();
  await packs.selectOption('6');
  assert.equal(new URL(page.url()).searchParams.get('chapter'), '6');
  assert.match(await page.title(), /هياكل البيانات — Kernal$/);
  assert.equal(await packs.inputValue(), '6');
  assert.equal(await isFocused(packs), true, 'the menu keeps the keyboard');
  const {title} = await packOf(page, 'ds', 'chapter', '6');
  assert.equal(await page.locator('.cg-qz-dash-title').textContent(), title);
});

scenario('on a phone the numbers of the questions open above the question, and Escape closes them', async ({page, open}) => {
  await open('study/cg/quiz.html?exam=final-2026');
  const map = page.locator('#paper-question-map');
  const toggle = page.locator('[data-qz-map]');
  assert.equal(await map.isVisible(), false);
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await page.locator('[data-qz-position="7"]').click();
  assert.equal(await map.isVisible(), false, 'choosing a question returns to it');
  assert.equal(await page.locator('.cg-qz-card').getAttribute('id'), 'cg-q-8');

  await toggle.click();
  await showOnly(page, 'excluded');
  assert.equal(await map.isVisible(), true, 'filtering keeps the numbers open');
  await page.keyboard.press('Escape');
  assert.equal(await map.isVisible(), false);
  assert.equal(await isFocused(toggle), true);

  const details = page.locator('[data-qz-details]');
  await details.click();
  assert.equal(await page.locator('#paper-details').isVisible(), true);
  await assertSoundPage(page);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#paper-details').isVisible(), false);
  assert.equal(await isFocused(details), true);
}, {phone: true});

scenario('a quiz prints with all its answers, or empty for practice', async ({page, open}) => {
  await page.addInitScript(() => {
    window.print = () => {
      window.printed = {
        questions: document.querySelectorAll('.cg-qz-card').length,
        solved: document.querySelectorAll('.cg-qz-feedback,.cg-qz-essay-solution').length
      };
      window.dispatchEvent(new Event('afterprint'));
    };
  });
  await open('study/ds/quiz.html?exam=final-2025');
  for (const [option, isSolved] of [['answers', true], ['blank', false]]) {
    await page.evaluate(() => { window.printed = null; });
    await page.locator('.cg-print-btn').click();
    await page.locator(`[data-print="${option}"]`).click();
    await page.waitForFunction(() => window.printed);
    const {questions, solved} = await page.evaluate(() => window.printed);
    assert.equal(questions, 26);
    assert.equal(solved, isSolved ? 26 : 0);
  }
  assert.equal(await openQuestion(page).count(), 1, 'the screen returns to one question');
});

for (const theme of ['dark', 'light', 'reading']) {
  scenario(`quizzes and exams fit a phone in the ${theme} mode`, async ({page, open}) => {
    for (const address of ['study/cg/quiz.html?chapter=1', 'study/cg/quiz.html?exam=final-2026', 'study/ds/quiz.html?exam=final-2025', 'study/ds/quiz.html?chapter=6']) {
      await open(address);
      await assertSoundPage(page, address);
      await page.locator('#cg-qz-toggle-answers').click();
      await assertSoundPage(page, address);
    }
  }, {theme, phone: true});
}
