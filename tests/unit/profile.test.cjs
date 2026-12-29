const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal} = require('../support/portal.cjs');

const KEY = 'sem2_student_profile';
const plain = value => JSON.parse(JSON.stringify(value));
const savedAs = value => portal({saved: {[KEY]: value}}).window.StudentProfile.get();

test('an unreadable saved choice becomes B1, section 1', () => {
  for (const value of ['null', '{}', '[]', '12', '"B1"', '{"group":"<b>bad</b>","section":1}', 'not json']) {
    assert.deepEqual(plain(savedAs(value)), {group: 'B1', section: 1}, value);
  }
});

test('a section of another group becomes the first section of the chosen group', () => {
  assert.deepEqual(plain(savedAs('{"group":"B2","section":12}')), {group: 'B2', section: 5});
});

test('all twelve sections are saved and announced to the page', () => {
  const {window, events, saved} = portal();
  for (const {id, sections} of Object.values(window.SCHEDULE_CONFIG.groups)) {
    for (const section of sections) {
      window.StudentProfile.set(id, String(section));
      assert.deepEqual(plain(window.StudentProfile.get()), {group: id, section});
      assert.deepEqual(plain(events.at(-1).detail), {group: id, section});
      assert.deepEqual(JSON.parse(saved.get(KEY)), {group: id, section});
    }
  }
  assert.equal(events.length, 12);
});

test('an unknown group or section is never saved', () => {
  const {window, saved} = portal();
  window.StudentProfile.set('B99', Infinity);
  assert.deepEqual(JSON.parse(saved.get(KEY)), {group: 'B1', section: 1});
});

test('the page is told whether the choice was saved', () => {
  assert.equal(portal().window.StudentProfile.set('B2', 6), true);
  assert.equal(portal({denyWrite: true}).window.StudentProfile.set('B2', 6), false);
});

test('the staff of a course are those of the student\'s own group and section', () => {
  const {window} = portal({saved: {[KEY]: '{"group":"B3","section":10}'}});
  const {doctorsByGroup, tasBySection} = window.SCHEDULE_CONFIG;
  const staff = window.StudentProfile.getCourseStaff('data-structure');
  assert.deepEqual([staff.group, staff.section], ['B3', 10]);
  assert.equal(staff.doctor, doctorsByGroup['data-structure'].B3.doctor);
  assert.equal(staff.assistant, [tasBySection[10]['data-structure']].flat()[0].ta);
  assert.equal(window.StudentProfile.getCourseStaff('report-writing').assistant, '', 'Report Writing has no sections');
});

test('the choice still changes for this visit when the browser refuses to save', () => {
  const blocked = portal({denyRead: true, denyWrite: true}).window.StudentProfile;
  blocked.set('B3', 10);
  assert.equal(blocked.get().section, 10);

  const readOnly = portal({denyWrite: true, saved: {[KEY]: '{"group":"B1","section":1}'}}).window.StudentProfile;
  readOnly.set('B2', 6);
  assert.equal(readOnly.get().section, 6, 'the older saved choice must not come back');
});
