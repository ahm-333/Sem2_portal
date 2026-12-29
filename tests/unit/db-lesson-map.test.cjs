const assert = require('node:assert/strict');
const {test} = require('node:test');
const {DBLessonMap} = require('../../js/lesson/db-lesson-map.js');
const {getPracticeBanks} = require('../../js/lesson/lesson-source.js');

const LECTURES = {
  2: {topics: 7, slides: 30, topicQuestions: 34, quizQuestions: 20, page: 'study/db/chapter-1.html'},
  3: {topics: 6, slides: 32, topicQuestions: 20, quizQuestions: 30, page: 'study/db/chapter-2.html'}
};

test('every topic and slide of the database lectures can be reached', () => {
  for (const [lecture, expected] of Object.entries(LECTURES)) {
    const topics = DBLessonMap.getTopicBlocks(lecture);
    const slides = DBLessonMap.getAllSlides(lecture);
    assert.equal(topics.length, expected.topics);
    assert.equal(slides.length, expected.slides);
    for (const entry of [...topics, ...slides]) {
      assert.ok(entry.accessPath && entry.sourceLocator && Number.isInteger(entry.originalOrder), `${lecture}: ${entry.title}`);
    }
  }
  // Slides that no topic mentions are listed on their own.
  const titles = DBLessonMap.getStandaloneOnlySlides('3').map(slide => slide.title).join('\n');
  for (const example of [/COMPANY/i, /UML/i, /Staff|DOB/i]) assert.match(titles, example);
});

test('every question keeps the id that saved answers use', () => {
  for (const [lecture, expected] of Object.entries(LECTURES)) {
    const {standalone, fullQuiz, slideQuiz} = DBLessonMap.getQuestions(lecture);
    for (const [questions, count, prefix] of [
      [standalone, expected.topicQuestions, `${expected.page}:`],
      [fullQuiz, expected.quizQuestions, `subject.html?id=database-systems&lecture=${lecture}:`]
    ]) {
      assert.equal(questions.length, count);
      for (const {id} of questions) assert.ok(id.startsWith(prefix) && /^\d+$/.test(id.slice(prefix.length)), id);
    }
    assert.equal(slideQuiz.length, expected.slides);
    for (const {id} of slideQuiz) assert.match(id, new RegExp(`^db:lec${lecture}:s\\d+:quiz$`));
  }
});

test('a slide question without options is skipped instead of breaking the practice area', () => {
  const {slideQuestions} = getPracticeBanks('2', {
    'database-systems': {
      2: {slides: [{num: 1, title: 'S1', quiz: {question: 'Q?', options: null, correct: 0, explanation: 'E'}}], fullQuiz: []}
    }
  });
  assert.equal(slideQuestions.length, 1);
  assert.deepEqual(slideQuestions[0].options, []);
});
