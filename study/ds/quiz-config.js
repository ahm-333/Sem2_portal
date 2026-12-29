/* Data Structures: lecture quizzes and past exams, shown like the printed exam paper. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {examText, page, quizOptions} = window.KernalStudy;
  // These two recursion trees give the answer away, so they appear with the solution.
  const SOLUTION_DIAGRAMS = ['fib4-tree', 'fact4-tree'];
  const FILES = ['question-bank-data.js', 'quiz-data-adapter.js', 'quiz-data-extra.js', 'quiz-diagrams.js'];
  const list = view => `../../subject.html?id=data-structure&tab=quizzes&view=${view}`;

  const diagramHtml = ({diagramId}, isRevealed, inSolution) =>
    (diagramId && SOLUTION_DIAGRAMS.includes(diagramId) === inSolution ? window.DS_QUIZ_DIAGRAMS.render(diagramId, isRevealed) : '');

  const pill = (tone, icon, label) => `
    <span class="ds-exam-pill ${tone}">
      <i data-lucide="${icon}" aria-hidden="true"></i>
      <span>${esc(label)}</span>
    </span>
  `;

  function mastheadHtml(pack) {
    const count = kind => pack.questions.filter(question => quizOptions.kindOf(question) === kind).length;
    return `
      <div class="ds-exam-masthead-top">
        <div class="ds-exam-masthead-copy">
          <span class="ds-exam-univ">
            <i data-lucide="graduation-cap" aria-hidden="true"></i>
            <span>${esc(pack.university)}</span>
          </span>
          <h2 class="cg-qz-dash-title">${esc(pack.title)}</h2>
          <span class="cg-qz-dash-kicker">${esc(pack.kicker)}</span>
        </div>
      </div>
      <div class="ds-exam-meta-pills">
        ${pill('', 'list-checks', `${pack.questions.length} سؤال مرتب حسب الورقة`)}
        ${pill('is-sage', 'award', `الدرجة: ${pack.fullMarks}`)}
        ${pill('', 'clock', `الزمن: ${pack.duration}`)}
        ${count('mcq') ? pill('', 'check-circle-2', `${count('mcq')} اختياري (MCQ)`) : ''}
        ${count('essay') ? pill('is-amber', 'code-2', `${count('essay')} مقالي / كود`) : ''}
      </div>
    `;
  }

  const sectionHeadingHtml = (name, count) => `
    <div class="ds-qz-sec-divider" role="heading" aria-level="3">
      <span class="ds-qz-sec-divider-title">
        <i data-lucide="bookmark" aria-hidden="true"></i>
        <span>${esc(name)}</span>
      </span>
      <span class="ds-qz-sec-divider-count">${count} ${count === 1 ? 'Question' : 'Questions'}</span>
    </div>
  `;

  window.KernalStudy.startQuiz({
    courseId: 'data-structure',
    courseName: 'هياكل البيانات',
    path: 'study/ds/quiz.html',
    storagePrefix: 'sem2_ds',
    chapterStore: 'chapter_quiz_v1',
    chapters: {
      order: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
      files: FILES,
      packs: () => window.DS_CHAPTER_QUIZZES
    },
    exams: {
      order: ['mid-2026-ai', 'mid-2026-gen', 'mid-2026-ahlya', 'mid-2025', 'mid-2024', 'final-2025', 'final-2023', 'final-2022', 'expected-2026'],
      files: FILES,
      packs: () => window.DS_PAST_EXAMS
    },
    labels: {
      essayHint: 'اكتب خطواتك أو الكود أو الإجابة هنا...',
      essayFilter: 'مقالي وكود',
      essayLegend: 'مقالي/كود',
      noMistakes: 'مفيش أخطاء في الاختبار ده لحد دلوقتي!'
    },
    promptHtml: (question, isRevealed) => examText.promptHtml(question) + diagramHtml(question, isRevealed, false),
    optionHtml: examText.optionHtml,
    solutionHtml: (question, tableHtml, isRevealed) => tableHtml + examText.solutionHtml(question) + diagramHtml(question, isRevealed, true),
    mastheadHtml,
    examSheet: ['file-text', 'عرض ورقة الامتحان كاملة'],
    sectionHeadingHtml,
    linksFor: (pack, isExam) => (isExam ? [
      [list('exams'), 'award', 'كل الامتحانات السابقة'],
      [list('quizzes'), 'check-circle-2', 'كويزات المحاضرات التسع'],
      ['codes.html?lecture=1', 'code-2', 'أكواد المحاضرات C++']
    ] : [
      [pack.lessonUrl, 'columns-2', 'شرح المحاضرة سلايد بسلايد'],
      [pack.codesUrl, 'code-2', 'أكواد المحاضرة سطر بسطر'],
      [list('exams'), 'award', 'الامتحانات السابقة الكاملة']
    ]),
    onClick(event) {
      const button = event.target.closest('[data-copy-code]');
      if (button) page.copyText(examText.windowCode(button), button);
    }
  });
})();
