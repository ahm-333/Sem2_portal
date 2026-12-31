/* The rules every data file of the portal follows. check-data.cjs reads the files; this file only judges values.
 *
 * data    {courses, schedule, settings, power, modules, notifications, explanations, previews, guide, reportLessons, studyCourses}
 * exists  tells whether a file of the site exists, by its path from the site's root
 */
// Timetable records that the faculty has not confirmed yet: [{section, sourceKey, ta, slot, room}].
const UNCONFIRMED = require('./pending-schedule.json');

const SITE = 'https://portal.local/';
const TABS = ['files', 'interactive', 'videos', 'summaries', 'problems', 'quizzes', 'lab'];
const VIEWS = {interactive: ['slides', 'problems', 'codes', 'story'], quizzes: ['quizzes', 'exams', 'expected', 'professor']};
const COLOURS = ['deep', 'pale', 'bright', 'light'];
const COURSE_TEXT = ['id', 'code', 'name', 'arabicName', 'category', 'shortDesc'];
const COURSE_LISTS = ['lectures', 'sections', 'assignments', 'resources', 'practicalResources', 'videoExplanations'];
const IS_LINK = /^(?:[a-z][a-z\d+.-]*:|\.{0,2}\/|(?:materials|study|education-preview)\/|(?:index|subject|lesson|quiz|codes|summary)\.html)/i;

