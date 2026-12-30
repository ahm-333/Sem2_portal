const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {readSiteData} = require('../../tools/check-data.cjs');
const {validateData} = require('../../tools/data-validation.cjs');
const {root} = require('../support/portal.cjs');

const exists = file => fs.existsSync(path.join(root, file));

test('every published course, link, lesson and quiz follows the rules', () => {
  assert.deepEqual(validateData(readSiteData(root), exists), []);
});

test('the cards of Report Writing say how many questions wait behind them', () => {
  const {power, reportLessons} = readSiteData(root);
  const {chapterQuizzes, doctorFiles} = power['report-writing'];
  const {doctor, ...lectures} = reportLessons;
  const inTest = Object.values(lectures).flatMap(({questions}) => questions).filter(({tag}) => tag !== 'بصمجة إضافية');
  const waiting = {...reportLessons, exam: {questions: inTest}};
  for (const {title, tag, url} of [...chapterQuizzes, ...doctorFiles]) {
    const lecture = new URL(url, 'https://portal.local/').searchParams.get('lecture');
    assert.equal(Number.parseInt(tag, 10), waiting[lecture].questions.length, title);
  }
  assert.equal(doctor.questions.length, 30);
});

test("each option in the doctor's file has its own Arabic explanation", () => {
  const {doctor} = readSiteData(root).reportLessons;
  for (const {id, answer, options, explanation, whyNot} of doctor.questions) {
    const letters = Array.from(options, (_, index) => 'ABCD'[index]);
    assert.deepEqual(Object.keys(whyNot ?? {}).sort(), letters.filter((_, index) => index !== answer), id);
    const reasons = [explanation, ...Object.values(whyNot)];
    assert.equal(new Set(reasons).size, options.length, id);
    for (const reason of reasons) {
      assert.match(reason, /\p{Script=Arabic}/u, id);
      assert.doesNotMatch(reason, /زي ما هي في ملف الدكتور/, id);
    }
  }
});

