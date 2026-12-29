const assert = require('node:assert/strict');
const {test} = require('node:test');
const {createCatalog} = require('../../js/shared/content-catalog.js');
const {computeQuizVersion, extractStudyCatalog} = require('../../tools/content-catalog.cjs');
const {portal, STUDY_SCRIPTS} = require('../support/portal.cjs');

function published() {
  const {window, load} = portal();
  load(...STUDY_SCRIPTS);
  return window;
}

test('the key of an item never depends on how its id is written', () => {
  const {key} = createCatalog();
  assert.equal(key('data-structure', 'lecture', 0), '["data-structure","lecture","0"]');
  assert.equal(key('data-structure', 'lecture', '0'), key('data-structure', 'lecture', 0));
  assert.notEqual(key('data-structure', 'section', 0), key('data-structure', 'lecture', 0));
  assert.notEqual(key('course', 'lecture', 'a","b'), key('course', 'lecture', 'a'));
  for (const parts of [[null, 'lecture', 1], ['cs', null, 1], ['cs', 'lecture', null], ['cs', 'lecture']]) {
    assert.throws(() => key(...parts), TypeError);
  }
});

test('every published item of every course has an entry', () => {
  const {PortalCatalog, COURSES_DATA} = published();
  const lists = {
    lecture: 'lectures',
    section: 'sections',
    assignment: 'assignments',
    video: 'videoExplanations',
    'theory-resource': 'resources',
    'practical-resource': 'practicalResources'
  };
  for (const course of COURSES_DATA) {
    for (const [type, list] of Object.entries(lists)) {
      for (const item of course[list] || []) {
        const entry = PortalCatalog.get(PortalCatalog.key(course.id, type, item.id));
        assert.equal(entry?.title, item.title, `${course.id} ${type} ${item.id}`);
      }
    }
    assert.ok(PortalCatalog.get(PortalCatalog.key(course.id, 'explanation-site', 'site')), course.id);
  }
  assert.equal(PortalCatalog.get('["unknown","lecture","999"]'), null);
  assert.equal(PortalCatalog.get('not a key'), null);
});

test('every study page belongs to an entry, first among its actions', () => {
  const {PortalCatalog, PortalStudyModules} = published();
  for (const lesson of PortalStudyModules) {
    const entry = PortalCatalog.get(lesson.key);
    assert.equal(entry.module, lesson);
    assert.deepEqual([entry.actions[0].id, entry.actions[0].url], ['standalone-study', lesson.url]);
  }
});

test('lessons with a full quiz carry what is needed to check its answers', () => {
  const {PortalCatalog} = published();
  const {study, actions} = PortalCatalog.get('["database-systems","lecture","2"]');
  assert.equal(study.hasFullQuiz, true);
  assert.equal(study.questionIds.length, study.questionCount);
  assert.equal(study.optionCounts.length, study.questionCount);
  assert.ok(actions.some(action => action.id === 'internal-study'));
});

test('a quiz gets a new version only when its content changes', () => {
  const questions = [
    {id: 1, question: 'What is DB?\nExplain.', options: ['A\n1', 'B\n2'], correct: 0},
    {id: 2, question: 'What is SQL?', options: ['X', 'Y'], correct: 1}
  ];
  const version = computeQuizVersion(questions);
  const windows = JSON.parse(JSON.stringify(questions).replaceAll('\\n', '\\r\\n'));
  assert.match(version, /^[0-9a-f]{12}$/);
  assert.equal(computeQuizVersion(windows), version, 'line endings are not content');
  assert.notEqual(computeQuizVersion([{...questions[0], question: 'What is a DB?'}, questions[1]]), version);
  assert.notEqual(computeQuizVersion([{...questions[0], correct: 1}, questions[1]]), version);

  assert.deepEqual(extractStudyCatalog({course: {1: {totalSlides: 10, fullQuiz: questions}}}), {
    course: {
      1: {totalSlides: 10, hasFullQuiz: true, quizVersion: version, questionCount: 2, questionIds: [1, 2], optionCounts: [2, 2]}
    }
  });
});
