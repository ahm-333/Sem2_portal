/* Saved work of the slide lessons, quizzes, past exams and problem guides.
 *
 * Those pages keep small records of their own. This is the single list of them, so the backup file
 * can carry the records and refuse anything it does not recognise.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PortalPracticeStore = factory().createPracticeStore();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const isIndex = value => Number.isSafeInteger(value) && value >= 0 && value < 1000;
  const isIndexList = value => Array.isArray(value) && value.length <= 1000 && value.every(isIndex);
  const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const isName = value => typeof value === 'string' && /^[\w.-]{1,60}$/.test(value);

  // Question position -> chosen option, or the student's own mark on a written question.
  const isAnswers = value => isObject(value) && Object.entries(value).every(([question, answer]) =>
    /^\d{1,3}$/.test(question) && (isIndex(answer) || answer === 'correct' || answer === 'wrong'));

  const isGuideProgress = value => isObject(value) &&
    Object.keys(value).every(key => ['laws', 'questions'].includes(key)) && Object.values(value).every(isIndexList);

  // Statement position -> true or false; question or rule name -> chosen option.
  const WORK_OF_A_REPORT_LESSON = {
    trueFalse: (position, answer) => /^\d{1,3}$/.test(position) && typeof answer === 'boolean',
    rules: (id, answer) => isName(id) && isIndex(answer),
    questions: (id, answer) => isName(id) && isIndex(answer)
  };
  const isReportWork = value => isObject(value) && Object.entries(value).every(([part, given]) =>
    Object.hasOwn(WORK_OF_A_REPORT_LESSON, part) && isObject(given) &&
    Object.entries(given).every(([name, answer]) => WORK_OF_A_REPORT_LESSON[part](name, answer)));

  const isBookmarks = value => Array.isArray(value) && value.length <= 1000 &&
    value.every(isName);

  const KINDS = [
    {
      id: 'quizzes',
      label: 'إجابات الكويزات والامتحانات السابقة',
      shown: ['sem2_*_chapter_quiz_*', 'sem2_*_past_exam_*'],
      pattern: /^sem2_[a-z]{2,4}_(?:chapter_quiz_v\d_\d{1,2}|past_exam_v\d_[a-z0-9-]{1,40})$/,
      valid: isAnswers
    },
    {
      id: 'slides',
      label: 'آخر سلايد والسلايدات المقروءة في كل محاضرة',
      shown: ['sem2_*_slide_lesson_*', 'sem2_*_slides_seen_*'],
      pattern: /^sem2_[a-z]{2,4}_(?:slide_lesson|slides_seen)_v1_\d{1,2}$/,
      valid: value => isIndex(value) || isIndexList(value)
    },
    {
      id: 'reports',
      label: 'إجابات محاضرات كتابة التقارير والامتحان الشامل وملف الدكتور',
      shown: ['sem2_rw_lesson_v1_*', 'sem2_rw_exam_v1', 'sem2_rw_doctor_v1'],
      pattern: /^sem2_rw_(?:lesson_v1_\d{1,2}|(?:exam|doctor)_v1)$/,
      valid: isReportWork
    },
    {
      id: 'guides',
      label: 'التقدم في أدلة المسائل',
      shown: ['sem2_*_mastery_v1'],
      pattern: /^sem2_[a-z]{2,4}_[a-z0-9]{2,10}_mastery_v1$/,
      valid: isGuideProgress
    },
    {
      id: 'bookmarks',
      label: 'الأسئلة المحفوظة في بنك الأسئلة',
      shown: ['sem2_*_question_bank_bookmarks'],
      pattern: /^sem2_[a-z]{2,4}_question_bank_bookmarks$/,
      valid: isBookmarks
    }
  ];

  const kindOf = key => KINDS.find(kind => kind.pattern.test(key));

  function check(records) {
    return isObject(records) && Object.entries(records).every(([key, value]) => kindOf(key)?.valid(value));
  }

  // A quiz counts once it has an answer.
  const ANSWERS_OF = {quizzes: value => value, reports: value => value.questions || {}};

  function countQuizzes(records) {
    return Object.entries(records).filter(([key, value]) => Object.keys(ANSWERS_OF[kindOf(key).id]?.(value) || {}).length > 0).length;
  }

  function createPracticeStore({storage} = {}) {
    function backing() {
      if (storage) return storage;
      try {
        return window.localStorage;
      } catch {
        return null;
      }
    }

    // Damaged or unknown records stay where they are; they never enter a backup.
    function read() {
      const records = {};
      const source = backing();
      try {
        for (let index = 0; index < (source?.length || 0); index++) {
          const key = source.key(index);
          const kind = kindOf(key);
          if (!kind) continue;
          try {
            const value = JSON.parse(source.getItem(key));
            if (kind.valid(value)) records[key] = value;
          } catch { /* skip a damaged record */ }
        }
      } catch {
        return {};
      }
      return records;
    }

    function write(records) {
      const target = backing();
      for (const key of Object.keys(read())) {
        if (!Object.hasOwn(records, key)) target.removeItem(key);
      }
      for (const [key, value] of Object.entries(records)) target.setItem(key, JSON.stringify(value));
    }

    // Returns an undo function, or null when the browser refused the change and nothing was replaced.
    function replace(records) {
      const previous = read();
      try {
        write(records);
        return () => write(previous);
      } catch {
        try {
          write(previous);
        } catch { /* storage is unavailable, so nothing was changed */ }
        return null;
      }
    }

    return {read, replace, check, countQuizzes, kinds: KINDS.map(({id, label, shown}) => ({id, label, keys: shown}))};
  }

  return {createPracticeStore};
});
