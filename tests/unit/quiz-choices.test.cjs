const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal} = require('../support/portal.cjs');

const OPTIONS = ['Alpha', 'Beta', 'Gamma', 'Delta'];

function quizChoices() {
  const {window, load} = portal();
  const session = new Map();
  Object.assign(window, {
    location: {pathname: '/study/db/lesson.html', search: '?lecture=2&view=practice'},
    sessionStorage: {getItem: key => session.get(key) ?? null, setItem: (key, value) => session.set(key, value)}
  });
  window.document.readyState = 'loading';
  load('js/shared/quiz-choices.js');
  return {choices: window.PortalQuizChoices, session};
}

test('the shown options keep the authored answer and stay in place during the visit', () => {
  const {choices, session} = quizChoices();
  const question = {id: 1, question: 'Pick Alpha', options: OPTIONS, correct: 0, explanation: 'Because it is Alpha.'};
  const shown = choices.present(question, 'key');
  assert.deepEqual([...shown.options].sort(), [...OPTIONS].sort());
  assert.equal(shown.options[shown.correct], 'Alpha');
  assert.deepEqual(choices.present(question, 'key'), shown);
  assert.deepEqual([...session.keys()], ['sem2_quiz_choices_v1:/study/db/lesson.html?lecture=2'], 'the open view is not part of the key');
});

test('letters written before the options and inside the explanation follow the new order', () => {
  const {choices} = quizChoices();
  const question = {
    question: 'Pick one',
    options: ['A) Alpha', 'B) Beta', 'C) Gamma', 'D) Delta'],
    correct: 2,
    explanation: 'Option C is right, and choice A is a trap.'
  };
  for (let index = 0; index < 12; index++) {
    const {options, correct, explanation} = choices.present(question, `key-${index}`);
    const letterOf = text => 'ABCD'[options.indexOf(text)];
    assert.equal(options[correct], 'Gamma');
    assert.equal(explanation, `Option ${letterOf('Gamma')} is right, and choice ${letterOf('Alpha')} is a trap.`);
  }
});

test('options that depend on their place are never moved', () => {
  const {choices} = quizChoices();
  const fixed = [
    {question: 'Pick one', options: ['Alpha', 'Beta', 'Gamma', 'All of the above'], correct: 3, explanation: ''},
    {question: 'Pick one', options: ['Alpha', 'Beta', 'Both A and B', 'Delta'], correct: 2, explanation: ''},
    {question: 'Pick one', options: ['واحد', 'اتنين', 'تلاتة', 'كل ما سبق'], correct: 3, explanation: ''},
    {question: 'Pick one', options: OPTIONS, correct: 0, explanation: 'The first option is correct because it is Alpha.'}
  ];
  fixed.forEach((question, index) => {
    const shown = choices.present(question, `fixed-${index}`);
    assert.deepEqual([...shown.options], question.options);
    assert.equal(shown.correct, question.correct);
    assert.deepEqual([...choices.order(`fixed-${index}`, question.options, question.question, question.explanation)], [0, 1, 2, 3]);
  });
});

test('a new attempt draws a new order', () => {
  const {choices} = quizChoices();
  const order = () => Array.from({length: 12}, (_, index) => choices.order(`key-${index}`, OPTIONS, 'Pick one').join('')).join();
  const before = order();
  assert.equal(order(), before);
  choices.renew();
  assert.notEqual(order(), before);
});
