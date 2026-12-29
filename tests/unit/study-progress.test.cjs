const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal, STUDY_SCRIPTS} = require('../support/portal.cjs');

const WITH_QUIZ = '["database-systems","lecture","2"]';
const WITHOUT_QUIZ = '["database-systems","lecture","4"]';
const NOW = '2026-12-28T10:00:00.000Z';

function setup() {
  const {window, load} = portal();
  load(...STUDY_SCRIPTS);
  return {
    window,
    progress: window.PortalStudyProgress,
    state: window.PortalStudyState,
    study: window.PortalCatalog.get(WITH_QUIZ).study
  };
}

test('a lecture goes from not started to in progress to completed, and back', () => {
  const {progress, state} = setup();
  assert.equal(progress.getStatus(WITHOUT_QUIZ), 'not-started');
  state.updateItem(WITHOUT_QUIZ, {startedAt: NOW});
  assert.equal(progress.getStatus(WITHOUT_QUIZ), 'in-progress');
  assert.equal(progress.setManualComplete(WITHOUT_QUIZ, true).saved, true);
  assert.equal(progress.getStatus(WITHOUT_QUIZ), 'completed');
  progress.setManualComplete(WITHOUT_QUIZ, false);
  assert.equal(progress.getStatus(WITHOUT_QUIZ), 'in-progress');
});

test('finishing the full quiz completes the lecture, and clearing the mark wins over it', () => {
  const {progress, state, study} = setup();
  const result = {version: study.quizVersion, score: 0, total: study.questionCount, completedAt: NOW};
  state.updateItem(WITH_QUIZ, {quiz: {version: study.quizVersion, answers: {}, completedVersions: [study.quizVersion], lastCompleted: result}});
  assert.equal(progress.getStatus(WITH_QUIZ), 'completed');
  progress.setManualComplete(WITH_QUIZ, false);
  assert.equal(progress.getStatus(WITH_QUIZ), 'in-progress');
  progress.setManualComplete(WITH_QUIZ, true);
  assert.equal(progress.getStatus(WITH_QUIZ), 'completed');
});

test('a result of an older version of the quiz does not complete the lecture', () => {
  const {progress, state, study} = setup();
  const older = {version: 'older', score: 20, total: 20, completedAt: NOW};
  state.updateItem(WITH_QUIZ, {quiz: {version: study.quizVersion, answers: {}, completedVersions: ['older'], lastCompleted: older}});
  assert.equal(progress.getStatus(WITH_QUIZ), 'in-progress');
});

test('saved answers complete the quiz only when every question has a real choice', () => {
  const {progress, state, study} = setup();
  const {quizVersion, questionIds, optionCounts} = study;
  const [first] = questionIds;
  const all = Object.fromEntries(questionIds.map((id, index) => [id, optionCounts[index] - 1]));
  const missing = Object.fromEntries(Object.entries(all).filter(([id]) => id !== String(first)));
  const cases = [
    ['choices outside the options', Object.fromEntries(questionIds.map(id => [id, 999])), quizVersion, false],
    ['one choice outside the options', {...all, [first]: optionCounts[0]}, quizVersion, false],
    ['unknown questions instead of a missing one', {...missing, alien: 0, other: 0}, quizVersion, false],
    ['answers of an older version', all, 'older', false],
    ['every question', all, quizVersion, true],
    ['every question and an unknown one', {...all, alien: 999}, quizVersion, true]
  ];
  for (const [label, answers, version, isComplete] of cases) {
    state.updateItem(WITH_QUIZ, {quiz: {version, answers}});
    assert.equal(progress.getStatus(WITH_QUIZ), isComplete ? 'completed' : 'in-progress', label);
    assert.equal(progress.summarize([WITH_QUIZ, WITHOUT_QUIZ]).completed, isComplete ? 1 : 0, label);
  }
});

test('the lectures of every course can reach 100%, each one counted once', () => {
  const {window, progress} = setup();
  for (const {id, lectures} of window.COURSES_DATA) {
    const keys = lectures.map(lecture => window.PortalCatalog.key(id, 'lecture', lecture.id));
    assert.deepEqual({...progress.summarize([...keys, ...keys])}, {total: keys.length, completed: 0, started: 0, percent: 0}, id);
    keys.forEach((key, index) => {
      progress.setManualComplete(key, true);
      assert.equal(progress.summarize(keys).completed, index + 1, key);
    });
    assert.equal(progress.summarize(keys).percent, 100, id);
    progress.setManualComplete(keys[0], false);
    assert.deepEqual({...progress.summarize(keys)}, {
      total: keys.length, completed: keys.length - 1, started: 1, percent: Math.round(((keys.length - 1) / keys.length) * 100)
    }, id);
  }
  assert.deepEqual({...progress.summarize([])}, {total: 0, completed: 0, started: 0, percent: 0});
});

test('a lecture with a full quiz is marked by its quiz, and an older mark can still be taken back', () => {
  const {progress, state} = setup();
  assert.equal(progress.canMark(WITHOUT_QUIZ), true);
  assert.equal(progress.canMark(WITH_QUIZ), false);
  state.updateItem(WITH_QUIZ, {manualComplete: true});
  assert.equal(progress.canMark(WITH_QUIZ), true);
});