// What a mistake looks like, and the message that has to name it.
const MISTAKES = {
  'a course written twice': [data => data.courses.push({...data.courses[0]}), /Repeated course: computer-architecture/],
  'two lectures with one id': [data => { data.courses[0].lectures[1].id = 1; }, /Repeated id in computer-architecture\.lectures: 1/],
  'a course without a name': [data => { data.courses[2].name = ''; }, /database-systems has no name/],
  'a course without settings': [data => data.courses.push({...data.courses[0], id: 'new-course', code: 'CS999'}), /new-course has no entry in course-settings/],
  'a lecture file that does not exist': [
    data => { data.courses[0].lectures[0].pdfUrl = 'materials/arch/missing.pdf'; },
    /computer-architecture\.lectures\.pdfUrl links to a missing file: materials\/arch\/missing\.pdf/
  ],
  'a link that runs code': [data => { data.courses[0].videoExplanations[0].url = 'javascript:alert(1)'; }, /unsafe link/],
  'a link to a course tab that is not open': [
    data => { data.notifications[0].url = 'subject.html?id=report-writing&tab=lab'; },
    /opens an unknown tab: lab/
  ],
  'a link to an item that is not published': [
    data => { data.notifications[0].url = `subject.html?id=data-structure&item=${encodeURIComponent('["data-structure","lecture","99"]')}`; },
    /opens an unknown item/
  ],
  'a course without a picture': [
    data => {
      data.courses[5].id = 'new-course';
      data.settings['new-course'] = data.settings['report-writing'];
    },
    /new-course has no picture: images\/courses\/new-course\.svg/
  ],
  'a course without colours': [data => { data.settings['data-structure'].colours = {}; }, /data-structure is incomplete in course-settings/],
  'a course that shows nothing': [data => { data.settings['data-structure'].tabs = []; }, /data-structure shows something other than/],
  'a course with an unknown tab': [data => { data.settings['data-structure'].tabs.push('slides'); }, /data-structure shows something other than/],
  'a preview without its pictures': [
    data => { data.previews['materials/arch/Arch_Ch01_Book.pdf'].pictures = 9; },
    /Arch_Ch01_Book\.pdf has no picture materials\/previews\/Arch_Ch01_Book\/page-4\.webp/
  ],
  'a study guide that opens an unknown view': [data => { data.guide[0].steps[0].link.query = 'tab=quizzes&view=none'; }, /opens an unknown view: none/],
  'a report lesson that explains another answer': [
    data => { data.reportLessons[1].questions[0].answer = 3; },
    /study\/rw lecture 1, question L1-F1 explains answer B but marks D/
  ],
  'a doctor file that is missing': [
    data => { data.reportLessons.doctor.file = '../../materials/rw/missing.pdf'; },
    /study\/rw doctor file links to a missing file/
  ],
  'a report lesson without its cards': [data => { data.reportLessons[5].cards = []; }, /study\/rw lecture 5 has no cards/],
  'a link to a lesson that does not exist': [
    data => { data.power['data-structure'].interactiveHub.items[0].url = 'study/ds/lesson.html?lecture=44'; },
    /opens an unknown lecture: 44/
  ],
  'a section that is missing from the timetable': [data => { delete data.schedule.tasBySection[12]; }, /Section 12 has no timetable/],
  'a class without a room': [data => { data.schedule.tasBySection[1]['data-structure'].room = ''; }, /Section 1 has an incomplete record for data-structure/],
  'an unconfirmed class that is not listed': [
    data => { data.schedule.tasBySection[6]['computer-graphics-2'] = {ta: 'x', slot: 'الأحد • 3:30', room: 'x'}; },
    /unknown course: computer-graphics-2 \(list it in tools\/pending-schedule\.json/
  ],
  'an answer outside the options': [
    data => { data.explanations['database-systems'][2].fullQuiz[0].correct = 99; },
    /database-systems lecture 2, question 1 has no valid answer/
  ],
  'a question about a slide that does not exist': [
    data => { data.explanations['database-systems'][3].fullQuiz[0].slideNum = 999; },
    /names an unknown slide: 999/
  ],
  'a slide out of order': [data => { data.studyCourses[0].lessons[1].slides[4].num = 9; }, /study\/cg lesson 1 has slide 9 at position 5/],
  'a slide without its picture': [data => { data.studyCourses[1].lessons[1].slideBasePath = 'materials/slides/none'; }, /study\/ds lesson 1 has no picture for slide 1/],
  'a lesson that is listed without data': [data => { data.studyCourses[0].lessons[14] = undefined; }, /study\/cg lesson 14 is listed but has no data/],
  'an exam question without an answer': [data => { data.studyCourses[0].exams['final-2026'].questions[0].correct = -1; }, /quiz final-2026, question Q1\.1 has no valid answer/],
  'a written question without a model answer': [
    data => { data.studyCourses[1].exams['final-2025'].questions.find(question => !question.options).modelAnswerEn = []; },
    /has no text or model answer/
  ],
  'a summary that is listed without data': [data => { data.studyCourses[0].summaries[14] = undefined; }, /study\/cg summary 14 is listed but has no data/],
  'an exam note whose idea was renamed': [
    data => { data.studyCourses[0].summaries[1].concepts[0].term = 'A new title'; },
    /exam note for an unknown idea: 1\. Computer Graphics vs Image Processing/
  ],
  'a study page listed twice': [data => data.modules.push(data.modules[0]), /Repeated study module/]
};

for (const [mistake, [change, message]] of Object.entries(MISTAKES)) {
  test(`the check finds ${mistake}`, () => {
    const data = readSiteData(root);
    change(data);
    const errors = validateData(data, exists);
    assert.ok(errors.some(error => message.test(error)), errors.slice(0, 5).join('\n') || 'no error was reported');
  });
}
