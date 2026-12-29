const assert = require('node:assert/strict');
const {test} = require('node:test');
const {readSiteData} = require('../../tools/check-data.cjs');
const {portal, root} = require('../support/portal.cjs');

function engine({seed = null} = {}) {
  const {window, load} = portal();
  const seeds = new Map();
  window.sessionStorage = {getItem: key => seeds.get(key) ?? seed, setItem: (key, value) => seeds.set(key, value)};
  load('js/shared/ui.js', 'study/engine/rich-text.js', 'study/engine/quiz-options.js');
  return window.KernalStudy;
}

test('English terms and formulas inside Arabic text are marked, and the text itself is safe', () => {
  const {createFormatter, lessonStyle} = engine().text;
  const format = createFormatter(lessonStyle);
  const chip = text => `<span class="cg-en-chip" lang="en">${text}</span>`;
  const formula = text => `<span class="cg-math-pill" lang="en">${text}</span>`;
  assert.equal(format('نقطة على Frame Buffer.'), `نقطة على ${chip('Frame Buffer')}.`);
  assert.equal(format('احسب P(x, y) الأول'), `احسب ${formula('P(x, y)')} الأول`);
  assert.equal(format('الكود `head->next` و `NULL`'), `الكود ${formula('head-&gt;next')} و ${chip('NULL')}`);
  assert.equal(format('دي **مهمة** (1)'), 'دي <strong>مهمة</strong> (1)');
  assert.equal(format('<img onerror=1>'), `&lt;${formula('img onerror=1')}&gt;`);
  assert.equal(format(null), '');
});

test('a value can be one string with line breaks or a list of lines', () => {
  const {toLines} = engine().text;
  assert.deepEqual([...toLines('سطر\n\n  سطر تاني ')], ['سطر', 'سطر تاني']);
  assert.deepEqual([...toLines(['سطر', '', 'سطر تاني'])], ['سطر', 'سطر تاني']);
  assert.deepEqual([...toLines(undefined)], []);
});

const allPacks = readSiteData(root).studyCourses.flatMap(({folder, chapterQuizzes, exams}) =>
  Object.values({...chapterQuizzes, ...exams}).map(pack => ({name: `${folder} ${pack.id}`, questions: pack.questions})));

test('every quiz shows each option once, and keeps "all of the above" last', () => {
  const {createOptionOrder, kindOf} = engine().quizOptions;
  const isLast = option => /^(?:all|none) of the (?:above|these|mentioned)|كل ما سبق|جميع ما سبق|لا شيء مما سبق/i.test(option.trim());
  for (const {name, questions} of allPacks) {
    const order = createOptionOrder(name, questions);
    questions.forEach((question, index) => {
      const shown = order.of(index);
      const authored = Array.from(question.options || [], (_, position) => position);
      assert.deepEqual([...shown].sort((a, b) => a - b), authored, `${name}, question ${index + 1}`);
      if (kindOf(question) !== 'mcq') assert.deepEqual([...shown], authored, `${name}, question ${index + 1}`);
      const lastOption = authored.findLast(position => isLast(question.options[position]));
      if (lastOption !== undefined) assert.equal(shown.at(-1), lastOption, `${name}, question ${index + 1}`);
    });
  }
});

test('options that name each other\'s letters are never moved', () => {
  const {createOptionOrder} = engine().quizOptions;
  const question = {options: ['Points', 'Lines', 'Both a and b', 'Neither'], correct: 2};
  for (let attempt = 0; attempt < 20; attempt++) {
    assert.deepEqual([...createOptionOrder(`quiz-${attempt}`, [question]).of(0)], [0, 1, 2, 3]);
  }
});

test('the order stays put while the student answers, and changes when the quiz starts again', () => {
  const {createOptionOrder} = engine().quizOptions;
  const {questions} = allPacks.find(pack => pack.name === 'cg final-2026');
  const shown = order => JSON.stringify(questions.map((_, index) => order.of(index)));
  const first = createOptionOrder('final', questions);
  const opened = shown(first);
  assert.equal(shown(createOptionOrder('final', questions)), opened, 'after reloading the page');
  first.reshuffle();
  assert.notEqual(shown(first), opened);
  assert.equal(shown(createOptionOrder('final', questions)), shown(first), 'the new order is remembered too');
});

test('the right answer moves between all the letters, and almost never repeats one', () => {
  const question = {options: ['Alpha', 'Beta', 'Gamma', 'Delta'], correct: 1};
  const letters = [1, 2, 3, 4, 5].flatMap(seed => {
    const order = engine({seed}).quizOptions.createOptionOrder('letters', Array(40).fill(question));
    return Array.from({length: 40}, (_, index) => order.of(index).indexOf(question.correct));
  });
  for (const letter of [0, 1, 2, 3]) {
    const share = letters.filter(value => value === letter).length / letters.length;
    assert.ok(share > 0.15 && share < 0.35, `letter ${letter} is right in ${Math.round(share * 100)}% of the questions`);
  }
  const repeated = letters.filter((letter, index) => index % 40 > 0 && letter === letters[index - 1]).length;
  assert.ok(repeated / letters.length < 0.05, `${repeated} of ${letters.length} answers repeat the letter before them`);
});
