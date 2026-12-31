const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal, STUDY_SCRIPTS} = require('../support/portal.cjs');

const DB_LECTURE_2 = '["database-systems","lecture","2"]';

function links() {
  const {window, load} = portal();
  load(...STUDY_SCRIPTS);
  return window.PortalContentLinks;
}

test('a lecture opens its own lesson, also when the two have different numbers', () => {
  const {studyPage} = links();
  assert.equal(studyPage('["data-structure","lecture","7"]'), 'study/ds/lesson.html?lecture=6');
  assert.equal(studyPage('["report-writing","lecture","6"]'), 'study/rw/lesson.html?lecture=5');
  assert.equal(studyPage('["computer-architecture","lecture","5"]'), 'study/arch/lesson.html?lecture=5');
});

test('items without a lesson, and items that only share its number, open nothing', () => {
  const {studyPage} = links();
  assert.equal(studyPage('["data-structure","lecture","0"]'), '');
  assert.equal(studyPage('["unknown","lecture","1"]'), '');
  for (const type of ['section', 'video', 'theory-resource', 'practical-resource']) {
    assert.equal(studyPage(JSON.stringify(['database-systems', type, '2'])), '', type);
  }
});

test('the database lesson opens at a slide, at the original slide or at the practice', () => {
  const {studyPage} = links();
  const places = [
    [{}, ''],
    [{slide: 5}, '&slide=5'],
    [{slide: '4', tab: 'original'}, '&slide=4&tab=original'],
    [{slide: 5, tab: 'quiz'}, '&view=practice']
  ];
  for (const [place, query] of places) assert.equal(studyPage(DB_LECTURE_2, place), `study/db/lesson.html?lecture=2${query}`);
});

test('a link can never add anything but a slide number to the address', () => {
  const {studyPage} = links();
  for (const slide of ['4&view=evil', -4, 0, 1.5, '"><script>']) {
    assert.equal(studyPage(DB_LECTURE_2, {slide}), 'study/db/lesson.html?lecture=2', String(slide));
  }
});

test('a link to one item names the item, what to open and where', () => {
  const {readItemLink} = links();
  const address = `subject.html?id=database-systems&item=${encodeURIComponent(DB_LECTURE_2)}&action=internal-study&slide=7&tab=quiz`;
  const {entry, actionId, slide, tab} = readItemLink(address);
  assert.equal(entry.key, DB_LECTURE_2);
  assert.deepEqual([actionId, slide, tab], ['internal-study', '7', 'quiz']);
});

test('a link to an item that is not published, or of another course, says so', () => {
  const {readItemLink} = links();
  assert.equal(readItemLink('subject.html?id=database-systems'), null);
  for (const key of ['["database-systems","lecture","999"]', '["data-structure","lecture","1"]', 'not json']) {
    assert.equal(readItemLink(`subject.html?id=database-systems&item=${encodeURIComponent(key)}`).entry, null, key);
  }
});
