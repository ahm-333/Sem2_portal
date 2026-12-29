const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal} = require('../support/portal.cjs');

const classesOf = window => window.StudentProfile.getWeeklySchedule().flatMap(day => day.items);

test('the classes of a day follow the clock, not the order of the courses', () => {
  const {StudentProfile} = portal().window;
  StudentProfile.set('B1', 1);
  const saturday = StudentProfile.getWeeklySchedule().find(day => day.key === 'sat');
  assert.deepEqual(Array.from(saturday.items, item => item.time), ['8:30 - 10:00', '12:00 - 1:30', 'الفترة الرابعة (1:45 - 3:15)']);
});

test('every section of every group has a complete week in order', () => {
  const {window} = portal();
  const {StudentProfile, SCHEDULE_CONFIG} = window;
  for (const {id, sections} of Object.values(SCHEDULE_CONFIG.groups)) {
    for (const section of sections) {
      StudentProfile.set(id, section);
      for (const day of StudentProfile.getWeeklySchedule()) {
        const starts = Array.from(day.items, item => StudentProfile.startMinutes(item.time));
        assert.ok(starts.every(start => start < 24 * 60), `section ${section}, ${day.name}`);
        assert.deepEqual(starts, starts.toSorted((a, b) => a - b), `section ${section}, ${day.name}`);
      }
      const classes = classesOf(window);
      assert.equal(classes.filter(item => item.type === 'lecture').length, 6, `lectures of section ${section}`);
      assert.equal(classes.filter(item => item.type === 'section').length, 5, `labs of section ${section}`);
      assert.equal(StudentProfile.getUnconfirmedScheduleEntries().length, 0, `section ${section} has unconfirmed classes`);
    }
  }
});

test('a course can have more than one class in a section', () => {
  const {window} = portal();
  window.StudentProfile.set('B1', 1);
  window.SCHEDULE_CONFIG.tasBySection[1]['computer-architecture'] = [
    {ta: 'Fixture', slot: 'الاثنين • 8:30 - 10:00', room: 'R1'},
    {ta: 'Fixture', slot: 'الأربعاء • 1:45 - 3:15', room: 'R2'}
  ];
  const rooms = classesOf(window).filter(item => item.type === 'section' && item.code === 'CS221').map(item => item.place);
  assert.deepEqual([...rooms], ['R1', 'R2']);
});

test('an unconfirmed class is shown on the timetable and reported', () => {
  const {window} = portal();
  window.StudentProfile.set('B2', 6);
  window.SCHEDULE_CONFIG.tasBySection[6]['computer-graphics-2'] = {ta: 'Fixture', slot: 'الأحد • 3:30 - 5:00', room: 'R9'};
  const [entry] = window.StudentProfile.getUnconfirmedScheduleEntries();
  assert.equal(entry.sourceKey, 'computer-graphics-2');
  assert.ok(classesOf(window).some(item => item.place === 'R9' && item.code === 'CS222'));
});

test('the corrected records of the official timetable stay as confirmed', () => {
  const {tasBySection} = portal().window.SCHEDULE_CONFIG;
  const confirmed = [
    [6, 'computer-graphics', 'م. آية عطيه', 'الأربعاء • 10:15 - 11:45', 'م15'],
    [7, 'computer-graphics', 'م. رحمه أحمد', 'الأحد • 3:30 - 5:00', 'معمل الذكاء الاصطناعي'],
    [7, 'operating-system', 'م.م. عبد الرحمن فتحي عبد الرحمن صومع', 'الخميس • 8:30 - 10:00', 'م20'],
    [8, 'operating-system', 'م.م. عبد الرحمن فتحي عبد الرحمن صومع', 'الأحد • 3:30 - 5:00', 'م15'],
    [10, 'operating-system', 'م.م. عبد الرحمن فتحي عبد الرحمن صومع', 'الأربعاء • 1:45 - 3:15', 'م18'],
    [11, 'operating-system', 'م. أحمد شكري', 'السبت • 3:30 - 5:00', 'م15']
  ];
  for (const [section, courseId, ta, slot, room] of confirmed) {
    assert.deepEqual({...tasBySection[section][courseId]}, {ta, slot, room}, `section ${section}, ${courseId}`);
  }
});
