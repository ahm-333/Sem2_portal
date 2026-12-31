/* npm run validate: reads every published data file and checks it with the rules in data-validation.cjs. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {validateData} = require('./data-validation.cjs');

const PORTAL_DATA = [
  'courses-data', 'schedule-data', 'course-settings', 'course-power-data', 'study-modules', 'notifications', 'lecture-explanations-data',
  'file-previews', 'study-guide'
].map(name => `js/data/${name}.js`);
const STUDY_COURSES = ['cg', 'ds', 'arch'];

function createScope(root, globals = {}) {
  const scope = vm.createContext({console, URL, document: {addEventListener() {}}, ...globals});
  scope.window = scope;
  const run = file => vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), scope, {filename: file});
  return {scope, run};
}

// Reads a study course through its own page settings, so the check sees the same files and order as the pages.
function readStudyCourse(root, folder) {
  let lesson;
  let quiz;
  let summary = {order: [], summaries: {}, examStatus: {}};
  const {run} = createScope(root, {
    PortalUI: {escapeHtml: String},
    KernalStudy: {
      codeCards: {},
      examText: {},
      startLesson: config => { lesson = config; },
      startQuiz: config => { quiz = config; },
      startSummary: config => { summary = config; }
    }
  });
  run(`study/${folder}/lesson-config.js`);
  run(`study/${folder}/quiz-config.js`);
  const files = [...lesson.lectures.flatMap(lesson.dataFor), ...quiz.chapters.files, ...quiz.exams.files];
  for (const file of new Set(files)) run(`study/${folder}/${file}`);
  if (fs.existsSync(path.join(root, `study/${folder}/summary-config.js`))) {
    for (const file of ['data/summaries.js', 'data/summary-exam-status.js', 'summary-config.js']) run(`study/${folder}/${file}`);
  }

  const collect = (ids, read) => Object.fromEntries(ids.map(id => [id, read(id)]));
  const packs = set => collect(set.order, id => set.packs()?.[id]);
  return {
    folder,
    lessons: collect(lesson.lectures, lesson.lessonFor),
    chapterQuizzes: packs(quiz.chapters),
    exams: packs(quiz.exams),
    summaries: collect(summary.order, id => summary.summaries[id]),
    summaryNotes: Object.keys(summary.examStatus)
  };
}

function readReportLessons(root) {
  const {scope, run} = createScope(root);
  for (const file of fs.readdirSync(path.join(root, 'study/rw/data')).sort()) run(`study/rw/data/${file}`);
  return scope.RW_LESSONS;
}

function readSiteData(root) {
  const {scope, run} = createScope(root);
  PORTAL_DATA.forEach(run);
  return {
    courses: scope.COURSES_DATA,
    schedule: scope.SCHEDULE_CONFIG,
    settings: scope.COURSE_SETTINGS,
    power: scope.COURSE_POWER_DATA,
    modules: scope.PortalStudyModules,
    notifications: scope.PORTAL_NOTIFICATIONS,
    explanations: scope.LECTURE_EXPLANATIONS,
    previews: scope.FILE_PREVIEWS,
    guide: scope.STUDY_GUIDE,
    reportLessons: readReportLessons(root),
    studyCourses: STUDY_COURSES.map(folder => readStudyCourse(root, folder))
  };
}

if (require.main === module) {
  const root = path.resolve(__dirname, '..');
  const errors = validateData(readSiteData(root), file => fs.existsSync(path.join(root, file)));
  for (const error of errors) console.error(`- ${error}`);
  console.log(errors.length ? `Data check: ${errors.length} problems.` : 'Data check: every course, link, lesson and quiz is valid.');
  if (errors.length) process.exitCode = 1;
}

module.exports = {readSiteData};
