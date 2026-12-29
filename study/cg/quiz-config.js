/* Computer Graphics: chapter quizzes and full past exams. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const list = view => `../../subject.html?id=computer-graphics&tab=quizzes&view=${view}`;

  window.KernalStudy.startQuiz({
    courseId: 'computer-graphics',
    courseName: 'الرسم بالحاسوب',
    path: 'study/cg/quiz.html',
    storagePrefix: 'sem2_cg',
    chapterStore: 'chapter_quiz_v2',
    chapters: {
      order: ['1', '2', '3', '4', '6', '7'],
      files: ['data/quizzes.js'],
      packs: () => window.CG_CHAPTER_QUIZZES
    },
    exams: {
      order: [
        'mid-2026-ai', 'mid-2025-general', 'mid-2025-ai', 'mid-2024', 'mid-2022-a', 'mid-2022-b', 'mid-2021-ai',
        'final-2026', 'final-2024', 'final-2023', 'final-2021-june', 'final-2021-march', 'final-2020'
      ],
      files: [
        'data/exams-midterms.js', 'data/exams-final-2026.js', 'data/exams-final-2024.js', 'data/exams-final-2023.js',
        'data/exams-final-2021.js', 'data/exams-final-2020.js'
      ],
      packs: () => window.CG_PAST_EXAMS
    },
    labels: {
      essayHint: 'اكتب خطواتك أو القانون أو الإجابة هنا...',
      essayFilter: 'مقالي ومسائل',
      essayLegend: 'مقالي',
      noMistakes: 'مفيش أخطاء في الامتحان ده لحد دلوقتي!'
    },
    promptHtml: question => `<p class="cg-qz-prompt" lang="en" dir="ltr">${esc(question.q)}</p>`,
    optionHtml: esc,
    solutionHtml: (question, tableHtml) =>
      `<ol class="cg-qz-model-lines" lang="en" dir="ltr">${question.modelAnswerEn.map(line => `<li>${esc(line)}</li>`).join('')}</ol>${tableHtml}`,
    linksFor: (pack, isExam) => (isExam ? [
      [list('exams'), 'award', 'كل الامتحانات السابقة'],
      [list('quizzes'), 'check-circle-2', 'كويزات المحاضرات والفصول'],
      ['summary.html?lecture=1', 'book-marked', 'ملخصات الفصول']
    ] : [
      [pack.summaryUrl, 'book-marked', 'افتح ملخص هذا الفصل'],
      [pack.lessonUrl, 'columns-2', 'افتح الشرح التفاعلي سلايد بسلايد'],
      ...(pack.masteryUrl ? [[pack.masteryUrl, 'calculator', pack.masteryLabel]] : [])
    ])
  });
})();