function validateData(data, exists) {
  const {courses, schedule, settings, power, modules, notifications, explanations, previews, guide, reportLessons, studyCourses} = data;
  const errors = [];
  const fail = message => errors.push(message);
  const courseIds = courses.map(course => course.id);

  function checkUnique(values, label) {
    const repeated = values.filter((value, index) => values.indexOf(value) !== index);
    for (const value of new Set(repeated)) fail(`Repeated ${label}: ${value}`);
  }

  function checkCourseId(id, label) {
    if (!courseIds.includes(id)) fail(`${label} names an unknown course: ${id}`);
  }

  // The tabs that course-content.js shows: the chosen ones that the course has entries for.
  function tabsOf(id) {
    const course = courses.find(item => item.id === id);
    const {interactiveHub: hub = {}, chapterQuizzes = [], pastExams = [], doctorFiles = []} = power[id] || {};
    const lengths = {
      files: 1,
      interactive: [hub.items, hub.storyItems, hub.codeItems].flat().filter(Boolean).length + (hub.mainUrl ? 1 : 0),
      videos: course.videoExplanations?.length,
      summaries: course.resources?.length,
      problems: settings[id]?.workedProblemCount || 0,
      quizzes: chapterQuizzes.length + pastExams.length + doctorFiles.length,
      lab: [course.sections, course.assignments, course.practicalResources].flat().filter(Boolean).length
    };
    return TABS.filter(tab => settings[id]?.tabs?.includes(tab) && lengths[tab]);
  }

  // The parameters of the study pages have to name something that exists.
  function checkPageParameters({pathname, searchParams}, label) {
    const has = (name, ids) => {
      const value = searchParams.get(name);
      if (value !== null && !ids.includes(value)) fail(`${label} opens an unknown ${name}: ${value}`);
    };
    if (pathname === '/subject.html') {
      const id = searchParams.get('id');
      checkCourseId(id, label);
      if (!courseIds.includes(id)) return;
      has('tab', tabsOf(id));
      has('mode', VIEWS.interactive);
      has('view', VIEWS.quizzes);
      const item = searchParams.get('item');
      if (item !== null && !isPublished(item, id)) fail(`${label} opens an unknown item: ${item}`);
    }
    if (pathname === '/study/rw/lesson.html') has('lecture', [...Object.keys(reportLessons), 'exam']);
    for (const {folder, lessons, chapterQuizzes, exams, summaries} of studyCourses) {
      if (pathname === `/study/${folder}/lesson.html`) has('lecture', Object.keys(lessons));
      if (pathname === `/study/${folder}/summary.html`) has('lecture', Object.keys(summaries));
      if (pathname === `/study/${folder}/quiz.html`) {
        has('chapter', Object.keys(chapterQuizzes));
        has('exam', Object.keys(exams));
      }
    }
  }

  // A link to one item of a course carries the item's key: [course, list, id].
  function isPublished(key, courseId) {
    const LISTS = {
      lecture: 'lectures', section: 'sections', assignment: 'assignments', video: 'videoExplanations',
      'theory-resource': 'resources', 'practical-resource': 'practicalResources'
    };
    try {
      const [owner, type, id] = JSON.parse(key);
      const course = courses.find(item => item.id === owner);
      return owner === courseId && course[LISTS[type]].some(item => String(item.id) === id);
    } catch {
      return false;
    }
  }

  function checkLink(link, label, folder = '') {
    const url = new URL(link, SITE + folder);
    if (url.origin !== new URL(SITE).origin) {
      if (!/^https?:$/.test(url.protocol)) fail(`${label} has an unsafe link: ${link}`);
      return;
    }
    const file = decodeURIComponent(url.pathname.slice(1));
    if (exists(file.endsWith('/') || !file ? `${file}index.html` : file)) checkPageParameters(url, label);
    else fail(`${label} links to a missing file: ${link}`);
  }

  // Follows every link inside a value, whatever its field is called.
  function checkLinks(value, label, folder) {
    if (typeof value === 'string') {
      if (IS_LINK.test(value.trim()) && !/\s/.test(value.trim())) checkLink(value.trim(), label, folder);
    } else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) checkLinks(item, Array.isArray(value) ? label : `${label}.${key}`, folder);
    }
  }

  function checkChoice({question, q = question, options, answer, correct = answer}, label) {
    const isValid = q && Array.isArray(options) && options.length > 1 && options.every(Boolean) &&
      Number.isInteger(correct) && correct >= 0 && correct < options.length;
    if (!isValid) fail(`${label} has no valid answer among its options`);
  }

  function checkCourses() {
    checkUnique(courseIds, 'course');
    checkUnique(courses.map(course => course.code), 'course code');
    for (const course of courses) {
      for (const field of COURSE_TEXT) if (!course[field] || typeof course[field] !== 'string') fail(`${course.id} has no ${field}`);
      if (!course.explanationSite?.url) fail(`${course.id} has no explanationSite.url`);
      for (const list of COURSE_LISTS) {
        const items = course[list] ?? [];
        if (!Array.isArray(items)) fail(`${course.id}.${list} is not a list`);
        else checkUnique(items.map(item => item.id), `id in ${course.id}.${list}`);
      }
      checkLinks(course, course.id);
      const {name, shortName, tabs = [], colours = {}, drawing} = settings[course.id] || {};
      if (!settings[course.id]) fail(`${course.id} has no entry in course-settings.js`);
      else if (!name || !shortName || !drawing || COLOURS.some(key => !colours[key])) fail(`${course.id} is incomplete in course-settings.js`);
      else if (!tabs.length || tabs.some(tab => !TABS.includes(tab))) fail(`${course.id} shows something other than ${TABS.join(', ')} in course-settings.js`);
      if (!exists(`images/courses/${course.id}.svg`)) fail(`${course.id} has no picture: images/courses/${course.id}.svg`);
    }
    for (const id of Object.keys(settings)) checkCourseId(id, 'course-settings.js');
  }

  function checkPreviews() {
    for (const [file, {pages, pictures}] of Object.entries(previews)) {
      const folder = `materials/previews/${file.replace(/^.*\/|\.\w+$/g, '')}`;
      const wanted = [`${folder}/cover.webp`, ...Array.from({length: pictures}, (_, index) => `${folder}/page-${index + 1}.webp`)];
      if (!exists(file)) fail(`file-previews.js names a missing file: ${file}`);
      if (!(pages >= pictures && pictures > 0)) fail(`${file} has ${pictures} pictures of ${pages} pages`);
      for (const picture of wanted) if (!exists(picture)) fail(`${file} has no picture ${picture}`);
    }
  }

  function checkGuide() {
    checkUnique(guide.map(way => way.id), 'way in study-guide.js');
    for (const {title, steps} of guide) {
      for (const {link} of steps) if (link) checkLink(`subject.html?id=computer-graphics&${link.query}`, `study-guide.js, ${title}`);
    }
  }

  function checkReportLessons() {
    const choicesOf = ({rules = [], questions}) => [...rules, ...questions];
    checkUnique(Object.values(reportLessons).flatMap(choicesOf).map(({id}) => id), 'question id in study/rw/data');
    for (const [number, lesson] of Object.entries(reportLessons)) {
      // The doctor's file has questions only, and the file itself.
      const isDoctor = number === 'doctor';
      const label = isDoctor ? 'study/rw doctor file' : `study/rw lecture ${number}`;
      for (const list of isDoctor ? ['questions'] : ['map', 'parts', 'trueFalse', 'facts', 'rules', 'words', 'cards', 'questions']) {
        if (!lesson[list]?.length) fail(`${label} has no ${list}`);
      }
      if (isDoctor) checkLink(lesson.file, label, 'study/rw/');
      for (const {id, text, options, answer, explanation} of choicesOf(lesson)) {
        checkChoice({q: text, options, answer}, `${label}, question ${id}`);
        // The explanation of a question starts with the letter of its answer.
        const letter = explanation.match(/^الصح \(([A-E])\)/)?.[1];
        if (letter && letter !== 'ABCDE'[answer]) fail(`${label}, question ${id} explains answer ${letter} but marks ${'ABCDE'[answer]}`);
      }
    }
  }

  function checkSchedule() {
    const groups = Object.values(schedule.groups);
    for (const [courseId, doctors] of Object.entries(schedule.doctorsByGroup)) {
      checkCourseId(courseId, 'The lecture timetable');
      for (const {id} of groups) if (!doctors[id]?.doctor) fail(`${courseId} has no lecture for ${id}`);
    }
    for (const section of groups.flatMap(group => group.sections)) {
      const records = schedule.tasBySection[section];
      if (!records) fail(`Section ${section} has no timetable`);
      for (const [key, record] of Object.entries(records || {})) {
        for (const {ta, slot, room} of [record].flat()) if (!ta || !slot || !room) fail(`Section ${section} has an incomplete record for ${key}`);
        // The home page warns the student about a record that is not named after a course.
        const known = UNCONFIRMED.find(item => item.section === section && item.sourceKey === key);
        const isListed = known && ['ta', 'slot', 'room'].every(field => known[field] === record[field]);
        if (!courseIds.includes(key) && !isListed) fail(`Section ${section} has an unknown course: ${key} (list it in tools/pending-schedule.json while it is unconfirmed)`);
      }
    }
  }

  function checkExplanations() {
    for (const [courseId, lectures] of Object.entries(explanations)) {
      const course = courses.find(item => item.id === courseId);
      if (!course) {
        fail(`lecture-explanations-data.js names an unknown course: ${courseId}`);
        continue;
      }
      for (const [lectureId, {totalSlides, slides, fullQuiz = []}] of Object.entries(lectures)) {
        const label = `${courseId} lecture ${lectureId}`;
        const numbers = slides.map(slide => slide.num);
        if (!course.lectures.some(lecture => String(lecture.id) === lectureId)) fail(`${label} is not in courses-data.js`);
        if (totalSlides !== slides.length) fail(`${label} says ${totalSlides} slides but has ${slides.length}`);
        checkUnique(numbers, `slide in ${label}`);
        checkUnique(fullQuiz.map(question => question.id), `question id in ${label}`);
        for (const {num, quiz} of slides) if (quiz) checkChoice(quiz, `${label}, slide ${num}`);
        for (const question of fullQuiz) {
          checkChoice(question, `${label}, question ${question.id}`);
          if (question.slideNum !== undefined && !numbers.includes(question.slideNum)) fail(`${label}, question ${question.id} names an unknown slide: ${question.slideNum}`);
        }
        checkLinks({slides, fullQuiz}, label);
      }
    }
  }

  function checkLessons({folder, lessons}) {
    for (const [id, lesson] of Object.entries(lessons)) {
      const label = `study/${folder} lesson ${id}`;
      if (!lesson) {
        fail(`${label} is listed but has no data`);
        continue;
      }
      if (lesson.id !== id) fail(`${label} calls itself ${lesson.id}`);
      const topicLed = lesson.teachingMode === 'topics';
      if (topicLed) {
        const numbers = lesson.topics.flatMap(topic => topic.deeper.flatMap(group => group.refs)).concat(lesson.recapRefs);
        checkUnique(lesson.topics.map(topic => topic.id), `topic in ${label}`);
        checkUnique(numbers, `source reference in ${label}`);
        if (numbers.length !== lesson.slides.length || lesson.slides.some(slide => !numbers.includes(slide.num))) {
          fail(`${label} has an unmapped lecture reference`);
        }
        if (!exists(lesson.bookPath)) fail(`${label} has no book extract: ${lesson.bookPath}`);
      }
      lesson.slides.forEach((slide, index) => {
        if (slide.num !== index + 1) fail(`${label} has slide ${slide.num} at position ${index + 1}`);
        if (!topicLed && !exists(`${lesson.slideBasePath}/slide_${slide.num}.webp`)) fail(`${label} has no picture for slide ${slide.num}`);
        if (slide.quiz) checkChoice(slide.quiz, `${label}, slide ${slide.num}`);
      });
      if (!exists(lesson.pdfPath)) fail(`${label} links to a missing file: ${lesson.pdfPath}`);
      if (lesson.masteryUrl) checkLink(lesson.masteryUrl, label, `study/${folder}/`);
    }
  }

  function checkQuizzes({folder, chapterQuizzes, exams}) {
    for (const [id, pack] of [...Object.entries(chapterQuizzes), ...Object.entries(exams)]) {
      const label = `study/${folder} quiz ${id}`;
      if (!pack) {
        fail(`${label} is listed but has no data`);
        continue;
      }
      if (pack.id !== id) fail(`${label} calls itself ${pack.id}`);
      pack.questions.forEach((question, index) => {
        const name = `${label}, question ${question.num || index + 1}`;
        if (question.options) checkChoice(question, name);
        else if (!question.q || !question.modelAnswerEn?.length) fail(`${name} has no text or model answer`);
      });
      const {summaryUrl, lessonUrl, codesUrl, masteryUrl} = pack;
      for (const link of [summaryUrl, lessonUrl, codesUrl, masteryUrl]) if (link) checkLink(link, label, `study/${folder}/`);
    }
  }

  function checkSummaries({folder, summaries, summaryNotes}) {
    const terms = Object.values(summaries).flatMap(summary => summary?.concepts.map(concept => concept.term) || []);
    for (const [id, summary] of Object.entries(summaries)) {
      const label = `study/${folder} summary ${id}`;
      if (!summary) fail(`${label} is listed but has no data`);
      for (const link of [summary?.lessonUrl, summary?.masteryUrl]) if (link) checkLink(link, label, `study/${folder}/`);
    }
    // An exam note is attached to its idea by the idea's title.
    for (const note of summaryNotes) if (!terms.includes(note)) fail(`study/${folder} has an exam note for an unknown idea: ${note}`);
  }

  function checkModules() {
    checkUnique(modules.map(lesson => lesson.key), 'study module');
    for (const {courseId, title, url, pages = {}, aliases = []} of modules) {
      checkCourseId(courseId, title);
      for (const link of [url, ...Object.values(pages), ...aliases]) checkLink(link, title);
    }
  }

  checkCourses();
  checkPreviews();
  checkGuide();
  checkReportLessons();
  checkSchedule();
  checkExplanations();
  studyCourses.forEach(checkLessons);
  studyCourses.forEach(checkQuizzes);
  studyCourses.forEach(checkSummaries);
  checkModules();
  for (const [courseId, content] of Object.entries(power)) {
    checkCourseId(courseId, 'course-power-data.js');
    checkLinks(content, `course-power-data.js ${courseId}`);
  }
  checkUnique(notifications.map(item => item.id), 'notification');
  for (const {id, courseId, url} of notifications) {
    checkCourseId(courseId, id);
    checkLink(url, id);
  }
  return errors;
}

module.exports = {validateData};
