/* Collects the practice exam's question bank from the questions already published in the site.
 *
 * Nothing is written by hand here: the text, options, answer and explanation are copied from the chapter
 * quizzes, the lesson quizzes and the explanation pages. The result is js/data/generated/question-bank.js,
 * which the site loads only when a student opens the practice exam.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {parse} = require('espree');

const OUTPUT = 'js/data/generated/question-bank.js';

// Question lists written inside the older explanation pages: [course, page, lecture, label].
const PAGE_QUIZZES = [
  ['data-structure', 'study/ds/lecture-1.html', '1', 'المحاضرة 1: Arrays & Templates'],
  ['data-structure', 'study/ds/lecture-3.html', '3', 'المحاضرة 3: Recursion'],
  ['computer-architecture', 'study/arch/chapter-7.html', '5', 'المحاضرة 5: Input / Output & DMA'],
  ['database-systems', 'study/db/chapter-1.html', '2', 'المحاضرة 2: Databases and Database Users'],
  ['database-systems', 'study/db/chapter-2.html', '3', 'المحاضرة 3: Database Concepts & Architecture']
];

// The chapter quizzes of the slide lessons: [course, page, data files, registry].
const CHAPTER_QUIZZES = [
  ['computer-architecture', 'study/arch/quiz.html', ['study/arch/data/lec-1.js', 'study/arch/data/quizzes.js', 'study/arch/data/lec-2.js', 'study/arch/data/assigned-chapters.js', 'study/arch/data/lec-8.js', 'study/arch/data/question-supplement.js', 'study/arch/data/scoped-practice.js'], 'ARCH_CHAPTER_QUIZZES'],
  ['computer-graphics', 'study/cg/quiz.html', ['study/cg/data/quizzes.js'], 'CG_CHAPTER_QUIZZES'],
  ['data-structure', 'study/ds/quiz.html', ['study/ds/question-bank-data.js', 'study/ds/quiz-data-adapter.js', 'study/ds/quiz-data-extra.js'], 'DS_CHAPTER_QUIZZES']
];

const readText = (root, file) => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');

function runScripts(root, files) {
  const scope = vm.createContext({console});
  scope.window = scope;
  scope.globalThis = scope;
  for (const file of files) vm.runInContext(readText(root, file), scope, {filename: file});
  return scope;
}

// Evaluates only the named arrays of a page's inline scripts, without running the page itself.
function extractArrays(html, names) {
  const found = [];
  for (const [, attributes, source] of html.replace(/\r\n/g, '\n').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=|application\/json|module/.test(attributes)) continue;
    (function visit(node) {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'VariableDeclarator' && names.includes(node.id?.name) && node.init?.type === 'ArrayExpression') {
        found.push(...vm.runInNewContext(source.slice(...node.init.range), {}, {timeout: 1000}));
        return;
      }
      Object.values(node).flat().forEach(visit);
    })(parse(source, {ecmaVersion: 2022, range: true}));
  }
  return found;
}

// The exam window shows plain text, so the marks of rich text are dropped and the words stay.
const plain = value => String(value).replace(/```[a-z+]*\n?/gi, '').replace(/\*\*|`/g, '').trim();

function fromChapterQuiz(question, position) {
  return {
    id: question.id || position,
    topic: question.source,
    question: plain(question.q),
    options: question.options.map(plain),
    correct: question.correct,
    explanation: question.whyPoints.map(plain).join('\n')
  };
}

function fromLessonQuiz(question) {
  const byId = typeof question.correctOptionId === 'string';
  return {
    id: question.id,
    topic: question.topic || question.objective || question.partLabel || question.blockTitle,
    question: question.question || question.prompt || question.q,
    options: question.options.map(option => (typeof option === 'string' ? option : option.text)),
    correct: byId ? question.options.findIndex(option => option.id === question.correctOptionId) : question.correct,
    explanation: question.explanation || question.feedback?.[question.correctOptionId]
  };
}

function createBank(settings) {
  const courses = {};
  const labels = {};
  const seen = new Set();

  function add(courseId, lectureId, label, sourceUrl, question) {
    const published = settings[courseId]?.studyLectures;
    if (published && !published.includes(Number(lectureId))) return;
    const {id, topic, options, correct, explanation} = question;
    if (!question.question || !explanation || options.length < 2 || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
      throw new Error(`Question without a usable text, answer or explanation: ${sourceUrl}:${id}`);
    }
    // The same question can be published on two pages; the first one stays.
    const identity = `${courseId}:${question.question.toLowerCase().replace(/\s+/g, ' ')}`;
    if (seen.has(identity)) return;
    seen.add(identity);
    // Every question of a lecture shares the label of the first one.
    const lectureLabel = labels[`${courseId}:${lectureId}`] ||= label;
    (courses[courseId] ||= []).push({
      id: `${sourceUrl}:${id}`, lectureId: String(lectureId), lectureLabel, topic: topic || lectureLabel,
      question: question.question, options, correct, explanation, sourceUrl
    });
  }

  function finish() {
    for (const list of Object.values(courses)) list.sort((a, b) => Number(a.lectureId) - Number(b.lectureId));
    return courses;
  }

  return {add, finish};
}

function collectQuestions(root) {
  const {COURSE_SETTINGS} = runScripts(root, ['js/data/course-settings.js']);
  const bank = createBank(COURSE_SETTINGS);

  for (const [courseId, pageUrl, files, registry] of CHAPTER_QUIZZES) {
    for (const pack of Object.values(runScripts(root, files)[registry])) {
      // A question about a figure needs its figure, which the exam window does not show.
      pack.questions.forEach((question, index) => {
        if (!question.options || question.diagramId) return;
        bank.add(courseId, pack.lectureId || pack.id, pack.shortTitle.replace(/^كويز /, ''), `${pageUrl}?chapter=${pack.id}`, fromChapterQuiz(question, index + 1));
      });
    }
  }

  for (const [courseId, file, lectureId, label] of PAGE_QUIZZES) {
    for (const question of extractArrays(readText(root, file), ['quizQuestions', 'mcqQuestions'])) bank.add(courseId, lectureId, label, file, fromLessonQuiz(question));
  }

  const {LECTURE_EXPLANATIONS} = runScripts(root, ['js/data/lecture-explanations-data.js']);
  for (const [courseId, lectures] of Object.entries(LECTURE_EXPLANATIONS)) {
    for (const [lectureId, lesson] of Object.entries(lectures)) {
      for (const question of lesson.fullQuiz || []) bank.add(courseId, lectureId, `المحاضرة ${lectureId}`, `study/db/lesson.html?lecture=${lectureId}`, fromLessonQuiz(question));
    }
  }

  const {RW_LESSONS} = runScripts(root, [1, 2, 3, 4, 5, 6].map(number => `study/rw/data/lecture-${number}.js`));
  for (const [number, lesson] of Object.entries(RW_LESSONS)) {
    const label = `${lesson.name}: ${lesson.title.replace(/^Lecture [\d–]+: /, '')}`;
    for (const {id, tag, text, options, answer, explanation} of lesson.questions) {
      // The explanation starts with the letter of the answer, and the exam window mixes the options.
      const words = explanation.replace(/^الصح \([A-E]\):\s*/, '');
      if (/بينما [A-E] /.test(words)) continue;
      bank.add('report-writing', number, label, `study/rw/lesson.html?lecture=${number}`, {
        id, topic: tag, question: text, options, correct: answer, explanation: words
      });
    }
  }

  const osRoot = 'education-preview/os';
  for (const unit of require(path.join(root, osRoot, 'course-catalog.js')).units) {
    const {OSPilotLesson} = runScripts(root, [`${osRoot}/${unit.file}`]);
    for (const question of OSPilotLesson.questions) bank.add('operating-system', unit.chapter, `الفصل ${unit.chapter}`, `${osRoot}/index.html?unit=${unit.id}`, fromLessonQuiz(question));
  }

  const {COURSE_POWER_DATA} = runScripts(root, ['js/data/course-power-data.js']);
  for (const [courseId, {midtermQuestions = []}] of Object.entries(COURSE_POWER_DATA)) {
    for (const question of midtermQuestions) bank.add(courseId, question.lectureId, question.lectureLabel, `subject.html?id=${courseId}`, fromLessonQuiz(question));
  }
  return bank.finish();
}

function buildQuestionBank(root) {
  const bank = collectQuestions(root);
  fs.mkdirSync(path.dirname(path.join(root, OUTPUT)), {recursive: true});
  fs.writeFileSync(path.join(root, OUTPUT), `// Generated by npm run build from the questions published in the site. Do not edit.\nwindow.COURSE_QUESTION_BANK = ${JSON.stringify(bank)};\n`);
  console.log(`Question bank: ${Object.entries(bank).map(([id, list]) => `${id}=${list.length}`).join(', ')}`);
  return bank;
}

if (require.main === module) buildQuestionBank(path.resolve(__dirname, '..'));
module.exports = {buildQuestionBank, extractArrays};
